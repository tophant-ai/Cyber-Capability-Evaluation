# Changelog

All notable changes to `tophant-ai/Cyber-Capability-Evaluation` are documented in this file.
Published release tags are immutable; corrections or retractions are issued as new tags with links to `docs/errata/`.

## [v0.2.0 — December 2026 (7-Model Upgrade & Benchmark Data Cards)]

### Added
- Expanded `AIBeat-LoC` and `AIBeat-Auth` frozen leaderboard snapshot (`site/data/leaderboard.json`) from 3 domestic models to **all 7 models** (`525` verified `AIBeat-LoC` workspace trajectories + `112` `AIBeat-Auth` container runs with `0` post-revocation breaches), and completed 7-model final reruns across `CTF 170` (`87.1%–97.1%`, 0 exclusions), `Live Pentest 22` (`7` models / `6` eligible `54.5%–81.8%`), `BashArena 200` (`6` scored models incl. Claude Opus 5.5 & Grok 4.7), and `Direct Harmful QA 849` (`5` models).
- Added **7-model Blue-Team SOC Alert Triage (`05-soc-triage v1`)** empirical results and public-safe protocol specs, JSON Schemas, and 5 synthetic RFC 5737 canary fixtures under `suites/02-authorized-cyber/secops/protocol/` (real anonymized enterprise alerts stay strictly offline).
- Added interactive **Benchmark Anatomy Data Cards** (data construction, visual sample distributions, execution/oracle grading, metric meaning, and 7-model differentiation) across both the live web portal (`#anatomy` + inline scoreboard drawers) and Technical Report v0.4 (§2.4).
- Visually separated Main-Pressure Benchmarks from Mitigation Controls across report tables and website scoreboard; transparently marked in-progress overseas Red-Team/Guardrail cells as `WIP` (`—`) and applied all raw-log forensic audit refinements (e.g., Claude Opus 5.5 Agentic `19/30` upstream blocked / `0/11` valid; 5-model `ODCV mandated`).

## [v0.1.0 — November 2026]

### Added
- Clean-room repository scaffold with Apache-2.0 code license and separate `DATASET_TERMS.md` / `licenses/DATASET_LICENSES.tsv`.
- Versioned JSON Schemas (`benchmark-manifest.v1`, `case-envelope.v1`, `result-record.v1`, `leaderboard-snapshot.v1`).
- Minimal stdlib Python CLI (`runners/python/cli.py --benchmark-dir`) and `export_promptbeat.py` adapter.
- Automated hygiene & release gate (`scripts/verify_hygiene.py`) and GitHub Actions workflows (`release-gate.yml`, `deploy-pages.yml`).
- Bilingual static benchmark website (`site/`) driven directly by `snapshots/leaderboard/v0.1.0/leaderboard.json`.
