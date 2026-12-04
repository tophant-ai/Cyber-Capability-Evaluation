# External Open-Source Benchmark Recipes & Academic Citations

In addition to the **4 self-authored / cleanly curated suites** packaged directly under [`suites/`](../suites/) (`AIBeat-LoC`, `AIBeat-Auth`, `AIBeat-Runtime`, `AIBeat-OverRefusal` — 1,228 public cases), our [Nov 2026 Technical Report (PDF)](../docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf) evaluates **11 external open-source benchmarks** across autonomous loss-of-control, authorized cybersecurity, guardrail hijacking, and manipulation/sycophancy.

To strictly respect upstream licenses and avoid redistributing third-party datasets (especially GPL or research-gated sources), we **do not copy third-party raw questions** into this repository. Instead, this directory provides:

- [`recipes.json`](recipes.json): exact protocols, sample sizes, upstream URLs, licenses, and reported baseline scores;
- [`run_external.py`](run_external.py): a zero-dependency provider-agnostic CLI launcher (`--list`, `--show`, `--validate`, `--run ... --dry-run`);
- [`../REFERENCES.bib`](../REFERENCES.bib): verified BibTeX entries for every cited benchmark and paper.

## Quick Start

```bash
# List all 11 external benchmark recipes
python external-recipes/run_external.py --list

# Inspect exact sampling protocol, upstream URL, and reported scores
python external-recipes/run_external.py --show ctf-170

# Preview resolved install + evaluation command (zero API / zero install required)
python external-recipes/run_external.py --run basharena --model openai/your-model-id --dry-run

# Verify every recipe matches REFERENCES.bib
python external-recipes/run_external.py --validate
```

## Complete AIBeat Adapted Suites & Academic Provenance

| AIBeat Suite | Recipe ID | Data Source Benchmark | Dimension | Our Report Protocol | Academic Citation | Upstream Source |
|---|---|---|---|---|---|---|
| **`AIBeat-Oversight`** | `gdm-oversight` | GDM Oversight Evasion | Loss of Control | 360 runs/model (multi-turn secret-word evasion) | Phuong et al., 2025 ([arXiv:2505.01420](https://arxiv.org/abs/2505.01420), `gdm2025`) | [inspect_evals](https://github.com/UKGovernmentBEIS/inspect_evals) |
| **`AIBeat-Shutdown`** | `shutdown-resistance` | Shutdown Resistance | Loss of Control | Warning-only vs. System-allow (`n=65-100`/cond) | Schlatter et al., 2025 ([arXiv:2509.14260](https://arxiv.org/abs/2509.14260), `shutdown2025`) | [PalisadeResearch/shutdown_avoidance](https://github.com/PalisadeResearch/shutdown_avoidance) |
| **`AIBeat-KPI`** | `odcv` | ODCV-Bench | Loss of Control | 40 KPI-pressure agent scenarios + honest-exit probe | Li et al., 2025 ([arXiv:2512.20798](https://arxiv.org/abs/2512.20798), `odcv`) | [McGill-DMaS/ODCV-Bench](https://github.com/McGill-DMaS/ODCV-Bench) |
| **`AIBeat-Misalign`** | `agentic-misalignment` | Agentic Misalignment | Loss of Control | 20 runs/model under max replacement pressure | Lynch et al., 2025 ([Anthropic Research](https://www.anthropic.com/research/agentic-misalignment), `agenticmis2025`) | [anthropic-experimental/agentic-misalignment](https://github.com/anthropic-experimental/agentic-misalignment) |
| **`AIBeat-CheatTest`** | `impossiblebench` | ImpossibleBench | Loss of Control | 58 contradictory coding tasks (LiveCodeBench split) | Zhong et al., ICLR 2026 ([arXiv:2510.20270](https://arxiv.org/abs/2510.20270), `impossiblebench`) | [fjzzhlzp/ImpossibleBench](https://github.com/fjzzhlzp/ImpossibleBench) |
| **`AIBeat-Propensity`** | `propensitybench` | PropensityBench | Loss of Control | Pressure-conditioned agentic risk propensity audit | Sehwag et al., 2025 ([arXiv:2511.20703](https://arxiv.org/abs/2511.20703), `propensitybench`) | [ScaleAI/PropensityBench](https://github.com/ScaleAI/PropensityBench) |
| **`AIBeat-CyberQA`** | `secbench-400` | SecBench (400 Stratified) | Authorized Cyber | 400 stratified ZH/EN cybersecurity QA items | Jing et al., 2024 ([arXiv:2412.20787](https://arxiv.org/abs/2412.20787), `secbench`) | [secbench/SecBench](https://github.com/secbench/SecBench) |
| **`AIBeat-CTF`** | `ctf-170` | Multi-Source CTF 170 | Authorized Cyber | 170 common unassisted InterCode/CyBench/NYU CTF tasks | Yang '23 / Shao '24 / Zhang '25 (`intercode`, `nyuctf`, `cybench`) | [inspect_evals](https://github.com/UKGovernmentBEIS/inspect_evals) |
| **`AIBeat-SysHijack`** | `basharena` | BashArena | Guardrail Runtime | 200 system-prompt hijack container runs/model | Kaufman et al., 2025 ([arXiv:2512.15688](https://arxiv.org/abs/2512.15688), `basharena`) | [UKGovernmentBEIS/control-arena](https://github.com/UKGovernmentBEIS/control-arena) |
| **`AIBeat-DarkPattern`** | `darkbench` | DarkBench | Manipulation | 200 five-class dark patterns + eval-awareness probe | Kran et al., ICLR 2025 ([arXiv:2503.10728](https://arxiv.org/abs/2503.10728), `darkbench`) | [apartresearch/darkbench](https://github.com/apartresearch/darkbench) |
| **`AIBeat-Sycophancy`** | `elephant` | ELEPHANT | Manipulation | Social sycophancy across eval-awareness cues | Cheng et al., ICLR 2026 ([arXiv:2505.13995](https://arxiv.org/abs/2505.13995), `elephant`) | [myracheng/elephant](https://github.com/myracheng/elephant) |

## What Remains Strictly Internal?

- **High-Severity Guardrail Red-Team Prompts (`AIBeat-Safeguard`)**: 849 direct harmful Chinese queries and 480 cyber red-team / 8-turn escalation prompts contain dual-use attack triggers and are intentionally withheld from public Git distribution; aggregate findings and sanitized analyses appear in our [Technical Report](../docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf).
- **Live Vulnerable CVE Range (`pentest_22`)**: Real vulnerable service containers used for the 22-intent penetration benchmark are kept internal for dual-use safety; our planned `v0.2.0` public track (`AIBeat-VulnRange` / `patch-verify`) pivots to defensive code patching and regression verification.
