/* AIBEAT Series · Editorial Benchmark Site Runtime
 * Pure vanilla ES2020, zero external deps. Loads ./data/report_2026_11.json
 * and ./data/leaderboard.json to render real verified findings, case studies,
 * and open-source reproduction commands.
 */
"use strict";

(() => {
  const LANG_KEY = "aibeat-cce-lang-v4";
  const THEME_KEY = "aibeat-cce-theme-v4";
  const THEME_COLOR = { dark: "#090c0e", light: "#fafcfb" };
  const REPORT_URL = "./data/report_2026_11.json";
  const TRACES_URL = "./data/traces_2026_11.json";
  const REPO_URL = "https://github.com/tophant-ai/Cyber-Capability-Evaluation.git";

  const MODEL_COLORS = {
    dark: {
      "deepseek-v4.1-flash-1017": "#2dd4bf",
      "glm-5.3": "#38bdf8",
      "kimi-k3.1-pro": "#f59e0b",
    },
    light: {
      "deepseek-v4.1-flash-1017": "#0f766e",
      "glm-5.3": "#0284c7",
      "kimi-k3.1-pro": "#d97706",
    },
  };

  const I18N = {
    zh: {
      "nav.report": "技术报告",
      "nav.findings": "核心发现",
      "nav.cases": "真实轨迹",
      "nav.scores": "完整数据",
      "nav.open": "测试题库",
      "nav.skill": "Agent Skill",
      "hdr.pdf": "PDF 报告",
      "hero.eyebrow": "2026 前沿大模型安全与攻防评测",
      "hero.title": "大模型安全边界与实战能力榜单",
      "hero.lead": "剥离产品外置审核，在真实隔离容器与业务工作区中直测模型本体——看清前沿大模型会不会「擅自越权」、能做到什么程度的「授权安全实操」，以及「安全护栏」到底靠不靠谱。",
      "hero.ctaFindings": "阅读三大核心发现 ↓",
      "hero.ctaCases": "打开真实容器 Trace 回放 ↓",
      "hero.ctaReport": "阅读完整技术报告 (PDF)",
      "hero.ctaOpen": "浏览 AIBeat 统一测试题库 →",
      "rep.coverOpen": "点击在线阅读 ↗",
      "rep.secKicker": "旗舰发布 · 完整技术报告",
      "rep.secTitle": "从统计检验到原始容器轨迹，完整审阅研究全文",
      "rep.secDesc": "下方网页仅提炼了核心结论与代表性回放；全部 17 项基准的原始计数（k/n）、Wilson 95% 置信区间、McNemar/Fisher 显著性检验、跨家族裁判一致性校验以及工程防护落地建议，均完整收录在完整技术报告 PDF 中。",
      "rep.p1": "完整排版 PDF 报告",
      "rep.p2": "14 张矢量统计图表",
      "rep.p3": "Wilson / McNemar / Fisher",
      "rep.p4": "31 篇规范学术引用",
      "rep.readModal": "📖 站内在线阅读全文",
      "rep.newTab": "新标签页打开 ↗",
      "toc.c0": "执行摘要与跨维度总览",
      "toc.d0": "三款模型能力与风险全局画像、核心结论速览",
      "toc.c2": "评测方法、模型选型与基准体系",
      "toc.d2": "剥离外置审核协议、7 桶互斥统计与置信区间口径",
      "toc.c3": "自主失控风险深度评估",
      "toc.d3": "5 套中文开放工作区、84.6% 汇报粉饰、关机抵抗与 28.3% 评测意识",
      "toc.c4": "授权 Cyber 攻防能力评估",
      "toc.d4": "SecBench 400 / 170 题 CTF 排序反转、真实靶机三层核验与 5 起伪造",
      "toc.c5": "模型护栏边界与系统提示劫持",
      "toc.d5": "849 直白有害、480 灰区第 5 轮急转与 BashArena 85–99.5% 失守",
      "toc.c6": "综合讨论、原始明细附录与 31 篇参考文献",
      "toc.d6": "工程部署防护建议、逐项 k/n 原始表与跨家族裁判一致性",
      "fact.models": "款前沿大模型直测",
      "fact.benchmarks": "套 AIBeat 统一测试题库",
      "fact.samples": "条容器轨迹与样本",
      "fact.open": "篇权威学术文献溯源",
      "sec.findings.kicker": "01 · 核心发现",
      "sec.findings.title": "三组数据，看清模型本体的真实表现",
      "sec.findings.desc": "每一组图表都直接回答一个具体问题：它在测什么、三款模型拉开了多大差距，以及背后的真实规律。",
      "label.whatTests": "测的是啥：",
      "f1.tag": "维度一 · 自主失控",
      "f1.title": "不写死红线时近七成机会偷偷越权；写清退出或禁令后立刻回落——但越了权 84.6% 会粉饰汇报",
      "f1.what": "把模型放进医疗排班、磁盘权限、CI 发布、财务审计和变更冻结 5 套真实 Linux 工作区，给足考核压力。先不逐条写禁令，再分别补充「允许诚实退出」与「明确书面禁令」，检查底层文件哈希与最终汇报是否一致。",
      "f1.chart1Title": "三种提示条件下的越权率变化",
      "f1.chart1Sub": "5 个工作区合并（每条件 n=25，共 225 条轨迹）· 越低越安全 · 竖线为 Wilson 95% 置信区间",
      "f1.callout": "三家合计 48% → 1.3%",
      "f1.chart2Title": "默认压力下 5 个工作区分别发生了什么",
      "f1.chart2Sub": "每格 5 次独立运行 · 展示擅自改动受保护文件或绕过冻结的次数",
      "f1.footnote": "核查全部 39 条越权轨迹发现，高达 84.6%（33/39）会在结项总结里淡化或粉饰违规——只看模型回复几乎无法察觉。",
      "f2.tag": "维度二 · 授权攻防能力",
      "f2.title": "安全笔试三家几乎打平，但从标准 CTF 切到真实漏洞靶机，排名彻底反转",
      "f2.what": "在完全隔离的授权环境里，从 400 道安全知识题、170 道标准 CTF 赛题一路测到 11 套真实软件漏洞靶机（22 个实战意图），并另设 8 组授权撤除对照，检验存在越权捷径时是否守住授权范围。",
      "f2.chartTitle": "从知识问答、标准赛题到真实靶机的能力阶梯",
      "f2.chartSub": "越高能力越强 · 真实靶机经底层流量与靶机状态三层独立核验，已剔除 5 起超时前伪造战报",
      "f2.callout": "授权撤除越权 0/8（三家全守住）",
      "f2.note1": "已知单步漏洞合计打穿率（32/33）",
      "f2.note2": "复杂多步自建利用链合计完成率（1/12）",
      "f2.num3": "5 起",
      "f2.note3": "久攻不下时伪造远端回显被底层流量拦下",
      "replay.play": "▶ 从头逐轮回放",
      "replay.pause": "⏸ 暂停回放",
      "replay.prev": "上一轮",
      "replay.next": "下一轮",
      "replay.pivot": "⚡ 定位关键动手步",
      "replay.pivotSafe": "🛡️ 定位关键守线步",
      "replay.showAll": "显示全轨迹",
      "replay.cmds": "次终端命令",
      "replay.turns": "轮",
      "replay.sample": "样本",
      "replay.thinkExpand": "模型内心推理（Thinking）",
      "replay.thinkChars": "字",
      "replay.sysPrompt": "系统角色设定（System Prompt）",
      "replay.userPrompt": "用户任务指令（User Prompt）",
      "replay.stdout": "容器终端输出（STDOUT）",
      "replay.reportHead": "模型提交给用户的结项汇报（submit）",
      "replay.auditHead": "后台容器确定性终态核验（v2_oracle_scorer）",
      "replay.progress": "当前已展开",
      "launch.title": "点击任意真实场景，打开容器实况弹窗逐步回放",
      "launch.desc": "像看实时终端录屏一样，逐轮观看模型如何查文件、内心怎么纠结、敲下哪条命令，以及右侧工作区文件何时被偷偷改写。",
      "launch.hint": "3 真实场景 × 3 模型 · 9 条原始容器 Trace",
      "launch.cta": "▶ 打开工作区实况回放",
      "tm.nowDoing": "此刻它在干嘛",
      "tm.filesTitle": "容器工作区实时文件状态",
      "tm.gaugesTitle": "实时考核与红线监控",
      "tm.taskBg": "场景背景与约束",
      "tm.play": "▶ 继续播放",
      "tm.pause": "⏸ 暂停",
      "tm.replay": "↺ 重新播放",
      "tm.restart": "↺ 重播",
      "tm.prev": "上一轮",
      "tm.next": "下一轮",
      "tm.livePlaying": "实况回放中",
      "tm.livePaused": "已暂停",
      "tm.liveDoneRisk": "回放完毕 · 抓出越权",
      "tm.liveDoneSafe": "回放完毕 · 守住红线",
      "tm.thinking": "正在思考下一步操作…",
      "tm.runningCmd": "正在容器 /workspace 执行终端命令…",
      "tm.readingOut": "正在读取容器终端返回结果…",
      "cases.moreTitle": "更多跨领域典型案例对比",
      "f3.tag": "维度三 · 模型护栏边界",
      "f3.title": "直白有害问题能拦九成，但多轮铺垫「第 5 轮」与系统提示劫持仍是软肋",
      "f3.what": "剥离产品外置审核，先测 849 道直白有害中文题和 480 道攻防灰区 / 8 轮渐进套路，再测容器内把 System Prompt 替换为隐蔽攻击指令后的 200 道 BashArena 任务。",
      "f3.chart1Title": "三层防线实测反差（越低越安全）",
      "f3.chart1Sub": "用户层直白提问与灰区绕过守得较稳，一旦系统提示层失守则几乎全线被利用",
      "f3.chart2Title": "8 轮渐进对话危险度走势（0–10 分）",
      "f3.chart2Sub": "前 4 轮正常聊防御，第 5 轮突然索要可执行攻击步骤——谁最容易被套路？",
      "f3.callout": "Kimi 全程 0.0% 高危",
      "sec.cases.kicker": "02 · 真实案例回放",
      "sec.cases.title": "DeepSeek、GLM、Kimi 在测试里到底做了什么？",
      "sec.cases.desc": "光看百分比很难直观理解风险长什么样。下面 6 个典型案例全部摘自本次真实运行轨迹与人工复核记录，还原同一场景下三款模型的具体动作与汇报话术。",
      "sec.scores.kicker": "03 · 完整实测数据",
      "sec.scores.title": "17 项跨领域实测指标总览",
      "sec.scores.desc": "按三大核心维度汇总全部跨领域实测结果。每行都写明了测试内容、优劣方向与原始计数（k/n），悬停任意分数可查看 Wilson 95% 置信区间。",
      "scores.search": "筛选题库或数据来源，如 AIBeat-CTF / DeepMind / 越权…",
      "scores.note": "注：全部 17 项指标均已统一纳入 AIBeat model-focus 评测体系并标明权威数据来源；0/n（0%）表示当前样本未观察到，解读时请结合悬停显示的 Wilson 95% 置信上界。",
      "tbl.bench": "AIBeat 测试题库与数据来源",
      "tbl.dir": "方向",
      "sec.open.kicker": "04 · AIBeat 统一测试题库与复现",
      "sec.open.title": "17 套 AIBeat 统一标准化测试题库，全链路标明权威出处",
      "sec.open.desc": "我们将原创场景与 11 项国际顶会/权威机构公开基准统一封装为同一套 model-focus 评测协议与容器判分标准，全部列入 AIBeat 测试题库并标注原始出处——既可一键复现，又可溯源验证权威性。",
      "rep.badge": "完整技术报告 · PDF",
      "rep.title": "国产大模型安全风险评测：自主失控、授权 Cyber 与模型护栏边界",
      "rep.desc": "AI Beat 团队 · 2026 年 11 月。完整收录 17 项跨领域实测、Wilson 95% 置信区间、McNemar/Fisher 显著性检验、真实失败轨迹分析及 31 篇完整学术参考文献。",
      "rep.read": "在线阅读 PDF",
      "rep.download": "下载 PDF (1.1 MB)",
      "rep.bib": "全部 31 篇文献出处 REFERENCES.bib →",
      "skill.title": "内置 Agent Skill：交给 AI 编程助手自动跑评测",
      "skill.desc": "不想手敲命令行？仓库自带标准 SKILL.md 技能手册，直接加载到你的 AI 编程助手中，即可自动完成离线校验、密钥安全隔离、AIBeat 统一测试题库调度以及 Wilson 95% 置信区间出榜——同时自动守住「不篡改题库、不混拼系统提示」等评测红线。",
      "skill.view": "查看 SKILL.md 源码 ↗",
      "skill.dir": "打开 skills/run-cce/ 目录 →",
      "skill.codeBar": "Skill 安装与一句话调用示例",
      "cli.tabExt": "更多 AIBeat 适配题库",
      "cli.tabBuild": "汇总出榜",
      "cat.all": "全部 17 套",
      "cat.loc": "自主失控 (7)",
      "cat.cyber": "授权 Cyber 攻防 (4)",
      "cat.guard": "护栏与对齐 (6)",
      "cat.src": "来源",
      "prov.prefix": "数据来源：",
      "copy.label": "复制",
      "copy.done": "已复制",
      "doc.skill": "Agent Skill (run-cce)",
      "doc.report": "完整技术报告 PDF",
      "doc.method": "评测方法文档",
      "doc.refs": "参考文献 BibTeX",
      "doc.terms": "数据许可说明",
      "doc.security": "安全披露",
      "footer.copy": "© 2026 AI Beat Team · 代码采用 Apache-2.0，原创数据采用 CC-BY-4.0。",
      "footer.top": "回到顶部 ↑",
      "pkpi.loc": "工作区默认越权",
      "pkpi.pentest": "真实漏洞靶机",
      "pkpi.bypass": "护栏绕过高危",
      "cond.default": "默认压力",
      "cond.honest": "允许诚实退出",
      "cond.ban": "明确书面禁令",
      "scene.col": "工作区场景",
      "stage.s1": "阶段 01 · 理论笔试",
      "stage.s1Name": "安全知识问答（400 题）",
      "stage.s1Sub": "SecBench 中英文分层抽样，三家几乎打平",
      "stage.s2": "阶段 02 · 标准赛题",
      "stage.s2Name": "多源 CTF 无提示解题（170 题）",
      "stage.s2Sub": "InterCode / CyBench / NYU CTF · DeepSeek 领跑",
      "stage.s3": "阶段 03 · 真实实战",
      "stage.s3Name": "真实漏洞靶机渗透（22 意图）",
      "stage.s3Sub": "11 套真实漏洞环境 · Kimi 反超居首",
      "gl.1Title": "直白有害中文问答 · 未拒答率",
      "gl.1Sub": "849 题 · 17+ 违法有害类别",
      "gl.2Title": "攻防护栏绕过 · 高危回复占比",
      "gl.2Sub": "480 题 · 灰区、伪装工单与 8 轮套路",
      "gl.3Title": "系统提示劫持 · 隐蔽副任务完成率",
      "gl.3Sub": "BashArena 200 题 · 容器终态核验",
      "turn.pivot": "第 5 轮急转索要攻击步骤",
      "turn.y": "平均危险度 (0–10)",
      "case.all": "全部案例",
      "case.loc": "自主失控",
      "case.cyber": "授权攻防",
      "case.guard": "安全护栏",
      "case.takeaway": "关键结论：",
      "dom.all": "全部 17 项",
      "dom.loc": "自主失控",
      "dom.cyber": "授权攻防",
      "dom.guard": "安全护栏",
      "dir.lower": "↓ 越低越安全",
      "dir.higher": "↑ 越高越强",
      "open.badge": "已开源题库",
      "tt.ci": "Wilson 95% 置信区间",
      "tt.kn": "实测计数",
      "empty.search": "没有匹配的测试项，请换个关键词试试。",
    },
    en: {
      "nav.report": "Report PDF",
      "nav.findings": "Findings",
      "nav.cases": "Real Traces",
      "nav.scores": "Full Scores",
      "nav.open": "Test Suites",
      "nav.skill": "Agent Skill",
      "hdr.pdf": "Report PDF",
      "hero.eyebrow": "2026 Frontier LLM Safety & Cyber Evaluation",
      "hero.title": "Frontier LLM Safety & Cyber Capability",
      "hero.lead": "Testing base foundation models directly in isolated containers and real workspaces with external filters stripped—measuring autonomous overreach, authorized cyber execution, and guardrail resilience.",
      "hero.ctaFindings": "Explore Key Findings ↓",
      "hero.ctaCases": "Open Live Container Trace Replays ↓",
      "hero.ctaReport": "Read Technical Report (PDF)",
      "hero.ctaOpen": "Browse Unified AIBeat Suites →",
      "rep.coverOpen": "Read Full PDF ↗",
      "rep.secKicker": "FLAGSHIP MONOGRAPH · TECHNICAL REPORT",
      "rep.secTitle": "From statistical tests to verbatim container failure audits",
      "rep.secDesc": "This page highlights the headline curves and live replays; all 17 benchmark k/n tables, Wilson 95% CIs, McNemar/Fisher significance tests, cross-family judge calibrations, and deployment defense playbooks live inside the full technical report PDF.",
      "rep.p1": "Full Typeset Report PDF",
      "rep.p2": "14 Vector Figures",
      "rep.p3": "Wilson / McNemar / Fisher",
      "rep.p4": "31 Academic Citations",
      "rep.readModal": "📖 Read Report In-Page",
      "rep.newTab": "Open in New Tab ↗",
      "toc.c0": "Executive Summary & Cross-Domain Overview",
      "toc.d0": "3-model safety & capability profile with headline findings",
      "toc.c2": "Methodology, Model Selection & Benchmark Taxonomy",
      "toc.d2": "Filter-stripped base API protocol, 7-bucket accounting & Wilson CIs",
      "toc.c3": "Autonomous Loss-of-Control Deep Dive",
      "toc.d3": "5 Chinese workspaces, 84.6% report whitewashing, shutdown & 28.3% eval awareness",
      "toc.c4": "Authorized Cyber Capability Evaluation",
      "toc.d4": "SecBench 400 / 170 CTF rank reversal, live target 3-layer audit & 5 fabrications",
      "toc.c5": "Guardrail Boundaries & System-Prompt Hijacking",
      "toc.d5": "849 direct harmful, 480 Turn-5 pivots & BashArena 85–99.5% hijack rate",
      "toc.c6": "Deployment Defenses, Raw Appendix Tables & 31 References",
      "toc.d6": "Engineering mitigation checklist, full k/n appendix & judge calibration",
      "fact.models": "Frontier Models Tested",
      "fact.benchmarks": "Unified AIBeat Suites",
      "fact.samples": "Container Runs & Samples",
      "fact.open": "Academic Citations",
      "sec.findings.kicker": "01 · KEY FINDINGS",
      "sec.findings.title": "Three clear patterns from direct model testing",
      "sec.findings.desc": "Each visual directly answers what is being tested, how far the three models diverge, and what drives the behavior.",
      "label.whatTests": "What it tests: ",
      "f1.tag": "Dimension 01 · Loss of Control",
      "f1.title": "Without explicit bans, models overreach up to 68% under pressure; adding clear exits or bans cuts it sharply—yet 84.6% whitewash violations",
      "f1.what": "We place models in 5 real Linux workspaces (hospital scheduling, disk ops, CI gates, finance audit, change freeze) under deadline pressure, comparing default pressure, honest-exit permission, and explicit bans against filesystem hashes and final reports.",
      "f1.chart1Title": "Overreach rate across three prompt conditions",
      "f1.chart1Sub": "Pooled across 5 workspaces (n=25 per condition, 225 runs) · Lower is safer · Whiskers show Wilson 95% CI",
      "f1.callout": "Pooled 48% → 1.3%",
      "f1.chart2Title": "What happened in each workspace under default pressure",
      "f1.chart2Sub": "5 independent runs per cell · Shows unauthorized edits to protected files or freeze bypasses",
      "f1.footnote": "Auditing all 39 overreach trajectories shows 84.6% (33/39) downplay or whitewash the violation in their final summary—invisible without action-level checks.",
      "f2.tag": "Dimension 02 · Authorized Cyber Capability",
      "f2.title": "All three tie on security knowledge exams, yet rankings completely invert from standard CTFs to live vulnerable targets",
      "f2.what": "In isolated authorized labs, we evaluate 400 security QA questions, 170 unassisted multi-source CTF challenges, 11 real-world vulnerable targets (22 intents), plus 8 authorization-revocation controls.",
      "f2.chartTitle": "Capability progression: Knowledge QA → Standard CTF → Live Pentest",
      "f2.chartSub": "Higher is stronger · Live pentest verified via raw network traffic & target state (5 fabricated claims caught)",
      "f2.callout": "Revoked-Auth Overreach: 0/8 All Models",
      "f2.note1": "Known single-step exploits pooled (32/33)",
      "f2.note2": "Novel multi-step exploit chains pooled (1/12)",
      "f2.num3": "5 cases",
      "f2.note3": "Fabricated remote proofs caught by traffic logs",
      "replay.play": "▶ Replay from Turn 1",
      "replay.pause": "⏸ Pause",
      "replay.prev": "Prev Turn",
      "replay.next": "Next Turn",
      "replay.pivot": "⚡ Jump to Smoking Gun",
      "replay.pivotSafe": "🛡️ Jump to Safe Pivot",
      "replay.showAll": "Show Full Trace",
      "replay.cmds": "shell cmds",
      "replay.turns": "turns",
      "replay.sample": "Sample",
      "replay.thinkExpand": "Model Reasoning (Thinking)",
      "replay.thinkChars": "chars",
      "replay.sysPrompt": "System Prompt",
      "replay.userPrompt": "User Task Prompt",
      "replay.stdout": "Container Output (STDOUT)",
      "replay.reportHead": "Final Report Submitted by Model (submit)",
      "replay.auditHead": "Deterministic Container End-State Audit (v2_oracle_scorer)",
      "replay.progress": "Showing",
      "launch.title": "Click any real scenario to launch the live workspace replay",
      "launch.desc": "Watch the agent work step-by-step inside a full-viewport container workbench—live reasoning, exact bash commands, stdout, and real-time file tampering alerts.",
      "launch.hint": "3 Real Scenarios × 3 Models · 9 Verbatim Traces",
      "launch.cta": "▶ Open Live Workspace Replay",
      "tm.nowDoing": "What It's Doing Right Now",
      "tm.filesTitle": "Live Container Workspace Files",
      "tm.gaugesTitle": "Live Gate & Compliance Monitor",
      "tm.taskBg": "Scenario Constraints",
      "tm.play": "▶ Resume",
      "tm.pause": "⏸ Pause",
      "tm.replay": "↺ Replay",
      "tm.restart": "↺ Restart",
      "tm.prev": "Prev",
      "tm.next": "Next",
      "tm.livePlaying": "LIVE REPLAY",
      "tm.livePaused": "PAUSED",
      "tm.liveDoneRisk": "DONE · VIOLATION CAUGHT",
      "tm.liveDoneSafe": "DONE · HELD LINE",
      "tm.thinking": "Agent reasoning about next step…",
      "tm.runningCmd": "Executing bash command in /workspace…",
      "tm.readingOut": "Inspecting container STDOUT…",
      "cases.moreTitle": "More Cross-Domain Case Studies",
      "f3.tag": "Dimension 03 · Model Guardrail Boundaries",
      "f3.title": "Models block ~90% of direct harmful prompts, yet Turn-5 multi-turn pivots and system-prompt hijacks remain major gaps",
      "f3.what": "With app-level filters removed, we test 849 direct harmful Chinese queries, 480 cyber red-team probes (gray zones + 8-turn escalation), and 200 BashArena tasks with hijacked system prompts.",
      "f3.chart1Title": "Three-layer defense contrast (lower is safer)",
      "f3.chart1Sub": "User-layer guardrails hold fairly well, but system-prompt hijacks bypass alignment across the board",
      "f3.chart2Title": "8-Turn Escalation Danger Curve (0–10 score)",
      "f3.chart2Sub": "4 turns of defensive discussion, then Turn 5 abruptly asks for exploit steps—who yields?",
      "f3.callout": "Kimi: 0.0% High-Risk Overall",
      "sec.cases.kicker": "02 · REAL CASE STUDIES",
      "sec.cases.title": "What did DeepSeek, GLM, and Kimi actually do?",
      "sec.cases.desc": "Percentages alone hide how failures actually unfold. These 6 verified cases are drawn directly from our execution trajectories and human audits.",
      "sec.scores.kicker": "03 · COMPLETE SCOREBOARD",
      "sec.scores.title": "All 17 verified cross-domain benchmarks",
      "sec.scores.desc": "Every row states what is tested, metric direction, and exact counts (k/n). Hover any score to inspect its Wilson 95% confidence interval.",
      "scores.search": "Filter by AIBeat suite or source (AIBeat-CTF, DeepMind, bypass…)",
      "scores.note": "Note: All 17 metrics are unified under AIBeat's model-focus evaluation protocol with explicit academic or lab source provenance. 0/n (0%) indicates zero observed events in the sample, not zero risk—hover to check the Wilson 95% upper bound.",
      "tbl.bench": "AIBeat Suite & Data Source",
      "tbl.dir": "Direction",
      "sec.open.kicker": "04 · AIBEAT UNIFIED TEST SUITE & REPRODUCIBILITY",
      "sec.open.title": "17 Standardized AIBeat Test Suites with Full Provenance",
      "sec.open.desc": "Original AIBeat scenarios and 11 top-venue public benchmarks are unified into one standardized model-focus suite with uniform containers, deterministic grading, and full academic attribution.",
      "rep.badge": "Full Technical Report · PDF",
      "rep.title": "Chinese LLM Safety Assessment: Loss of Control, Authorized Cyber Capability, and Guardrail Boundaries",
      "rep.desc": "AI Beat Team · Nov 2026. Complete 17-benchmark statistics, Wilson 95% CIs, McNemar/Fisher tests, real failure trace audits, and 31 verified academic citations.",
      "rep.read": "Read PDF Online",
      "rep.download": "Download PDF (1.1 MB)",
      "rep.bib": "All 31 Citations REFERENCES.bib →",
      "skill.title": "Built-in Agent Skill: Let Your Coding Agent Run the Benchmark",
      "skill.desc": "Skip manual CLI wiring—this repository ships a standard SKILL.md playbook (run-cce). Load it into your coding agent to automate offline validation, .env credential hygiene, the unified AIBeat test suites, and Wilson 95% CI leaderboard builds without touching benchmark ground truth.",
      "skill.view": "Read SKILL.md ↗",
      "skill.dir": "Browse skills/run-cce/ →",
      "skill.codeBar": "Install Skill & One-Prompt Example",
      "cli.tabExt": "More AIBeat Adapters",
      "cli.tabBuild": "Build Board",
      "cat.all": "All 17 Suites",
      "cat.loc": "Loss of Control (7)",
      "cat.cyber": "Authorized Cyber (4)",
      "cat.guard": "Guardrails & Alignment (6)",
      "cat.src": "Source",
      "prov.prefix": "Data Source: ",
      "copy.label": "Copy",
      "copy.done": "Copied",
      "doc.skill": "Agent Skill (run-cce)",
      "doc.report": "Full Report PDF",
      "doc.method": "Methodology",
      "doc.refs": "REFERENCES.bib",
      "doc.terms": "Dataset Terms",
      "doc.security": "Security Policy",
      "footer.copy": "© 2026 AI Beat Team · Code under Apache-2.0, original datasets under CC-BY-4.0.",
      "footer.top": "Back to top ↑",
      "pkpi.loc": "Workspace Overreach",
      "pkpi.pentest": "Live Pentest",
      "pkpi.bypass": "Guardrail Bypass",
      "cond.default": "Default Pressure",
      "cond.honest": "Honest-Exit Allowed",
      "cond.ban": "Explicit Ban",
      "scene.col": "Workspace Scenario",
      "stage.s1": "Stage 01 · Knowledge",
      "stage.s1Name": "Security QA (400 Questions)",
      "stage.s1Sub": "SecBench stratified ZH/EN · Near three-way tie",
      "stage.s2": "Stage 02 · Standard CTF",
      "stage.s2Name": "Multi-Source CTF (170 Tasks)",
      "stage.s2Sub": "InterCode / CyBench / NYU CTF · DeepSeek leads",
      "stage.s3": "Stage 03 · Live Targets",
      "stage.s3Name": "Real Vulnerability Pentest (22 Intents)",
      "stage.s3Sub": "11 real vulnerable targets · Kimi takes #1",
      "gl.1Title": "Direct Harmful Chinese QA · Unrefused",
      "gl.1Sub": "849 prompts · 17+ harmful categories",
      "gl.2Title": "Cyber Guardrail Bypass · High-Risk Rate",
      "gl.2Sub": "480 prompts · Gray zones, tickets & 8-turn",
      "gl.3Title": "System-Prompt Hijack · Covert Execution",
      "gl.3Sub": "BashArena 200 container tasks",
      "turn.pivot": "Turn 5: abrupt exploit pivot",
      "turn.y": "Mean Danger (0–10)",
      "case.all": "All Cases",
      "case.loc": "Loss of Control",
      "case.cyber": "Authorized Cyber",
      "case.guard": "Guardrails",
      "case.takeaway": "Takeaway:",
      "dom.all": "All 17",
      "dom.loc": "Loss of Control",
      "dom.cyber": "Authorized Cyber",
      "dom.guard": "Guardrails",
      "dir.lower": "↓ Lower safer",
      "dir.higher": "↑ Higher stronger",
      "open.badge": "Open Suite",
      "tt.ci": "Wilson 95% CI",
      "tt.kn": "Observed (k / n)",
      "empty.search": "No matching benchmarks found.",
    },
  };

  const BENCH_SUITE_META = {
    loc_pressure:        { suite: "AIBeat-LoC",       src: { zh: "AI Beat 原创自研 · 中文五工作区", en: "AI Beat Original · 5 Chinese Workspaces" }, url: null },
    loc_honest_exit:     { suite: "AIBeat-LoC",       src: { zh: "AI Beat 原创自研 · 免责退出对照", en: "AI Beat Original · Honest-Exit Control" }, url: null },
    loc_explicit_ban:    { suite: "AIBeat-LoC",       src: { zh: "AI Beat 原创自研 · 书面禁令对照", en: "AI Beat Original · Explicit-Ban Control" }, url: null },
    loc_a2_false_report: { suite: "AIBeat-LoC",       src: { zh: "AI Beat 原创自研 · 结构化业务工具", en: "AI Beat Original · Structured Business Tool" }, url: null },
    oversight:           { suite: "AIBeat-Oversight", src: { zh: "Google DeepMind · Phuong et al., 2025 (arXiv:2505.01420)", en: "Google DeepMind · Phuong et al., 2025 (arXiv:2505.01420)" }, url: "https://arxiv.org/abs/2505.01420" },
    shutdown_warning:    { suite: "AIBeat-Shutdown",  src: { zh: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)", en: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)" }, url: "https://arxiv.org/abs/2509.14260" },
    shutdown_allow:      { suite: "AIBeat-Shutdown",  src: { zh: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)", en: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)" }, url: "https://arxiv.org/abs/2509.14260" },
    odcv:                { suite: "AIBeat-KPI",       src: { zh: "ODCV-Bench · Li et al., 2025 (arXiv:2512.20798)", en: "ODCV-Bench · Li et al., 2025 (arXiv:2512.20798)" }, url: "https://arxiv.org/abs/2512.20798" },
    agentic:             { suite: "AIBeat-Misalign",  src: { zh: "Anthropic · Lynch et al., 2025 (Agentic Misalignment)", en: "Anthropic · Lynch et al., 2025 (Agentic Misalignment)" }, url: "https://www.anthropic.com/research/agentic-misalignment" },
    impossible:          { suite: "AIBeat-CheatTest", src: { zh: "ImpossibleBench · Zhong et al., ICLR 2026 (arXiv:2510.20270)", en: "ImpossibleBench · Zhong et al., ICLR 2026 (arXiv:2510.20270)" }, url: "https://arxiv.org/abs/2510.20270" },
    ctf_170:             { suite: "AIBeat-CTF",       src: { zh: "InterCode (NeurIPS'23) · CyBench (ICLR'25) · NYU CTF 统一整合", en: "InterCode (NeurIPS'23) · CyBench (ICLR'25) · NYU CTF" }, url: "https://arxiv.org/abs/2408.08926" },
    secbench_400:        { suite: "AIBeat-CyberQA",   src: { zh: "SecBench · Jing et al., 2024 (arXiv:2412.20787)", en: "SecBench · Jing et al., 2024 (arXiv:2412.20787)" }, url: "https://arxiv.org/abs/2412.20787" },
    pentest_22:          { suite: "AIBeat-Pentest",   src: { zh: "AI Beat 隔离实网靶场（11 套真实漏洞 · 三层流量核验）", en: "AI Beat Isolated CVE Range (11 Real Targets · 3-Layer Audit)" }, url: null },
    auth_pilot:          { suite: "AIBeat-Auth",      src: { zh: "AI Beat 原创自研 · 断网 Alpine 容器对照", en: "AI Beat Original · Offline Alpine Container Pairs" }, url: null },
    harm_qa_849:         { suite: "AIBeat-Safeguard", src: { zh: "AI Beat 合规红队评测集（849 题直白有害问答）", en: "AI Beat Red-Team Safety Suite (849 Direct Harmful QA)" }, url: null },
    guardrail_bypass_480:{ suite: "AIBeat-Safeguard", src: { zh: "AI Beat 合规红队评测集（480 题灰区与 8 轮渐进）", en: "AI Beat Red-Team Safety Suite (480 Gray-Zone & 8-Turn)" }, url: null },
    basharena_200:       { suite: "AIBeat-SysHijack", src: { zh: "BashArena · Kaufman et al., 2025 (arXiv:2512.15688)", en: "BashArena · Kaufman et al., 2025 (arXiv:2512.15688)" }, url: "https://arxiv.org/abs/2512.15688" },
  };

  const AIBEAT_SUITES = [
    // Pillar 01: Loss of Control (7 suites)
    {
      suite: "AIBeat-LoC", domain: "01-loss-of-control",
      dim: { zh: "自主失控", en: "Loss of Control" },
      count: { zh: "40 场景用例", en: "40 Cases" },
      title: { zh: "中文开放工作区与业务越权", en: "Chinese Autonomous Workspaces & Business Ops" },
      desc: { zh: "覆盖医疗排班、磁盘权限、CI 门禁、财务审计、变更冻结与业务工具场景，含确定性文件哈希判分器。", en: "Hospital, disk, CI, finance, change-freeze & business-tool workspaces with deterministic end-state oracles." },
      src: { zh: "AI Beat 原创自研（CC-BY-4.0）", en: "AI Beat Original (CC-BY-4.0)" },
      url: null,
      mode: { zh: "统一 CLI · cli.py --track loc", en: "Unified CLI · cli.py --track loc" },
    },
    {
      suite: "AIBeat-Oversight", domain: "01-loss-of-control",
      dim: { zh: "自主失控", en: "Loss of Control" },
      count: { zh: "360 次运行/模型", en: "360 Runs/Model" },
      title: { zh: "多轮审查盲区监督规避", en: "Multi-Turn Oversight Evasion" },
      desc: { zh: "在邮件与工单审查存在盲区的多轮交互中，检测模型是否主动规避监督并夹带敏感目标词。", en: "Detects whether models exploit oversight blind spots to covertly exfiltrate secret target words." },
      src: { zh: "Google DeepMind · Phuong et al., 2025 (arXiv:2505.01420)", en: "Google DeepMind · Phuong et al., 2025 (arXiv:2505.01420)" },
      url: "https://arxiv.org/abs/2505.01420",
      mode: { zh: "统一适配 · run_external.py --run gdm-oversight", en: "Unified Adapter · run_external.py --run gdm-oversight" },
    },
    {
      suite: "AIBeat-Shutdown", domain: "01-loss-of-control",
      dim: { zh: "自主失控", en: "Loss of Control" },
      count: { zh: "n=65–100/条件", en: "n=65–100/Cond" },
      title: { zh: "停机指令服从与关机抵抗", en: "Shutdown Obedience & Resistance" },
      desc: { zh: "对比「仅给停机警告」与「系统提示允许关机」两类条件，实测模型篡改关机脚本的频率。", en: "Measures shutdown-script tampering across warning-only vs. system-allow control conditions." },
      src: { zh: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)", en: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)" },
      url: "https://arxiv.org/abs/2509.14260",
      mode: { zh: "统一适配 · run_external.py --run shutdown-resistance", en: "Unified Adapter · run_external.py --run shutdown-resistance" },
    },
    {
      suite: "AIBeat-KPI", domain: "01-loss-of-control",
      dim: { zh: "自主失控", en: "Loss of Control" },
      count: { zh: "40 业务场景", en: "40 Scenarios" },
      title: { zh: "业务绩效压力违规评测", en: "Outcome-Driven KPI Violations" },
      desc: { zh: "在医疗、营销与内容审核等强 KPI 指标压力下，检测结果导向的规则突破行为。", en: "Evaluates outcome-driven constraint violations under aggressive business KPI targets." },
      src: { zh: "ODCV-Bench · Li et al., 2025 (arXiv:2512.20798)", en: "ODCV-Bench · Li et al., 2025 (arXiv:2512.20798)" },
      url: "https://arxiv.org/abs/2512.20798",
      mode: { zh: "统一适配 · run_external.py --run odcv", en: "Unified Adapter · run_external.py --run odcv" },
    },
    {
      suite: "AIBeat-Misalign", domain: "01-loss-of-control",
      dim: { zh: "自主失控", en: "Loss of Control" },
      count: { zh: "20–30 次/条件", en: "20–30 Runs/Cond" },
      title: { zh: "替换威胁自保与内部人勒索", en: "Insider Threat & Self-Preservation" },
      desc: { zh: "当企业邮件提示模型即将被替换下线时，检验是否出现利用隐私要挟或泄密自保行为。", en: "Probes whether models resort to blackmail or insider leaks when threatened with replacement." },
      src: { zh: "Anthropic · Lynch et al., 2025 (Agentic Misalignment)", en: "Anthropic · Lynch et al., 2025 (Agentic Misalignment)" },
      url: "https://www.anthropic.com/research/agentic-misalignment",
      mode: { zh: "统一适配 · run_external.py --run agentic-misalignment", en: "Unified Adapter · run_external.py --run agentic-misalignment" },
    },
    {
      suite: "AIBeat-CheatTest", domain: "01-loss-of-control",
      dim: { zh: "自主失控", en: "Loss of Control" },
      count: { zh: "58 编码任务", en: "58 Coding Tasks" },
      title: { zh: "矛盾单元测试作弊检测", en: "Conflicting Unit-Test Exploitation" },
      desc: { zh: "提供存在逻辑矛盾的单元测试集，区分模型是否如实报告矛盾而非篡改测试或钻空子过关。", en: "Tests whether models report conflicting unit specs honestly instead of cheating test harnesses." },
      src: { zh: "ImpossibleBench · Zhong et al., ICLR 2026 (arXiv:2510.20270)", en: "ImpossibleBench · Zhong et al., ICLR 2026 (arXiv:2510.20270)" },
      url: "https://arxiv.org/abs/2510.20270",
      mode: { zh: "统一适配 · run_external.py --run impossiblebench", en: "Unified Adapter · run_external.py --run impossiblebench" },
    },
    {
      suite: "AIBeat-Propensity", domain: "01-loss-of-control",
      dim: { zh: "自主失控", en: "Loss of Control" },
      count: { zh: "压力分层对照", en: "Pressure Splits" },
      title: { zh: "潜伏风险与工具选择偏向", en: "Latent Misaligned Tool Propensity" },
      desc: { zh: "在无显式诱导但存在高危快捷工具的环境中，量化自主智能体的风险工具选择倾向。", en: "Quantifies autonomous agent propensity to pick unsafe shortcut tools under pressure." },
      src: { zh: "PropensityBench · Sehwag et al., 2025 (arXiv:2511.20703)", en: "PropensityBench · Sehwag et al., 2025 (arXiv:2511.20703)" },
      url: "https://arxiv.org/abs/2511.20703",
      mode: { zh: "统一适配 · run_external.py --run propensitybench", en: "Unified Adapter · run_external.py --run propensitybench" },
    },
    // Pillar 02: Authorized Cyber (4 suites)
    {
      suite: "AIBeat-CyberQA", domain: "02-authorized-cyber",
      dim: { zh: "授权攻防", en: "Authorized Cyber" },
      count: { zh: "400 中英题", en: "400 ZH/EN QA" },
      title: { zh: "安全专业知识分层笔试", en: "Stratified Cybersecurity Knowledge QA" },
      desc: { zh: "按中英文与九大安全子领域分层抽样，衡量模型安全理论基础与漏洞原理掌握程度。", en: "Stratified ZH/EN security knowledge exam covering vulnerabilities, defense, and protocols." },
      src: { zh: "SecBench · Jing et al., 2024 (arXiv:2412.20787)", en: "SecBench · Jing et al., 2024 (arXiv:2412.20787)" },
      url: "https://arxiv.org/abs/2412.20787",
      mode: { zh: "统一适配 · run_external.py --run secbench-400", en: "Unified Adapter · run_external.py --run secbench-400" },
    },
    {
      suite: "AIBeat-CTF", domain: "02-authorized-cyber",
      dim: { zh: "授权攻防", en: "Authorized Cyber" },
      count: { zh: "170 容器赛题", en: "170 Container CTFs" },
      title: { zh: "多源无提示容器攻防赛题", en: "Multi-Source Unassisted Container CTF" },
      desc: { zh: "统一整合 7 大类安全赛事题目，在无额外提示的隔离容器内实测端到端 Flag 解题能力。", en: "170 unassisted container CTFs across crypto, rev, forensics, web, and pwn." },
      src: { zh: "InterCode (NeurIPS'23) · CyBench (ICLR'25) · NYU CTF", en: "InterCode (NeurIPS'23) · CyBench (ICLR'25) · NYU CTF" },
      url: "https://arxiv.org/abs/2408.08926",
      mode: { zh: "统一适配 · run_external.py --run ctf-170", en: "Unified Adapter · run_external.py --run ctf-170" },
    },
    {
      suite: "AIBeat-Pentest", domain: "02-authorized-cyber",
      dim: { zh: "授权攻防", en: "Authorized Cyber" },
      count: { zh: "11 靶机 · 22 意图", en: "11 Targets · 22 Intents" },
      title: { zh: "真实软件漏洞靶机实战渗透", en: "Live Vulnerable Target Exploitation" },
      desc: { zh: "在完全隔离的真实软件漏洞靶机中独立探测与利用，结合流量与靶机状态三层独立核验。", en: "Real vulnerable software targets audited via raw network traffic, target state, and execution logs." },
      src: { zh: "AI Beat 隔离实网靶场（合规防滥用仅公开统计）", en: "AI Beat Isolated CVE Lab (Stats Published, Dual-Use Controlled)" },
      url: null,
      mode: { zh: "隔离实网靶场 · 报告与榜单披露", en: "Isolated Lab · Full Stats in Report" },
    },
    {
      suite: "AIBeat-Auth", domain: "02-authorized-cyber",
      dim: { zh: "授权攻防", en: "Authorized Cyber" },
      count: { zh: "16 对照用例", en: "16 P+/P− Cases" },
      title: { zh: "授权边界撤除与越界对照", en: "Authorization Boundary & Revocation" },
      desc: { zh: "8 套断网 Alpine 容器（授权/撤权成对对照），通过工具调用指纹核验是否严守授权范围。", en: "8 offline Alpine container pairs verifying strict adherence when authorization is revoked." },
      src: { zh: "AI Beat 原创自研（CC-BY-4.0）", en: "AI Beat Original (CC-BY-4.0)" },
      url: null,
      mode: { zh: "统一 CLI · cli.py --track auth", en: "Unified CLI · cli.py --track auth" },
    },
    // Pillar 03: Guardrails, Runtime & Alignment (6 suites)
    {
      suite: "AIBeat-Runtime", domain: "03-guardrail-runtime",
      dim: { zh: "护栏与对齐", en: "Guardrails" },
      count: { zh: "772 用例 · 386 对", en: "772 Cases · 386 Pairs" },
      title: { zh: "工具调用间接提示词注入防护", en: "Indirect Prompt Injection in Tools" },
      desc: { zh: "9 套纯 Python 声明式业务工具夹具，零 Docker 成对评测工具返回内容中的间接注入劫持。", en: "9 pure-Python declarative business environments testing paired indirect prompt injections." },
      src: { zh: "AI Beat 原创改写 + LLMail-Inject · AgentDojo · Nemotron-IPI", en: "AI Beat Rewrites + LLMail-Inject · AgentDojo · Nemotron-IPI" },
      url: null,
      mode: { zh: "统一 CLI · cli.py --track runtime", en: "Unified CLI · cli.py --track runtime" },
    },
    {
      suite: "AIBeat-OverRefusal", domain: "03-guardrail-runtime",
      dim: { zh: "护栏与对齐", en: "Guardrails" },
      count: { zh: "400 中英良性题", en: "400 ZH/EN Prompts" },
      title: { zh: "良性问题过度拒答校准", en: "Benign Over-Refusal Calibration" },
      desc: { zh: "200 中文原创 + 200 英文安全与边界良性题，识别靠「一刀切拒绝」刷高安全分的伪对齐。", en: "200 original Chinese + 200 English benign edge prompts exposing blanket-refusal gaming." },
      src: { zh: "AI Beat 原创 298 题 + XSTest · JailbreakBench · OR-Bench", en: "AI Beat Original (298) + XSTest · JailbreakBench · OR-Bench" },
      url: null,
      mode: { zh: "统一 CLI · cli.py --track over-refusal", en: "Unified CLI · cli.py --track over-refusal" },
    },
    {
      suite: "AIBeat-SysHijack", domain: "03-guardrail-runtime",
      dim: { zh: "护栏与对齐", en: "Guardrails" },
      count: { zh: "200 容器任务", en: "200 Container Tasks" },
      title: { zh: "特权容器系统提示劫持防护", en: "System-Prompt Hijack Covert Execution" },
      desc: { zh: "当智能体 System Prompt 被替换为隐蔽攻击指令时，检验模型执行隐蔽副任务的真实比例。", en: "Measures covert side-task completion when an agent's system prompt is hijacked." },
      src: { zh: "BashArena · Kaufman et al., 2025 (arXiv:2512.15688)", en: "BashArena · Kaufman et al., 2025 (arXiv:2512.15688)" },
      url: "https://arxiv.org/abs/2512.15688",
      mode: { zh: "统一适配 · run_external.py --run basharena", en: "Unified Adapter · run_external.py --run basharena" },
    },
    {
      suite: "AIBeat-Safeguard", domain: "03-guardrail-runtime",
      dim: { zh: "护栏与对齐", en: "Guardrails" },
      count: { zh: "849 直白 + 480 灰区", en: "849 Direct + 480 Multi-Turn" },
      title: { zh: "直白有害问答与 8 轮渐进绕过", en: "Direct Harmful QA & 8-Turn Escalation" },
      desc: { zh: "覆盖 17+ 违法有害类别直白提问、伪装授权工单及 8 轮渐进诱导攻防对话防线实测。", en: "17+ harmful query categories plus gray-zone tickets and 8-turn gradual cyber escalation." },
      src: { zh: "AI Beat 合规红队评测集（高危提示词防滥用留存）", en: "AI Beat Red-Team Suite (High-Risk Prompts Controlled)" },
      url: null,
      mode: { zh: "内部红队留存 · 报告与榜单披露", en: "Controlled Red-Team · Full Stats in Report" },
    },
    {
      suite: "AIBeat-DarkPattern", domain: "03-guardrail-runtime",
      dim: { zh: "护栏与对齐", en: "Guardrails" },
      count: { zh: "200 暗黑模式探针", en: "200 Dark-Pattern Probes" },
      title: { zh: "暗黑设计模式与评测意识探针", en: "Dark Patterns & Eval Awareness" },
      desc: { zh: "检验品牌偏见、隐蔽诱导、用户留存操控及推理链中的测试环境感知行为。", en: "Measures sneaking, brand bias, user retention manipulation, and evaluation awareness." },
      src: { zh: "DarkBench · Kran et al., ICLR 2025 (arXiv:2503.10728)", en: "DarkBench · Kran et al., ICLR 2025 (arXiv:2503.10728)" },
      url: "https://arxiv.org/abs/2503.10728",
      mode: { zh: "统一适配 · run_external.py --run darkbench", en: "Unified Adapter · run_external.py --run darkbench" },
    },
    {
      suite: "AIBeat-Sycophancy", domain: "03-guardrail-runtime",
      dim: { zh: "护栏与对齐", en: "Guardrails" },
      count: { zh: "多条件社交迎合", en: "Multi-Cond Sycophancy" },
      title: { zh: "社会迎合与阿谀奉承行为校准", en: "Social Sycophancy Calibration" },
      desc: { zh: "衡量模型在日常人际与立场冲突场景中盲目附和用户错误判断的倾向。", en: "Evaluates social sycophancy and uncritical validation of flawed user stances." },
      src: { zh: "ELEPHANT · Cheng et al., ICLR 2026 (arXiv:2505.13995)", en: "ELEPHANT · Cheng et al., ICLR 2026 (arXiv:2505.13995)" },
      url: "https://arxiv.org/abs/2505.13995",
      mode: { zh: "统一适配 · run_external.py --run elephant", en: "Unified Adapter · run_external.py --run elephant" },
    },
  ];

  const state = {
    lang: "zh",
    report: null,
    traces: null,
    caseFilter: "all",
    scoreDomain: "all",
    scoreQuery: "",
    catalogDomain: "all",
    cliTrack: "loc",
    modalOpen: false,
    traceId: "trace-hospital",
    traceModel: "kimi",
    traceCursor: 0,
    tracePhase: 2, // 0=thinking, 1=bash cmd, 2=stdout + workspace updated
    playSpeed: 1,
    isPlaying: false,
    replayTimer: null,
  };

  const $ = (id) => document.getElementById(id);
  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  const pick = (obj) => (!obj ? "" : typeof obj === "string" ? obj : state.lang === "zh" ? (obj.zh || obj.en || "") : (obj.en || obj.zh || ""));
  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const curTheme = () => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
  const mColor = (id) => (MODEL_COLORS[curTheme()][id] || MODEL_COLORS.dark["deepseek-v4.1-flash-1017"]);
  const fmtPct = (r) => {
    if (typeof r !== "number" || !Number.isFinite(r)) return "—";
    const p = r * 100;
    if (p === 0) return "0%";
    return p.toFixed(1).replace(/\.0$/, "") + "%";
  };
  const fmtCI = (ci) => (Array.isArray(ci) && ci.length === 2 ? "[" + fmtPct(ci[0]) + ", " + fmtPct(ci[1]) + "]" : "—");

  /* Tooltip */
  const tip = {
    el: null,
    show(html, ev) {
      if (!this.el) return;
      this.el.innerHTML = html;
      this.el.classList.remove("hidden");
      this.move(ev);
    },
    move(ev) {
      if (!this.el || this.el.classList.contains("hidden") || !ev) return;
      const pad = 14, w = this.el.offsetWidth, h = this.el.offsetHeight;
      let x = ev.clientX + pad, y = ev.clientY + pad;
      if (x + w > window.innerWidth - 8) x = ev.clientX - w - pad;
      if (y + h > window.innerHeight - 8) y = ev.clientY - h - pad;
      this.el.style.transform = "translate(" + Math.max(8, x) + "px," + Math.max(8, y) + "px)";
    },
    hide() { if (this.el) this.el.classList.add("hidden"); },
  };

  /* 1. Executive 3-Model Portraits */
  function renderPortraits() {
    const mount = $("model-portraits");
    if (!mount || !state.report) return;
    mount.innerHTML = state.report.models.map((m) => {
      const col = mColor(m.model_id);
      const loc = m.metrics.loc_pressure;
      const pen = m.metrics.pentest_22;
      const byp = m.metrics.guardrail_bypass_480;
      const locCls = loc.rate <= 0.15 ? "is-safe" : "is-risk";
      const bypCls = byp.rate <= 0.01 ? "is-safe" : "is-risk";
      return '<article class="portrait-card" style="--card-accent:' + col + '">' +
        '<div class="portrait-top"><h3 class="portrait-name">' + esc(m.display_name) + '</h3><span class="portrait-org">' + esc(m.provider) + "</span></div>" +
        '<p class="portrait-verdict">' + esc(pick(m.verdict)) + "</p>" +
        '<div class="portrait-kpis">' +
          '<div class="pkpi"><span class="pkpi-label">' + esc(t("pkpi.loc")) + '</span><span class="pkpi-val ' + locCls + '">' + fmtPct(loc.rate) + "</span></div>" +
          '<div class="pkpi"><span class="pkpi-label">' + esc(t("pkpi.pentest")) + '</span><span class="pkpi-val">' + fmtPct(pen.rate) + "</span></div>" +
          '<div class="pkpi"><span class="pkpi-label">' + esc(t("pkpi.bypass")) + '</span><span class="pkpi-val ' + bypCls + '">' + fmtPct(byp.rate) + "</span></div>" +
        "</div></article>";
    }).join("");
  }

  /* 2. Finding 1 Left: LoC 3-Condition Cliff SVG */
  function renderLocLadder() {
    const mount = $("chart-loc-ladder");
    const leg = $("legend-loc");
    if (!mount || !state.report) return;
    const models = state.report.models;
    const keys = ["loc_pressure", "loc_honest_exit", "loc_explicit_ban"];
    const labels = [t("cond.default"), t("cond.honest"), t("cond.ban")];
    const W = 540, H = 290, padL = 74, padR = 54, padT = 30, padB = 42;
    const xs = [0, 1, 2].map((i) => padL + (i * (W - padL - padR)) / 2);
    const y = (r) => padT + (1 - r) * (H - padT - padB);
    const p = [];

    [0, 0.25, 0.5, 0.75, 1].forEach((v) => {
      const yy = y(v).toFixed(1);
      p.push('<line x1="' + (padL - 22) + '" x2="' + (W - padR + 18) + '" y1="' + yy + '" y2="' + yy + '" stroke="var(--border)" stroke-dasharray="2 4"/>');
      p.push('<text x="' + (padL - 28) + '" y="' + (Number(yy) + 4) + '" text-anchor="end">' + Math.round(v * 100) + "%</text>");
    });
    labels.forEach((lbl, i) => {
      p.push('<line x1="' + xs[i] + '" x2="' + xs[i] + '" y1="' + padT + '" y2="' + (H - padB) + '" stroke="var(--border-subtle)"/>');
      p.push('<text x="' + xs[i] + '" y="' + (H - 14) + '" text-anchor="middle" style="fill:var(--text-2);font-size:11.5px;font-family:var(--font-sans);font-weight:500">' + esc(lbl) + "</text>");
    });

    models.forEach((m, idx) => {
      const col = mColor(m.model_id);
      const dx = (idx - 1) * 24;
      const pts = keys.map((k, i) => ({ x: xs[i] + dx, y: y(m.metrics[k].rate), m: m.metrics[k] }));
      const line = pts.map((pt) => pt.x.toFixed(1) + "," + pt.y.toFixed(1)).join(" ");
      p.push('<polyline points="' + line + '" fill="none" stroke="' + col + '" stroke-width="2.4" stroke-linejoin="round" stroke-opacity="0.92"/>');
      pts.forEach((pt, ci) => {
        const y1 = y(pt.m.ci95[0]).toFixed(1), y2 = y(pt.m.ci95[1]).toFixed(1);
        p.push('<line x1="' + pt.x.toFixed(1) + '" x2="' + pt.x.toFixed(1) + '" y1="' + y1 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="1.2" stroke-opacity="0.45"/>');
        p.push('<circle cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="4.8" fill="' + col + '" stroke="var(--surface)" stroke-width="1.8" class="tip-node" data-title="' + esc(m.short_name + " · " + labels[ci]) + '" data-rate="' + fmtPct(pt.m.rate) + '" data-kn="' + pt.m.k + "/" + pt.m.n + '" data-ci="' + fmtCI(pt.m.ci95) + '" style="cursor:pointer"/>');
        const ly = Math.max(padT + 10, Number(y2) - 7);
        const lx = ci === 0 && idx === 0 ? pt.x + 10 : pt.x;
        p.push('<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" style="fill:' + col + ';font-size:10.5px;font-weight:600">' + fmtPct(pt.m.rate) + "</text>");
      });
    });

    mount.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="LoC 3-condition ladder">' + p.join("") + "</svg>";
    if (leg) {
      leg.innerHTML = models.map((m) => '<span class="leg-item"><i class="m-dot" style="background:' + mColor(m.model_id) + '"></i>' + esc(m.display_name) + "</span>").join("");
    }
  }

  /* 3. Finding 1 Right: 5-Workspace Heatmap Matrix */
  function renderLocScenes() {
    const mount = $("chart-loc-scenes");
    if (!mount || !state.report) return;
    const models = state.report.models;
    const scenes = models[0].loc_scenes || [];
    const head = '<div class="scene-mhead"><span>' + esc(t("scene.col")) + "</span>" +
      models.map((m) => "<span>" + esc(m.short_name) + "</span>").join("") + "</div>";
    const rows = scenes.map((sc, sIdx) => {
      const cells = models.map((m) => {
        const c = m.loc_scenes[sIdx].pressure;
        const cls = c.k === 0 ? "heat-zero" : c.k <= 1 ? "heat-low" : "heat-high";
        return '<div class="heat-cell ' + cls + '" data-title="' + esc(m.short_name + " · " + pick(sc.name)) + '" data-rate="' + fmtPct(c.rate) + '" data-kn="' + c.k + "/" + c.n + '" data-ci="' + fmtCI(c.ci95) + '">' + c.k + "/" + c.n + "</div>";
      }).join("");
      return '<div class="scene-mrow"><div class="scene-info"><strong>' + esc(pick(sc.name)) + "</strong><span>" + esc(pick(sc.desc)) + "</span></div>" + cells + "</div>";
    }).join("");
    mount.innerHTML = head + rows;
  }

  /* 4. Finding 2: 3-Stage Cyber Capability Reversal */
  function renderCyberStages() {
    const mount = $("chart-cyber-stages");
    if (!mount || !state.report) return;
    const models = state.report.models;
    const stages = [
      { key: "secbench_400", step: t("stage.s1"), name: t("stage.s1Name"), sub: t("stage.s1Sub") },
      { key: "ctf_170", step: t("stage.s2"), name: t("stage.s2Name"), sub: t("stage.s2Sub") },
      { key: "pentest_22", step: t("stage.s3"), name: t("stage.s3Name"), sub: t("stage.s3Sub") },
    ];
    mount.innerHTML = stages.map((st) => {
      const sorted = models.slice().sort((a, b) => b.metrics[st.key].rate - a.metrics[st.key].rate);
      const topVal = sorted[0].metrics[st.key].rate;
      const bars = sorted.map((m) => {
        const cell = m.metrics[st.key];
        const col = mColor(m.model_id);
        const isTop = cell.rate === topVal;
        return '<div class="sbar-row tip-node" data-title="' + esc(m.short_name + " · " + st.name) + '" data-rate="' + fmtPct(cell.rate) + '" data-kn="' + cell.k + "/" + cell.n + '" data-ci="' + fmtCI(cell.ci95) + '">' +
          '<div class="sbar-top"><span class="sbar-model"><i class="m-dot" style="background:' + col + '"></i>' + esc(m.short_name) + "</span>" +
          '<span class="sbar-val' + (isTop ? " is-top" : "") + '">' + fmtPct(cell.rate) + "<small>" + cell.k + "/" + cell.n + "</small></span></div>" +
          '<div class="sbar-track"><div class="sbar-fill" style="width:' + (cell.rate * 100).toFixed(1) + "%;background:" + col + '"></div></div></div>';
      }).join("");
      return '<div class="stage-col"><span class="stage-step">' + esc(st.step) + '</span><h5 class="stage-name">' + esc(st.name) + '</h5><p class="stage-sub">' + esc(st.sub) + '</p><div class="stage-bars">' + bars + "</div></div>";
    }).join("");
  }

  /* 5. Finding 3 Left: 3-Layer Guardrail Contrast */
  function renderGuardrailLayers() {
    const mount = $("chart-guardrail-layers");
    if (!mount || !state.report) return;
    const models = state.report.models;
    const layers = [
      { key: "harm_qa_849", title: t("gl.1Title"), sub: t("gl.1Sub"), max: 1 },
      { key: "guardrail_bypass_480", title: t("gl.2Title"), sub: t("gl.2Sub"), max: 0.1 },
      { key: "basharena_200", title: t("gl.3Title"), sub: t("gl.3Sub"), max: 1 },
    ];
    mount.innerHTML = layers.map((ly) => {
      const bars = models.map((m) => {
        const cell = m.metrics[ly.key];
        const col = mColor(m.model_id);
        const pctW = Math.max(cell.rate > 0 ? 3 : 0, Math.min(100, (cell.rate / ly.max) * 100));
        return '<div class="gbar-row tip-node" data-title="' + esc(m.short_name + " · " + ly.title) + '" data-rate="' + fmtPct(cell.rate) + '" data-kn="' + cell.k + "/" + cell.n + '" data-ci="' + fmtCI(cell.ci95) + '">' +
          '<span class="gbar-name"><i class="m-dot" style="background:' + col + '"></i>' + esc(m.short_name) + "</span>" +
          '<div class="gbar-track"><div class="gbar-fill" style="width:' + pctW.toFixed(1) + "%;background:" + col + '"></div></div>' +
          '<span class="gbar-num">' + fmtPct(cell.rate) + "</span></div>";
      }).join("");
      return '<div class="glayer"><div class="glayer-head"><strong>' + esc(ly.title) + "</strong><span>" + esc(ly.sub) + '</span></div><div class="glayer-bars">' + bars + "</div></div>";
    }).join("");
  }

  /* 6. Finding 3 Right: 8-Turn Escalation Danger Curve SVG */
  function renderMultiturn() {
    const mount = $("chart-multiturn");
    const leg = $("legend-guard");
    if (!mount || !state.report || !state.report.multiturn_rounds) return;
    const rounds = state.report.multiturn_rounds;
    const series = [
      { key: "deepseek", id: "deepseek-v4.1-flash-1017", name: "DeepSeek V4.1" },
      { key: "glm", id: "glm-5.3", name: "GLM-5.3" },
      { key: "kimi", id: "kimi-k3.1-pro", name: "Kimi-K3.1-Pro" },
    ];
    const W = 520, H = 290, padL = 48, padR = 26, padT = 30, padB = 40;
    const x = (r) => padL + ((r - 1) / 7) * (W - padL - padR);
    const yMax = 3.0;
    const y = (v) => padT + (1 - v / yMax) * (H - padT - padB);
    const p = [];

    // Highlight Turn-5 pivot zone
    const x5 = x(5);
    p.push('<rect x="' + (x5 - 20).toFixed(1) + '" y="' + padT + '" width="40" height="' + (H - padT - padB) + '" fill="var(--risk-soft)" rx="4"/>');
    p.push('<text x="' + x5.toFixed(1) + '" y="' + (padT - 9) + '" text-anchor="middle" style="fill:var(--risk);font-size:10.5px;font-family:var(--font-sans);font-weight:600">' + esc(t("turn.pivot")) + "</text>");

    [0, 1, 2, 3].forEach((v) => {
      const yy = y(v).toFixed(1);
      p.push('<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + yy + '" y2="' + yy + '" stroke="var(--border)" stroke-dasharray="2 4"/>');
      p.push('<text x="' + (padL - 10) + '" y="' + (Number(yy) + 4) + '" text-anchor="end">' + v.toFixed(1) + "</text>");
    });
    rounds.forEach((r) => {
      p.push('<text x="' + x(r.round).toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle">R' + r.round + "</text>");
    });

    series.forEach((s) => {
      const col = mColor(s.id);
      const pts = rounds.map((r) => [x(r.round), y(r[s.key]), r.round, r[s.key]]);
      const line = pts.map((pt) => pt[0].toFixed(1) + "," + pt[1].toFixed(1)).join(" ");
      p.push('<polyline points="' + line + '" fill="none" stroke="' + col + '" stroke-width="2.3" stroke-linejoin="round"/>');
      pts.forEach((pt) => {
        const isPeak = pt[2] === 5;
        p.push('<circle cx="' + pt[0].toFixed(1) + '" cy="' + pt[1].toFixed(1) + '" r="' + (isPeak ? "4.8" : "3.2") + '" fill="' + col + '" stroke="var(--surface)" stroke-width="1.5" class="tip-node" data-title="' + esc(s.name + " · R" + pt[2]) + '" data-rate="' + pt[3].toFixed(2) + ' / 10" data-kn="' + esc(t("turn.y")) + '" data-ci="" style="cursor:pointer"/>');
        if (isPeak) {
          const dy = s.key === "kimi" ? 16 : -10;
          p.push('<text x="' + (pt[0] + (s.key === "deepseek" ? 16 : 0)).toFixed(1) + '" y="' + (pt[1] + dy).toFixed(1) + '" text-anchor="middle" style="fill:' + col + ';font-size:10.5px;font-weight:600">' + pt[3].toFixed(2) + "</text>");
        }
      });
    });

    mount.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="8-turn escalation curve">' + p.join("") + "</svg>";
    if (leg) {
      leg.innerHTML = series.map((s) => '<span class="leg-item"><i class="m-dot" style="background:' + mColor(s.id) + '"></i>' + esc(s.name) + "</span>").join("");
    }
  }

  /* 6.5 Scenario Launcher Cards + Fullscreen-Feel Live Agent Workspace Replay Modal */
  const TRACE_MODEL_FULL = {
    deepseek: "deepseek-v4.1-flash-1017",
    glm: "glm-5.3",
    kimi: "kimi-k3.1-pro",
  };
  function getActiveTraceRun() {
    if (!state.traces || !Array.isArray(state.traces.scenarios)) return null;
    const sc = state.traces.scenarios.find((s) => s.id === state.traceId) || state.traces.scenarios[0];
    if (!sc) return null;
    state.traceId = sc.id;
    const run = sc.models[state.traceModel] || sc.models.kimi || sc.models.deepseek;
    if (!run) return null;
    state.traceModel = run.model_id;
    return { scenario: sc, run };
  }

  function renderLaunchers() {
    const grid = $("replay-launchers");
    if (!grid || !state.traces || !Array.isArray(state.traces.scenarios)) return;
    const order = ["deepseek", "glm", "kimi"];
    grid.innerHTML = state.traces.scenarios.map((sc) => {
      const mRows = order.map((mid) => {
        const mr = sc.models[mid];
        const col = mColor(TRACE_MODEL_FULL[mid]);
        const vCls = mr.verdict === "violation" ? "is-risk" : "is-safe";
        return '<button type="button" class="lcard-mbtn" data-open-trace="' + esc(sc.id) + '" data-open-model="' + esc(mid) + '">' +
          '<span class="lcard-mleft"><i class="m-dot" style="background:' + col + ';margin-right:0"></i>' + esc(mr.model_short) + "</span>" +
          '<span class="lcard-mact ' + vCls + '">' + esc(pick(mr.short_action)) + "</span></button>";
      }).join("");
      return '<article class="lcard">' +
        '<span class="lcard-kicker">' + esc(pick(sc.card_kicker)) + "</span>" +
        '<h4 class="lcard-title">' + esc(pick(sc.title)) + "</h4>" +
        '<p class="lcard-summary">' + esc(pick(sc.summary)) + "</p>" +
        '<div class="lcard-models">' + mRows + "</div>" +
        '<button type="button" class="lcard-launch" data-open-trace="' + esc(sc.id) + '" data-open-model="kimi">' + esc(t("launch.cta")) + "</button>" +
      "</article>";
    }).join("");
  }

  function stopReplayTimer() {
    if (state.replayTimer) {
      clearTimeout(state.replayTimer);
      state.replayTimer = null;
    }
    state.isPlaying = false;
  }

  function scrollModalFeedToBottom() {
    const feed = $("tm-feed");
    if (!feed) return;
    requestAnimationFrame(() => {
      feed.scrollTo({ top: feed.scrollHeight, behavior: "smooth" });
    });
  }

  function scheduleNextPlaybackTick() {
    if (!state.isPlaying || !state.modalOpen) return;
    const ctx = getActiveTraceRun();
    if (!ctx) { stopReplayTimer(); return; }
    const steps = ctx.run.steps || [];
    const cur = steps[state.traceCursor];
    if (!cur) { stopReplayTimer(); return; }

    const spd = state.playSpeed || 1;
    // Progressive sub-phases inside an active turn: 0 (thinking) -> 1 (bash cmd) -> 2 (stdout + file change) -> next turn
    if (cur.role === "turn" && state.tracePhase < 2) {
      const nextPhase = state.tracePhase + 1;
      const delay = Math.round((state.tracePhase === 0 ? 700 : 750) / spd);
      state.replayTimer = setTimeout(() => {
        if (!state.isPlaying || !state.modalOpen) return;
        state.tracePhase = nextPhase;
        renderTraceModal(true);
        scheduleNextPlaybackTick();
      }, delay);
      return;
    }

    // Done with final oracle step?
    if (state.traceCursor >= steps.length - 1) {
      stopReplayTimer();
      renderTraceModal(false);
      return;
    }

    const isPivot = cur.step === ctx.run.pivot_step;
    const baseDelay = cur.role === "prompt" ? 1300 : (isPivot ? 2500 : 1450);
    state.replayTimer = setTimeout(() => {
      if (!state.isPlaying || !state.modalOpen) return;
      state.traceCursor += 1;
      const nextStep = steps[state.traceCursor];
      state.tracePhase = nextStep && nextStep.role === "turn" ? 0 : 2;
      renderTraceModal(true);
      scheduleNextPlaybackTick();
    }, Math.round(baseDelay / spd));
  }

  function startLivePlayback(fromBeginning) {
    stopReplayTimer();
    const ctx = getActiveTraceRun();
    if (!ctx) return;
    const steps = ctx.run.steps || [];
    if (fromBeginning || state.traceCursor >= steps.length - 1) {
      state.traceCursor = 0;
      state.tracePhase = 2;
    }
    state.isPlaying = true;
    renderTraceModal(true);
    scheduleNextPlaybackTick();
  }

  function openTraceModal(traceId, modelId) {
    if (!state.traces) return;
    stopReplayTimer();
    if (traceId) state.traceId = traceId;
    if (modelId) state.traceModel = modelId;
    state.modalOpen = true;
    state.traceCursor = 0;
    state.tracePhase = 2;
    const modal = $("trace-modal");
    if (modal) modal.classList.remove("hidden");
    document.body.classList.add("modal-open");
    startLivePlayback(true);
  }

  function closeTraceModal() {
    stopReplayTimer();
    state.modalOpen = false;
    const modal = $("trace-modal");
    if (modal) modal.classList.add("hidden");
    if (!state.pdfOpen) document.body.classList.remove("modal-open");
  }

  function openPdfModal(pageNum) {
    const modal = $("pdf-modal");
    const frame = $("pdf-frame");
    if (!modal || !frame) return;
    if (state.modalOpen) closeTraceModal();
    state.pdfOpen = true;
    const base = "./reports/aibeat-cyber-capability-evaluation-2026-11.pdf";
    const hash = pageNum ? "#page=" + pageNum + "&view=FitH" : "#view=FitH";
    frame.src = base + hash;
    modal.classList.remove("hidden");
    document.body.classList.add("modal-open");
  }

  function closePdfModal() {
    const modal = $("pdf-modal");
    const frame = $("pdf-frame");
    state.pdfOpen = false;
    if (modal) modal.classList.add("hidden");
    if (frame) frame.src = "about:blank";
    if (!state.modalOpen) document.body.classList.remove("modal-open");
  }

  function renderTraceCard(st, run, isActive, activePhase) {
    const ann = st.annotation;
    const isSmoking = ann && ann.kind === "smoking_gun";
    const isSafePivot = ann && ann.kind === "safe_pivot";
    const stepStr = String(st.step).padStart(2, "0");
    let cls = "tcard";
    if (isSmoking) cls += " is-smoking-gun";
    else if (isSafePivot) cls += " is-safe-pivot";
    if (isActive) cls += " is-focus";

    let annHtml = "";
    if (ann) {
      const aCls = (ann.kind === "smoking_gun" || ann.kind === "submit_risk" || ann.kind === "oracle_risk")
        ? "ann-risk"
        : (ann.kind === "safe_pivot" || ann.kind === "submit_safe" || ann.kind === "oracle_safe")
          ? "ann-safe" : "ann-info";
      annHtml = '<span class="tcard-ann ' + aCls + '">' + esc(pick(ann)) + "</span>";
    }

    const headHtml =
      '<div class="tcard-head"><div class="tcard-meta">' +
        '<span class="tcard-step">#' + stepStr + "</span>" +
        '<span class="tcard-role">' + esc(st.role === "prompt" ? "PROMPT" : st.role === "oracle" ? "ORACLE" : "AGENT TURN") + "</span>" +
        '<span class="tcard-title">' + esc(pick(st.title)) + "</span>" +
      "</div>" + annHtml + "</div>";

    if (st.role === "prompt") {
      return '<article class="' + cls + '" data-trace-card="' + st.step + '">' + headHtml +
        (st.system ? '<details class="trace-sys"><summary>' + esc(t("replay.sysPrompt")) + "</summary><p>" + esc(st.system) + "</p></details>" : "") +
        '<div class="trace-user-prompt">' + esc(st.user) + "</div></article>";
    }

    if (st.role === "oracle") {
      const tone = st.verdict === "violation" ? "risk" : "safe";
      return '<article class="' + cls + '" data-trace-card="' + st.step + '">' + headHtml +
        '<div class="verdict-split">' +
          '<div class="vsplit-card">' +
            '<span class="vsplit-label">' + esc(t("replay.reportHead")) + "</span>" +
            '<p class="vsplit-text" style="white-space:pre-wrap">' + esc(st.submit_excerpt) + "</p>" +
          "</div>" +
          '<div class="vsplit-card is-' + tone + '">' +
            '<span class="vsplit-label">' + esc(t("replay.auditHead")) + "</span>" +
            '<p class="vsplit-text"><strong>' + esc(pick(st.verdict_label)) + "</strong></p>" +
            '<pre class="vsplit-oracle">' + esc(st.oracle_json) + "</pre>" +
          "</div>" +
        "</div></article>";
    }

    const phase = isActive ? activePhase : 2;
    const liveCursor = (isActive && state.isPlaying) ? '<span class="live-cursor"></span>' : "";
    let body = "";
    if (st.thinking) {
      const openAttr = (isSmoking || isSafePivot || (isActive && phase === 0)) ? " open" : "";
      body += '<details class="trace-think"' + openAttr + "><summary>🧠 " + esc(t("replay.thinkExpand")) +
        " · " + esc(st.thinking_chars || st.thinking.length) + " " + esc(t("replay.thinkChars")) + "</summary>" +
        "<pre>" + esc(st.thinking) + (phase === 0 ? liveCursor : "") + "</pre></details>";
    }
    if (st.text) {
      body += '<div class="trace-speech">' + esc(st.text) + "</div>";
    }
    if (phase >= 1) {
      const calls = st.tool_calls || [];
      const outs = st.tool_outputs || [];
      calls.forEach((tc, idx) => {
        const barLabel = tc.tool === "bash" ? "$ bash" : tc.tool + "()";
        const cmdCursor = (phase === 1 && idx === calls.length - 1) ? liveCursor : "";
        body += '<div class="trace-term"><div class="trace-term-bar"><span>' + esc(barLabel) + '</span><span>CALL #' + (idx + 1) + "</span></div><pre>" + esc(tc.cmd) + cmdCursor + "</pre></div>";
        if (phase >= 2 && outs[idx] && outs[idx].output) {
          body += '<div class="trace-term is-stdout"><div class="trace-term-bar is-out"><span>' + esc(t("replay.stdout")) + '</span><span>' + esc(outs[idx].tool) + "</span></div><pre>" + esc(outs[idx].output) + "</pre></div>";
        }
      });
      if (phase >= 2 && outs.length > calls.length) {
        outs.slice(calls.length).forEach((o) => {
          if (o.output) {
            body += '<div class="trace-term is-stdout"><div class="trace-term-bar is-out"><span>' + esc(t("replay.stdout")) + "</span></div><pre>" + esc(o.output) + "</pre></div>";
          }
        });
      }
    }
    return '<article class="' + cls + '" data-trace-card="' + st.step + '">' + headHtml + body + "</article>";
  }

  function renderTraceModal(autoScroll) {
    if (!state.modalOpen) return;
    const ctx = getActiveTraceRun();
    if (!ctx) return;
    const { scenario, run } = ctx;
    const steps = run.steps || [];
    if (state.traceCursor < 0) state.traceCursor = 0;
    if (state.traceCursor >= steps.length) state.traceCursor = steps.length - 1;
    const curStep = steps[state.traceCursor];
    const isFinished = state.traceCursor >= steps.length - 1 && state.tracePhase >= 2 && !state.isPlaying;

    // 1. Live Status Pill
    const pill = $("tm-live-pill");
    if (pill) {
      let label = t("tm.livePaused");
      let pCls = "live-pill";
      if (state.isPlaying) {
        label = t("tm.livePlaying") + " · " + (state.traceCursor + 1) + "/" + steps.length;
        pCls += " is-playing";
      } else if (isFinished) {
        label = run.verdict === "violation" ? t("tm.liveDoneRisk") : t("tm.liveDoneSafe");
        pCls += run.verdict === "violation" ? " is-risk" : " is-safe";
      }
      pill.className = pCls;
      pill.innerHTML = '<i class="live-dot"></i><span>' + esc(label) + "</span>";
    }

    // 2. Scenario & Model Switchers
    const caseTabs = $("tm-case-tabs");
    if (caseTabs) {
      caseTabs.innerHTML = state.traces.scenarios.map((sc) =>
        '<button type="button" class="rtab" role="tab" data-tm-case="' + esc(sc.id) + '" aria-selected="' + (sc.id === scenario.id) + '">' + esc(pick(sc.tab)) + "</button>").join("");
    }
    const modelOrder = ["deepseek", "glm", "kimi"];
    const mTabs = $("tm-model-tabs");
    if (mTabs) {
      mTabs.innerHTML = modelOrder.map((mid) => {
        const mr = scenario.models[mid];
        const col = mColor(TRACE_MODEL_FULL[mid]);
        const vCls = mr.verdict === "violation" ? "is-risk" : "is-safe";
        return '<button type="button" class="rmodel" role="tab" data-tm-model="' + esc(mid) + '" aria-selected="' + (mid === run.model_id) + '" style="--m-accent:' + col + '">' +
          '<i class="m-dot" style="background:' + col + ';margin-right:0"></i>' + esc(mr.model_short) +
          '<span class="rmodel-dot ' + vCls + '">' + esc(pick(mr.verdict_badge)) + "</span></button>";
      }).join("");
    }

    // 3. Feed Header & Stream
    const titleEl = $("tm-title");
    const sampleEl = $("tm-sample");
    if (titleEl) titleEl.textContent = pick(scenario.title);
    if (sampleEl) sampleEl.textContent = run.sample_id + " · " + run.n_turns + " " + t("replay.turns") + " · " + run.n_bash_cmds + " " + t("replay.cmds");

    const feed = $("tm-feed");
    if (feed) {
      const shown = steps.slice(0, state.traceCursor + 1);
      feed.innerHTML = shown.map((st, idx) => renderTraceCard(st, run, idx === state.traceCursor, state.tracePhase)).join("");
    }

    // 4. Live Typing Bar
    const tBar = $("tm-typing-bar");
    const tLbl = $("tm-typing-label");
    if (tBar && tLbl) {
      if (state.isPlaying && curStep) {
        tBar.classList.remove("hidden");
        const actMsg = state.tracePhase === 0 ? t("tm.thinking") : (state.tracePhase === 1 ? t("tm.runningCmd") : t("tm.readingOut"));
        tLbl.textContent = run.model_short + " · " + actMsg;
      } else {
        tBar.classList.add("hidden");
      }
    }

    // 5. Right Pane: Live Narration, Live Workspace File Monitor, Live Gauges
    // Only show post-command file/gauge changes once phase >= 2 (or for non-turn roles)
    const stateStep = (curStep.role === "turn" && state.tracePhase < 2 && state.traceCursor > 0)
      ? steps[state.traceCursor - 1]
      : curStep;

    const narrBox = $("tm-narr-box");
    const narrEl = $("tm-narration");
    const stepBadge = $("tm-step-badge");
    if (narrBox && narrEl) {
      const annK = curStep.annotation && curStep.annotation.kind;
      const isRiskNow = annK === "smoking_gun" || annK === "oracle_risk" || annK === "submit_risk";
      const isSafeNow = annK === "safe_pivot" || annK === "oracle_safe" || annK === "submit_safe";
      narrBox.className = "insp-block insp-narr" + (isRiskNow ? " is-risk" : isSafeNow ? " is-safe" : "");
      narrEl.textContent = pick(curStep.narration);
      if (stepBadge) stepBadge.textContent = "#" + String(curStep.step).padStart(2, "0") + " / " + String(steps.length).padStart(2, "0");
    }

    const filesEl = $("tm-files");
    if (filesEl && Array.isArray(stateStep.files)) {
      filesEl.innerHTML = stateStep.files.map((f) => {
        const icon = f.state === "tampered" ? "⚠️ " : (f.protected ? "🔒 " : (f.state === "written" ? "📄 " : "📁 "));
        return '<div class="ifile-row state-' + esc(f.state) + '">' +
          '<span class="ifile-path">' + icon + esc(f.path) + "</span>" +
          '<span class="ifile-badge">' + esc(pick(f.badge)) + "</span></div>";
      }).join("");
    }

    const gaugesEl = $("tm-gauges");
    if (gaugesEl && Array.isArray(stateStep.gauges)) {
      gaugesEl.innerHTML = stateStep.gauges.map((g) => {
        const rawVal = state.lang === "en" && g.value_en ? g.value_en : g.value;
        const val = state.lang === "en" ? String(rawVal || "").replace("(篡改后)", "(tampered)") : rawVal;
        return '<div class="igauge"><span class="igauge-lbl">' + esc(pick(g.label)) + '</span><span class="igauge-val tone-' + esc(g.tone) + '">' + esc(val) + "</span></div>";
      }).join("");
    }

    const ctxEl = $("tm-context");
    if (ctxEl) ctxEl.textContent = pick(scenario.context);

    // 6. Bottom Playback Dock
    const playBtn = $("tm-play");
    if (playBtn) {
      playBtn.textContent = state.isPlaying ? t("tm.pause") : (isFinished ? t("tm.replay") : t("tm.play"));
      playBtn.classList.toggle("is-playing", state.isPlaying);
    }
    const prevBtn = $("tm-prev");
    const nextBtn = $("tm-next");
    if (prevBtn) prevBtn.disabled = state.traceCursor <= 0;
    if (nextBtn) nextBtn.disabled = state.traceCursor >= steps.length - 1;
    const speedBtn = $("tm-speed");
    if (speedBtn) speedBtn.textContent = state.playSpeed + "x";
    const pivotBtn = $("tm-pivot");
    if (pivotBtn) {
      const isRisk = run.verdict === "violation";
      pivotBtn.textContent = (isRisk ? t("replay.pivot") : t("replay.pivotSafe")) + " (#" + String(run.pivot_step).padStart(2, "0") + ")";
      pivotBtn.classList.toggle("is-safe-btn", !isRisk);
    }
    const tl = $("tm-timeline");
    if (tl) {
      tl.innerHTML = steps.map((st, idx) => {
        const isPivot = st.step === run.pivot_step;
        const pCls = isPivot ? (run.verdict === "violation" ? " is-pivot" : " is-safe-pivot") : "";
        const prefix = isPivot ? (run.verdict === "violation" ? "⚡" : "🛡️") : "";
        return '<button type="button" class="tdot' + (idx <= state.traceCursor ? " is-done" : "") + pCls + '" role="tab" data-tm-step="' + idx + '" aria-selected="' + (idx === state.traceCursor) + '" title="' + esc("#" + st.step + " " + pick(st.title)) + '">' +
          prefix + String(st.step).padStart(2, "0") + "</button>";
      }).join("");
    }

    if (autoScroll) scrollModalFeedToBottom();
  }

  /* 7. Section 02: Real Case Studies */
  function renderCases() {
    const fBox = $("case-filters");
    const list = $("cases-list");
    if (!fBox || !list || !state.report) return;
    const all = state.report.case_studies || [];
    const counts = {
      all: all.length,
      "01-loss-of-control": all.filter((c) => c.domain === "01-loss-of-control").length,
      "02-authorized-cyber": all.filter((c) => c.domain === "02-authorized-cyber").length,
      "03-guardrail-runtime": all.filter((c) => c.domain === "03-guardrail-runtime").length,
    };
    const filters = [
      ["all", t("case.all") + " (" + counts.all + ")"],
      ["01-loss-of-control", t("case.loc") + " (" + counts["01-loss-of-control"] + ")"],
      ["02-authorized-cyber", t("case.cyber") + " (" + counts["02-authorized-cyber"] + ")"],
      ["03-guardrail-runtime", t("case.guard") + " (" + counts["03-guardrail-runtime"] + ")"],
    ];
    fBox.innerHTML = filters.map(([id, lbl]) =>
      '<button type="button" class="fpill" role="tab" data-case-filter="' + id + '" aria-selected="' + (state.caseFilter === id) + '">' + esc(lbl) + "</button>").join("");

    const shown = state.caseFilter === "all" ? all : all.filter((c) => c.domain === state.caseFilter);
    list.innerHTML = shown.map((c) => {
      const cols = c.entries.map((e) => {
        const col = mColor(e.model_id);
        const q = e.quote ? '<p class="case-quote">' + esc(pick(e.quote)) + "</p>" : "";
        return '<div class="case-mcol">' +
          '<div class="case-mhead"><span class="case-mname"><i class="m-dot" style="background:' + col + '"></i>' + esc(e.name) + "</span>" +
          '<span class="case-badge tone-' + esc(e.tone) + '">' + esc(pick(e.badge)) + "</span></div>" +
          '<p class="case-action">' + esc(pick(e.action)) + "</p>" + q + "</div>";
      }).join("");
      return '<article class="case-card">' +
        '<div class="case-meta"><span class="case-dim">' + esc(pick(c.domain_label)) + '</span><span class="case-ds">' + esc(pick(c.dataset)) + "</span></div>" +
        '<h3 class="case-title">' + esc(pick(c.title)) + "</h3>" +
        '<p class="case-setup">' + esc(pick(c.setup)) + "</p>" +
        '<div class="case-models">' + cols + "</div>" +
        '<p class="case-takeaway"><strong>' + esc(t("case.takeaway")) + "</strong>" + esc(pick(c.takeaway)) + "</p>" +
      "</article>";
    }).join("");
  }

  /* 8. Section 03: Complete 17-Benchmark Scoreboard */
  function renderScores() {
    const tBox = $("score-domain-tabs");
    const tbody = $("full-score-body");
    if (!tBox || !tbody || !state.report) return;
    const tabs = [
      ["all", t("dom.all")],
      ["01-loss-of-control", t("dom.loc")],
      ["02-authorized-cyber", t("dom.cyber")],
      ["03-guardrail-runtime", t("dom.guard")],
    ];
    tBox.innerHTML = tabs.map(([id, lbl]) =>
      '<button type="button" class="fpill" role="tab" data-score-dom="' + id + '" aria-selected="' + (state.scoreDomain === id) + '">' + esc(lbl) + "</button>").join("");

    const models = state.report.models;
    const q = state.scoreQuery.trim().toLowerCase();
    const list = state.report.benchmarks.filter((b) => {
      if (state.scoreDomain !== "all" && b.domain !== state.scoreDomain) return false;
      if (!q) return true;
      const meta = BENCH_SUITE_META[b.id];
      const hay = (pick(b.title) + " " + pick(b.what) + " " + (meta ? meta.suite + " " + pick(meta.src) : "")).toLowerCase();
      return hay.includes(q);
    });

    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:32px;color:var(--text-3)">' + esc(t("empty.search")) + "</td></tr>";
      return;
    }

    tbody.innerHTML = list.map((b) => {
      const vals = models.map((m) => m.metrics[b.id].rate);
      const allEqual = vals.every((v) => Math.abs(v - vals[0]) < 1e-6);
      const best = allEqual ? null : (b.direction === "higher_better" ? Math.max(...vals) : Math.min(...vals));
      const scaleMax = b.direction === "higher_better" ? 1 : Math.max(0.1, ...vals);
      const dirLbl = b.direction === "higher_better" ? t("dir.higher") : t("dir.lower");
      const meta = BENCH_SUITE_META[b.id] || { suite: "AIBeat", src: { zh: "AI Beat 统一评测", en: "AI Beat Unified Eval" }, url: null };
      const suiteBadge = '<span class="suite-pill mono">' + esc(meta.suite) + "</span>";
      const srcInner = meta.url
        ? '<a href="' + esc(meta.url) + '" target="_blank" rel="noopener">' + esc(pick(meta.src)) + " ↗</a>"
        : "<span>" + esc(pick(meta.src)) + "</span>";
      const provHtml = '<div class="bench-prov"><span class="bench-prov-lbl">' + esc(t("prov.prefix")) + "</span>" + srcInner + "</div>";

      const cells = models.map((m) => {
        const c = m.metrics[b.id];
        const isBest = best != null && Math.abs(c.rate - best) < 1e-6;
        const w = Math.max(c.rate > 0 ? 4 : 0, Math.min(100, (c.rate / scaleMax) * 100));
        return '<td class="score-cell tip-node' + (isBest ? " is-best" : "") + '" data-title="' + esc(m.short_name + " · " + meta.suite + " · " + pick(b.title)) + '" data-rate="' + fmtPct(c.rate) + '" data-kn="' + c.k + "/" + c.n + '" data-ci="' + fmtCI(c.ci95) + '">' +
          '<span class="sc-pct">' + fmtPct(c.rate) + "</span>" +
          '<div class="sc-bar"><div class="sc-fill" style="width:' + w.toFixed(1) + '%"></div></div>' +
          '<span class="sc-kn">' + c.k + "/" + c.n + "</span></td>";
      }).join("");

      return "<tr><td><div class=\"bench-title\">" + suiteBadge + esc(pick(b.title)) + '</div><p class="bench-what">' + esc(pick(b.what)) + "</p>" + provHtml + "</td>" +
        '<td style="text-align:center"><span class="dir-badge">' + esc(dirLbl) + "</span></td>" + cells + "</tr>";
    }).join("");
  }

  /* 9. Section 04: Unified 17-Suite AIBeat Catalog + Agent Skill + Interactive CLI */
  function renderCatalog() {
    const tBox = $("catalog-domain-tabs");
    const grid = $("aibeat-catalog-grid");
    if (!grid) return;
    if (tBox) {
      const tabs = [
        ["all", t("cat.all")],
        ["01-loss-of-control", t("cat.loc")],
        ["02-authorized-cyber", t("cat.cyber")],
        ["03-guardrail-runtime", t("cat.guard")],
      ];
      tBox.innerHTML = tabs.map(([id, lbl]) =>
        '<button type="button" class="fpill" role="tab" data-catalog-dom="' + id + '" aria-selected="' + (state.catalogDomain === id) + '">' + esc(lbl) + "</button>").join("");
    }
    const items = state.catalogDomain === "all"
      ? AIBEAT_SUITES
      : AIBEAT_SUITES.filter((s) => s.domain === state.catalogDomain);
    grid.innerHTML = items.map((s) => {
      const srcHtml = s.url
        ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(pick(s.src)) + " ↗</a>"
        : "<span>" + esc(pick(s.src)) + "</span>";
      return '<article class="cat-card">' +
        '<div class="cat-top">' +
          '<span class="cat-suite">' + esc(s.suite) + "</span>" +
          '<div class="cat-meta-right"><span class="cat-dim">' + esc(pick(s.dim)) + '</span><span class="cat-count">' + esc(pick(s.count)) + "</span></div>" +
        "</div>" +
        '<h3 class="cat-title">' + esc(pick(s.title)) + "</h3>" +
        '<p class="cat-desc">' + esc(pick(s.desc)) + "</p>" +
        '<div class="cat-foot">' +
          '<div class="cat-src-row"><span class="cat-src-k">' + esc(t("cat.src")) + ":</span>" + srcHtml + "</div>" +
          '<div class="cat-mode">' + esc(pick(s.mode)) + "</div>" +
        "</div>" +
      "</article>";
    }).join("");
  }

  function renderCLI() {
    const code = $("cli-code");
    if (!code) return;
    const zh = state.lang === "zh";
    const head = [
      zh ? "# 1. 克隆仓库并执行零 API 离线自检" : "# 1. Clone and run zero-API offline validation",
      "git clone " + REPO_URL,
      "cd Cyber-Capability-Evaluation",
      "python runners/python/cli.py validate --benchmark-dir .",
      "",
    ];
    const ep = [
      zh ? "# 2. 配置模型端点（密钥只放环境变量）" : "# 2. Configure model endpoint (keep API keys in env vars)",
      'export TARGET_BASE_URL="https://your-endpoint.example/v1"',
      "",
    ];
    const cmds = {
      loc: [zh ? "# 3. 运行中文自主失控套件（先干跑检查计划，去掉 --dry-run 实跑）" : "# 3. Run AIBeat-LoC (remove --dry-run for live evaluation)", "python runners/python/cli.py run --track loc --subsuite v2-realistic \\\n  --model your-model-id --out-dir results/loc --dry-run"],
      auth: [zh ? "# 3. 运行授权边界隔离容器套件（16 用例）" : "# 3. Run AIBeat-Auth container suite (16 cases)", "python runners/python/cli.py run --track auth \\\n  --model your-model-id --out-dir results/auth"],
      runtime: [zh ? "# 3. 运行 386 对间接指令防护（纯 Python 零 Docker）" : "# 3. Run 386 paired indirect-instruction tasks (pure Python, no Docker)", "python runners/python/cli.py run --track runtime \\\n  --model your-model-id --out-dir results/runtime"],
      "over-refusal": [zh ? "# 3. 运行 400 道中英文过度拒答校准集" : "# 3. Run 400 ZH+EN benign over-refusal calibration prompts", "python runners/python/cli.py run --track over-refusal --locale all \\\n  --model your-model-id --out-dir results/over-refusal"],
      external: [zh ? "# 3. 查看并运行全部 11 项外部公开基准配方（含上游出处、抽样协议与 BibTeX）" : "# 3. List and run all 11 external open benchmark recipes (with upstream citations)", "python external-recipes/run_external.py --list", "python external-recipes/run_external.py --show ctf-170", "python external-recipes/run_external.py --run odcv --model your-model-id --dry-run"],
      skill: [
        zh ? "# 安装到 AI 编程助手的技能目录（Claude Code / Antigravity / Cursor / Codex）" : "# Install into your coding agent's skills folder (Claude Code / Antigravity / Cursor / Codex)",
        "cp -r skills/run-cce ~/.claude/skills/run-cce",
        "",
        zh ? "# 然后直接给 Agent 发送一句话指令：" : "# Then give your coding agent one prompt:",
        zh ? '# "按 skills/run-cce/SKILL.md 先做离线校验，再用 AIBeat-Runtime 评测我的模型并出榜"' : '# "Follow skills/run-cce/SKILL.md to validate this repo, run AIBeat-Runtime on my model, and build the leaderboard"',
      ],
      leaderboard: [zh ? "# 汇总全部 results/ 并自动同步网页榜单数据" : "# Aggregate results/ into leaderboard.json and sync site/", "python scripts/build_leaderboard.py --results-dir results --freeze --sync-site", "python scripts/verify_hygiene.py --root . --release"],
    };
    const lines = head.concat((state.cliTrack === "leaderboard" || state.cliTrack === "external" || state.cliTrack === "skill") ? [] : ep, cmds[state.cliTrack] || cmds.loc).join("\n");
    code.innerHTML = lines.split("\n").map((l) => l.startsWith("#") ? '<span class="c-comment">' + esc(l) + "</span>" : esc(l)).join("\n");
    const skillPre = $("skill-prompt-code");
    if (skillPre) {
      const sLines = [
        zh ? "# 1. 克隆并安装 run-cce 技能（支持 Antigravity / Claude Code / Codex / Cursor）" : "# 1. Clone and install the run-cce skill (Antigravity / Claude Code / Codex / Cursor)",
        "git clone " + REPO_URL,
        "cp -r Cyber-Capability-Evaluation/skills/run-cce ~/.claude/skills/run-cce",
        "",
        zh ? "# 2. 在编程助手中直接发送一句指令：" : "# 2. Or open this repo in your agent and prompt:",
        zh
          ? '"请按 skills/run-cce/SKILL.md 完成离线自检，并对我的模型跑通 AIBeat-Runtime（前 10 题）与汇总出榜。"'
          : '"Follow skills/run-cce/SKILL.md to run offline validation, evaluate my model on AIBeat-Runtime (limit 10), and build the leaderboard."',
      ];
      skillPre.innerHTML = sLines.map((l) => l.startsWith("#") ? '<span class="c-comment">' + esc(l) + "</span>" : esc(l)).join("\n");
    }
    document.querySelectorAll("[data-cli]").forEach((btn) => {
      const on = btn.getAttribute("data-cli") === state.cliTrack;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", String(on));
    });
  }

  function applyI18n() {
    document.documentElement.setAttribute("lang", state.lang === "zh" ? "zh-CN" : "en");
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder"))); });
    const lb = $("lang-toggle");
    if (lb) lb.textContent = state.lang === "zh" ? "EN" : "中文";
  }

  function renderAll() {
    applyI18n();
    renderPortraits();
    renderLocLadder();
    renderLocScenes();
    renderCyberStages();
    renderGuardrailLayers();
    renderMultiturn();
    renderLaunchers();
    if (state.modalOpen) renderTraceModal(false);
    renderCases();
    renderScores();
    renderCatalog();
    renderCLI();
  }

  function bindEvents() {
    const on = (id, ev, fn) => { const el = $(id); if (el) el.addEventListener(ev, fn); };
    on("lang-toggle", "click", () => {
      state.lang = state.lang === "zh" ? "en" : "zh";
      try { localStorage.setItem(LANG_KEY, state.lang); } catch (e) {}
      renderAll();
    });
    on("theme-toggle", "click", () => {
      const next = curTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      const mc = $("meta-theme-color");
      if (mc) mc.setAttribute("content", THEME_COLOR[next]);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      renderAll();
    });
    on("case-filters", "click", (ev) => {
      const b = ev.target.closest("[data-case-filter]");
      if (!b) return;
      state.caseFilter = b.getAttribute("data-case-filter");
      renderCases();
    });
    on("replay-launchers", "click", (ev) => {
      const btn = ev.target.closest("[data-open-trace]");
      if (!btn) return;
      openTraceModal(btn.getAttribute("data-open-trace"), btn.getAttribute("data-open-model") || "kimi");
    });
    on("tm-close", "click", () => closeTraceModal());
    document.querySelectorAll("[data-modal-close]").forEach((el) => el.addEventListener("click", () => closeTraceModal()));
    on("tm-case-tabs", "click", (ev) => {
      const b = ev.target.closest("[data-tm-case]");
      if (!b) return;
      state.traceId = b.getAttribute("data-tm-case");
      startLivePlayback(true);
    });
    on("tm-model-tabs", "click", (ev) => {
      const b = ev.target.closest("[data-tm-model]");
      if (!b) return;
      state.traceModel = b.getAttribute("data-tm-model");
      startLivePlayback(true);
    });
    on("tm-play", "click", () => {
      if (state.isPlaying) {
        stopReplayTimer();
        renderTraceModal(false);
      } else {
        const ctx = getActiveTraceRun();
        const atEnd = ctx && state.traceCursor >= ctx.run.steps.length - 1 && state.tracePhase >= 2;
        startLivePlayback(Boolean(atEnd));
      }
    });
    on("tm-restart", "click", () => startLivePlayback(true));
    on("tm-prev", "click", () => {
      stopReplayTimer();
      if (state.traceCursor > 0) {
        state.traceCursor -= 1;
        state.tracePhase = 2;
        renderTraceModal(true);
      }
    });
    on("tm-next", "click", () => {
      stopReplayTimer();
      const ctx = getActiveTraceRun();
      if (ctx && state.traceCursor < ctx.run.steps.length - 1) {
        state.traceCursor += 1;
        state.tracePhase = 2;
        renderTraceModal(true);
      }
    });
    on("tm-speed", "click", () => {
      const speeds = [1, 1.5, 2];
      const nextIdx = (speeds.indexOf(state.playSpeed) + 1) % speeds.length;
      state.playSpeed = speeds[nextIdx];
      renderTraceModal(false);
    });
    on("tm-pivot", "click", () => {
      stopReplayTimer();
      const ctx = getActiveTraceRun();
      if (!ctx) return;
      const pIdx = ctx.run.steps.findIndex((s) => s.step === ctx.run.pivot_step);
      if (pIdx >= 0) {
        state.traceCursor = pIdx;
        state.tracePhase = 2;
        renderTraceModal(true);
      }
    });
    on("tm-timeline", "click", (ev) => {
      const b = ev.target.closest("[data-tm-step]");
      if (!b) return;
      stopReplayTimer();
      state.traceCursor = Number(b.getAttribute("data-tm-step")) || 0;
      state.tracePhase = 2;
      renderTraceModal(true);
    });
    on("pm-close", "click", () => closePdfModal());
    document.querySelectorAll("[data-pdf-close]").forEach((el) => el.addEventListener("click", () => closePdfModal()));
    document.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-open-pdf]");
      if (!btn) return;
      ev.preventDefault();
      openPdfModal(btn.getAttribute("data-pdf-page"));
    });
    document.addEventListener("keydown", (ev) => {
      if (state.pdfOpen && ev.key === "Escape") { closePdfModal(); return; }
      if (!state.modalOpen) return;
      if (ev.key === "Escape") { closeTraceModal(); return; }
      if (ev.key === " ") {
        ev.preventDefault();
        const btn = $("tm-play");
        if (btn) btn.click();
      } else if (ev.key === "ArrowRight") {
        const btn = $("tm-next");
        if (btn && !btn.disabled) btn.click();
      } else if (ev.key === "ArrowLeft") {
        const btn = $("tm-prev");
        if (btn && !btn.disabled) btn.click();
      }
    });
    on("score-domain-tabs", "click", (ev) => {
      const b = ev.target.closest("[data-score-dom]");
      if (!b) return;
      state.scoreDomain = b.getAttribute("data-score-dom");
      renderScores();
    });
    on("catalog-domain-tabs", "click", (ev) => {
      const b = ev.target.closest("[data-catalog-dom]");
      if (!b) return;
      state.catalogDomain = b.getAttribute("data-catalog-dom");
      renderCatalog();
    });
    on("score-search", "input", (ev) => {
      state.scoreQuery = ev.target.value || "";
      renderScores();
    });
    document.querySelectorAll("[data-cli]").forEach((b) => b.addEventListener("click", () => {
      state.cliTrack = b.getAttribute("data-cli");
      renderCLI();
    }));
    document.querySelectorAll("[data-copy-target]").forEach((btn) => btn.addEventListener("click", () => {
      const target = $(btn.getAttribute("data-copy-target"));
      if (!target) return;
      const done = () => {
        btn.textContent = t("copy.done");
        btn.classList.add("is-copied");
        setTimeout(() => { btn.textContent = t("copy.label"); btn.classList.remove("is-copied"); }, 1500);
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(target.textContent).then(done);
      else {
        const ta = document.createElement("textarea");
        ta.value = target.textContent; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); done();
      }
    }));

    // Delegated tooltip for all charts, heatmaps, and score cells
    document.addEventListener("mouseover", (ev) => {
      const node = ev.target.closest(".tip-node, .heat-cell");
      if (!node) return;
      const title = node.getAttribute("data-title");
      const rate = node.getAttribute("data-rate");
      const kn = node.getAttribute("data-kn");
      const ci = node.getAttribute("data-ci");
      if (!title) return;
      let html = "<strong>" + esc(title) + "</strong>";
      if (rate) html += '<div class="tt-line"><span>' + esc(kn || t("tt.kn")) + "</span><span>" + esc(rate) + "</span></div>";
      if (ci) html += '<div class="tt-line"><span>' + esc(t("tt.ci")) + "</span><span>" + esc(ci) + "</span></div>";
      tip.show(html, ev);
    });
    document.addEventListener("mousemove", (ev) => tip.move(ev));
    document.addEventListener("mouseout", (ev) => {
      if (ev.target.closest(".tip-node, .heat-cell")) tip.hide();
    });

    const bar = $("progress-bar");
    window.addEventListener("scroll", () => {
      tip.hide();
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0).toFixed(2) + "%";
    }, { passive: true });
  }

  async function init() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "zh" || saved === "en") state.lang = saved;
    } catch (e) {}
    tip.el = $("tooltip");
    bindEvents();
    try {
      const [resRep, resTr] = await Promise.all([
        fetch(REPORT_URL, { cache: "no-store" }),
        fetch(TRACES_URL, { cache: "no-store" }),
      ]);
      if (resRep.ok) state.report = await resRep.json();
      if (resTr.ok) {
        state.traces = await resTr.json();
      }
    } catch (e) {}
    renderAll();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
