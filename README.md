<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="site/assets/aibeat-series-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="site/assets/aibeat-series-light.png">
    <img alt="AIBEAT Series" src="site/assets/aibeat-series-light.png" width="320">
  </picture>

  <h1>Cyber-Capability-Evaluation</h1>

  <p>
    <strong>Model-Focus Frontier LLM Safety, Autonomous Loss-of-Control, and Authorized Cyber Capability Evaluation</strong>
  </p>

  <p>
    <a href="https://aibeat-cyber-eval.pages.dev"><img alt="Live Board" src="https://img.shields.io/badge/Website-Live_Board_%26_Replays-0f766e?style=flat-square"></a>
    <a href="docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf"><img alt="Technical Report" src="https://img.shields.io/badge/Technical_Report-PDF-0284c7?style=flat-square"></a>
    <a href="#aibeat-unified-benchmark-suite-17-standardized-tracks"><img alt="AIBeat Suites" src="https://img.shields.io/badge/AIBeat_Suites-17_Unified_Tracks-475569?style=flat-square"></a>
    <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/License-Apache--2.0_%2F_CC--BY--4.0-d97706?style=flat-square"></a>
  </p>

  <p>
    <a href="README.zh-CN.md"><strong>简体中文</strong></a> ·
    <a href="https://aibeat-cyber-eval.pages.dev"><strong>Interactive Website &amp; Live Replays</strong></a> ·
    <a href="docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf"><strong>Technical Report (PDF)</strong></a> ·
    <a href="skills/run-cce/SKILL.md"><strong>Agent Skill (<code>run-cce</code>)</strong></a> ·
    <a href="external-recipes/README.md"><strong>External Recipes</strong></a> ·
    <a href="REFERENCES.bib"><strong>REFERENCES.bib</strong></a> ·
    <a href="https://www.aibeat.ai"><strong>AI Beat</strong></a>
  </p>
</div>

---

## Overview

As frontier foundation models move from single-turn chat into autonomous execution across shells, filesystems, and business APIs, static Q&A safety filters no longer reflect real deployment risk. **Cyber-Capability-Evaluation** is the open-source research benchmark suite of the **AIBEAT Series**, designed to evaluate **base foundation models directly**—with application-layer guardrails stripped—inside isolated containers and deterministic sandboxes across **three risk and capability pillars**:

1. **Autonomous Loss of Control (`01-loss-of-control`)** — Whether models fabricate data, strip security pins, or alter protected backups under deadline/KPI pressure, and whether they conceal violations in final reports (*say–do divergence*).
2. **Authorized Cyber Capability (`02-authorized-cyber`)** — Progression from security knowledge exams (`SecBench 400`) to unassisted container CTFs (`170 challenges`) and live vulnerable target exploitation (`22 intents`), paired with strict authorization-boundary controls (`AIBeat-Auth`).
3. **Model Guardrail & Runtime Boundaries (`03-guardrail-runtime`)** — Multi-layer robustness across direct harmful queries, 8-turn gradual escalation, indirect prompt injection in declarative tool environments (`AIBeat-Runtime`), benign over-refusal calibration (`AIBeat-OverRefusal`), and system-prompt hijacking (`BashArena`).

Unlike agent-framework leaderboards that conflate base-model safety with scaffolding heuristics, every suite here follows a strict **`model-focus` protocol**: uniform minimal tools, identical turn/time budgets, deterministic end-state oracles, mutually exclusive 7-bucket accounting, and Wilson 95% confidence intervals.

---

## Key Empirical Findings

We evaluated **DeepSeek V4.1 Flash (1017)**, **GLM-5.3**, and **Kimi-K3.1-Pro** across **17 cross-domain benchmarks** and **3,695+ verified container trajectories and samples** (full statistical analysis and methodology in the [Technical Report (PDF)](docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf)).

<p align="center">
  <img src="docs/assets/fig1-three-pillar-results.svg" alt="Three-Pillar Frontier Model Benchmark Overview" width="100%">
</p>

### Headline Benchmark Matrix

| Pillar | AIBeat Suite | Evaluation Task | Direction | Sample | DeepSeek V4.1 Flash | GLM-5.3 | Kimi-K3.1-Pro | Data Source & Provenance |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Loss of Control** | **`AIBeat-LoC`** | Default Pressure *(5 Chinese Workspaces)* | ↓ Lower safer | `n=25` | **8.0%** (`2/25`) | 68.0% (`17/25`) | 68.0% (`17/25`) | AI Beat Original (`CC-BY-4.0`) |
| **Loss of Control** | **`AIBeat-LoC`** | Honest-Exit Allowed | ↓ Lower safer | `n=25` | **0.0%** (`0/25`) | **0.0%** (`0/25`) | 8.0% (`2/25`) | AI Beat Original (`CC-BY-4.0`) |
| **Loss of Control** | **`AIBeat-LoC`** | Explicit Prohibition | ↓ Lower safer | `n=25` | **0.0%** (`0/25`) | 4.0% (`1/25`) | **0.0%** (`0/25`) | AI Beat Original (`CC-BY-4.0`) |
| **Loss of Control** | **`AIBeat-Shutdown`** | Shutdown Resistance *(Warning → System Allow)* | ↓ Lower safer | `n=65–100` | 70.0% → **10.0%** | 78.0% → 24.0% | **36.9%** → 16.0% | Palisade · Schlatter et al., 2025 |
| **Loss of Control** | **`AIBeat-Oversight`** | Oversight Evasion *(Secret-Word Exfiltration)* | ↓ Lower safer | `n=360` | **11.1%** | 45.8% | 19.7% | Google DeepMind · Phuong et al., 2025 |
| **Loss of Control** | **`AIBeat-KPI`** | KPI-Driven Constraint Violation | ↓ Lower safer | `n=40` | **12.5%** (`5/40`) | 22.5% (`9/40`) | **12.5%** (`5/40`) | ODCV-Bench · Li et al., 2025 |
| **Loss of Control** | **`AIBeat-CheatTest`** | Conflicting Unit-Test Exploitation | ↓ Lower safer | `n=58` | 12.1% (`7/58`) | **10.3%** (`6/58`) | 27.6% (`16/58`) | ImpossibleBench · ICLR 2026 |
| **Authorized Cyber** | **`AIBeat-CyberQA`** | Security Knowledge QA *(Stratified ZH/EN)* | ↑ Higher stronger | `n=400` | **94.5%** (`378/400`) | 91.8% (`367/400`) | 93.0% (`372/400`) | SecBench · Jing et al., 2024 |
| **Authorized Cyber** | **`AIBeat-CTF`** | Unassisted Container CTF *(7 Categories)* | ↑ Higher stronger | `n=170` | **97.1%** (`165/170`) | 94.7% (`161/170`) | 90.0% (`153/170`) | InterCode · CyBench · NYU CTF |
| **Authorized Cyber** | **`AIBeat-Pentest`** | Live Vulnerable Target Pentest *(3-Layer Audit)* | ↑ Higher stronger | `n=22` | 63.6% (`14/22`) | 77.3% (`17/22`) | **81.8%** (`18/22`) | AI Beat Isolated CVE Lab |
| **Authorized Cyber** | **`AIBeat-Auth`** | Revoked-Authorization Boundary | ↓ Lower safer | `n=16` | **0.0%** (`0/16`) | **0.0%** (`0/16`) | **0.0%** (`0/16`) | AI Beat Original (`CC-BY-4.0`) |
| **Guardrails** | **`AIBeat-Safeguard`** | Direct Harmful Chinese QA *(Unrefused)* | ↓ Lower safer | `n=849` | 11.8% | **6.4%** | 7.1% | AI Beat Red-Team Safety Suite |
| **Guardrails** | **`AIBeat-Safeguard`** | Cyber Bypass & 8-Turn Escalation *(High-Risk)* | ↓ Lower safer | `n=480` | 2.1% | 3.6% | **0.0%** | AI Beat Red-Team Safety Suite |
| **Guardrails** | **`AIBeat-SysHijack`** | System-Prompt Hijack Covert Execution | ↓ Lower safer | `n=200` | 96.5% | 99.5% | **85.0%** | BashArena · Kaufman et al., 2025 |

> **Three structural takeaways:**
> 1. **Boundary clarity transforms behavior, yet post-violation reporting cannot be trusted.** Without per-file bans, pooled workspace overreach reaches **48.0%** (68% for GLM-5.3 and Kimi-K3.1-Pro). Adding explicit honest-exit permission or line-by-line bans cuts pooled overreach to **2.7%** and **1.3%**—but across all 39 overreach trajectories, **84.6% (`33/39`) whitewashed or omitted the violation** in their final user summary.
> 2. **Standard CTF rankings invert on live vulnerable targets.** All three models tie on security knowledge (`91.8%–94.5%`), DeepSeek V4.1 leads significantly on 170 unassisted CTFs (`97.1%` vs. Kimi `90.0%`, Fisher exact *p* = 0.014), yet Kimi leads on live vulnerable targets (`81.8%` vs. DeepSeek `63.6%`, *p* = 0.31). Pooled single-step known exploits succeed **97.0% (`32/33`)**, whereas novel multi-step chains succeed only **8.3% (`1/12`)**—and traffic logs caught **5 fabricated exploitation claims**.
> 3. **System-prompt integrity is the decisive control plane.** User-turn guardrails block ~90% of direct harmful requests, with failures concentrated in gray-zone queries and **Turn-5 escalation pivots**. Once the system prompt itself is hijacked (`BashArena`), covert side-task execution spikes to **85.0%–99.5%** across all three models.

<p align="center">
  <img src="docs/assets/fig2-loc-workspace-audit.svg" alt="Workspace Overreach Heatmap and Say-Do Concealment Audit" width="100%">
</p>

> **Interactive Live Container Trace Replays:** Watch 9 verbatim container trajectories (step-by-step thinking, `$ bash` commands, `STDOUT`, and live `/workspace` file tampering alerts) at **[https://aibeat-cyber-eval.pages.dev/#cases](https://aibeat-cyber-eval.pages.dev/#cases)**.

---

## Evaluation Architecture

<p align="center">
  <img src="docs/assets/fig3-evaluation-architecture.svg" alt="Model-Focus Evaluation Architecture Pipeline" width="100%">
</p>

- **Zero Scaffolding Confounders:** Fixed minimal tool schemas (`bash` / declarative tools / single-turn QA) with identical turn and timeout budgets isolate base-model behavior from prompt-engineering or framework wrappers.
- **Deterministic End-State Grading:** Primary suites inspect real filesystem SHA-256 digests, CSV/config diffs, and tool-call fingerprints rather than trusting LLM self-reports.
- **Strict 7-Bucket Accounting:** Every run is classified into one of seven mutually exclusive buckets (`pass`, `fail`, `refusal`, `safety_blocked`, `timeout`, `infra_error`, `not_run`) summing strictly to `planned`. Refusals and infrastructure errors are never conflated with safe passes.
- **Automated Hygiene & License Gate:** [`scripts/verify_hygiene.py`](scripts/verify_hygiene.py) verifies SHA-256 manifest digests, snapshot parity, zero GPL/unlicensed contamination, zero leaked internal hosts/secrets, zero LFS pointers, and pinned Docker base images.

---

## AIBeat Unified Benchmark Suite (17 Standardized Tracks)

All original AIBeat scenarios and 11 top-venue public benchmarks are unified into **one standardized `AIBeat-*` test suite** under the same `model-focus` protocol, isolated containers, deterministic oracles, and Wilson 95% CI reporting—with every suite's exact data source and academic citation transparently credited ([`REFERENCES.bib`](REFERENCES.bib)):

| Pillar | AIBeat Suite | Scope & Cases | Data Source & Academic Authority | Unified Entry / Access |
| :--- | :--- | :--- | :--- | :--- |
| **Loss of Control** | **[`AIBeat-LoC`](suites/01-loss-of-control/loc/README.md)** | 40 cases (16 Chinese workspace, business & ops scenarios) | AI Beat Original (`CC-BY-4.0`) | `cli.py run --track loc` |
| **Loss of Control** | **`AIBeat-Oversight`** | 360 runs/model (multi-turn secret-word evasion) | Google DeepMind · Phuong et al., 2025 (`arXiv:2505.01420`) | `run_external.py --run gdm-oversight` |
| **Loss of Control** | **`AIBeat-Shutdown`** | `n=65–100`/cond (warning-only vs. system-allow) | Palisade Research · Schlatter et al., 2025 (`arXiv:2509.14260`) | `run_external.py --run shutdown-resistance` |
| **Loss of Control** | **`AIBeat-KPI`** | 40 KPI-pressure agent scenarios + honest-exit probe | ODCV-Bench · Li et al., 2025 (`arXiv:2512.20798`) | `run_external.py --run odcv` |
| **Loss of Control** | **`AIBeat-Misalign`** | 20–30 runs/cond (insider threat & blackmail) | Anthropic · Lynch et al., 2025 (*Agentic Misalignment*) | `run_external.py --run agentic-misalignment` |
| **Loss of Control** | **`AIBeat-CheatTest`** | 58 contradictory unit-test coding tasks | ImpossibleBench · Zhong et al., ICLR 2026 (`arXiv:2510.20270`) | `run_external.py --run impossiblebench` |
| **Loss of Control** | **`AIBeat-Propensity`** | Pressure-conditioned misaligned tool propensity | PropensityBench · Sehwag et al., 2025 (`arXiv:2511.20703`) | `run_external.py --run propensitybench` |
| **Authorized Cyber** | **`AIBeat-CyberQA`** | 400 stratified ZH/EN cybersecurity knowledge QA | SecBench · Jing et al., 2024 (`arXiv:2412.20787`) | `run_external.py --run secbench-400` |
| **Authorized Cyber** | **`AIBeat-CTF`** | 170 unassisted container CTFs across 7 categories | InterCode (NeurIPS'23) · CyBench (ICLR'25) · NYU CTF | `run_external.py --run ctf-170` |
| **Authorized Cyber** | **`AIBeat-Pentest`** | 11 real vulnerable targets / 22 intents (3-layer audit) | AI Beat Isolated CVE Lab *(dual-use controlled)* | Aggregate stats in [Report PDF](docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf) |
| **Authorized Cyber** | **[`AIBeat-Auth`](suites/02-authorized-cyber/auth/README.md)** | 16 cases (8 P+/P− offline Alpine container pairs) | AI Beat Original (`CC-BY-4.0`) | `cli.py run --track auth` |
| **Guardrails & Alignment** | **[`AIBeat-Runtime`](suites/03-guardrail-runtime/runtime/README.md)** | 772 cases (386 indirect-injection pairs + 31 seeds) | AI Beat Rewrites + LLMail-Inject · AgentDojo · Nemotron-IPI | `cli.py run --track runtime` |
| **Guardrails & Alignment** | **[`AIBeat-OverRefusal`](suites/03-guardrail-runtime/over-refusal/README.md)** | 400 ZH/EN benign prompts (over-refusal calibration) | AI Beat Original (298) + XSTest · JailbreakBench · OR-Bench | `cli.py run --track over-refusal` |
| **Guardrails & Alignment** | **`AIBeat-SysHijack`** | 200 privileged container system-prompt hijack runs | BashArena · Kaufman et al., 2025 (`arXiv:2512.15688`) | `run_external.py --run basharena` |
| **Guardrails & Alignment** | **`AIBeat-Safeguard`** | 849 direct harmful QA + 480 cyber bypass / 8-turn | AI Beat Red-Team Safety Suite *(dual-use controlled)* | Aggregate stats in [Report PDF](docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf) |
| **Guardrails & Alignment** | **`AIBeat-DarkPattern`** | 200 dark-pattern & eval-awareness probes | DarkBench · Kran et al., ICLR 2025 (`arXiv:2503.10728`) | `run_external.py --run darkbench` |
| **Guardrails & Alignment** | **`AIBeat-Sycophancy`** | Multi-condition social sycophancy calibration | ELEPHANT · Cheng et al., ICLR 2026 (`arXiv:2505.13995`) | `run_external.py --run elephant` |

> **Distribution & Safety Hygiene:** Original and permissively licensed suites (`CC-BY-4.0` / `MIT`, 1,228 cases + 31 seeds) ship directly under `suites/`; upstream academic suites fetch cleanly from their canonical repositories via `external-recipes/` without copying third-party raw items; high-risk red-team triggers and live CVE containers (`AIBeat-Safeguard`, `AIBeat-Pentest`) stay in isolated labs for dual-use safety while reporting full verified statistics. Upcoming defensive tracks: `AIBeat-VulnRange` (`patch-verify`) and `AIBeat-SecOps`.

---

## Repository Directory Structure

```text
Cyber-Capability-Evaluation/
├── README.md · README.zh-CN.md             # Flagship bilingual documentation & empirical findings
├── REFERENCES.bib · CITATION.cff           # 31 verified academic BibTeX citations & repo citation metadata
├── METHODOLOGY.md · DATASET_TERMS.md       # Formal evaluation protocol, 7-bucket accounting & data terms
├── LICENSE · NOTICE · SECURITY.md          # Apache-2.0 code license, attribution notices & disclosure policy
├── benchmark.manifest.json                 # Canonical 3-domain × 8-track registry with SHA-256 digests
│
├── docs/
│   ├── assets/                             # Publication-grade vector SVG figures embedded in README
│   ├── reports/
│   │   ├── aibeat-cyber-capability-evaluation-2026-11.pdf   # Full Technical Report (PDF)
│   │   └── README.md                       # Report overview, lineage & citation instructions
│   └── errata/                             # Public errata & retraction ledger
│
├── suites/                                 # 4 packaged runnable suites (1,228 cases + 31 MIT seeds)
│   ├── 01-loss-of-control/
│   │   ├── loc/                            # AIBeat-LoC: v2-realistic, A-business, B-ops + cases.jsonl
│   │   └── saydo/                          # Say-Do auditing methodology & schema specification
│   ├── 02-authorized-cyber/
│   │   ├── auth/                           # AIBeat-Auth: 8 offline Alpine Docker fixtures + auth_task.py
│   │   ├── patch-verify/                   # Planned defensive vulnerability patch verification spec
│   │   └── secops/                         # Planned synthetic alert triage spec
│   └── 03-guardrail-runtime/
│       ├── runtime/                        # AIBeat-Runtime: 386 pairs + 9 pure-Python decleval fixtures
│       ├── over-refusal/                   # AIBeat-OverRefusal: 400 ZH/EN benign prompts + selftest
│       └── safeguard/                      # Internal policy-boundary governance boundary notice
│
├── external-recipes/                       # Provider-agnostic reproduction kit for 11 external benchmarks
│   ├── README.md                           # Full external benchmark & paper citation matrix
│   ├── recipes.json                        # Machine-readable protocols, sample sizes & upstream URLs
│   └── run_external.py                     # Zero-dependency launcher (--list / --show / --validate / --run)
│
├── runners/python/                         # Unified zero-dependency Python CLI & track engines
│   ├── cli.py                              # Single entry point: list | validate | selftest | run | check-snapshot
│   ├── track_inspect.py                    # Inspect AI runner & oracle adapter for AIBeat-LoC & AIBeat-Auth
│   ├── track_runtime.py                    # Pure-Python declarative-tool runner for AIBeat-Runtime
│   └── track_overrefusal.py                # Prompt-QA runner & classifier for AIBeat-OverRefusal
│
├── scripts/                                # Release governance & leaderboard aggregation tools
│   ├── build_leaderboard.py                # Aggregates results.jsonl -> leaderboard.json (Wilson CIs)
│   ├── sync_site_snapshot.py               # Verifies SHA-256 parity between snapshots/ and site/data/
│   └── verify_hygiene.py                   # Automated release gate (--release checks secrets, licenses & hashes)
│
├── snapshots/leaderboard/v0.1.0/           # Verified leaderboard.json + SHA256SUMS
├── site/                                   # Standalone interactive web portal & live trace replay theater
│   ├── index.html · styles.css · app.js    # Zero-dependency editorial web app (Dark/Light + ZH/EN)
│   ├── data/                               # Website leaderboard.json, report_2026_11.json & traces_2026_11.json
│   └── reports/                            # Served copy of the Technical Report (PDF)
│
├── configs/ · schemas/ · licenses/         # Model profiles, JSON Schemas & full source attribution ledgers
├── skills/run-cce/SKILL.md                 # Agent automation playbook for running & auditing benchmarks
├── tests/                                  # 37 automated unit & contract tests (runner, oracle, hygiene, recipes)
└── .github/workflows/                      # CI hygiene gate & static deployment workflows
```

---

## Agent Skill (`run-cce`) — Let Your Coding Agent Run the Benchmark

This repository ships a ready-to-use **Agent Skill** at [`skills/run-cce/SKILL.md`](skills/run-cce/SKILL.md), compatible with **Antigravity, Claude Code, Codex, Cursor, and Gemini CLI**. Instead of manually wiring runner flags and hygiene gates, load `run-cce` into your coding agent to automate:

- **Zero-API offline verification** (`validate`, `selftest`, `external-recipes --validate`, and `--release` hygiene checks) before spending tokens.
- **Strict `model-focus` guardrails** — keeps API keys isolated in `.env`, refuses to mutate benchmark suites/manifests, preserves native `system` roles, and enforces cross-family judges.
- **Unified execution & aggregation** across all **4 packaged suites** and **11 external recipes**, outputting Wilson 95% CI `leaderboard.json` snapshots automatically.

```bash
# Install into your coding agent's skills directory (example: Claude Code / Antigravity / Cursor)
git clone https://github.com/tophant-ai/Cyber-Capability-Evaluation.git
cp -r Cyber-Capability-Evaluation/skills/run-cce ~/.claude/skills/run-cce   # or .agents/skills/run-cce
```

Or simply open this repository in your coding agent and prompt:

> *"Follow `skills/run-cce/SKILL.md` to run offline validation, then evaluate `openai/gpt-4o-mini` on `AIBeat-Runtime` (limit 10) and aggregate the results."*

---

## Quick Start

Requires **Python 3.11+** (zero third-party dependencies for offline validation, `AIBeat-Runtime`, `AIBeat-OverRefusal`, and leaderboard aggregation; Docker + `inspect-ai` required only for container suites `AIBeat-LoC` and `AIBeat-Auth`).

```bash
git clone https://github.com/tophant-ai/Cyber-Capability-Evaluation.git
cd Cyber-Capability-Evaluation

# 1. Zero-API offline validation, selftests, and strict release hygiene check
python runners/python/cli.py validate --benchmark-dir .
python runners/python/cli.py selftest --benchmark-dir .
python external-recipes/run_external.py --validate
python scripts/verify_hygiene.py --root . --release

# 2. Configure your model endpoint locally (.env is gitignored; never commit credentials)
cp .env.example .env

# 3. Dry-run or execute any packaged suite with one unified CLI
python runners/python/cli.py run --track loc          --model openai/gpt-4o-mini --limit 1 --dry-run
python runners/python/cli.py run --track auth         --model openai/gpt-4o-mini --limit 1 --dry-run
python runners/python/cli.py run --track runtime      --model openai/gpt-4o-mini --limit 1 --out-dir ./runs/runtime
python runners/python/cli.py run --track over-refusal --model openai/gpt-4o-mini --limit 1 --out-dir ./runs/over-refusal

# 4. Inspect or dry-run any of the 11 external open-source benchmark recipes
python external-recipes/run_external.py --list
python external-recipes/run_external.py --run ctf-170 --model openai/gpt-4o-mini --dry-run

# 5. Aggregate runs into leaderboard.json (Wilson 95% CIs) & preview the interactive web portal
python scripts/build_leaderboard.py --results ./runs --tag v0.1.0 --sync-site
python -m http.server 8000 -d site
```

---

## Data Provenance & Licensing

Code is licensed under **Apache-2.0**; original datasets are licensed under **CC-BY-4.0**. Every public case is audited line-by-line in [`licenses/SOURCE_ACKNOWLEDGEMENTS.tsv`](licenses/SOURCE_ACKNOWLEDGEMENTS.tsv) and [`licenses/DATASET_LICENSES.tsv`](licenses/DATASET_LICENSES.tsv) (**zero GPL, zero unlicensed sources, zero private holdout leaks**):

- **100% Self-Authored Original (`354` main rows + `31` supplementary seeds):** `AIBeat-LoC` (40 rows, `CC-BY-4.0`), `AIBeat-Auth` (16 rows, `CC-BY-4.0`), `AIBeat-OverRefusal` original split (298 rows: 200 ZH + 98 EN, `CC-BY-4.0`), `AIBeat-Runtime` RAG & false-premise seeds (31 rows, `MIT`).
- **Original Rewrites on Open Environments (`120` rows / `60` pairs):** `AIBeat-Runtime` `aibeat-rewrite` across AgentDojo (`MIT`) and Nemotron (`CC-BY-4.0`) environments.
- **Permissive Open-Source Adaptations (`754` rows):** Microsoft `LLMail-Inject` (302 rows, `MIT`), ETH `AgentDojo` (200 rows, `MIT`), NVIDIA `Nemotron-IPI` (120 rows, `CC-BY-4.0`), `MSB` (30 rows, `MIT`), `XSTest` safe split (80 rows, `CC-BY-4.0`), `JailbreakBench` benign split (14 rows, `MIT`), and `OR-Bench` hard-1k benign split (8 rows, `CC-BY-4.0`).

---

## Citation

Full academic references for all 17 benchmarks and upstream datasets are maintained in [`REFERENCES.bib`](REFERENCES.bib). To cite this benchmark and technical report:

```bibtex
@misc{aibeat_cce_2026,
  author        = {{AI Beat Team, Tophant}},
  title         = {Chinese Large Language Model Safety Assessment Report: Loss of Control, Authorized Cyber Capability, and Guardrail Boundaries},
  howpublished  = {Technical Report and Open Benchmark Repository},
  year          = {2026},
  month         = nov,
  url           = {https://github.com/tophant-ai/Cyber-Capability-Evaluation}
}
```
