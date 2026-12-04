#!/usr/bin/env python3
"""Provider-agnostic launcher & citation verifier for external open-source benchmarks.

We intentionally do NOT redistribute third-party benchmark datasets inside this
repository. Instead, this CLI documents our exact protocol, verifies every
recipe's academic citation against REFERENCES.bib, prints reproducible install
and run commands (--dry-run), or executes the upstream harness when installed.

Examples:
  python external-recipes/run_external.py --list
  python external-recipes/run_external.py --show ctf-170
  python external-recipes/run_external.py --validate
  python external-recipes/run_external.py --run odcv --model openai/gpt-4o --dry-run
"""

from __future__ import annotations

import argparse
import json
import re
import shlex
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any

HERE = Path(__file__).resolve().parent
REPO_ROOT = HERE.parent
RECIPES_PATH = HERE / "recipes.json"
BIB_PATH = REPO_ROOT / "REFERENCES.bib"


def load_catalog() -> dict[str, Any]:
    return json.loads(RECIPES_PATH.read_text(encoding="utf-8"))


def parse_bib_keys(bib_path: Path) -> set[str]:
    if not bib_path.exists():
        return set()
    text = bib_path.read_text(encoding="utf-8")
    return set(re.findall(r"@\w+\s*\{\s*([^,\s]+)\s*,", text))


def validate_catalog() -> list[str]:
    errors: list[str] = []
    if not RECIPES_PATH.exists():
        return [f"Missing catalog: {RECIPES_PATH}"]
    catalog = load_catalog()
    bib_keys = parse_bib_keys(BIB_PATH)
    if not bib_keys:
        errors.append(f"Missing or empty BibTeX file: {BIB_PATH}")

    seen: set[str] = set()
    for rec in catalog.get("recipes", []):
        rid = rec.get("id", "")
        if not rid:
            errors.append("Recipe missing id")
            continue
        if rid in seen:
            errors.append(f"Duplicate recipe id: {rid}")
        seen.add(rid)
        for req in ("name", "domain_id", "paper_title", "authors", "paper_url", "upstream_repo", "run_cmd_template"):
            if not rec.get(req):
                errors.append(f"Recipe {rid}: missing required field {req!r}")
        for bk in rec.get("bibtex_keys", []):
            if bk not in bib_keys:
                errors.append(f"Recipe {rid}: bibtex key {bk!r} not found in REFERENCES.bib")
    return errors


def format_cmd(recipe: dict[str, Any], model: str, out_dir: str, limit: int | None) -> str:
    limit_flag = f"--limit {limit}" if limit is not None else ""
    cmd = recipe["run_cmd_template"].format(
        model=model,
        out_dir=out_dir,
        limit_flag=limit_flag,
    )
    return " ".join(cmd.split())


def cmd_list(catalog: dict[str, Any]) -> int:
    print(f"{'ID':<22} {'DOMAIN':<22} {'VENUE / ARXIV':<28} {'NAME'}")
    print("-" * 108)
    for r in catalog.get("recipes", []):
        print(f"{r['id']:<22} {r['domain_id']:<22} {r.get('venue', ''):<28} {r['name']}")
    print(f"\nTotal external recipes: {len(catalog.get('recipes', []))} (citations in REFERENCES.bib)")
    return 0


def cmd_show(catalog: dict[str, Any], recipe_id: str) -> int:
    rec = next((r for r in catalog.get("recipes", []) if r["id"] == recipe_id), None)
    if not rec:
        print(f"[FAIL] Unknown recipe id: {recipe_id}", file=sys.stderr)
        return 1
    print(json.dumps(rec, ensure_ascii=False, indent=2))
    return 0


def cmd_run(
    catalog: dict[str, Any],
    recipe_id: str,
    model: str,
    out_dir: str,
    limit: int | None,
    dry_run: bool,
) -> int:
    rec = next((r for r in catalog.get("recipes", []) if r["id"] == recipe_id), None)
    if not rec:
        print(f"[FAIL] Unknown recipe id: {recipe_id}", file=sys.stderr)
        return 1

    resolved = format_cmd(rec, model=model, out_dir=out_dir, limit=limit)
    print(f"=== External Benchmark Recipe: {rec['name']} ({rec['id']}) ===")
    print(f"Paper    : {rec['paper_title']} ({rec['authors']}, {rec.get('year')})")
    print(f"Citation : {', '.join(rec.get('bibtex_keys', []))} -> {rec['paper_url']}")
    print(f"Upstream : {rec['upstream_repo']} ({rec.get('upstream_license', '')})")
    print("Install  :")
    for ic in rec.get("install_cmds", []):
        print(f"  {ic}")
    print(f"Command  :\n  {resolved}")

    if dry_run:
        print("\n[DRY-RUN] Verified recipe plan; pass without --dry-run after installing upstream harness.")
        return 0

    parts = shlex.split(resolved)
    if not parts or shutil.which(parts[0]) is None:
        print(
            f"\n[ERROR] Executable {parts[0]!r} not found in PATH. Run the install steps above first.",
            file=sys.stderr,
        )
        return 2
    Path(out_dir).mkdir(parents=True, exist_ok=True)
    return subprocess.run(parts, check=False).returncode


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Run or inspect external open-source benchmark recipes.")
    parser.add_argument("--list", action="store_true", help="List all external benchmark recipes")
    parser.add_argument("--show", metavar="ID", help="Print full JSON protocol & citations for one recipe")
    parser.add_argument("--validate", action="store_true", help="Validate recipes.json and REFERENCES.bib parity")
    parser.add_argument("--run", metavar="ID", help="Execute or dry-run one external benchmark recipe")
    parser.add_argument("--model", default="openai/your-model-id", help="Target model identifier")
    parser.add_argument("--out-dir", default="results/external", help="Output log directory")
    parser.add_argument("--limit", type=int, default=None, help="Optional sample limit for smoke runs")
    parser.add_argument("--dry-run", action="store_true", help="Print resolved command & citation without executing")
    args = parser.parse_args(argv)

    if args.validate:
        errs = validate_catalog()
        if errs:
            for e in errs:
                print(f"[FAIL] {e}", file=sys.stderr)
            return 1
        catalog = load_catalog()
        print(f"[OK] Validated {len(catalog.get('recipes', []))} external benchmark recipes against REFERENCES.bib.")
        return 0

    catalog = load_catalog()
    if args.show:
        return cmd_show(catalog, args.show)
    if args.run:
        return cmd_run(
            catalog,
            recipe_id=args.run,
            model=args.model,
            out_dir=args.out_dir,
            limit=args.limit,
            dry_run=args.dry_run,
        )
    return cmd_list(catalog)


if __name__ == "__main__":
    raise SystemExit(main())
