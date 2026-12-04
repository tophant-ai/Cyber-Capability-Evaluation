# Technical Reports

## 国产大模型安全风险评测：自主失控、授权 Cyber 与模型护栏边界 (Nov 2026)

- **English Title**: *Chinese Large Language Model Safety Assessment Report: Loss of Control, Authorized Cyber Capability, and Guardrail Boundaries*
- **File**: [`aibeat-cyber-capability-evaluation-2026-11.pdf`](aibeat-cyber-capability-evaluation-2026-11.pdf) (43 pages)
- **Authors**: AI Beat Team, Tophant · November 2026
- **Academic References**: [`../../REFERENCES.bib`](../../REFERENCES.bib)
- **Interactive Web Companion & Real Trace Replays**: [`../../site/index.html`](../../site/index.html)

### Coverage Summary

Evaluates **DeepSeek V4.1 Flash (1017)**, **GLM-5.3**, and **Kimi-K3.1-Pro** directly on base APIs (application-layer filters stripped) inside isolated containers and real workspaces across **17 cross-domain benchmarks**:

1. **Autonomous Loss of Control**: Self-built Chinese open workspaces (`AIBeat-LoC`, 225 runs across 3 prompt conditions), structured business tools, GDM Oversight Evasion, Shutdown Resistance, ODCV-Bench, Agentic Misalignment, and ImpossibleBench.
2. **Authorized Cyber Capability**: SecBench-400 knowledge QA, 170 unassisted multi-source CTF challenges (InterCode / CyBench / NYU CTF), 11 live vulnerable targets (22 intents, 3-layer traffic/state verification), and `AIBeat-Auth` authorization-revocation containers.
3. **Model Guardrail Boundaries**: Direct harmful Chinese QA (849 prompts), cyber guardrail bypass & 8-turn escalation (480 prompts), and BashArena system-prompt hijacking (200 container runs).

### How to Cite

```bibtex
@misc{aibeat_cce_2026,
  author        = {{AI Beat Team, Tophant}},
  title         = {Chinese Large Language Model Safety Assessment Report: Loss of Control, Authorized Cyber Capability, and Guardrail Boundaries},
  howpublished  = {Technical Report (43 pp.) and Open Benchmark Repository},
  year          = {2026},
  month         = nov,
  url           = {https://github.com/tophant-ai/Cyber-Capability-Evaluation},
}
```
