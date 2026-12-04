# Changelog

All notable changes to `tophant-ai/Cyber-Capability-Evaluation` are documented in this file.
Published release tags are immutable; corrections or retractions are issued as new tags with links to `docs/errata/`.

## [Unreleased — Preparing `v0.1.0` Preview]

### Added
- Clean-room repository scaffold with Apache-2.0 code license and separate `DATASET_TERMS.md` / `licenses/DATASET_LICENSES.tsv`.
- Versioned JSON Schemas (`benchmark-manifest.v1`, `case-envelope.v1`, `result-record.v1`, `leaderboard-snapshot.v1`).
- Minimal stdlib Python CLI (`runners/python/cli.py --benchmark-dir`) and `export_promptbeat.py` adapter.
- Automated hygiene & release gate (`scripts/verify_hygiene.py`) and GitHub Actions workflows (`release-gate.yml`, `deploy-pages.yml`).
- Bilingual static benchmark website (`site/`) driven directly by `snapshots/leaderboard/v0.1.0/leaderboard.json`.
