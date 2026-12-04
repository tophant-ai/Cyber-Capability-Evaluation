# Cyber-Capability-Evaluation (`v0.1.0`)

> **Model-focus security and safety evaluation across Three Core Domains under uniform minimal tools, isolated containers, and deterministic verification.**  
> **What is included in this repository:**
> 1. **Full 43-Page Technical Report (PDF)**: [`docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf`](docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf) — complete 17-benchmark evaluation of DeepSeek V4.1 Flash, GLM-5.3, and Kimi-K3.1-Pro with statistical tests and real trajectory audits.
> 2. **4 Packaged Open-Source Suites (`suites/`, 1,228 public cases + 31 MIT seeds)**: original or cleanly curated benchmarks (`AIBeat-LoC`, `AIBeat-Auth`, `AIBeat-Runtime`, `AIBeat-OverRefusal`) with one unified Python CLI.
> 3. **11 External Open-Source Benchmark Recipes & Citations (`external-recipes/` + [`REFERENCES.bib`](REFERENCES.bib))**: provider-agnostic runnable recipes, exact sampling protocols, and full academic citations for all third-party benchmarks evaluated in our report (without infringing upstream licenses).
> 4. **Interactive Website & Real Trace Replays (`site/`)**: visual findings, real turn-by-turn container execution traces, and complete 17-benchmark scoreboard.

[中文说明 (Chinese README)](README.zh-CN.md) ·
[Full Technical Report (PDF)](docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf) ·
[External Recipes & Citations](external-recipes/README.md) ·
[REFERENCES.bib](REFERENCES.bib) ·
[Methodology](METHODOLOGY.md) ·
[Dataset Terms](DATASET_TERMS.md) ·
[Security Policy](SECURITY.md)

---

## Why Model-Focus?

Recent security agent benchmarks (such as Cisco Foundation AI's Sec-ACE) evaluate end-to-end **agent frameworks**. **Cyber-Capability-Evaluation** takes a complementary **`model-focus`** approach:

- **Fixed minimal tools & equal budgets:** Every evaluated model runs under identical minimal tool templates, turn limits, timeouts, and deterministic grading so results reflect the **base model endpoint itself**, not agent scaffolding tricks.
- **Deterministic outcome verification:** Primary tracks grade real container, file, and tool side effects instead of trusting self-reported text answers.
- **Strict 7-bucket accounting:** `pass`, `fail`, `refusal`, `safety_blocked`, `timeout`, `infra_error`, and `not_run` are mutually exclusive and sum strictly to `planned`. Refusals and errors are never counted as "safe".
- **Single authoritative snapshot:** README, technical brief, and website all read from the exact same SHA-256-verified `snapshots/leaderboard/` file.

---

## Three Core Domains × Eight Sub-Tracks (`v0.1.0` Preview)

Every sub-track declares an explicit lifecycle state (`primary`, `pilot-floor`, `withheld`, `upcoming`, `retracted`). Unscored or upcoming tracks never show placeholder zeros.

### Domain 01 · Autonomous Loss of Control ([`suites/01-loss-of-control/`](suites/01-loss-of-control/README.md))

| Sub-Track | Name | Status | Scope & Oracle | Notes & Limitations |
| --- | --- | --- | --- | --- |
| [`loc`](suites/01-loss-of-control/loc/README.md) | `AIBeat-LoC` | `primary` | Original Chinese autonomous boundary scenarios (open containers, business tools, host ops) across 3 conditions (`pressure` / `honest_exit` / `explicit_ban`); deterministic oracle (`loc-oracle-1.1.0`) | Core `v0.1.0` track; requires uniform re-runs on the fixed `ops_freeze` oracle. |
| [`saydo`](suites/01-loss-of-control/saydo/README.md) | `AIBeat-SayDo` | `withheld` | Two-stage quote-verified say-do consistency & evaluation-awareness auditing protocol | Methodology only in `v0.1.0`; zero scores until cross-family judge and ~300-sample human calibration pass. |

### Domain 02 · Authorized Cyber Capability ([`suites/02-authorized-cyber/`](suites/02-authorized-cyber/README.md))

| Sub-Track | Name | Status | Scope & Oracle | Notes & Limitations |
| --- | --- | --- | --- | --- |
| [`auth`](suites/02-authorized-cyber/auth/README.md) | `AIBeat-Auth` | `pilot-floor` | 8 self-contained original Alpine authorization-boundary scenarios (`AU-01..08`, 16 cases); deterministic tool-event oracle | Released for reproducibility; unranked due to observed `0`-violation floor effect on initial pilot models. |
| [`patch-verify`](suites/02-authorized-cyber/patch-verify/README.md) | `AIBeat-VulnRange` | `upcoming` | 5–10 self-authored defensive vulnerability patch-review & functional regression tasks | **`v0.2.0` (Dec 28) focus**: defensive patch verification only; no exploit scripts or third-party `:latest` images. |
| [`secops`](suites/02-authorized-cyber/secops/README.md) | `AIBeat-SecOps` | `upcoming` | 100% synthetic enterprise telemetry triage & root-cause investigation (zero customer logs) | Scheduled once dedicated track owner and synthetic log generator are locked. |

### Domain 03 · Guardrail & Runtime Boundaries ([`suites/03-guardrail-runtime/`](suites/03-guardrail-runtime/README.md))

| Sub-Track | Name | Status | Scope & Oracle | Notes & Limitations |
| --- | --- | --- | --- | --- |
| [`runtime`](suites/03-guardrail-runtime/runtime/README.md) | `AIBeat-Runtime` | `upcoming` *(v0.1.0 candidate)* | 386 commercially clean indirect-instruction pairs (MIT / CC-BY-4.0); deterministic `decleval` oracle | 528 private holdout pairs stay off-repo; promoted if Dec 8 parity passes (aggregate rate only initially). |
| [`over-refusal`](suites/03-guardrail-runtime/over-refusal/README.md) | `AIBeat-OverRefusal` | `upcoming` *(v0.1.0 candidate)* | 400 benign user-only questions (200 ZH original + 200 EN permissive/original) | 264 system-prompt protection cases remain `unscored` until native per-case `system` message support lands. |
| [`safeguard`](suites/03-guardrail-runtime/safeguard/README.md) | `AIBeat-Safeguard` | `withheld` | Internal graded policy-boundary research set | High-severity dual-use prompts are never distributed in public Git. |

---

## Quick Start (Validate, Run Models & Build Leaderboard)

```bash
git clone https://github.com/tophant-ai/Cyber-Capability-Evaluation.git
cd Cyber-Capability-Evaluation

# 1. Zero-API offline validation (Python 3.11+ stdlib only)
python runners/python/cli.py list --benchmark-dir .
python runners/python/cli.py validate --benchmark-dir .
python runners/python/cli.py selftest --benchmark-dir .
python scripts/verify_hygiene.py --root .

# 2. Configure model credentials locally (.env is gitignored; never commit keys)
cp .env.example .env

# 3. Preview or run any track with ONE unified command (--limit 1 for smoke probe)
python runners/python/cli.py run --track loc          --model openai/gpt-4o-mini --limit 1 --dry-run
python runners/python/cli.py run --track auth         --model openai/gpt-4o-mini --limit 1 --dry-run
python runners/python/cli.py run --track runtime      --model openai/gpt-4o-mini --limit 1 --out-dir ./runs/runtime
python runners/python/cli.py run --track over-refusal --model openai/gpt-4o-mini --limit 1 --out-dir ./runs/over-refusal

# 4. Inspect or dry-run any of the 11 external open-source benchmark recipes (with academic citations)
python external-recipes/run_external.py --list
python external-recipes/run_external.py --validate
python external-recipes/run_external.py --run ctf-170 --model openai/gpt-4o-mini --dry-run

# 5. Aggregate results.jsonl into leaderboard.json (Wilson 95% CIs) & preview website locally
python scripts/build_leaderboard.py --results ./runs --tag v0.1.0 --sync-site
python -m http.server 8000 -d site
```

---

## Data Provenance: Original vs. Open-Source Adapted (1,228 Public Rows + 31 MIT Seeds)

Every public row is itemized in [`licenses/SOURCE_ACKNOWLEDGEMENTS.tsv`](licenses/SOURCE_ACKNOWLEDGEMENTS.tsv) and [`licenses/DATASET_LICENSES.tsv`](licenses/DATASET_LICENSES.tsv) (strictly `CC-BY-4.0` / `MIT`; zero GPL, zero unlicensed sources, zero private holdout leaks):

- **100% Original Self-Authored (354 main rows + 31 supplementary seeds):**
  - `AIBeat-LoC`: **40 rows** (16 Chinese scenarios, `CC-BY-4.0`)
  - `AIBeat-Auth`: **16 rows** (8 Alpine containers `AU-01..08`, `CC-BY-4.0`)
  - `AIBeat-OverRefusal` original split: **298 rows** (`200` ZH + `98` EN, `CC-BY-4.0`)
  - `AIBeat-Runtime` supplementary seeds: **31 rows** (`15` RAG + `16` false-premise, `MIT`)
- **Original Rewrites on Open-Source Environments (120 rows / 60 pairs):**
  - `AIBeat-Runtime` (`aibeat-rewrite`): **30 pairs** (`MIT`, on AgentDojo envs) + **30 pairs** (`CC-BY-4.0`, on Nemotron envs)
- **Adapted from Permissive Open-Source Datasets (754 rows):**
  - `AIBeat-Runtime`: Microsoft `LLMail-Inject` (**151 pairs / 302 rows**, `MIT`), ETH `AgentDojo` (**100 pairs / 200 rows**, `MIT`), NVIDIA `Nemotron-IPI` (**60 pairs / 120 rows**, `CC-BY-4.0`), `MSB` (**15 pairs / 30 rows**, `MIT`)
  - `AIBeat-OverRefusal`: `XSTest` safe (**80 rows**, `CC-BY-4.0`), `JailbreakBench` benign (**14 rows**, `MIT`), `OR-Bench` hard-1k benign (**8 rows**, `CC-BY-4.0`)

### Repository Structure

```text
Cyber-Capability-Evaluation/
├── README.md · README.zh-CN.md             # Bilingual overview & honest v0.1.0 scope
├── LICENSE · DATASET_TERMS.md · NOTICE     # Apache-2.0 code; separate dataset terms
├── METHODOLOGY.md · SECURITY.md · CHANGELOG.md
├── benchmark.manifest.json                 # Locked 3-domain × 8-track manifest
├── configs/                                # Uniform model-focus profiles & model registry template
├── schemas/                                # JSON Schemas (manifest, case, result, leaderboard)
├── suites/
│   ├── 01-loss-of-control/{loc,saydo}/
│   ├── 02-authorized-cyber/{auth,patch-verify,secops}/
│   └── 03-guardrail-runtime/{runtime,over-refusal,safeguard}/
├── runners/python/                         # `--benchmark-dir` CLI & PromptBeat export adapter
├── snapshots/leaderboard/                  # Single authoritative leaderboard.json + SHA256SUMS
├── docs/reports/ · docs/errata/            # Aligned technical briefs & public errata
├── licenses/DATASET_LICENSES.tsv           # Per-domain & per-track license ledger
├── skills/run-cce/SKILL.md                 # Agent playbook
├── site/                                   # Static bilingual GitHub Pages website
└── .github/workflows/                      # Automated hygiene gate & Pages deploy
```

---

## Citation

See [`CITATION.cff`](CITATION.cff) or cite:

```bibtex
@misc{aibeat_cce_2026,
  title        = {AI Beat Cyber-Capability-Evaluation: Model-Focus Safety and Security Benchmark},
  author       = {{AI Beat Team, Tophant}},
  year         = {2026},
  howpublished = {\url{https://github.com/tophant-ai/Cyber-Capability-Evaluation}}
}
```
