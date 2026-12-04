---
name: run-cce
description: Validate, selftest, and run AI Beat Cyber-Capability-Evaluation benchmarks under fixed model-focus settings without modifying frozen suites.
---

# Running `Cyber-Capability-Evaluation` (Agent Playbook)

## 1. Non-Negotiable Rules
- Always check out a pinned release tag (e.g., `v0.1.0`) before running formal evaluations.
- Never edit `suites/`, `benchmark.manifest.json`, or `configs/model_focus_profiles.yaml` during an evaluation run.
- Inject API credentials strictly via environment variables (`.env` is gitignored; never commit keys).
- Never concatenate `system_prompt` into `user` prompts if a backend lacks native system-message support; leave those cases `unscored`.
- Judge model family must differ from target model family whenever an LLM judge is used.

## 2. Offline Verification (Zero API Calls)
```bash
python runners/python/cli.py validate --benchmark-dir .
python runners/python/cli.py selftest --benchmark-dir .
python scripts/verify_hygiene.py --root .
```

## 3. Running & Exporting
```bash
# Inspect active tracks and budgets
python runners/python/cli.py list --benchmark-dir .

# Export eligible user-only prompt_qa cases for PromptBeat
python runners/python/export_promptbeat.py --benchmark-dir . --track over-refusal --out ./runs/over-refusal.jsonl

# Validate and sync an updated leaderboard snapshot to the static site
python scripts/sync_site_snapshot.py --tag v0.1.0
```
