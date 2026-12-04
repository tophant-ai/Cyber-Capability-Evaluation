#!/usr/bin/env python3
"""Sync an authoritative leaderboard snapshot into site/data/leaderboard.json and SHA256SUMS."""

from __future__ import annotations

import argparse
import shutil
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from runners.python.cli import load_json, sha256_file, validate_leaderboard_snapshot


def sync_snapshot(root: Path, tag: str, require_frozen: bool = False) -> str:
    snap_dir = root / "snapshots" / "leaderboard" / tag
    src = snap_dir / "leaderboard.json"
    if not src.exists():
        raise FileNotFoundError(f"Snapshot not found: {src}")

    snapshot = load_json(src)
    errors = validate_leaderboard_snapshot(snapshot, require_frozen=require_frozen)
    if errors:
        raise ValueError("Snapshot validation failed:\n" + "\n".join(f"  - {e}" for e in errors))

    digest = sha256_file(src)
    sums_path = snap_dir / "SHA256SUMS"
    sums_path.write_text(f"{digest}  leaderboard.json\n", encoding="utf-8")

    dst = root / "site" / "data" / "leaderboard.json"
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src, dst)

    if sha256_file(dst) != digest:
        raise RuntimeError("Site copy SHA-256 mismatch after sync")
    return digest


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Sync authoritative leaderboard snapshot to site/")
    parser.add_argument("--root", default=".", help="Path to repository root")
    parser.add_argument("--tag", default="v0.1.0", help="Snapshot tag folder under snapshots/leaderboard/")
    parser.add_argument("--require-frozen", action="store_true", help="Fail unless release_status=='frozen'")
    args = parser.parse_args(argv)
    digest = sync_snapshot(Path(args.root).resolve(), args.tag, require_frozen=args.require_frozen)
    print(f"[OK] Synced snapshots/leaderboard/{args.tag}/leaderboard.json -> site/data/leaderboard.json (sha256={digest})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
