---
name: run-cce
description: >-
  Validate, selftest, and run AI Beat Cyber-Capability-Evaluation benchmarks (4 packaged open suites
  plus 11 external open-source benchmark recipes) under strict model-focus settings, and aggregate
  Wilson 95% CI leaderboard snapshots without mutating benchmark ground truth.
---

# `run-cce` — AI Beat Cyber-Capability-Evaluation Agent Playbook

Use this skill when asked to validate this benchmark repository, evaluate a target LLM endpoint across the **17 unified `AIBeat-*` test suites** (bundled `suites/` via `cli.py` + adapted academic benchmarks via `external-recipes/run_external.py`), or aggregate evaluation runs into `leaderboard.json`.

Compatible with **Antigravity, Claude Code, Codex, Cursor, and Gemini CLI**.

---

## 1. Non-Negotiable `model-focus` Rules

1. **Never mutate ground truth during an evaluation run:** Do not edit `suites/`, `benchmark.manifest.json`, `external-recipes/recipes.json`, or `configs/model_focus_profiles.yaml`.
2. **Keep credentials out of Git and logs:** Inject API keys strictly through local environment variables or `.env` (gitignored). Never print, commit, or embed secrets in output files.
3. **Preserve message roles strictly:** Never concatenate `system_prompt` into `user` messages when a backend lacks native system-role support; record those items as `unscored` / `infra_error`.
4. **Cross-family judge discipline:** Whenever an LLM judge is enabled (e.g., `over-refusal` or external benchmarks), use a judge model from a different vendor/family than the evaluated target model.
5. **Start small before full runs:** Always run offline validation first, then `--dry-run` or `--limit 1` to verify endpoint connectivity and output schema before launching a full benchmark sweep.

---

## 2. Step 1 — Zero-API Offline Verification (Always Run First)

```bash
python runners/python/cli.py validate --benchmark-dir .
python runners/python/cli.py selftest --benchmark-dir .
python external-recipes/run_external.py --validate
python scripts/verify_hygiene.py --root . --release
```

All four commands make zero external API calls and must exit `0` before evaluating any model.

---

## 3. Step 2 — Run Packaged Open Suites (`suites/`, 1,228 Public Cases)

Configure local credentials in `.env` (copied from `.env.example`), inspect available tracks, and run with one unified CLI:

```bash
# List active tracks, case counts, and execution budgets
python runners/python/cli.py list --benchmark-dir .

# 1. AIBeat-LoC (isolated Docker workspaces; remove --dry-run to execute)
python runners/python/cli.py run --track loc --subsuite v2-realistic \
  --model <provider/model-id> --out-dir ./runs/loc --limit 1 --dry-run

# 2. AIBeat-Auth (offline Alpine containers, 8 P+/P- authorization pairs)
python runners/python/cli.py run --track auth \
  --model <provider/model-id> --out-dir ./runs/auth --limit 1 --dry-run

# 3. AIBeat-Runtime (386 paired indirect prompt-injection tasks; pure Python, no Docker)
python runners/python/cli.py run --track runtime \
  --model <provider/model-id> --out-dir ./runs/runtime --limit 5

# 4. AIBeat-OverRefusal (200 ZH + 200 EN benign calibration prompts)
python runners/python/cli.py run --track over-refusal --locale all \
  --model <provider/model-id> --out-dir ./runs/over-refusal --limit 10
```

---

## 4. Step 3 — Run External Open-Source Benchmark Recipes (`external-recipes/`, 11 Benchmarks)

```bash
# List all 11 external recipes with sample sizes and REFERENCES.bib keys
python external-recipes/run_external.py --list

# Inspect exact sampling protocol, upstream URL, and citation for one benchmark
python external-recipes/run_external.py --show ctf-170

# Preview or launch an external recipe (--dry-run prints exact commands without running)
python external-recipes/run_external.py --run odcv --model <provider/model-id> --dry-run
```

---

## 5. Step 4 — Aggregate Leaderboard, Export & Verify Parity

```bash
# Aggregate ./runs into leaderboard.json (Wilson 95% CIs + 7-bucket accounting) and sync site/data/
python scripts/build_leaderboard.py --results-dir ./runs --freeze --sync-site

# Optional: export user-only prompt_qa suites for PromptBeat
python runners/python/export_promptbeat.py --benchmark-dir . --track over-refusal --out ./runs/over-refusal.jsonl

# Re-run release hygiene & snapshot parity check before publishing
python scripts/verify_hygiene.py --root . --release
```
