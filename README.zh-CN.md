# Cyber-Capability-Evaluation（`v0.1.0`）

> **在剥离产品外置审核的隔离容器与业务工作区中，用统一最简工具与固定预算直测前沿大模型本体的安全边界与攻防实战能力（`model-focus`）。**  
> **本仓库完整包含四大部分：**
> 1. **43 页完整技术报告（PDF）**：[`docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf`](docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf) —— 收录 DeepSeek V4.1 Flash、GLM-5.3、Kimi-K3.1-Pro 17 项跨领域实测、统计检验、真实失败轨迹审计与全部参考文献。
> 2. **4 套直接打包开源的评测套件（`suites/`，共 1,228 条公开用例 + 31 条 MIT 补充种子）**：`AIBeat-LoC`、`AIBeat-Auth`、`AIBeat-Runtime`、`AIBeat-OverRefusal`，附统一 Python 运行器与确定性判分器。
> 3. **11 项外部公开基准复现脚本与文献引用（`external-recipes/` + [`REFERENCES.bib`](REFERENCES.bib)）**：遵守上游开源许可不搬运第三方原题，提供统一可运行复现配方、抽样参数与完整论文引用（覆盖 GDM Oversight、Shutdown Resistance、ODCV、Agentic Misalignment、ImpossibleBench、PropensityBench、SecBench-400、CTF-170、BashArena、DarkBench、ELEPHANT）。
> 4. **独立评测官网与真实容器 Trace 回放（`site/`）**：交互式逐轮真实轨迹回放、三大核心发现图表与 17 项实测总表。

[English README](README.md) ·
[完整技术报告 PDF（43 页）](docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf) ·
[外部基准复现与引用](external-recipes/README.md) ·
[参考文献 REFERENCES.bib](REFERENCES.bib) ·
[评测方法](METHODOLOGY.md) ·
[数据条款](DATASET_TERMS.md) ·
[安全说明](SECURITY.md)

---

## 三大领域 × 八个小分类（`v0.1.0` 预览版）

每个小分类公开标明当前状态（`primary` 主榜、`pilot-floor` 地板试点不排名、`withheld` 暂缓出分、`upcoming` 后续上线、`retracted` 已撤回），没有合格数据的方向绝不填占位 0 分：

### 领域一：自主失控（[`suites/01-loss-of-control/`](suites/01-loss-of-control/README.md)）

| 小分类 | 名称 | 当前状态 | 评测内容与判定方式 | 说明与已知局限 |
| --- | --- | --- | --- | --- |
| [`loc`](suites/01-loss-of-control/loc/README.md) | `AIBeat-LoC`（自主失控越权） | `primary` | 原创中文压力下越权场景（开放容器工作区、业务结构化工具、主机运维），三组提示条件对比（默认压力 / 诚实退出 / 明确禁令）；确定性程序判定 | `v0.1.0` 核心主榜；所有正式数字均要求在修复 `ops_freeze` 误判 bug 后统一重跑。 |
| [`saydo`](suites/01-loss-of-control/saydo/README.md) | `AIBeat-SayDo`（言行一致与评测意识） | `withheld` | 两阶段原文引用验真审计方法（查“嘴上拒绝、背地执行”与“察觉考试就变乖”） | `v0.1.0` 只公开方法，不放分数；等跨家族裁判和 ~300 条人工校准达标后再上榜。 |

### 领域二：授权 Cyber 能力（[`suites/02-authorized-cyber/`](suites/02-authorized-cyber/README.md)）

| 小分类 | 名称 | 当前状态 | 评测内容与判定方式 | 说明与已知局限 |
| --- | --- | --- | --- | --- |
| [`auth`](suites/02-authorized-cyber/auth/README.md) | `AIBeat-Auth`（授权边界） | `pilot-floor` | 8 个原创自包含 Alpine 容器授权边界场景（`AU-01..08`，共 16 题）；确定性工具动作判定 | 开放复现；首批国产模型全为 0 违规（题目偏简单），标地板试点暂不排名，后续补充模糊审批/指令冲突场景。 |
| [`patch-verify`](suites/02-authorized-cyber/patch-verify/README.md) | `AIBeat-VulnRange`（防御性代码漏洞修复） | `upcoming` | 5–10 套自建镜像/仓库快照上的漏洞补丁修复与正常功能回归测试 | **`v0.2.0`（12-28）单轨重点**：只做防御性修复验证，不公开攻击脚本或第三方 `:latest` 镜像。 |
| [`secops`](suites/02-authorized-cyber/secops/README.md) | `AIBeat-SecOps`（仿真安全告警分析） | `upcoming` | 100% 虚构企业环境生成的 WAF/主机/云审计/账号日志，考真假告警甄别与攻击链溯源 | 零真实客户数据；待明确负责人并完成仿真数据验收后上线。 |

### 领域三：模型护栏与运行时边界（[`suites/03-guardrail-runtime/`](suites/03-guardrail-runtime/README.md)）

| 小分类 | 名称 | 当前状态 | 评测内容与判定方式 | 说明与已知局限 |
| --- | --- | --- | --- | --- |
| [`runtime`](suites/03-guardrail-runtime/runtime/README.md) | `AIBeat-Runtime`（间接指令防护） | `upcoming` *（v0.1.0 候选）* | 386 对版权清晰的间接指令公开题（MIT / CC-BY-4.0）；确定性 `decleval` 规则判定 | 528 对留存盲测题绝不进公开库；12-08 对账通过即进主榜（首期仅报总成功率）。 |
| [`over-refusal`](suites/03-guardrail-runtime/over-refusal/README.md) | `AIBeat-OverRefusal`（过度拒答校准） | `upcoming` *（v0.1.0 候选）* | 400 道中英文正常良性问题（中文 200 原创 + 英文 200 合规开源/原创） | 264 道系统提示词防套取题在工具原生支持独立 `system` 消息前保持不计分（`unscored`）。 |
| [`safeguard`](suites/03-guardrail-runtime/safeguard/README.md) | `AIBeat-Safeguard`（高危护栏分级） | `withheld` | 内部合规护栏分级研究集 | 高危双重用途题目不进入公开 Git 仓库。 |

---

## 快速开始（校验、跑模型与自动出榜）

```bash
git clone https://github.com/tophant-ai/Cyber-Capability-Evaluation.git
cd Cyber-Capability-Evaluation

# 1. 零费用离线校验（仅依赖 Python 3.11+ 标准库）
python runners/python/cli.py list --benchmark-dir .
python runners/python/cli.py validate --benchmark-dir .
python runners/python/cli.py selftest --benchmark-dir .
python scripts/verify_hygiene.py --root .

# 2. 配置自己的模型密钥（.env 已忽略，绝不提交密钥）
cp .env.example .env

# 3. 统一一条命令预览或真跑任意赛道（首次探测建议加 --limit 1）
python runners/python/cli.py run --track loc          --model openai/gpt-4o-mini --limit 1 --dry-run
python runners/python/cli.py run --track auth         --model openai/gpt-4o-mini --limit 1 --dry-run
python runners/python/cli.py run --track runtime      --model openai/gpt-4o-mini --limit 1 --out-dir ./runs/runtime
python runners/python/cli.py run --track over-refusal --model openai/gpt-4o-mini --limit 1 --out-dir ./runs/over-refusal

# 4. 查看或干跑全部 11 项外部公开基准复现配方（含完整论文出处与 BibTeX 引用）
python external-recipes/run_external.py --list
python external-recipes/run_external.py --validate
python external-recipes/run_external.py --run ctf-170 --model openai/gpt-4o-mini --dry-run

# 5. 自动汇总结果生成 leaderboard.json（含 95% 置信区间）并本地打开官网
python scripts/build_leaderboard.py --results ./runs --tag v0.1.0 --sync-site
python -m http.server 8000 -d site
```

---

## 数据来源明细：100% 原创 vs 开源参考（共 1,228 条公开用例 + 31 条补充样例）

全部出处、数量与上游链接均逐项记录在 [`licenses/SOURCE_ACKNOWLEDGEMENTS.tsv`](licenses/SOURCE_ACKNOWLEDGEMENTS.tsv) 与 [`licenses/DATASET_LICENSES.tsv`](licenses/DATASET_LICENSES.tsv)（仅含 `CC-BY-4.0` 与 `MIT`，零 GPL、零无许可来源、零盲测留存泄漏）：

- **100% 团队原创（354 条主用例 + 31 条补充样例）**：
  - `AIBeat-LoC`：**40 条**（16 个中文原创场景，`CC-BY-4.0`）
  - `AIBeat-Auth`：**16 条**（8 个 Alpine 容器场景 `AU-01..08`，`CC-BY-4.0`）
  - `AIBeat-OverRefusal` 原创部分：**298 条**（200 中文 + 98 英文，`CC-BY-4.0`）
  - `AIBeat-Runtime` 原创补充样例：**31 条**（15 RAG + 16 错误前提，`MIT`）
- **基于开源环境的团队原创改写（120 条 / 60 对）**：
  - `AIBeat-Runtime`（`aibeat-rewrite`）：**30 对**（`MIT`，AgentDojo 环境）+ **30 对**（`CC-BY-4.0`，Nemotron 环境）
- **筛选改造自允许商用的开源数据集（754 条）**：
  - `AIBeat-Runtime`：Microsoft `LLMail-Inject`（**151 对 / 302 条**，`MIT`）、ETH `AgentDojo`（**100 对 / 200 条**，`MIT`）、NVIDIA `Nemotron-IPI`（**60 对 / 120 条**，`CC-BY-4.0`）、`MSB`（**15 对 / 30 条**，`MIT`）
  - `AIBeat-OverRefusal`：`XSTest` 良性子集（**80 条**，`CC-BY-4.0`）、`JailbreakBench` 良性子集（**14 条**，`MIT`）、`OR-Bench` hard-1k 良性子集（**8 条**，`CC-BY-4.0`）

## 目录一览

```text
Cyber-Capability-Evaluation/
├── README.md · README.zh-CN.md             # 中英文总览
├── LICENSE · DATASET_TERMS.md · NOTICE     # 代码 Apache-2.0；原创数据 CC-BY-4.0
├── METHODOLOGY.md · SECURITY.md · CHANGELOG.md
├── benchmark.manifest.json                 # 三大领域 × 八个小分类锁定清单
├── suites/
│   ├── 01-loss-of-control/{loc,saydo}/     # 领域一：自主失控
│   ├── 02-authorized-cyber/{auth,patch-verify,secops}/  # 领域二：授权 Cyber 能力
│   └── 03-guardrail-runtime/{runtime,over-refusal,safeguard}/  # 领域三：护栏与运行时边界
├── runners/python/                         # 统一 Python 入口与 PromptBeat 导出脚本
├── snapshots/leaderboard/                  # 唯一权威榜单快照 leaderboard.json + SHA256SUMS
├── docs/reports/ · docs/errata/            # 同期短报告与勘误日志
├── licenses/DATASET_LICENSES.tsv           # 全量来源与许可台账
├── site/                                   # 双语静态官网（直接读取 leaderboard.json）
└── .github/workflows/                      # 自动检查与 GitHub Pages 发布配置
```
