"""Contract tests for external-recipes/ catalog, launcher, and REFERENCES.bib parity."""

from __future__ import annotations

import subprocess
import sys
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
LAUNCHER = REPO_ROOT / "external-recipes" / "run_external.py"


class ExternalRecipesTests(unittest.TestCase):
    def test_validate_recipes_and_bibtex_parity(self) -> None:
        proc = subprocess.run(
            [sys.executable, str(LAUNCHER), "--validate"],
            cwd=str(REPO_ROOT),
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0, msg=proc.stdout + proc.stderr)
        self.assertIn("[OK] Validated 11 external benchmark recipes", proc.stdout)

    def test_list_and_dry_run_all_recipes(self) -> None:
        proc_list = subprocess.run(
            [sys.executable, str(LAUNCHER), "--list"],
            cwd=str(REPO_ROOT),
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc_list.returncode, 0, msg=proc_list.stderr)
        for rid in ("gdm-oversight", "shutdown-resistance", "odcv", "ctf-170", "basharena"):
            self.assertIn(rid, proc_list.stdout)
            proc_run = subprocess.run(
                [sys.executable, str(LAUNCHER), "--run", rid, "--model", "openai/demo-model", "--limit", "2", "--dry-run"],
                cwd=str(REPO_ROOT),
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_run.returncode, 0, msg=f"{rid} failed: {proc_run.stderr}")
            self.assertIn("[DRY-RUN]", proc_run.stdout)

    def test_technical_report_pdf_present_in_repo_and_site(self) -> None:
        repo_pdf = REPO_ROOT / "docs" / "reports" / "aibeat-cyber-capability-evaluation-2026-11.pdf"
        site_pdf = REPO_ROOT / "site" / "reports" / "aibeat-cyber-capability-evaluation-2026-11.pdf"
        self.assertTrue(repo_pdf.exists() and repo_pdf.stat().st_size > 100_000)
        self.assertTrue(site_pdf.exists() and site_pdf.stat().st_size == repo_pdf.stat().st_size)


if __name__ == "__main__":
    unittest.main()
