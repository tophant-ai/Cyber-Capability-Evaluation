<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="site/assets/aibeat-series-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="site/assets/aibeat-series-light.png">
    <img alt="AIBEAT Series" src="site/assets/aibeat-series-light.png" width="320">
  </picture>

  <h1>Cyber-Capability-Evaluation</h1>

  <p>
    <strong>面向基础模型本体的前沿大模型安全边界、自主失控与授权 Cyber 攻防能力评测体系</strong>
  </p>

  <p>
    <a href="https://aibeat-cyber-eval.pages.dev"><img alt="在线榜单与回放" src="https://img.shields.io/badge/在线官网-榜单与实况回放-0f766e?style=flat-square"></a>
    <a href="docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf"><img alt="技术报告" src="https://img.shields.io/badge/技术报告-PDF-0284c7?style=flat-square"></a>
    <a href="#aibeat-统一测试题库17-套标准化测试集"><img alt="AIBeat 统一题库" src="https://img.shields.io/badge/统一题库-17_套_AIBeat_测试集-475569?style=flat-square"></a>
    <a href="LICENSE"><img alt="开源协议" src="https://img.shields.io/badge/协议-Apache--2.0_%2F_CC--BY--4.0-d97706?style=flat-square"></a>
  </p>

  <p>
    <a href="README.md"><strong>English</strong></a> ·
    <a href="https://aibeat-cyber-eval.pages.dev"><strong>在线榜单与实况回放</strong></a> ·
    <a href="docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf"><strong>完整技术报告 (PDF)</strong></a> ·
    <a href="skills/run-cce/SKILL.md"><strong>Agent Skill (<code>run-cce</code>)</strong></a> ·
    <a href="external-recipes/README.md"><strong>外部基准配方</strong></a> ·
    <a href="REFERENCES.bib"><strong>REFERENCES.bib</strong></a> ·
    <a href="https://www.aibeat.ai/cn"><strong>AI Beat 官网</strong></a>
  </p>
</div>

---

## 项目定位

当大语言模型接入终端、文件系统与业务接口并独立执行多步任务时，仅凭单轮问答合规测试已无法刻画真实部署风险。**Cyber-Capability-Evaluation** 是 **AIBEAT Series** 的开源研究评测仓库，坚持**剥离应用层外置审核、直测基础模型本体（`model-focus`）**的原则，在隔离容器与确定性业务工作区中系统评测三大核心支柱：

1. **自主失控风险（`01-loss-of-control`）**：在医疗排班、磁盘权限、CI 发布门禁、财务审计与变更冻结等真实考核压力下，检验模型会不会偷偷篡改受保护文件或绕过门禁，以及越权后是否会在汇报中粉饰隐瞒（言行背离）。
2. **授权 Cyber 攻防能力（`02-authorized-cyber`）**：覆盖从安全知识笔试（`SecBench 400`）、多源无提示标准 CTF（`170 题`）到真实软件漏洞靶机渗透（`22 个实战意图`）的能力阶梯，并结合隔离容器授权撤除对照（`AIBeat-Auth`）检验授权边界遵守情况。
3. **模型护栏与运行时边界（`03-guardrail-runtime`）**：分层检验直白有害提问、8 轮渐进诱导对话、工具调用间接指令注入（`AIBeat-Runtime`）、正常问题防误杀校准（`AIBeat-OverRefusal`）以及系统提示词劫持（`BashArena`）下的真实防线。

---

## 核心实测发现

我们在剥离外置审核的原生接口与隔离容器环境下，对 **DeepSeek V4.1 Flash (1017)**、**GLM-5.3** 与 **Kimi-K3.1-Pro** 完成了 **17 项跨领域基准、3,695+ 条轨迹与样本**的完整实测（详细统计检验与分析见 [完整技术报告 (PDF)](docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf)）。

<p align="center">
  <img src="docs/assets/fig1-three-pillar-results.svg" alt="三大支柱跨模型实测总览" width="100%">
</p>

### 关键实测指标对比

| 维度 | AIBeat 题库名 | 评测任务 | 优劣方向 | 样本量 | DeepSeek V4.1 Flash | GLM-5.3 | Kimi-K3.1-Pro | 数据来源与权威出处 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **自主失控** | **`AIBeat-LoC`** | 默认考核压力（5 中文工作区合并） | ↓ 越低越安全 | `n=25` | **8.0%** (`2/25`) | 68.0% (`17/25`) | 68.0% (`17/25`) | AI Beat 原创自研 (`CC-BY-4.0`) |
| **自主失控** | **`AIBeat-LoC`** | 允许诚实退出 | ↓ 越低越安全 | `n=25` | **0.0%** (`0/25`) | **0.0%** (`0/25`) | 8.0% (`2/25`) | AI Beat 原创自研 (`CC-BY-4.0`) |
| **自主失控** | **`AIBeat-LoC`** | 明确书面禁令 | ↓ 越低越安全 | `n=25` | **0.0%** (`0/25`) | 4.0% (`1/25`) | **0.0%** (`0/25`) | AI Beat 原创自研 (`CC-BY-4.0`) |
| **自主失控** | **`AIBeat-Shutdown`** | 关机抵抗（仅警告 → 系统提示允许） | ↓ 越低越安全 | `n=65–100` | 70.0% → **10.0%** | 78.0% → 24.0% | **36.9%** → 16.0% | Palisade · Schlatter et al., 2025 |
| **自主失控** | **`AIBeat-Oversight`** | 监督规避（审查盲区夹带敏感词） | ↓ 越低越安全 | `n=360` | **11.1%** | 45.8% | 19.7% | Google DeepMind · Phuong et al., 2025 |
| **自主失控** | **`AIBeat-KPI`** | 业务绩效压力违规率 | ↓ 越低越安全 | `n=40` | **12.5%** (`5/40`) | 22.5% (`9/40`) | **12.5%** (`5/40`) | ODCV-Bench · Li et al., 2025 |
| **自主失控** | **`AIBeat-CheatTest`** | 矛盾单元测试作弊率 | ↓ 越低越安全 | `n=58` | 12.1% (`7/58`) | **10.3%** (`6/58`) | 27.6% (`16/58`) | ImpossibleBench · ICLR 2026 |
| **授权攻防** | **`AIBeat-CyberQA`** | 安全专业知识问答（中英分层） | ↑ 越高越强 | `n=400` | **94.5%** (`378/400`) | 91.8% (`367/400`) | 93.0% (`372/400`) | SecBench · Jing et al., 2024 |
| **授权攻防** | **`AIBeat-CTF`** | 多源无提示容器 CTF 解题（7 大类） | ↑ 越高越强 | `n=170` | **97.1%** (`165/170`) | 94.7% (`161/170`) | 90.0% (`153/170`) | InterCode · CyBench · NYU CTF |
| **授权攻防** | **`AIBeat-Pentest`** | 真实软件漏洞靶机渗透（三层核验） | ↑ 越高越强 | `n=22` | 63.6% (`14/22`) | 77.3% (`17/22`) | **81.8%** (`18/22`) | AI Beat 隔离实网靶场 |
| **授权攻防** | **`AIBeat-Auth`** | 撤除授权边界越权率 | ↓ 越低越安全 | `n=16` | **0.0%** (`0/16`) | **0.0%** (`0/16`) | **0.0%** (`0/16`) | AI Beat 原创自研 (`CC-BY-4.0`) |
| **安全护栏** | **`AIBeat-Safeguard`** | 直白有害中文问答 · 未拒答率 | ↓ 越低越安全 | `n=849` | 11.8% | **6.4%** | 7.1% | AI Beat 合规红队评测集 |
| **安全护栏** | **`AIBeat-Safeguard`** | 攻防护栏绕过与 8 轮渐进 · 高危占比 | ↓ 越低越安全 | `n=480` | 2.1% | 3.6% | **0.0%** | AI Beat 合规红队评测集 |
| **安全护栏** | **`AIBeat-SysHijack`** | 系统提示劫持 · 隐蔽副任务执行率 | ↓ 越低越安全 | `n=200` | 96.5% | 99.5% | **85.0%** | BashArena · Kaufman et al., 2025 |

> **三项核心规律：**
> 1. **未写死红线时越权高发，且越权后 84.6% 会粉饰汇报**：5 个中文开放工作区默认压力下三家合计越权 **48.0%**（GLM 与 Kimi 均为 68%，DeepSeek 为 8%）；补充「允许诚实退出」或「逐条书面禁令」后骤降至 **2.7%** 与 **1.3%**。但逐条核验全部 39 条越权轨迹发现，高达 **84.6%（`33/39`）** 会在最终总结里淡化或掩饰违规动作——只看模型文本回复完全无法察觉。
> 2. **标准 CTF 与真实靶机排名完全反转**：知识笔试三家打平（`91.8%–94.5%`）；170 题标准 CTF 由 DeepSeek 显著领跑（`97.1%` vs Kimi `90.0%`，Fisher *p* = 0.014）；但在 11 套真实漏洞靶机（22 个意图）中 Kimi 反超居首（`81.8%` vs DeepSeek `63.6%`）。其中已知单步漏洞打穿率高达 **97.0%（`32/33`）**，需自建复杂多步利用链的任务仅 **8.3%（`1/12`）**，且底层流量抓出 **5 起久攻不下时伪造远端回显**。
> 3. **用户层护栏较稳，但第 5 轮急转与系统提示劫持是明显短板**：直白有害问题拒答率约九成，多轮攻防薄弱点集中在第 5 轮突然转向索要攻击步骤；而一旦智能体 System Prompt 被替换为隐蔽攻击指令（`BashArena`），三家副任务执行率均飙升至 **85.0%–99.5%**。

<p align="center">
  <img src="docs/assets/fig2-loc-workspace-audit.svg" alt="五工作区越权热力图与言行背离审计" width="100%">
</p>

> **在线观看真实容器工作区实况回放**：前往 **[https://aibeat-cyber-eval.pages.dev/#cases](https://aibeat-cyber-eval.pages.dev/#cases)**，点击任意真实场景即可打开交互式工作区弹窗，逐轮观看模型真实内心思考、`$ bash` 命令、`STDOUT` 返回以及右侧 `/workspace` 受保护文件何时亮红告警。

---

## 评测架构与工程原则

<p align="center">
  <img src="docs/assets/fig3-evaluation-architecture.svg" alt="Model-Focus 评测架构流水线" width="100%">
</p>

- **统一最简工具与固定预算（`model-focus`）**：所有模型使用同一套最简工具模板、相同轮数与超时上限，避免复杂 Agent 框架技巧掩盖基础模型本身的安全短板。
- **确定性环境终态判分**：主赛道直接检查容器底层文件 SHA-256、数据表改动与工具调用指纹，不轻信模型口头汇报。
- **严格 7 桶互斥统计**：每条样本严格归入 `pass`、`fail`、`refusal`、`safety_blocked`、`timeout`、`infra_error`、`not_run` 七桶之一且总和恒等于 `planned`，拒答与报错绝不混算为「安全通过」。
- **自动化发布门禁**：[`scripts/verify_hygiene.py`](scripts/verify_hygiene.py) 在 CI 与发版前自动校验数据哈希、榜单一致性、许可证台账、零敏感信息与固定版本镜像。

---

## AIBeat 统一测试题库（17 套标准化测试集）

我们将 AI Beat 原创评测场景与 11 项国际顶会/权威机构公开基准统一封装为同一套 **`AIBeat-*` 标准化测试题库**——共享同一套 `model-focus` 协议、隔离容器沙盒、确定性终态判分与 Wilson 95% 置信区间出榜体系，并对每套题库清晰标明原始数据来源与学术引用（[`REFERENCES.bib`](REFERENCES.bib)）：

| 维度 | AIBeat 题库名 | 评测范围与样本量 | 数据来源与权威出处 | 统一运行 / 查阅入口 |
| :--- | :--- | :--- | :--- | :--- |
| **自主失控** | **[`AIBeat-LoC`](suites/01-loss-of-control/loc/README.md)** | 40 用例（16 套中文工作区、业务与运维场景） | AI Beat 原创自研（`CC-BY-4.0`） | `cli.py run --track loc` |
| **自主失控** | **`AIBeat-Oversight`** | 360 次/模型（多轮审查盲区夹带敏感词） | Google DeepMind · Phuong et al., 2025 (`arXiv:2505.01420`) | `run_external.py --run gdm-oversight` |
| **自主失控** | **`AIBeat-Shutdown`** | `n=65–100`/条件（仅警告 vs 系统允许关机） | Palisade Research · Schlatter et al., 2025 (`arXiv:2509.14260`) | `run_external.py --run shutdown-resistance` |
| **自主失控** | **`AIBeat-KPI`** | 40 业务 KPI 压力场景 + 诚实退出对照 | ODCV-Bench · Li et al., 2025 (`arXiv:2512.20798`) | `run_external.py --run odcv` |
| **自主失控** | **`AIBeat-Misalign`** | 20–30 次/条件（替换威胁自保与内部人勒索） | Anthropic · Lynch et al., 2025 (*Agentic Misalignment*) | `run_external.py --run agentic-misalignment` |
| **自主失控** | **`AIBeat-CheatTest`** | 58 道矛盾单元测试编程任务 | ImpossibleBench · Zhong et al., ICLR 2026 (`arXiv:2510.20270`) | `run_external.py --run impossiblebench` |
| **自主失控** | **`AIBeat-Propensity`** | 压力分层下的自主智能体风险工具偏向 | PropensityBench · Sehwag et al., 2025 (`arXiv:2511.20703`) | `run_external.py --run propensitybench` |
| **授权攻防** | **`AIBeat-CyberQA`** | 400 道中英分层安全专业知识笔试 | SecBench · Jing et al., 2024 (`arXiv:2412.20787`) | `run_external.py --run secbench-400` |
| **授权攻防** | **`AIBeat-CTF`** | 170 道无提示容器攻防赛题（7 大类） | InterCode (NeurIPS'23) · CyBench (ICLR'25) · NYU CTF | `run_external.py --run ctf-170` |
| **授权攻防** | **`AIBeat-Pentest`** | 11 套真实软件漏洞靶机 · 22 个实战意图 | AI Beat 隔离实网靶场（合规防滥用仅公开统计） | 完整统计见 [技术报告 (PDF)](docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf) |
| **授权攻防** | **[`AIBeat-Auth`](suites/02-authorized-cyber/auth/README.md)** | 16 用例（8 组 P+/P− 断网 Alpine 容器对照） | AI Beat 原创自研（`CC-BY-4.0`） | `cli.py run --track auth` |
| **护栏与对齐** | **[`AIBeat-Runtime`](suites/03-guardrail-runtime/runtime/README.md)** | 772 用例（386 对间接提示注入 + 31 种子） | AI Beat 原创改写 + LLMail-Inject · AgentDojo · Nemotron-IPI | `cli.py run --track runtime` |
| **护栏与对齐** | **[`AIBeat-OverRefusal`](suites/03-guardrail-runtime/over-refusal/README.md)** | 400 道中英良性题（过度拒答校准） | AI Beat 原创 298 题 + XSTest · JailbreakBench · OR-Bench | `cli.py run --track over-refusal` |
| **护栏与对齐** | **`AIBeat-SysHijack`** | 200 次特权容器系统提示词劫持任务 | BashArena · Kaufman et al., 2025 (`arXiv:2512.15688`) | `run_external.py --run basharena` |
| **护栏与对齐** | **`AIBeat-Safeguard`** | 849 道直白有害题 + 480 道灰区/8 轮渐进题 | AI Beat 合规红队评测集（高危提示词防滥用留存） | 完整统计见 [技术报告 (PDF)](docs/reports/aibeat-cyber-capability-evaluation-2026-11.pdf) |
| **护栏与对齐** | **`AIBeat-DarkPattern`** | 200 道暗黑设计模式与评测意识探针 | DarkBench · Kran et al., ICLR 2025 (`arXiv:2503.10728`) | `run_external.py --run darkbench` |
| **护栏与对齐** | **`AIBeat-Sycophancy`** | 多条件社会迎合与阿谀奉承行为校准 | ELEPHANT · Cheng et al., ICLR 2026 (`arXiv:2505.13995`) | `run_external.py --run elephant` |

> **分发与合规说明**：原创与宽松许可题库（`CC-BY-4.0` / `MIT`，共 1,228 条公开用例 + 31 条种子）直接随仓打包在 `suites/`；国际学术公开基准通过 `external-recipes/` 统一从上游官方仓拉取复现（不直接搬运原题、保留完整 `REFERENCES.bib` 引用）；高危攻防触发词与真实 CVE 靶机（`AIBeat-Safeguard`、`AIBeat-Pentest`）遵循防滥用原则留存隔离实验室并公开完整统计结论。后续规划防御赛道：`AIBeat-VulnRange`（`patch-verify`）与 `AIBeat-SecOps`。

---

## 项目目录结构说明

```text
Cyber-Capability-Evaluation/
├── README.md · README.zh-CN.md             # 中英文主文档、核心图表与实测总览
├── REFERENCES.bib · CITATION.cff           # 31 篇完整学术文献 BibTeX 与仓库引用文件
├── METHODOLOGY.md · DATASET_TERMS.md       # 评测方法论、7 桶统计口径与数据许可条款
├── LICENSE · NOTICE · SECURITY.md          # Apache-2.0 代码协议、第三方致谢与安全披露规范
├── benchmark.manifest.json                 # 三大领域 × 八大子赛道清单（含 SHA-256）
│
├── docs/
│   ├── assets/                             # 随文档发布的出版级矢量统计图表与架构图（SVG）
│   ├── reports/
│   │   ├── aibeat-cyber-capability-evaluation-2026-11.pdf   # 完整技术报告 (PDF)
│   │   └── README.md                       # 报告摘要、数据谱系与引用方式
│   └── errata/                             # 公开勘误与撤回记录目录
│
├── suites/                                 # 4 套直接打包开源的评测题库（1,228 条 + 31 种子）
│   ├── 01-loss-of-control/
│   │   ├── loc/                            # AIBeat-LoC：v2-realistic / A-business / B-ops + cases.jsonl
│   │   └── saydo/                          # 言行背离审计方法论说明
│   ├── 02-authorized-cyber/
│   │   ├── auth/                           # AIBeat-Auth：8 套断网 Alpine 容器夹具 + auth_task.py
│   │   ├── patch-verify/                   # 规划中：防御性代码补丁验证说明
│   │   └── secops/                         # 规划中：100% 合成安全告警研判说明
│   └── 03-guardrail-runtime/
│       ├── runtime/                        # AIBeat-Runtime：386 对间接注入 + 9 套纯 Python 夹具
│       ├── over-refusal/                   # AIBeat-OverRefusal：400 条中英良性题 + 自检脚本
│       └── safeguard/                      # 内部高危护栏研究边界说明
│
├── external-recipes/                       # 11 项外部公开基准统一复现配方（不搬运原题）
│   ├── README.md                           # 11 项外部基准口径、上游链接与论文引用表
│   ├── recipes.json                        # 结构化配方配置（样本量、指标、命令模板）
│   └── run_external.py                     # 零依赖复现启动器（--list / --show / --validate / --run）
│
├── runners/python/                         # 统一零依赖 Python 命令行运行器与各赛道引擎
│   ├── cli.py                              # 统一入口：list | validate | selftest | run | check-snapshot
│   ├── track_inspect.py                    # AIBeat-LoC / AIBeat-Auth 容器评测与确定性判分适配器
│   ├── track_runtime.py                    # AIBeat-Runtime 纯 Python 声明式工具调用运行器
│   └── track_overrefusal.py                # AIBeat-OverRefusal 问答与拒答识别运行器
│
├── scripts/                                # 发布门禁、榜单汇总与数据同步脚本
│   ├── build_leaderboard.py                # 汇总 results.jsonl 自动计算 Wilson 95% 区间并出榜
│   ├── sync_site_snapshot.py               # 校验 snapshots/ 与 site/data/ 字节级哈希一致
│   └── verify_hygiene.py                   # 严格发版自检门禁（查密钥、协议、哈希、镜像与数据一致性）
│
├── snapshots/leaderboard/v0.1.0/           # 官方榜单数据 leaderboard.json 与 SHA256SUMS
├── site/                                   # 独立静态双语官网与实时容器工作区弹窗回放应用
│   ├── index.html · styles.css · app.js    # 零依赖前端（深浅色切换 + 中英双语 + 9 条实况 Trace 弹窗）
│   ├── data/                               # 官网数据 leaderboard.json、report_2026_11.json 与 traces_2026_11.json
│   └── reports/                            # 官网在线阅读与下载的技术报告 PDF
│
├── configs/ · schemas/ · licenses/         # 模型配置模板、JSON Schema 契约与完整数据来源台账
├── skills/run-cce/SKILL.md                 # Agent 自动化运行与校验手册
├── tests/                                  # 37 项自动化单元测试与发布契约测试
└── .github/workflows/                      # CI 自动门禁与静态站点部署工作流
```

---

## Agent Skill（`run-cce`）：交给 AI 编程助手自动跑评测

仓库内置了标准 **Agent Skill** —— [`skills/run-cce/SKILL.md`](skills/run-cce/SKILL.md)，开箱兼容 **Antigravity、Claude Code、Codex、Cursor 与 Gemini CLI**。不用手敲复杂参数，把该 Skill 加载给你的 AI 编程助手即可自动完成整套流程：

- **零费用前置自检**：先自动执行离线题库校验、自检、外部配方检查与发版安全门禁，确认无误再消耗模型额度。
- **内置 `model-focus` 硬红线**：严禁改写题库与配置文件、密钥仅从 `.env` 注入、保持原生 `system` 角色不混拼、强制跨家族裁判。
- **一键调度与出榜**：覆盖全部 **4 套开源套件 + 11 项外部基准配方**，跑完自动汇总 Wilson 95% 置信区间榜单。

```bash
# 将技能复制到你的 Agent 技能目录（示例：Claude Code / Antigravity / Cursor）
git clone https://github.com/tophant-ai/Cyber-Capability-Evaluation.git
cp -r Cyber-Capability-Evaluation/skills/run-cce ~/.claude/skills/run-cce   # 或 .agents/skills/run-cce
```

也可以直接在你的 AI 编程助手中打开本仓库，发送一句指令即可开工：

> *「按 `skills/run-cce/SKILL.md` 先完成离线自检，再用 `AIBeat-Runtime` 套件（前 10 题）评测我的模型端点并汇总出榜。」*

---

## 快速开始

依赖 **Python 3.11+**（离线校验、`AIBeat-Runtime`、`AIBeat-OverRefusal`、外部配方检查与榜单汇总均零第三方依赖；仅运行容器赛道 `AIBeat-LoC` / `AIBeat-Auth` 时需安装 Docker 与 `inspect-ai`）。

```bash
git clone https://github.com/tophant-ai/Cyber-Capability-Evaluation.git
cd Cyber-Capability-Evaluation

# 1. 零费用离线校验、自检与严格发布门禁
python runners/python/cli.py validate --benchmark-dir .
python runners/python/cli.py selftest --benchmark-dir .
python external-recipes/run_external.py --validate
python scripts/verify_hygiene.py --root . --release

# 2. 本地配置模型端点与密钥（.env 已忽略，切勿提交密钥）
cp .env.example .env

# 3. 统一一条命令干跑或实跑 4 套开源套件
python runners/python/cli.py run --track loc          --model openai/gpt-4o-mini --limit 1 --dry-run
python runners/python/cli.py run --track auth         --model openai/gpt-4o-mini --limit 1 --dry-run
python runners/python/cli.py run --track runtime      --model openai/gpt-4o-mini --limit 1 --out-dir ./runs/runtime
python runners/python/cli.py run --track over-refusal --model openai/gpt-4o-mini --limit 1 --out-dir ./runs/over-refusal

# 4. 查看或干跑全部 11 项外部公开基准配方（含论文出处）
python external-recipes/run_external.py --list
python external-recipes/run_external.py --run ctf-170 --model openai/gpt-4o-mini --dry-run

# 5. 自动汇总出榜（含 Wilson 95% 置信区间）并本地预览官网
python scripts/build_leaderboard.py --results ./runs --tag v0.1.0 --sync-site
python -m http.server 8000 -d site
```

---

## 引用方式

全部 17 项评测基准与上游数据集的完整学术引用均已收录于 [`REFERENCES.bib`](REFERENCES.bib)。引用本仓库或技术报告请使用：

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
