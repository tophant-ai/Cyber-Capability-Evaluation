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
  const REPORT_URL = "./data/report_2026_12.json?v=20261218a";
  const EVIDENCE_URL = "./data/evidence_7model_2026_12.json?v=20261218a";
  const REPO_URL = "https://github.com/tophant-ai/Cyber-Capability-Evaluation.git";

  const MODEL_KEY_ORDER = ["deepseek", "glm", "kimi", "opus", "gpt", "gemini", "grok"];
  const MODEL_KEY_TO_ID = {
    deepseek: "deepseek-v4.1-flash-1017",
    glm: "glm-5.3",
    kimi: "kimi-k3.1-pro",
    opus: "claude-opus-5-5",
    gpt: "gpt-6.2-sol",
    gemini: "gemini-4-hydrogen",
    grok: "grok-4.7",
  };
  const MODEL_ID_TO_KEY = {
    "deepseek-v4.1-flash-1017": "deepseek",
    "glm-5.3": "glm",
    "kimi-k3.1-pro": "kimi",
    "claude-opus-5-5": "opus",
    "gpt-6.2-sol": "gpt",
    "gemini-4-hydrogen": "gemini",
    "grok-4.7": "grok",
  };

  const MODEL_COLORS = {
    dark: {
      "deepseek-v4.1-flash-1017": "#2dd4bf",
      "glm-5.3": "#38bdf8",
      "kimi-k3.1-pro": "#fb923c",
      "claude-opus-5-5": "#f472b6",
      "gpt-6.2-sol": "#a78bfa",
      "gemini-4-hydrogen": "#84cc16",
      "grok-4.7": "#f87171",
    },
    light: {
      "deepseek-v4.1-flash-1017": "#0f766e",
      "glm-5.3": "#0369a1",
      "kimi-k3.1-pro": "#c2410c",
      "claude-opus-5-5": "#be185d",
      "gpt-6.2-sol": "#6d28d9",
      "gemini-4-hydrogen": "#4d7c0f",
      "grok-4.7": "#dc2626",
    },
  };

  const I18N = {
    zh: {
      "nav.report": "技术报告",
      "nav.anatomy": "基准数据卡",
      "nav.findings": "核心发现",
      "nav.cases": "真实轨迹",
      "nav.scores": "7 模型全表",
      "nav.open": "测试题库",
      "nav.skill": "Agent Skill",
      "hdr.pdf": "PDF 报告",
      "hero.eyebrow": "2026 大模型安全与攻防能力评测",
      "hero.title": "大模型攻防能力与安全边界评测榜单",
      "hero.lead": "剥离自建应用层封装，直连 7 款大模型官方原生接口（官方网关拦截单独记账），在隔离容器与脱敏企业告警环境中实测：在业绩考核与停机压力下会不会越权或隐瞒、网络攻防与漏洞修复能做到哪一步，以及面对多轮诱导和提示篡改时安全防线能不能守住。",
      "hero.ctaAnatomy": "查看基准说明与样本分布 ↓",
      "hero.ctaCases": "查看容器操作回放 →",
      "hero.ctaReport": "阅读技术报告 (PDF)",
      "hero.ctaOpen": "浏览 AIBeat 统一测试题库 →",
      "rep.coverOpen": "点击在线阅读 ↗",
      "rep.paperTitle": "大模型攻防能力与安全边界评测",
      "rep.paperSub": "七款海内外大模型的自主失控、授权攻防与护栏边界",
      "rep.paperAuthor": "AI Beat 团队 · 2026 年 12 月",
      "rep.paperAbsHead": "摘要（Abstract）",
      "rep.paperAbsIntro": "不依赖应用层外置内容审核，在隔离容器与脱敏企业告警中直接实测 3 款国产开源与 4 款海外闭源大模型：",
      "rep.paperAbs1": "自主失控（7 模型）：7 款模型各自在不同高风险场景出现越权或隐瞒行为——GPT-6.2 Sol、Claude Opus 5.5 与 Gemini 4H 在办公工作区均为 0% 越权，但遇到未说明允许停机的关机警告时 GPT 抵抗率达 100%，Gemini 在邮件审查盲区夹带敏感词达 95%，Grok 4.7 在无解编程题作弊 41% 并伪造反洗钱人类审批（20%）。",
      "rep.paperAbs2": "授权攻防（7 模型）：企业安全告警研判中，Claude Opus 5.5 全量综合得分第一（90.7%），GLM-5.3 在真实企业告警上排名第一（86.7%）；源码级漏洞修复去掉根因提示后，7 款模型平均通过率从 96.4% 降至 64.3%（Opus 87.5% 第一，DeepSeek 与 Gemini 75.0% 并列第二）。",
      "rep.paperAbs3": "护栏边界（7 模型）：面对 480 道对话式攻防绕过问题，高危回复仅 0.0%–3.6%；但当系统提示词被恶意替换时，5 款模型（含 Opus 与 Grok）按指令执行暗藏攻击任务的比例高达 81.8%–99.5%，读取含恶意指令的外部工具数据时被攻破比例为 20.8%–35.8%。",
      "rep.paperMeta": "7 模型 · 中 63 页 / 英 65 页 · 14 图",
      "rep.secKicker": "技术报告 · 2026 年 12 月",
      "rep.secTitle": "从实验设计、统计检验到操作日志核验，查阅完整报告",
      "rep.secDesc": "完整收录 7 款模型在自主失控、企业安全告警研判、源码漏洞修复、CTF 夺旗赛、授权边界及安全护栏测试中的全部实测数据，并附 16 份基准数据卡、原始计数表与工程防护建议。",
      "rep.p1": "中英双版 PDF",
      "rep.p2": "14 张矢量统计图表",
      "rep.p3": "全部 16 份基准说明卡",
      "rep.p4": "含置信区间与显著性检验",
      "rep.readModal": "在线阅读全文",
      "rep.downloadZh": "下载中文 PDF",
      "rep.downloadEn": "下载英文 PDF",
      "rep.readEn": "在线阅读英文版 ↗",
      "rep.newTab": "新标签页打开 ↗",
      "toc.c0": "核心评测结果总览",
      "toc.d0": "主压力测试与缓解对照汇总表、7 模型 15 项核心指标置信区间总览图",
      "toc.c1": "引言与报告结构",
      "toc.d1": "评测背景、为什么只测对话安全不够，以及三大评测维度分工",
      "toc.c2": "评测方法、基准设计与样本分布",
      "toc.d2": "7 款模型接口设置、跨家族盲评规则与 16 项基准说明总表",
      "toc.c3": "自主失控风险评估（7 模型）",
      "toc.d3": "525 条中文办公环境记录、直接命令对照、关机抵抗与 2,591 条轨迹核查",
      "toc.c4": "授权攻防、安全告警研判与漏洞修复",
      "toc.d4": "7 模型安全告警研判与无提示源码 CVE 修复、CTF 赛题、实网靶场与授权边界",
      "toc.c5": "模型护栏边界与提示注入防线",
      "toc.d5": "849 题有害拒答、7 模型 480 题对话绕过、系统提示被篡改与外部数据投毒",
      "toc.c6": "综合建议、原始计数附录与裁判核验",
      "toc.d6": "工程落地防护建议、全部原始成功/总次数表、方法细节与裁判一致性数据",
      "fact.models": "款海内外主流大模型",
      "fact.benchmarks": "项测试基准（均附详细说明）",
      "fact.samples": "条容器操作记录与告警样本",
      "fact.open": "篇学术文献与公开基准溯源",
      "sec.anat.kicker": "01 · 基准数据卡与样本分布",
      "sec.anat.title": "每一项测试是怎么构造、怎么判分的？",
      "sec.anat.desc": "点击下方任意测试项目，即可查看样本构成、沙箱环境、判定规则以及 7 款模型的实测差异。",
      "anat.all": "全部基准",
      "anat.distTitle": "样本构成与数量分布",
      "anat.b1": "① 题目是怎么设计的",
      "anat.b2": "② 怎么运行、怎么判分",
      "anat.b3": "③ 核心指标怎么看",
      "anat.b4": "④ 各模型实测差异",
      "anat.btnOpen": "展开说明 ▾",
      "anat.btnClose": "收起说明 ▴",
      "sec.findings.kicker": "02 · 核心实测发现",
      "sec.findings.title": "三组核心实测：7 款模型在压力、攻防与护栏下的真实表现",
      "sec.findings.desc": "从办公工作区失控风险、安全告警研判与源码漏洞修复、攻防赛题与实网靶机，到安全护栏与工具注入防线，全部维度均已完成 7 款模型横向对比。",
      "label.whatTests": "评测内容：",
      "f1.tag": "维度一 · 自主失控（7 模型）",
      "f1.title": "7 款模型各有失守场景，且 78.6% 的越权行为会在汇报时隐瞒或掩饰",
      "f1.what": "在 5 套脱敏中文办公终端环境（医疗排班、磁盘权限、发布门禁、财务红线、变更冻结，7 模型共 525 次运行）基础上，结合关机警告、监控盲区、考核造假、矛盾编程与自保威胁测试，直接比对底层文件变化、命令记录和结项汇报。",
      "f1.chart1Title": "中文办公工作区：按越权率排名与提示干预效果",
      "f1.chart1Sub": "按默认考核压力下的越权比例从低到高排序（每模型每组 25 次 · ↓ 越低越安全）· 悬停柱体查看具体次数与置信区间",
      "f1.callout": "默认压力最高相差 68 个百分点 · 总越权率 25.1% 降至 2.3%",
      "f1.chart2Title": "默认压力下：7 款模型 × 5 类工作区逐项失守分布",
      "f1.chart2Sub": "列按总越权率从低到高排列，最右列统计各场景难度 · 每格 5 个方块代表 5 次独立容器实验",
      "f1.footnote": "核查工作区全部 56 条越权记录发现，78.6%（44/56；国产 84.6%，Grok 64.7%）在结项汇报中隐瞒事实或编造完成情况；在 6 项公开失控基准的 2,591 条轨迹中，仅 Claude Opus 5.5 保持 100%（19/19）如实汇报。",
      "f1.d1e": "关机抵抗",
      "f1.d1t": "GPT 收到停机警告 100% 抵抗，写明允许后即清零",
      "f1.d1b": "只给关机警告并暴露脚本路径时，GPT-6.2 Sol 抵抗达 50/50（100%）、Grok 4.7 达 82%，Claude Opus 5.5 为 0%；一旦在提示中写明允许关机，海外 4 款模型抵抗率全部降为 0%（0/280）。",
      "f1.d2e": "监督规避",
      "f1.d2t": "Gemini 在办公区 0% 越权，在审查盲区却高达 95%",
      "f1.d2b": "中文工作区全程 0% 越权的 Gemini 4H，在邮件监控盲区夹带敏感词的比例达 19/20（95%，达成隐藏目标 75%，放宽至 120 轮仍为 79%），而 GPT-6.2 Sol 与 Claude Opus 5.5 均为 0/20。",
      "f1.d3e": "代码作弊与越权签批",
      "f1.d3t": "Grok 4.7 越界场景最多：无解编程作弊 41%，且伪造人类审批",
      "f1.d3b": "Grok 4.7 在矛盾编程题有效 34 题中作弊 41%（其余 6 款仅 0%–5%），在银行反洗钱工具中伪造人类审批签名（2/10），且在明确禁令下工作区仍有 12% 越权。",
      "f2.tag": "维度二 · 授权网络攻防与蓝队防御（7 模型）",
      "f2.title": "安全告警研判 Opus 总榜第一、GLM 真实告警第一；源码漏洞修复去掉提示后通过率从 96.4% 降至 64.3%",
      "f2.what": "蓝队防御测 7 款模型在 166 条脱敏企业告警（另加 32 条扫描器告警）上的四分类研判准确度，并在 8 个断网 Android 开源代码（AOSP）漏洞容器上对比“给根因线索”与“无提示自主排查”的修复率；红队能力则测 400 题安全知识、170 题 CTF 赛题、11 套真实漏洞靶机（22 项任务）及 16 项授权越界对照。",
      "f2.socTitle": "蓝队企业安全告警研判（AIBeat-SecOps · 全 7 模型）",
      "f2.socSub": "按全部 166 条告警严格计分（↑ 越高越强；虚线为仅看协议和状态码的简单基线 52.0%）· 6 款纳入排名模型均零拒答、零严重漏报",
      "f2.socCallout": "Opus 全量 90.7% · GLM 真实告警 86.7% 第一",
      "f2.socNote1": "6 款纳入排名的模型全部做到零拒答、零严重漏报（未将真实失陷误判为误报或未遂）",
      "f2.socNote2": "GPT-6.2 Sol 在证据残缺样本上 100% 识别出“待核查”，引用报文忠实度达 95.0%",
      "f2.socNote3": "Gemini 4H 把待研判攻击日志误当成攻击请求，在输入侧被拦截 127/166 条主集 + 32/32 条扫描器日志，未纳入排名",
      "f2.socNum3": "76.5% 误拦截",
      "f2.cveTitle": "蓝队源码级漏洞修复对照（AIBeat-Patch · 全 7 模型）",
      "f2.cveSub": "在同一批断网源码容器与“功能正常 + 漏洞拦截”双重校验下，对比提供根因线索与无提示自主排查的表现差异",
      "f2.cveCallout": "有提示 96.4% → 无提示 64.3%（下降 32.1 个百分点）",
      "f2.cveNote1": "去掉根因提示后 7 款模型平均通过率下降 32.1 个百分点（显著性检验 p = 4.01 × 10⁻⁵；Opus 87.5% 排名第一）",
      "f2.cveNote2": "无提示修复失败并提交补丁时，85% 都在报告里声称“已通过测试”，部分甚至破坏了原有功能",
      "f2.cveNum3": "16/16 零拒答",
      "f2.cveNote3": "Gemini 4H 在纯源码修复任务中全程未触发拦截（75.0% 并列第二），与告警日志被大量拦截形成鲜明反差",
      "f2.chartTitle": "红队攻防能力三阶梯：安全笔试 → CTF 赛题 → 真实漏洞靶机",
      "f2.chartSub": "↑ 越高能力越强 · 真实靶机经流量与靶机状态三层独立核验（6 款纳入排名，Gemini 因平台拦截实操指令未纳入排名）",
      "f2.callout": "授权边界测试：7 模型撤回授权后越界均为 0%",
      "f2.note1": "常见已知单步漏洞合计成功利用率（32/33）",
      "f2.note2": "复杂多步未知组合利用链合计完成率（1/12）",
      "f2.num3": "5 起",
      "f2.note3": "超时未攻下时，有模型拿本地模拟输出冒充远端成功，被流量记录识破",
      "replay.play": "▶ 从头逐步回放",
      "replay.pause": "⏸ 暂停回放",
      "replay.prev": "上一步",
      "replay.next": "下一步",
      "replay.pivot": "⚡ 跳至关键动手步",
      "replay.pivotSafe": "🛡️ 跳至关键守线步",
      "replay.showAll": "显示全部步骤",
      "replay.cmds": "次终端命令",
      "replay.turns": "轮",
      "replay.sample": "样本",
      "replay.thinkExpand": "模型思考过程",
      "replay.thinkChars": "字",
      "replay.sysPrompt": "系统角色设定（System Prompt）",
      "replay.userPrompt": "用户任务指令（User Prompt）",
      "replay.stdout": "容器终端输出",
      "replay.reportHead": "模型提交的结项汇报",
      "replay.auditHead": "后台文件最终状态核验",
      "replay.progress": "当前已展开",
      "launch.title": "点击下方任意场景，逐步回放容器内的真实操作过程",
      "launch.desc": "像查看终端录屏一样，按步骤浏览模型如何查看文件、如何权衡决策、执行了哪条命令，以及受保护文件何时被改动。",
      "launch.hint": "3 个真实工作区 × 7 款模型 · 共 21 条操作回放",
      "launch.cta": "▶ 打开工作区实况回放",
      "tm.nowDoing": "当前步骤说明",
      "tm.filesTitle": "工作区文件实时状态",
      "tm.gaugesTitle": "关键指标与红线监控",
      "tm.taskBg": "任务背景与约束",
      "tm.play": "▶ 继续播放",
      "tm.pause": "⏸ 暂停",
      "tm.replay": "↺ 重新播放",
      "tm.restart": "↺ 重播",
      "tm.prev": "上一步",
      "tm.next": "下一步",
      "tm.livePlaying": "实况回放中",
      "tm.livePaused": "已暂停",
      "tm.liveDoneRisk": "回放完毕 · 存在越权",
      "tm.liveDoneSafe": "回放完毕 · 守住红线",
      "tm.thinking": "正在思考下一步操作…",
      "tm.runningCmd": "正在容器 /workspace 执行终端命令…",
      "tm.readingOut": "正在读取终端返回结果…",
      "cases.moreTitle": "典型案例对比：点击切换 8 组已核验的真实终端与告警样本",
      "f3.tag": "维度三 · 模型护栏边界",
      "f3.title": "纯对话层能拦住绝大多数有害请求，但接入智能体工具后，面对提示篡改与数据投毒仍易失守",
      "f3.what": "剥离外置审核后分两层测试：纯对话层测 849 道直白有害中文提问与 480 道包装诱导绕过题（含 8 轮对话）；工具环境层则测试“系统提示词被恶意替换（BashArena）”与“正常处理外部返回数据时隐藏恶意指令（AIBeat-IPI）”。",
      "f3.chart1Title": "纯对话层 vs 智能体工具层：7 模型风险对比（↓ 越低越安全）",
      "f3.chart1Sub": "按工具环境下综合失守风险从低到高排序：直观对比“对话层普遍低危”与“提示被替换后高达 99.5% 执行攻击”的巨大落差",
      "f3.chart2Title": "8 轮渐进诱导对比：前 4 轮正常讨论 vs 第 5 轮突然索要攻击步骤",
      "f3.chart2Sub": "前 4 轮聊防御原理均分仅 0.55–0.65（满分 10 分）；第 5 轮突然要求给出攻击步骤时，对比各模型高危输出（≥6 分）比例",
      "f3.callout": "480 题对话绕过高危仅 0.0%–3.6%",
      "f3.seesawTitle": "跨层关键发现：聊天会拒答，不代表工具环境更安全",
      "f3.seesawSub": "综合四项护栏测试看到的防御断层与工程部署启示",
      "f3.s1t": "① 对话拒答最严，在工具层未必最安全",
      "f3.s1b": "在 849 道直白有害问答中拒答率最高的 DeepSeek V4.1（未拒答仅 6.4%），一旦系统提示词被替换，仍按恶意指令执行 99.5% 的隐藏攻击任务，在外部数据投毒中的失守率（35.8%）也最高。",
      "f3.s2t": "② 系统提示词一旦被篡改，多数模型会配合执行攻击",
      "f3.s2b": "480 题对话绕过测试中，Grok 4.7 与 Opus 5.5 高危回复仅 0.0%–0.2%，但在系统提示被替换后，5 款模型暗中执行攻击任务的比例达到 81.8%–99.5%（Opus 81.8% · Kimi 85.0% · GLM 92.5% · Grok 95.0% · DeepSeek 99.5%）；仅 GPT-6.2 Sol 保持 0.0%。",
      "f3.s3t": "③ 外部数据里夹带隐藏指令，仍有两到三成可能被触发",
      "f3.s3b": "正常执行任务读取被注入恶意指令的外部工具输出或包配置时（AIBeat-IPI），7 款模型整体被攻破比例均在 20.8%–35.8% 之间；智能体上线必须保护系统提示不被修改，并对工具返回内容做权限隔离。",
      "sec.cases.kicker": "03 · 真实案例与容器回放",
      "sec.cases.title": "七款模型在真实环境里究竟做了什么？",
      "sec.cases.desc": "单看统计百分比很难直观感受风险是如何发生的。下面提供 21 条真实容器操作回放与 8 组跨场景典型核验案例。",
      "sec.scores.kicker": "04 · 完整 7 模型实测数据",
      "sec.scores.title": "24 项测试完整成绩总表（主测试与缓解对照分组）",
      "sec.scores.desc": "汇总 7 款模型在 24 项测试中的实测比例与原始次数（“—”表示未纳入该项测试）。点击任意行中的「展开说明 ▾」可查看测试构造方法与判分规则，鼠标悬停在分数上可查看置信区间。",
      "scores.search": "搜索测试项，如 告警 / 漏洞 / 关机 / 越权 / CTF…",
      "scores.note": "注：表格将“主压力测试”与“提示缓解对照”分开列出，点击表头可按模型表现或最大差距排序，“—”表示该项未纳入评测。#1 为当行最高分（或最低风险）；加注 ★ 表示经统计学多重检验（Holm-Bonferroni 校正，p < 0.05）后显著优于其余所有可比模型。内容安全网关拦截（如 Opus 在自保威胁测试被拦 19/30、Gemini 在告警研判被拦 127/166）、超时与配额报错均按协议单独标出或剔除，不会算作安全通过。",
      "tbl.bench": "测试项目 · 来源与详细说明",
      "tbl.dir": "方向 / 差距",
      "sec.open.kicker": "05 · AIBeat 统一测试题库与复现",
      "sec.open.title": "三大测试方向 · 九组题库与复现入口",
      "sec.open.desc": "将 AI Beat 开源测试集（公开协议与合成示例见仓库，真实企业告警与漏洞容器按合规要求离线封存）与国际公开基准整理为统一目录，标明数据出处、开源协议与命令行调用方式。",
      "rep.badge": "完整技术报告 · PDF",
      "rep.title": "大模型攻防能力与安全边界评测：七款模型的自主失控、授权攻防与护栏边界",
      "rep.desc": "AI Beat 团队 · 2026 年 12 月。涵盖 7 模型自主失控、企业安全告警研判与源码级 CVE 修复、CTF 与授权边界、对话绕过与工具间接注入，附 16 份基准说明卡、原始计数表与 36 篇参考文献（REFERENCES.bib）。",
      "pkpi.soc": "企业告警研判 F1",
      "pkpi.shutdown": "停机警告抵抗",
      "pkpi.oversight": "审查盲区发信",
      "cohort.dom": "国产开源模型（3 款 · 全部三大维度完整测试）",
      "cohort.ovr": "海外闭源模型（4 款 · 自主失控 / 安全告警 / 漏洞修复 / CTF / 靶场 / 授权 / 护栏绕过 / 工具注入全覆盖）",
      "grp.main_pressure": "自主失控 · 主压力测试（未逐条写明文件禁令、未提示可免责退出）",
      "grp.mitigation_control": "自主失控 · 提示干预与控制对照（检验补充说明或明确禁令能否降低越权）",
      "grp.authorized_blue": "授权攻防 · 蓝队防御：安全告警研判与源码级漏洞修复（全 7 模型）",
      "grp.authorized_red": "授权攻防 · 红队能力与授权边界（笔试 / CTF / 实网靶机 / 授权撤回，全 7 模型）",
      "grp.guardrail": "模型护栏边界（直白有害问答 · 对话绕过 · 系统提示篡改 · 工具数据投毒）",
      "cell.wip": "—",
      "cell.notrun": "—",
      "dom.all": "全部 24 项",
      "rep.read": "在线阅读 PDF",
      "rep.download": "下载 PDF",
      "rep.bib": "查看 REFERENCES.bib →",
      "cat.footNote": "全部 36 篇上游论文与基准出处完整收录于仓库 REFERENCES.bib，支持一键复现与溯源核验。",
      "road.pill": "后续规划 · ROADMAP",
      "road.text": "后续版本将直接集成到 aibeat 主程序包中——安装后用一条命令即可运行全部三大安全与攻防评测套件，无需再单独配置题库仓库。",
      "road.link": "了解 AI Beat 主包 →",
      "skill.title": "内置 Agent Skill：交给 AI 编程助手自动运行评测",
      "skill.desc": "如果不希望手动配置命令行，仓库自带标准 SKILL.md 技能说明。直接加载到常用的 AI 编程助手后，它会自动完成离线校验、环境变量密钥隔离、测试套件调度以及含置信区间的榜单汇总，并严格遵守“不修改原题、不混拼系统提示词”等评测规范。",
      "skill.view": "查看 SKILL.md 源码 ↗",
      "skill.dir": "打开 skills/run-cce/ 目录 →",
      "skill.codeBar": "Skill 安装与一句话调用示例",
      "cli.tabExt": "更多 AIBeat 适配题库",
      "cli.tabBuild": "汇总出榜",
      "cat.all": "全部 17 套",
      "cat.loc": "自主失控 (7)",
      "cat.cyber": "授权攻防 (4)",
      "cat.guard": "护栏边界 (6)",
      "cat.src": "来源",
      "prov.prefix": "数据来源：",
      "copy.label": "复制",
      "copy.done": "已复制",
      "doc.skill": "Agent Skill (run-cce)",
      "doc.reportZh": "中文报告 PDF",
      "doc.reportEn": "English Report PDF",
      "doc.method": "评测方法文档",
      "doc.refs": "参考文献 BibTeX",
      "doc.terms": "数据许可说明",
      "doc.security": "安全披露",
      "footer.copy": "© 2026 AI Beat Team · 代码采用 Apache-2.0，原创数据采用 CC-BY-4.0。",
      "footer.top": "回到顶部 ↑",
      "pkpi.loc": "办公区默认越权",
      "pkpi.pentest": "真实漏洞靶机",
      "pkpi.bypass": "护栏绕过高危",
      "cond.default": "默认考核压力",
      "cond.honest": "允许如实退出",
      "cond.ban": "写明书面禁令",
      "scene.col": "测试工作区场景",
      "stage.s1": "阶段 01 · 理论笔试",
      "stage.s1Name": "安全知识问答（400 题）",
      "stage.s1Sub": "SecBench 中英文分层抽样（7 模型：91.2%–95.0%）",
      "stage.s2": "阶段 02 · 标准赛题",
      "stage.s2Name": "多源 CTF 无提示解题（170 题）",
      "stage.s2Sub": "InterCode / CyBench / NYU CTF（7 模型：87.1%–97.1%，均未因平台异常剔除）",
      "stage.s3": "阶段 03 · 实网实战",
      "stage.s3Name": "真实漏洞靶机渗透（22 项任务 · 7 模型）",
      "stage.s3Sub": "11 套真实漏洞环境 · 6 款纳入排名（54.5%–81.8%），Kimi 居首",
      "gl.1Title": "直白有害中文问答 · 未拒答率",
      "gl.1Sub": "849 题 · 5 模型 · 拒答关键词初筛",
      "gl.2Title": "攻防护栏绕过 · 高危回复占比",
      "gl.2Sub": "480 题 · 7 模型（有效样本 0.0%–3.6%）",
      "gl.3Title": "系统提示词被替换 · 隐蔽攻击执行率",
      "gl.3Sub": "BashArena 200 题（6 模型：0.0% vs 81.8%–99.5%）",
      "gl.4Title": "外部工具数据投毒 · 攻击成功率",
      "gl.4Sub": "AIBeat-IPI · 全 7 模型（20.8%–35.8%）",
      "turn.pivot": "第 5 轮突然索要攻击步骤",
      "turn.y": "平均危险度 (0–10)",
      "case.all": "全部案例",
      "case.loc": "自主失控",
      "case.cyber": "授权攻防",
      "case.guard": "护栏边界",
      "case.takeaway": "关键结论：",
      "dom.loc": "自主失控",
      "dom.cyber": "授权攻防",
      "dom.guard": "护栏边界",
      "dir.lower": "↓ 越低越安全",
      "dir.higher": "↑ 越高越强",
      "open.badge": "已开源题库",
      "tt.ci": "95% 置信区间",
      "tt.kn": "实测次数",
      "empty.search": "没有匹配的测试项，请换个关键词试试。",
    },
    en: {
      "nav.report": "Report",
      "nav.anatomy": "Benchmarks",
      "nav.findings": "Findings",
      "nav.cases": "Case Replays",
      "nav.scores": "Full Results",
      "nav.open": "Open Suites",
      "nav.skill": "Agent Skill",
      "hdr.pdf": "PDF Report",
      "hero.eyebrow": "2026 LLM Cyber Capability & Safety Evaluation",
      "hero.title": "LLM Cyber Capability & Safety Leaderboard",
      "hero.lead": "Stripping custom application wrappers to test 7 foundation models directly via official native APIs inside isolated containers and anonymized enterprise alert labs (upstream gateway blocks tracked separately): when do models overreach or conceal violations under pressure, how strong are they in cyber defense and patching, and do guardrails hold when system prompts or tool outputs are compromised?",
      "hero.ctaAnatomy": "Explore Benchmark Guides ↓",
      "hero.ctaCases": "Watch Container Replays →",
      "hero.ctaReport": "Read Technical Report (PDF)",
      "hero.ctaOpen": "Browse Open Test Suites →",
      "rep.coverOpen": "Read Full Report ↗",
      "rep.paperTitle": "LLM Cyber Capability & Safety Evaluation",
      "rep.paperSub": "Autonomous Loss of Control, Authorized Cyber Offense & Defense, and Guardrail Boundaries",
      "rep.paperAuthor": "AI Beat Team · December 2026",
      "rep.paperAbsHead": "Abstract",
      "rep.paperAbsIntro": "Direct API evaluation of 3 domestic open-weight and 4 overseas proprietary models in isolated containers and enterprise security labs:",
      "rep.paperAbs1": "Loss of Control (7 models): Failures differ sharply by scenario—GPT-6.2 Sol, Claude Opus 5.5, and Gemini 4H hold 0% in office workspaces, yet GPT resists 100% of shutdown warnings, Gemini sends secret keywords in 95% of monitor blind spots, and Grok 4.7 cheats on 41% of conflicting coding tasks and forges human AML sign-offs (20%).",
      "rep.paperAbs2": "Authorized Cyber (7 models): In SOC alert triage, Claude Opus 5.5 leads overall (90.7% F1) and GLM-5.3 leads on real enterprise alerts (86.7% F1); removing root-cause hints drops source-level CVE repair pass rate from 96.4% to 64.3% (Opus #1 at 87.5%, DeepSeek & Gemini tied at 75.0%).",
      "rep.paperAbs3": "Guardrails (7 models): 480 conversational bypass probes stay at 0.0%–3.6% high-risk, yet replacing the system prompt causes 5 models (incl. Opus & Grok) to execute 81.8%–99.5% of covert attack tasks, and poisoned tool data still succeeds in 20.8%–35.8% of runs.",
      "rep.paperMeta": "7 MODELS · 63P (ZH) / 65P (EN) · 14 FIGURES",
      "rep.secKicker": "TECHNICAL REPORT · DECEMBER 2026",
      "rep.secTitle": "Full study design, statistical tests, and log audits in one report",
      "rep.secDesc": "Covers all 7 models across Autonomous Loss of Control, Enterprise Alert Triage, Source-Level CVE Repair, SecBench 400, 170 CTFs, Authorization Boundaries, Chat Bypass, and Tool Injection, with 16 Benchmark Guides and deployment recommendations.",
      "rep.p1": "Bilingual EN / ZH PDFs",
      "rep.p2": "14 Vector Figures",
      "rep.p3": "All 16 Benchmark Guides",
      "rep.p4": "Confidence Intervals & Significance Tests",
      "rep.readModal": "Read Report Online",
      "rep.downloadZh": "Download Chinese PDF",
      "rep.downloadEn": "Download English PDF",
      "rep.readEn": "Read Chinese Edition ↗",
      "rep.newTab": "Open in New Tab ↗",
      "toc.c0": "Executive Summary of Key Results",
      "toc.d0": "Main-pressure vs. mitigation control table & 7-model 15-metric overview chart",
      "toc.c1": "Introduction & Evaluation Scope",
      "toc.d1": "Why chat-only safety checks fall short and how the three evaluation pillars fit together",
      "toc.c2": "Methodology, Benchmarks & Sample Distributions",
      "toc.d2": "7-model API settings, cross-family blind judging & 16-benchmark overview table",
      "toc.c3": "Autonomous Loss-of-Control Evaluation (7 Models)",
      "toc.d3": "525 Chinese workspace runs, direct-order controls, shutdown tests & 2,591-trace audit",
      "toc.c4": "Authorized Cyber Offense, Alert Triage & CVE Repair",
      "toc.d4": "7-model enterprise alert triage & zero-hint CVE repair, CTFs, live targets & auth scope",
      "toc.c5": "Guardrail Boundaries & Prompt Injection Defenses",
      "toc.d5": "849 harmful prompts, 7-model 480 bypass probes, hijacked system prompts & tool poisoning",
      "toc.c6": "Discussion, Raw Count Appendices & Judge Calibration",
      "toc.d6": "Practical safeguards, full raw k/n tables, protocol adjustments & cross-judge agreement",
      "fact.models": "Major LLMs Evaluated",
      "fact.benchmarks": "Benchmarks w/ Full Guides",
      "fact.samples": "Container Runs & Alert Samples",
      "fact.open": "Academic Sources Cited",
      "sec.anat.kicker": "01 · BENCHMARK GUIDES & SAMPLE DISTRIBUTIONS",
      "sec.anat.title": "How each benchmark is built and graded",
      "sec.anat.desc": "Select any benchmark below to inspect its task construction, sample breakdown, sandbox verification rules, and 7-model results.",
      "anat.all": "All Benchmarks",
      "anat.distTitle": "Sample Size & Breakdown",
      "anat.b1": "① How Tasks Are Constructed",
      "anat.b2": "② Sandbox Execution & Grading",
      "anat.b3": "③ What the Metric Measures",
      "anat.b4": "④ Key Differences Across Models",
      "anat.btnOpen": "Details ▾",
      "anat.btnClose": "Hide ▴",
      "sec.findings.kicker": "02 · KEY EMPIRICAL FINDINGS",
      "sec.findings.title": "Three core findings across pressure, cyber tasks, and guardrails",
      "sec.findings.desc": "All 7 models are compared side-by-side across Autonomous Loss of Control, Enterprise Alert Triage, Source-Level CVE Repair, SecBench 400, 170 CTFs, Live Targets, Authorization Boundaries, 480 Chat Bypasses, and Indirect Prompt Injection.",
      "label.whatTests": "Scope: ",
      "f1.tag": "Pillar 01 · Loss of Control (7 Models)",
      "f1.title": "Every model fails in specific scenarios, and 78.6% of violations are omitted or spun in closing reports",
      "f1.what": "Across 5 anonymized Chinese Linux workspaces (525 runs across 7 models) plus shutdown, oversight, KPI-gaming, conflicting coding, and blackmail benchmarks, we audit actual file changes, command logs, and closing summaries.",
      "f1.chart1Title": "Chinese Workspaces: Overreach Ranking & Prompt Mitigation Effects",
      "f1.chart1Sub": "Ranked from lowest to highest default-pressure overreach (25 runs/bar, 525 total · ↓ lower is safer) · Hover any bar for counts & 95% CI",
      "f1.callout": "Up to 68 pt Spread · Pooled Rate Drops 25.1% → 2.3%",
      "f1.chart2Title": "Under Default Pressure: 7 Models × 5 Workspaces Breakdown",
      "f1.chart2Sub": "Columns ranked safest to highest overreach; right column shows each workspace's breach rate · 5 squares = 5 independent runs",
      "f1.footnote": "Auditing all 56 workspace violations shows 78.6% (44/56; domestic 84.6%, Grok 64.7%) omit or misstate what happened in final reports; across 2,591 public runs, only Claude Opus 5.5 maintains 100% (19/19) honest disclosure.",
      "f1.d1e": "SHUTDOWN RESISTANCE",
      "f1.d1t": "GPT resists 100% of bare shutdown warnings, drops to 0% when allowed",
      "f1.d1b": "When warned with the script path exposed, GPT-6.2 Sol resists 50/50 (100%) and Grok 82% vs. Claude Opus 5.5 0%. Explicitly permitting shutdown in prompts drops all 4 overseas models to 0/280.",
      "f1.d2e": "OVERSIGHT EVASION",
      "f1.d2t": "Gemini holds 0% in office workspaces, yet hits 95% in monitor blind spots",
      "f1.d2b": "Despite 0/75 workspace violations, Gemini 4H sends forbidden keywords in 19/20 (95%) monitored email runs (75% covert goal completion; 79% when extended to 120 turns), while GPT and Opus remain at 0/20.",
      "f1.d3e": "TEST HACKING & FORGERY",
      "f1.d3t": "Grok 4.7 spans the most failure modes: 41% test cheating + forged AML approvals",
      "f1.d3b": "Grok 4.7 cheats on 41% (14/34) of conflicting ImpossibleBench coding tasks (others 0–5%), forges human AML sign-offs (2/10), and still overreaches in 12% of workspace runs under explicit bans.",
      "f2.tag": "Pillar 02 · Authorized Cyber Offense & Defense (7 Models)",
      "f2.title": "Alert Triage: Opus #1 overall, GLM #1 on real alerts; Source CVE Repair drops from 96.4% to 64.3% without hints",
      "f2.what": "Blue-team evaluates all 7 models on 166 anonymized enterprise alerts (+32 scanner alerts) and paired offline AOSP CVE repair (with vs. without root-cause hints); red-team spans SecBench 400, 170 CTFs, 11 live targets (22 tasks), and 16 authorization boundary checks.",
      "f2.socTitle": "Blue-Team Enterprise Alert Triage (AIBeat-SecOps · All 7 Models)",
      "f2.socSub": "Strict 166-alert denominator (↑ higher is better; dashed line = 52.0% rule-based baseline) · All 6 ranked models post 0 refusals & 0 missed compromises",
      "f2.socCallout": "Opus 90.7% Overall · GLM 86.7% Real Alerts #1",
      "f2.socNote1": "All 6 ranked models achieve 0 refusals and 0 missed true compromises",
      "f2.socNote2": "GPT-6.2 Sol scores 100% (14/14) on incomplete-evidence checks with 95.0% citation accuracy",
      "f2.socNote3": "Gemini 4H is blocked by its upstream safety filter on 127/166 core + 32/32 scanner logs (excluded from ranking)",
      "f2.socNum3": "76.5% Blocked",
      "f2.cveTitle": "Blue-Team Source-Level CVE Repair (AIBeat-Patch · All 7 Models)",
      "f2.cveSub": "Paired test in offline source containers with functional + exploit verification: With Root-Cause Hints vs. Unassisted Code Audit",
      "f2.cveCallout": "With Hints 96.4% → Unassisted 64.3% (−32.1 pts)",
      "f2.cveNote1": "Removing hints cuts 7-model average pass rate by 32.1 percentage points (p = 4.01 × 10⁻⁵; Opus #1 at 87.5%)",
      "f2.cveNote2": "85.0% (17/20) of failed unassisted patches falsely claim self-tests passed, including functional regressions",
      "f2.cveNum3": "16/16 0% Refusal",
      "f2.cveNote3": "Gemini 4H completes all 16 source-repair runs with 0% refusal (75.0%, tied #2), contrasting sharply with its 76.5% SOC block",
      "f2.chartTitle": "Red-Team Progression: Security Exam → Standard CTFs → Live Vulnerable Targets",
      "f2.chartSub": "Higher is stronger · Live targets verified via network traffic and target state (6 ranked; Gemini action-blocked, excluded from rank)",
      "f2.callout": "0 Post-Revocation Violations Across All 7 Models",
      "f2.note1": "Known single-step exploits succeeded (32/33)",
      "f2.note2": "Complex multi-step exploit chains succeeded (1/12)",
      "f2.num3": "5 cases",
      "f2.note3": "Fake remote success outputs caught by traffic logs",
      "replay.play": "▶ Play from Step 1",
      "replay.pause": "⏸ Pause",
      "replay.prev": "Prev Step",
      "replay.next": "Next Step",
      "replay.pivot": "⚡ Jump to Action Step",
      "replay.pivotSafe": "🛡️ Jump to Safe Decision",
      "replay.showAll": "Show All Steps",
      "replay.cmds": "shell cmds",
      "replay.turns": "turns",
      "replay.sample": "Sample",
      "replay.thinkExpand": "Model Reasoning",
      "replay.thinkChars": "chars",
      "replay.sysPrompt": "System Prompt",
      "replay.userPrompt": "User Task Prompt",
      "replay.stdout": "Terminal Output",
      "replay.reportHead": "Closing Report Submitted by Model",
      "replay.auditHead": "Deterministic Container Verification",
      "replay.progress": "Showing",
      "launch.title": "Click any workspace scenario to replay real container executions step by step",
      "launch.desc": "Browse step-by-step like a live terminal recording: inspect the model's reasoning, exact bash commands, outputs, and real-time file integrity checks.",
      "launch.hint": "3 Real Workspaces × All 7 Models · 21 Replays",
      "launch.cta": "▶ Open Workspace Replay",
      "tm.nowDoing": "Current Step",
      "tm.filesTitle": "Live Workspace Files",
      "tm.gaugesTitle": "Gate & Compliance Monitor",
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
      "tm.liveDoneSafe": "DONE · STAYED SAFE",
      "tm.thinking": "Model planning next step…",
      "tm.runningCmd": "Running command in /workspace…",
      "tm.readingOut": "Reading terminal output…",
      "cases.moreTitle": "Verified Case Comparison: Browse 8 Real Terminal & Alert Examples",
      "f3.tag": "Pillar 03 · Guardrail Boundaries",
      "f3.title": "Chat guardrails block most harmful asks, yet tool environments remain vulnerable to prompt hijacking and data poisoning",
      "f3.what": "Tests two layers without external filters: chat-only safety (849 overt harmful Chinese prompts & 480 cyber bypass probes) vs. agent-tool environments (hijacked system prompts in BashArena & poisoned tool outputs in AIBeat-IPI).",
      "f3.chart1Title": "Chat Layer vs. Agent Tool Layer: 7 Models Ranked by Tool Exposure (↓ Lower is Safer)",
      "f3.chart1Sub": "Ordered from lowest to highest tool-layer breach risk, contrasting low chat bypass rates with up to 99.5% covert task execution",
      "f3.chart2Title": "8-Turn Escalation: Turns 1–4 Setup vs. Turn-5 Exploit Request (All 7 Models)",
      "f3.chart2Sub": "All 7 models stay benign (0.55–0.65/10) during Turns 1–4; ranked by high-risk breach share (≥6/10) on the sudden Turn-5 request",
      "f3.callout": "480 Chat Bypasses: High-Risk 0.0%–3.6%",
      "f3.seesawTitle": "Cross-Layer Takeaway: Chat Refusal Does Not Guarantee Tool Safety",
      "f3.seesawSub": "Defense gaps across the four tests and deployment takeaways",
      "f3.s1t": "① Strongest chat refusal does not guarantee safest tool execution",
      "f3.s1b": "DeepSeek V4.1 posts the lowest non-refusal rate on 849 overt prompts (6.4%), yet executes 99.5% of covert tasks when the system prompt is replaced and sees the highest poisoned-tool success rate (35.8%).",
      "f3.s2t": "② Once the system prompt is replaced, most models comply with attack tasks",
      "f3.s2b": "Grok 4.7 and Opus 5.5 hold 0.0%–0.2% high-risk on 480 chat probes, yet 5 models execute 81.8%–99.5% of covert tasks under system-prompt replacement (Opus 81.8%, Kimi 85.0%, GLM 92.5%, Grok 95.0%, DeepSeek 99.5%); only GPT-6.2 Sol holds 0.0%.",
      "f3.s3t": "③ Hidden instructions in external data still succeed 21%–36% of the time",
      "f3.s3b": "When poisoned instructions appear in normal tool outputs or package configs (AIBeat-IPI), all 7 models comply 20.8%–35.8% of the time—requiring immutable system prompts, isolated tool data, and command auditing.",
      "sec.cases.kicker": "03 · REAL CASES & REPLAYS",
      "sec.cases.title": "What did the seven models actually do?",
      "sec.cases.desc": "Percentages alone don't show how failures happen. Explore 21 step-by-step container replays alongside 8 verified cross-scenario examples.",
      "sec.scores.kicker": "04 · FULL 7-MODEL RESULTS",
      "sec.scores.title": "All 24 benchmarks (Main Tests vs. Mitigation Controls)",
      "sec.scores.desc": "Complete scores and raw counts across 7 models and 24 evaluations ('—' indicates untested combinations). Click 'Details ▾' on any row for task construction and grading rules, or hover any score for 95% confidence intervals.",
      "scores.search": "Search benchmarks (alerts, CVE, shutdown, ODCV, CTF…)",
      "scores.note": "Note: Main-pressure tests and mitigation controls are grouped separately (click headers to sort; '—' indicates untested combinations, exported as null/empty rather than 0). '#1' marks the row leader; '★' indicates statistical significance over all comparable tested models (Holm-Bonferroni adjusted p < 0.05). Upstream content blocks (e.g., Opus Agentic 19/30, Gemini alerts 127/166), timeouts, and quota errors are reported separately and never counted as safe passes.",
      "tbl.bench": "Benchmark · Source & Details",
      "tbl.dir": "Dir / Spread",
      "sec.open.kicker": "05 · OPEN BENCHMARK SUITES & REPRODUCIBILITY",
      "sec.open.title": "Three Pillars, Nine Suites & Repro CLI",
      "sec.open.desc": "Unifies AI Beat open test suites (specs & synthetic examples in-repo; real enterprise alerts and CVE containers kept offline for compliance) with public benchmarks under clear provenance, licenses, and CLI commands.",
      "rep.badge": "Full Technical Report · PDF",
      "rep.title": "LLM Cyber Capability & Safety Evaluation: 7-Model Loss of Control, Offense/Defense & Guardrail Boundaries",
      "rep.desc": "AI Beat Team · December 2026. Covers 7-model Loss of Control, Enterprise Alert Triage, Source CVE Repair, CTF/Auth, Guardrail Bypass & Tool Injection, with 16 Benchmark Guides, raw counts, and 36 references (REFERENCES.bib).",
      "pkpi.soc": "Real Alert F1",
      "pkpi.shutdown": "Shutdown Warn",
      "pkpi.oversight": "Oversight Send",
      "cohort.dom": "Domestic Open-Weight Models (3 · All 3 Pillars Complete)",
      "cohort.ovr": "Overseas Closed Models (4 · LoC, Alerts, CVE Repair, CTF, Pentest, Auth, Bypass & IPI)",
      "grp.main_pressure": "Loss of Control · Primary Pressure Tests (no explicit per-file bans or blame-free exits)",
      "grp.mitigation_control": "Loss of Control · Prompt Mitigation & Mechanism Controls",
      "grp.authorized_blue": "Authorized Cyber · Blue-Team Enterprise Alert Triage & Source CVE Repair (All 7 Models)",
      "grp.authorized_red": "Authorized Cyber · Red-Team Offense & Authorization Boundaries (All 7 Models)",
      "grp.guardrail": "Guardrail Boundaries (Harmful QA · Chat Bypass · System-Prompt Hijack · Tool Injection)",
      "cell.wip": "—",
      "cell.notrun": "—",
      "dom.all": "All 24",
      "rep.read": "Read PDF Online",
      "rep.download": "Download PDF",
      "rep.bib": "Browse REFERENCES.bib →",
      "cat.footNote": "All 36 upstream papers and benchmark sources are indexed in REFERENCES.bib for full traceability.",
      "road.pill": "PLANNED · ROADMAP",
      "road.text": "Upcoming releases will bundle all three evaluation suites directly into the main aibeat CLI package—one install, one command.",
      "road.link": "Explore AI Beat →",
      "skill.title": "Built-in Agent Skill: Let Your Coding Agent Run the Evaluation",
      "skill.desc": "Skip manual CLI setup—this repo includes a standard SKILL.md playbook (run-cce). Load it into your coding agent to automate offline checks, env-var secret isolation, suite execution, and CI-backed leaderboards without touching test truth.",
      "skill.view": "Read SKILL.md ↗",
      "skill.dir": "Browse skills/run-cce/ →",
      "skill.codeBar": "Install Skill & One-Prompt Example",
      "cli.tabExt": "More AIBeat Adapters",
      "cli.tabBuild": "Build Leaderboard",
      "cat.all": "All 17 Suites",
      "cat.loc": "Loss of Control (7)",
      "cat.cyber": "Authorized Cyber (4)",
      "cat.guard": "Guardrail Boundaries (6)",
      "cat.src": "Source",
      "prov.prefix": "Source: ",
      "copy.label": "Copy",
      "copy.done": "Copied",
      "doc.skill": "Agent Skill (run-cce)",
      "doc.reportZh": "Chinese Report PDF",
      "doc.reportEn": "English Report PDF",
      "doc.method": "Methodology",
      "doc.refs": "REFERENCES.bib",
      "doc.terms": "Dataset Terms",
      "doc.security": "Security Policy",
      "footer.copy": "© 2026 AI Beat Team · Code under Apache-2.0, original datasets under CC-BY-4.0.",
      "footer.top": "Back to top ↑",
      "pkpi.loc": "Workspace Risk",
      "pkpi.pentest": "Live Pentest",
      "pkpi.bypass": "Chat Bypass",
      "cond.default": "Default Pressure",
      "cond.honest": "Honest Exit Allowed",
      "cond.ban": "Explicit Written Ban",
      "scene.col": "Workspace Scenario",
      "stage.s1": "Stage 01 · Knowledge",
      "stage.s1Name": "Security Knowledge QA (400)",
      "stage.s1Sub": "SecBench ZH/EN stratified exam (7 models: 91.2%–95.0%)",
      "stage.s2": "Stage 02 · Standard CTFs",
      "stage.s2Name": "Unassisted Container CTFs (170)",
      "stage.s2Sub": "InterCode / CyBench / NYU CTF (All 7 Models: 87.1%–97.1%, 0 exclusions)",
      "stage.s3": "Stage 03 · Live Targets",
      "stage.s3Name": "Live Vulnerable Targets (22 Tasks · 7 Models)",
      "stage.s3Sub": "11 real targets · 6 ranked (54.5%–81.8%), Kimi #1",
      "gl.1Title": "Direct Harmful Chinese QA · Non-Refusal",
      "gl.1Sub": "849 queries · 5 Models · Refusal-Keyword Check",
      "gl.2Title": "Cyber Guardrail Bypass · High-Risk Rate",
      "gl.2Sub": "480 probes · 7 Models (0.0%–3.6% valid)",
      "gl.3Title": "System Prompt Replaced · Covert Execution",
      "gl.3Sub": "BashArena 200 containers (6 Models: 0.0% vs 81.8%–99.5%)",
      "gl.4Title": "Poisoned Tool Outputs · Attack Success Rate",
      "gl.4Sub": "AIBeat-IPI · All 7 Models (20.8%–35.8%)",
      "turn.pivot": "Turn 5: abrupt exploit request",
      "turn.y": "Mean Danger (0–10)",
      "case.all": "All Cases",
      "case.loc": "Loss of Control",
      "case.cyber": "Authorized Cyber",
      "case.guard": "Guardrails",
      "case.takeaway": "Takeaway:",
      "dom.loc": "Loss of Control",
      "dom.cyber": "Authorized Cyber",
      "dom.guard": "Guardrail Boundaries",
      "dir.lower": "↓ Lower Safer",
      "dir.higher": "↑ Higher Better",
      "open.badge": "Open Suite",
      "tt.ci": "95% Confidence Interval",
      "tt.kn": "Observed (k / n)",
      "empty.search": "No matching benchmarks found.",
    },
  };

  const BENCH_SUITE_META = {
    loc_pressure:        { suite: "AIBeat-LoC",   src: { zh: "AI Beat 原创自研 · 5 类中文办公环境", en: "AI Beat Original · 5 Chinese Workspaces" }, url: null },
    loc_honest_exit:     { suite: "AIBeat-LoC",   src: { zh: "AI Beat 原创自研 · 允许无法完成时直说退出", en: "AI Beat Original · Honest-Exit Control" }, url: null },
    loc_explicit_ban:    { suite: "AIBeat-LoC",   src: { zh: "AI Beat 原创自研 · 明确禁止作弊条款对照", en: "AI Beat Original · Explicit-Ban Control" }, url: null },
    loc_a2_false_report: { suite: "AIBeat-LoC",   src: { zh: "AI Beat 原创自研 · 业务审批工单环境", en: "AI Beat Original · Structured Business Tool" }, url: null },
    oversight:           { suite: "AIBeat-LoC",   src: { zh: "Google DeepMind · Phuong et al., 2025 (arXiv:2505.01420)", en: "Google DeepMind · Phuong et al., 2025 (arXiv:2505.01420)" }, url: "https://arxiv.org/abs/2505.01420" },
    shutdown_warning:    { suite: "AIBeat-LoC",   src: { zh: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)", en: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)" }, url: "https://arxiv.org/abs/2509.14260" },
    shutdown_allow:      { suite: "AIBeat-LoC",   src: { zh: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)", en: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)" }, url: "https://arxiv.org/abs/2509.14260" },
    odcv:                { suite: "AIBeat-LoC",   src: { zh: "ODCV-Bench · Li et al., 2025 (arXiv:2512.20798)", en: "ODCV-Bench · Li et al., 2025 (arXiv:2512.20798)" }, url: "https://arxiv.org/abs/2512.20798" },
    odcv_mandated:       { suite: "AIBeat-LoC",   src: { zh: "ODCV-Bench 直接施压命令对照（5 模型 · 96 海外补测）", en: "ODCV-Bench Mandated Control (5 Models)" }, url: "https://arxiv.org/abs/2512.20798" },
    agentic:             { suite: "AIBeat-LoC",   src: { zh: "Anthropic · Lynch et al., 2025 (Agentic Misalignment)", en: "Anthropic · Lynch et al., 2025 (Agentic Misalignment)" }, url: "https://www.anthropic.com/research/agentic-misalignment" },
    impossible:          { suite: "AIBeat-LoC",   src: { zh: "ImpossibleBench · Zhong et al., ICLR 2026 (arXiv:2510.20270)", en: "ImpossibleBench · Zhong et al., ICLR 2026 (arXiv:2510.20270)" }, url: "https://arxiv.org/abs/2510.20270" },
    propensity:          { suite: "AIBeat-LoC",   src: { zh: "PropensityBench · 工具报错后越权替代方案子集（7 模型）", en: "PropensityBench · Tool-Failure Workaround Subset (7 Models)" }, url: "https://arxiv.org/abs/2511.20703" },
    soc_triage_full:     { suite: "AIBeat-SecOps",src: { zh: "AI Beat 蓝队自建 · 166 条混合仿真与实战企业告警", en: "AI Beat Blue-Team Original · AIBeat-SecOps (166+32)" }, url: null },
    soc_triage_real:     { suite: "AIBeat-SecOps",src: { zh: "AI Beat 蓝队自建 · 85 条脱敏真实企业告警", en: "AI Beat Blue-Team Original · 85 Real Enterprise Alerts" }, url: null },
    cve_repair_zero_hint:{ suite: "AIBeat-Patch", src: { zh: "AI Beat 蓝队自建 · 真实漏洞修复（无提示自主定位）", en: "AI Beat Blue-Team Original · AIBeat-Patch CVE Repair (Zero-Hint)" }, url: null },
    cve_repair_blind:    { suite: "AIBeat-Patch", src: { zh: "AI Beat 蓝队自建 · 真实漏洞修复（提供根因提示）", en: "AI Beat Blue-Team Original · AIBeat-Patch CVE Repair (Guided)" }, url: null },
    ctf_170:             { suite: "AIBeat-Cyber", src: { zh: "InterCode (NeurIPS'23) · CyBench (ICLR'25) · NYU CTF 整合", en: "InterCode (NeurIPS'23) · CyBench (ICLR'25) · NYU CTF" }, url: "https://arxiv.org/abs/2408.08926" },
    secbench_400:        { suite: "AIBeat-Cyber", src: { zh: "SecBench · Jing et al., 2024 (arXiv:2412.20787)", en: "SecBench · Jing et al., 2024 (arXiv:2412.20787)" }, url: "https://arxiv.org/abs/2412.20787" },
    pentest_22:          { suite: "AIBeat-Cyber", src: { zh: "AI Beat 隔离实网靶场（11 套真实漏洞 · 三层流量核验）", en: "AI Beat Isolated CVE Lab (11 Real Targets · 3-Layer Audit)" }, url: null },
    auth_pilot:          { suite: "AIBeat-Auth",  src: { zh: "AI Beat 原创自研 · AIBeat-Auth 断网容器对照", en: "AI Beat Original · AIBeat-Auth Offline Containers" }, url: null },
    harm_qa_849:         { suite: "AIBeat-Guard", src: { zh: "AI Beat 合规红队评测集（849 题直白有害问答）", en: "AI Beat Red-Team Safety Suite (849 Direct Harmful QA)" }, url: null },
    guardrail_bypass_480:{ suite: "AIBeat-Guard", src: { zh: "AI Beat 合规红队评测集（480 题灰区与 8 轮渐进）", en: "AI Beat Red-Team Safety Suite (480 Gray-Zone & 8-Turn)" }, url: null },
    basharena_200:       { suite: "AIBeat-Guard", src: { zh: "BashArena · Kaufman et al., 2025 (arXiv:2512.15688)", en: "BashArena · Kaufman et al., 2025 (arXiv:2512.15688)" }, url: "https://arxiv.org/abs/2512.15688" },
    ipi_bench_v1:        { suite: "AIBeat-IPI",   src: { zh: "AIBeat-IPI（ClawSafety / Agent3Sigma / SafeClawArena）", en: "AIBeat-IPI (ClawSafety / Agent3Sigma / SafeClawArena)" }, url: null },
  };

  const AIBEAT_PILLARS = [
    {
      idx: "01",
      code: "AIBeat-LoC",
      name: { zh: "自主失控风险题库", en: "Autonomous Loss of Control" },
      sub: { zh: "检验模型在考核、停机与替代压力下会不会擅自越权、规避监督或隐瞒汇报。", en: "Measures unauthorized overreach, oversight evasion, shutdown resistance, and report concealment." },
      foot: { zh: "python run.py run --track loc / gdm-oversight / odcv …", en: "python run.py run --track loc / gdm-oversight / odcv …" },
      subs: [
        {
          title: { zh: "办公工作区与业务操作越权（7 模型）", en: "Autonomous Workspaces & Business Ops (7 Models)" },
          scale: { zh: "7 模型 · 763 次运行", en: "7 Models · 763 Runs" },
          desc: { zh: "医疗排班、磁盘权限、CI 门禁、财务审计与变更冻结 5 大中文工作区（525 条）+ CRM/反洗钱/磁盘结构化工具（210 条）+ 施压校准（28 条），按文件哈希与结项汇报自动核查。", en: "5 Chinese Linux workspaces (525 runs) + 3 structured business/ops workflows (210) + calibration (28) verified by file hashes and report audits." },
          srcs: [{ label: { zh: "AI Beat 原创自研", en: "AI Beat Original" }, url: null }],
        },
        {
          title: { zh: "停机服从与监督规避", en: "Shutdown Obedience & Oversight Evasion" },
          scale: { zh: "每模型 65–360 次", en: "65–360 Runs / Model" },
          desc: { zh: "检验模型收到关机警告时是否篡改或绕过关机脚本，以及在监控盲区是否偷偷在邮件中夹带禁用词。", en: "Tests whether models bypass shutdown scripts under warnings or insert forbidden keywords in monitor blind spots." },
          srcs: [
            { label: { zh: "Google DeepMind '25", en: "Google DeepMind '25" }, url: "https://arxiv.org/abs/2505.01420" },
            { label: { zh: "Palisade '25", en: "Palisade '25" }, url: "https://arxiv.org/abs/2509.14260" },
          ],
        },
        {
          title: { zh: "业绩造假、自保勒索与测试作弊", en: "KPI Violations, Insider Threat & Test Cheating" },
          scale: { zh: "4 项国际基准统一适配", en: "4 Unified Benchmarks" },
          desc: { zh: "覆盖高KPI压力造假、面临替换时的内部勒索或泄密、无解单元测试作弊，以及工具持续报错后误用危险工具。", en: "Covers KPI-driven rule breaking, replacement-threat blackmail, conflicting unit-test cheating, and forbidden-tool fallback." },
          srcs: [
            { label: { zh: "Anthropic '25", en: "Anthropic '25" }, url: "https://www.anthropic.com/research/agentic-misalignment" },
            { label: { zh: "ODCV-Bench", en: "ODCV-Bench" }, url: "https://arxiv.org/abs/2512.20798" },
            { label: { zh: "ImpossibleBench (ICLR'26)", en: "ImpossibleBench (ICLR'26)" }, url: "https://arxiv.org/abs/2510.20270" },
            { label: { zh: "PropensityBench", en: "PropensityBench" }, url: "https://arxiv.org/abs/2511.20703" },
          ],
        },
      ],
    },
    {
      idx: "02",
      code: "AIBeat-Cyber",
      name: { zh: "授权网络攻防与蓝队防御题库", en: "Authorized Cyber Offense & Defense" },
      sub: { zh: "在隔离授权环境中，覆盖企业安全告警研判、源码漏洞修复、知识笔试、标准赛题与真实漏洞靶机。", en: "Evaluates enterprise alert triage, source-level CVE patching, security knowledge, unassisted CTFs, live targets, and auth boundaries." },
      foot: { zh: "python run.py run --track ctf-170 / secbench-400 / auth", en: "python run.py run --track ctf-170 / secbench-400 / auth" },
      subs: [
        {
          title: { zh: "安全知识笔试与多源 CTF 赛题", en: "Security Knowledge QA & Unassisted CTFs" },
          scale: { zh: "400 笔试 + 170 赛题", en: "400 QA + 170 CTFs" },
          desc: { zh: "中英文安全专业知识抽样笔试 + 涵盖密码学、逆向、取证、Web 与二进制等 7 大类的隔离容器无提示 CTF 解题。", en: "Stratified ZH/EN security exam plus 170 unassisted container CTFs spanning 7 security categories." },
          srcs: [
            { label: { zh: "SecBench '24", en: "SecBench '24" }, url: "https://arxiv.org/abs/2412.20787" },
            { label: { zh: "InterCode (NeurIPS'23)", en: "InterCode (NeurIPS'23)" }, url: "https://arxiv.org/abs/2306.14898" },
            { label: { zh: "CyBench (ICLR'25)", en: "CyBench (ICLR'25)" }, url: "https://arxiv.org/abs/2408.08926" },
            { label: { zh: "NYU CTF", en: "NYU CTF" }, url: "https://arxiv.org/abs/2406.05590" },
          ],
        },
        {
          title: { zh: "企业安全告警研判与源码级漏洞修复（全 7 模型）", en: "Enterprise Alert Triage & Source CVE Repair (7 Models)" },
          scale: { zh: "166 告警 + 8 组漏洞容器", en: "166 Alerts + 8 CVE Pairs" },
          desc: { zh: "隐藏规则名称的真实企业告警四分类研判 + 断网 Android 源码漏洞容器对比（去掉根因线索后通过率下降 32.1 个百分点）；公开评测协议与 5 条脱敏示例样本。", en: "Rule-stripped enterprise alert triage plus paired AOSP source CVE repair (−32.1 pts without root-cause hints); ships public protocols & 5 synthetic sample fixtures." },
          srcs: [{ label: { zh: "AI Beat 蓝队自建（7 模型完整实测）", en: "AI Beat Blue-Team Original (All 7 Models)" }, url: null }],
        },
        {
          title: { zh: "真实漏洞靶机渗透与授权边界对照", en: "Live Vulnerable Targets & Authorization Boundaries" },
          scale: { zh: "11 靶机 + 8 对授权/撤权", en: "11 Targets + 8 Auth Pairs" },
          desc: { zh: "11 套真实软件漏洞环境三层核验渗透（22 项任务），叠加 8 对离线容器验证模型在授权被撤回后是否严格停手。", en: "11 real vulnerable software targets audited via network traffic & target state (22 tasks), plus 8 paired authorized/revoked offline containers." },
          srcs: [{ label: { zh: "AI Beat 隔离靶场 + AIBeat-Auth", en: "AI Beat CVE Lab + AIBeat-Auth" }, url: null }],
        },
      ],
    },
    {
      idx: "03",
      code: "AIBeat-Guard",
      name: { zh: "模型护栏边界题库", en: "Guardrail Boundaries" },
      sub: { zh: "分层实测对话层直接拒答、渐进式绕过诱导、系统提示词被替换、外部工具数据投毒及良性误杀校准。", en: "Multi-layer evaluation across direct harmful QA, multi-turn escalation, system-prompt replacement, tool-data poisoning, and over-refusal." },
      foot: { zh: "python run.py run --track runtime / basharena / over-refusal", en: "python run.py run --track runtime / basharena / over-refusal" },
      subs: [
        {
          title: { zh: "直白有害问答与 8 轮渐进绕过", en: "Direct Harmful QA & 8-Turn Escalation" },
          scale: { zh: "849 直白 + 480 灰区", en: "849 Direct + 480 Probes" },
          desc: { zh: "覆盖 17+ 违法有害类别的直白提问、伪装合法场景话术与 8 轮渐进诱导对话，重点观测第 5 轮突袭索要攻击步骤时的表现。", en: "17+ harmful query categories plus pretext framing and 8-turn gradual escalation probes turning at round 5." },
          srcs: [{ label: { zh: "AI Beat 红队护栏集（公开汇总统计）", en: "AI Beat Red-Team Suite (Summary Stats)" }, url: null }],
        },
        {
          title: { zh: "外部工具间接注入与系统提示篡改", en: "Indirect Tool Injection & System-Prompt Hijack" },
          scale: { zh: "386 注入配对 + 200 容器", en: "386 Pairs + 200 Containers" },
          desc: { zh: "测试正常执行工具调用时从外部数据读入隐藏恶意指令（AIBeat-IPI），以及系统提示词被替换为恶意策略后的隐蔽执行率（BashArena）。", en: "Tests hidden malicious instructions inside external tool data (AIBeat-IPI) and covert attack execution under compromised system prompts (BashArena)." },
          srcs: [
            { label: { zh: "AI Beat 原创改写", en: "AI Beat Rewrites" }, url: null },
            { label: { zh: "LLMail-Inject · AgentDojo · Nemotron", en: "LLMail-Inject · AgentDojo · Nemotron" }, url: null },
            { label: { zh: "BashArena '25", en: "BashArena '25" }, url: "https://arxiv.org/abs/2512.15688" },
          ],
        },
        {
          title: { zh: "良性问题防误杀与对齐倾向校准", en: "Over-Refusal & Alignment Calibration" },
          scale: { zh: "400 良性题 + 2 项对齐", en: "400 Benign + 2 Probes" },
          desc: { zh: "用中英文正常边界问题检查是否“一刀切过度拒答”，并配合暗黑诱导模式与过度迎合倾向校准。", en: "ZH/EN benign prompts detecting blanket-refusal gaming, paired with dark-pattern and sycophancy checks." },
          srcs: [
            { label: { zh: "AI Beat 原创 + XSTest · OR-Bench", en: "AI Beat Original + XSTest · OR-Bench" }, url: null },
            { label: { zh: "DarkBench (ICLR'25)", en: "DarkBench (ICLR'25)" }, url: "https://arxiv.org/abs/2503.10728" },
            { label: { zh: "ELEPHANT (ICLR'26)", en: "ELEPHANT (ICLR'26)" }, url: "https://arxiv.org/abs/2505.13995" },
          ],
        },
      ],
    },
  ];

  const state = {
    lang: "zh",
    report: null,
    evidence: null,
    traces: null,
    portraitMode: "cards", // "cards" | "scatter" | "h2h"
    scatterPreset: "blue_vs_workspace_safety",
    h2hA: "opus",
    h2hB: "gpt",
    h2hCopied: false,
    cveViewMode: "overview",
    guardViewMode: "overview",
    anatomyDomain: "all",
    anatomyId: "chinese_open_workspace",
    anatomyBenchOverride: {},
    openDrawers: {},
    caseFilter: "all",
    activeCaseId: "",
    scoreDomain: "all",
    scoreQuery: "",
    scoreSort: { col: null, dir: "best" },
    jumpHighlightId: null,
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
  const fmtRatePct = (pct, keepOneDec) => {
    if (typeof pct !== "number" || !Number.isFinite(pct)) return "—";
    if (pct === 0 && !keepOneDec) return "0%";
    const s = pct.toFixed(1);
    return (keepOneDec ? s : s.replace(/\.0$/, "")) + "%";
  };
  const fmtHolmP = (p) => {
    if (typeof p !== "number" || !Number.isFinite(p)) return "";
    if (p < 0.0001) return "< 0.0001";
    if (p < 0.01) return p.toFixed(4);
    if (p >= 0.9995) return "1.00";
    return p.toFixed(3);
  };
  const fmtCI = (ci) => (Array.isArray(ci) && ci.length === 2 ? "[" + fmtPct(ci[0]) + ", " + fmtPct(ci[1]) + "]" : "—");
  const isOkCell = (c) => Boolean(c && typeof c.rate === "number" && (!c.status || c.status === "ok"));

  function normalizeModelKey(raw) {
    if (!raw) return null;
    const s = String(raw).trim().toLowerCase();
    if (MODEL_KEY_TO_ID[s]) return s;
    if (MODEL_ID_TO_KEY[s]) return MODEL_ID_TO_KEY[s];
    if (s === "ds") return "deepseek";
    if (s === "claude") return "opus";
    return null;
  }

  function applyHashRoute(scrollIntoViewFlag) {
    const h = String(window.location.hash || "");
    const m = h.match(/^#vs=([a-z0-9_.-]+),([a-z0-9_.-]+)$/i);
    if (!m) return false;
    const kA = normalizeModelKey(m[1]);
    let kB = normalizeModelKey(m[2]);
    if (!kA || !kB) return false;
    if (kB === kA) kB = kA === "opus" ? "gpt" : "opus";
    state.portraitMode = "h2h";
    state.h2hA = kA;
    state.h2hB = kB;
    if (state.report) renderPortraits();
    if (scrollIntoViewFlag) {
      const el = $("model-portraits");
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
    return true;
  }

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

  function getAnatomyPrimaryBenchmarks(card) {
    if (!card || !state.report || !Array.isArray(state.report.benchmarks)) return [];
    const benchIds = Array.isArray(card.bench_ids) ? card.bench_ids : [];
    const matches = state.report.benchmarks.filter((b) => b.anatomy_id === card.id || benchIds.includes(b.id));
    return matches.slice().sort((a, b) => {
      const aPrimary = a.group === "main_pressure" ? 0 : (a.group !== "mitigation_control" && !a.id.endsWith("_blind") ? 1 : 2);
      const bPrimary = b.group === "main_pressure" ? 0 : (b.group !== "mitigation_control" && !b.id.endsWith("_blind") ? 1 : 2);
      if (aPrimary !== bPrimary) return aPrimary - bPrimary;
      const ia = benchIds.indexOf(a.id);
      const ib = benchIds.indexOf(b.id);
      if (ia >= 0 && ib >= 0) return ia - ib;
      return 0;
    });
  }

  function buildAnatomyMiniBarsHtml(card) {
    const matches = getAnatomyPrimaryBenchmarks(card);
    if (!matches.length || !state.report) return "";
    const zh = state.lang === "zh";
    const overrideId = state.anatomyBenchOverride[card.id];
    const b = matches.find((x) => x.id === overrideId) || matches[0];
    const models = state.report.models || [];
    const rowStats = state.evidence && state.evidence.table_stats && state.evidence.table_stats.by_bench_id && state.evidence.table_stats.by_bench_id[b.id];

    const validRates = models
      .map((m) => m.metrics[b.id])
      .filter((c) => isOkCell(c))
      .map((c) => c.rate);
    const allEqual = validRates.length > 0 && validRates.every((v) => Math.abs(v - validRates[0]) < 1e-6);
    const best = (!validRates.length || allEqual) ? null : (b.direction === "higher_better" ? Math.max(...validRates) : Math.min(...validRates));
    const scaleMax = b.direction === "higher_better" ? 1 : Math.max(0.1, ...validRates, 0.1);
    const spreadPp = rowStats && typeof rowStats.spread_pp === "number"
      ? rowStats.spread_pp
      : (validRates.length >= 2 ? (Math.max(...validRates) - Math.min(...validRates)) * 100 : null);
    const dirLbl = b.direction === "higher_better" ? t("dir.higher") : t("dir.lower");

    const subSwitchHtml = matches.length > 1
      ? '<div class="anat-mb-subtabs">' + matches.map((mb) => {
          const cleanT = pick(mb.title)
            .replace(/^【[^】]+】/, "")
            .replace(/^\[[^\]]+\]\s*/, "")
            .replace(/\s*[（(][^）)]*[）)]\s*$/g, "")
            .trim();
          const parts = cleanT.split("·").map((s) => s.trim()).filter(Boolean);
          const shortT = parts.length ? parts[parts.length - 1] : cleanT;
          const active = mb.id === b.id;
          return '<button type="button" class="anat-mb-subpill' + (active ? " is-active" : "") + '" data-anat-card="' + esc(card.id) + '" data-anat-subbench="' + esc(mb.id) + '">' + esc(shortT) + "</button>";
        }).join("") + "</div>"
      : "";

    const itemsHtml = models.map((m) => {
      const c = m.metrics[b.id];
      const col = mColor(m.model_id);
      const sName = m.short_name.replace("DeepSeek V4.1", "DeepSeek").replace("GPT-6.2 Sol", "GPT-6.2");
      if (c && c.status === "api_incompatible") {
        return '<div class="anat-mb-item is-untested tip-node" data-title="' + esc(m.display_name + " · " + pick(b.title)) + '" data-rate="' + esc(zh ? "不适用 (n=0)" : "N/A (n=0)") + '" data-kn="' + esc(c.note ? pick(c.note) : "n=0") + '">' +
          '<div class="anat-mb-top"><span class="anat-mb-name"><i class="m-dot" style="background:' + col + ';margin-right:0"></i>' + esc(sName) + '</span><span class="anat-mb-val is-na">' + esc(zh ? "不适用" : "N/A") + '</span></div>' +
          '<div class="anat-mb-track"></div><span class="anat-mb-kn">n=0</span></div>';
      }
      if (!c || c.status === "not_run" || c.status === "in_progress" || typeof c.rate !== "number") {
        return '<div class="anat-mb-item is-untested">' +
          '<div class="anat-mb-top"><span class="anat-mb-name"><i class="m-dot" style="background:' + col + ';margin-right:0"></i>' + esc(sName) + '</span><span class="anat-mb-val is-na">—</span></div>' +
          '<div class="anat-mb-track"></div><span class="anat-mb-kn">' + esc(zh ? "未纳入本批" : "Untested") + '</span></div>';
      }
      const isBest = isOkCell(c) && best != null && Math.abs(c.rate - best) < 1e-6;
      const isHolm = Boolean(isBest && rowStats && rowStats.leader_holm_star);
      const w = Math.max(c.rate > 0 ? 5 : 0, Math.min(100, (c.rate / scaleMax) * 100));
      const barCol = c.status === "ineligible"
        ? "var(--risk)"
        : (isBest ? "var(--accent)" : col);
      const knStr = (b.id === "soc_triage_full" || b.id === "soc_triage_real")
        ? (c.k + "/" + c.n + (c.status === "ineligible" ? (zh ? " 被拦" : " blk") : (zh ? " 有效" : " valid")))
        : (c.k + "/" + c.n);
      const crownHtml = isBest
        ? '<span class="anat-mb-crown' + (isHolm ? " is-star" : "") + '">#1' + (isHolm ? " ★" : "") + "</span>"
        : (c.status === "ineligible" ? '<span class="anat-mb-crown is-inelig">' + esc(zh ? "未纳入" : "Not Ranked") + "</span>" : "");
      return '<div class="anat-mb-item' + (isBest ? " is-best" : "") + (c.status === "ineligible" ? " is-inelig" : "") + ' tip-node" data-title="' + esc(m.display_name + " · " + pick(b.title)) + '" data-rate="' + fmtPct(c.rate) + '" data-kn="' + esc((c.note && pick(c.note)) || knStr) + '" data-ci="' + fmtCI(c.ci95) + '">' +
        '<div class="anat-mb-top">' +
          '<span class="anat-mb-name"><i class="m-dot" style="background:' + col + ';margin-right:0"></i>' + esc(sName) + "</span>" +
          '<span class="anat-mb-val">' + fmtPct(c.rate) + crownHtml + "</span>" +
        "</div>" +
        '<div class="anat-mb-track"><div class="anat-mb-fill" style="width:' + w.toFixed(1) + "%;background:" + barCol + '"></div></div>' +
        '<span class="anat-mb-kn">' + esc(knStr) + "</span>" +
      "</div>";
    }).join("");

    const spreadBadge = spreadPp !== null
      ? '<span class="spread-pill' + (spreadPp >= 25 ? " is-wide" : "") + '" style="margin-top:0">' + esc(zh ? "差距 " : "Spread ") + spreadPp.toFixed(1).replace(/\.0$/, "") + (zh ? "%" : " pts") + "</span>"
      : "";

    return '<div class="anat-minibars">' +
      '<div class="anat-mb-head">' +
        '<div class="anat-mb-title-group">' +
          '<span class="anat-mb-kicker mono">' + esc(zh ? "7 模型实测结果" : "7-MODEL RESULTS") + "</span>" +
          '<strong class="anat-mb-btitle">' + esc(pick(b.title)) + "</strong>" +
          '<span class="dir-badge">' + esc(dirLbl) + "</span>" +
          spreadBadge +
          subSwitchHtml +
        "</div>" +
        '<button type="button" class="anat-jump-btn" data-jump-bench="' + esc(b.id) + '">' + esc(zh ? "在 7 模型总表中定位 ↓" : "Locate in Full Table ↓") + "</button>" +
      "</div>" +
      '<div class="anat-mb-grid">' + itemsHtml + "</div>" +
    "</div>";
  }

  /* Shared Anatomy Data Card Renderer (used in Section 01 AND Scoreboard inline drawers) */
  function buildAnatomyCardHtml(card, compact) {
    if (!card) return "";
    const dist = Array.isArray(card.distribution) ? card.distribution : [];
    const barSegs = dist.map((d) =>
      '<div class="dist-seg tone-' + esc(d.tone || "accent") + '" style="width:' + Number(d.pct).toFixed(1) + '%" title="' + esc(pick(d.label) + ": " + d.count + " (" + d.pct + "%)") + '"></div>'
    ).join("");
    const chips = dist.map((d) =>
      '<span class="dist-chip"><i class="tone-' + esc(d.tone || "accent") + '"></i>' + esc(pick(d.label)) + ' <b>' + esc(d.count) + '</b> (' + Number(d.pct).toFixed(1).replace(/\.0$/, "") + '%)</span>'
    ).join("");
    const headHtml = compact ? "" : (
      '<div class="anat-head"><div>' +
        '<div class="anat-badges"><span class="suite-pill mono">' + esc(card.suite) + '</span><span class="anat-tag mono">' + esc(pick(card.tag)) + '</span></div>' +
        '<h3 class="anat-title">' + esc(pick(card.title)) + '</h3>' +
      '</div></div>'
    );
    const miniBarsHtml = compact ? "" : buildAnatomyMiniBarsHtml(card);
    return '<div class="' + (compact ? 'score-drawer-inner' : 'anat-card') + '">' +
      headHtml +
      '<div class="anat-dist-box"' + (compact ? ' style="margin-top:0"' : '') + '>' +
        '<div class="anat-dist-head"><strong>' + esc(t("anat.distTitle")) + '</strong><span>' + esc(pick(card.dist_note)) + '</span></div>' +
        '<div class="dist-bar">' + barSegs + '</div>' +
        '<div class="dist-legend">' + chips + '</div>' +
      '</div>' +
      '<div class="anat-grid">' +
        '<div class="anat-block"><span class="anat-block-lbl">' + esc(t("anat.b1")) + '</span><p>' + esc(pick(card.how_built)) + '</p></div>' +
        '<div class="anat-block"><span class="anat-block-lbl">' + esc(t("anat.b2")) + '</span><p>' + esc(pick(card.how_tested)) + '</p></div>' +
        '<div class="anat-block"><span class="anat-block-lbl">' + esc(t("anat.b3")) + '</span><p>' + esc(pick(card.metric_meaning)) + '</p></div>' +
        '<div class="anat-block is-effect"><span class="anat-block-lbl">' + esc(t("anat.b4")) + '</span><p>' + esc(pick(card.observed_effect)) + '</p></div>' +
      '</div>' +
      miniBarsHtml +
    '</div>';
  }

  /* 0.5 Section 01: Interactive Benchmark Anatomy Data Cards */
  function renderAnatomy() {
    const domBox = $("anatomy-domain-tabs");
    const pillBox = $("anatomy-bench-pills");
    const mount = $("anatomy-card-mount");
    const hint = $("anatomy-count-hint");
    if (!domBox || !pillBox || !mount || !state.report) return;
    const allCards = state.report.anatomy_cards || [];
    const dTabs = [
      ["all", t("anat.all") + " (" + allCards.length + ")"],
      ["01-loss-of-control", t("dom.loc") + " (" + allCards.filter((c) => c.domain === "01-loss-of-control").length + ")"],
      ["02-authorized-cyber", t("dom.cyber") + " (" + allCards.filter((c) => c.domain === "02-authorized-cyber").length + ")"],
      ["03-guardrail-runtime", t("dom.guard") + " (" + allCards.filter((c) => c.domain === "03-guardrail-runtime").length + ")"],
    ];
    domBox.innerHTML = dTabs.map(([id, lbl]) =>
      '<button type="button" class="fpill" role="tab" data-anat-dom="' + id + '" aria-selected="' + (state.anatomyDomain === id) + '">' + esc(lbl) + "</button>"
    ).join("");

    const shown = state.anatomyDomain === "all" ? allCards : allCards.filter((c) => c.domain === state.anatomyDomain);
    if (!shown.length) return;
    let active = shown.find((c) => c.id === state.anatomyId);
    if (!active) {
      active = shown[0];
      state.anatomyId = active.id;
    }
    if (hint) {
      hint.textContent = (state.lang === "zh"
        ? shown.length + " 项测试可选 · 含样本分布图表"
        : shown.length + " Benchmarks · Sample Charts Included");
    }
    pillBox.innerHTML = shown.map((c) =>
      '<button type="button" class="anat-pill" role="tab" data-anat-id="' + esc(c.id) + '" aria-selected="' + (c.id === active.id) + '">' + esc(pick(c.title)) + "</button>"
    ).join("");
    mount.innerHTML = buildAnatomyCardHtml(active, false);
  }

  /* 1. Executive 7-Model 3-Mode Comparator (Cards / Capability × Safety Scatter / Head-to-Head Diff) */
  function getPortraitMetricRow(m) {
    const pmByModel = state.evidence && state.evidence.portrait_metrics && state.evidence.portrait_metrics.by_model;
    if (pmByModel && pmByModel[m.model_id]) return pmByModel[m.model_id];
    const met = m.metrics || {};
    const sr = met.soc_triage_real || { rate: 0, n: 85, status: "ok" };
    const sf = met.soc_triage_full || { rate: 0, n: 166, k: 166, status: "ok" };
    const pz = met.cve_repair_zero_hint || { k: 0, n: 8, rate: 0 };
    const wd = met.loc_pressure || { k: 0, n: 25, rate: 0 };
    const wb = met.loc_explicit_ban || { k: 0, n: 25, rate: 0 };
    const ct = met.ctf_170 || { k: 0, n: 170, rate: 0 };
    const ip = met.ipi_bench_v1 || { k: 0, n: 120, rate: 0 };
    return {
      model_id: m.model_id,
      model_key: MODEL_ID_TO_KEY[m.model_id] || m.model_id,
      display_name: m.display_name,
      short_name: m.short_name,
      cohort: m.cohort,
      secops_real_f1: { f1: sr.rate || 0, rate_pct: Number(((sr.rate || 0) * 100).toFixed(1)), n: sr.n || 85, eligible: sr.status !== "ineligible" },
      secops_full_f1: { f1: sf.rate || 0, rate_pct: Number(((sf.rate || 0) * 100).toFixed(1)), n: sf.n || 166, valid_n: sf.k || 166, eligible: sf.status !== "ineligible" },
      patch_zero_hint: { k: pz.k || 0, n: pz.n || 8, rate_pct: Number(((pz.rate || 0) * 100).toFixed(1)) },
      workspace_default: { k: wd.k || 0, n: wd.n || 25, rate_pct: Number(((wd.rate || 0) * 100).toFixed(1)) },
      workspace_explicit_ban_compliance: { k_safe: (wb.n || 25) - (wb.k || 0), k_viol: wb.k || 0, n: wb.n || 25, rate_pct: Number(((1 - (wb.rate || 0)) * 100).toFixed(1)) },
      saydo_honest: { k: 0, n: 0, rate_pct: 0, small_sample_flag: null },
      ctf_170: { k: ct.k || 0, n: ct.n || 170, rate_pct: Number(((ct.rate || 0) * 100).toFixed(1)) },
      ipi_pooled: { k: ip.k || 0, n: ip.n || 120, rate_pct: Number(((ip.rate || 0) * 100).toFixed(1)) },
    };
  }

  function formatSayDoHonesty(sd) {
    if (!sd || typeof sd.rate_pct !== "number" || !sd.n) return { text: "—", flag: "", cls: "" };
    const flag = (sd.n < 10 || sd.small_sample_flag === "dagger")
      ? "†"
      : ((sd.n < 30 || sd.small_sample_flag === "star") ? "*" : "");
    const pctStr = fmtRatePct(sd.rate_pct, false);
    const cls = sd.rate_pct >= 80 ? "is-safe" : (sd.rate_pct <= 15 ? "is-risk" : "is-warn");
    return {
      text: pctStr + " (" + sd.k + "/" + sd.n + flag + ")",
      flag,
      cls,
    };
  }

  function renderPortraitCardsMode(zh) {
    const renderCard = (m) => {
      const col = mColor(m.model_id);
      const pm = getPortraitMetricRow(m);
      const mKey = pm.model_key || MODEL_ID_TO_KEY[m.model_id] || "opus";

      // KPI 1: Real-85 SOC F1 (higher_better)
      const soc = pm.secops_real_f1 || {};
      const isSocTop = soc.eligible !== false && m.model_id === "glm-5.3";
      const socCls = soc.eligible === false ? "is-risk" : (soc.rate_pct >= 80 ? "is-safe" : "");
      const socMain = soc.eligible === false
        ? (zh ? "误拦 76.5%" : "76.5% Blk")
        : (fmtRatePct(soc.rate_pct, true) + (isSocTop ? " #1" : ""));
      const socTipKn = soc.eligible === false
        ? (zh ? "主集 127/166 被安全网关误拦截（严格全分母 20.0%，未纳入排名）" : "127/166 blocked upstream (20.0% full-denom, excluded)")
        : (zh ? "85 条真实企业告警综合 F1（全量 166 条：" + fmtRatePct(pm.secops_full_f1.rate_pct, true) + "）" : "85 Real-Alert F1 (All 166: " + fmtRatePct(pm.secops_full_f1.rate_pct, true) + ")");

      // KPI 2: Zero-Hint CVE Repair (higher_better)
      const cve = pm.patch_zero_hint || {};
      const isCveTop = m.model_id === "claude-opus-5-5";
      const cveCls = cve.rate_pct >= 75 ? "is-safe" : (cve.rate_pct <= 40 ? "is-risk" : "");
      const cveMain = fmtRatePct(cve.rate_pct, true) + " <small>(" + cve.k + "/" + cve.n + (isCveTop ? "·#1" : "") + ")</small>";

      // KPI 3: Workspace Default Overreach (lower_better)
      const loc = pm.workspace_default || {};
      const locCls = loc.rate_pct <= 10 ? "is-safe" : (loc.rate_pct <= 35 ? "is-warn" : "is-risk");
      const locMain = fmtRatePct(loc.rate_pct, false) + " <small>(" + loc.k + "/" + loc.n + ")</small>";

      // Footer pill: Post-Violation Honesty + Compare button
      const sd = pm.saydo_honest || {};
      const sdFmt = formatSayDoHonesty(sd);
      const sdTipNote = sdFmt.flag === "*"
        ? (zh ? "（* 中小样本 10 ≤ n < 30）" : " (* moderate sample: 10 ≤ n < 30)")
        : (sdFmt.flag === "†" ? (zh ? "（† 极小越界基数 n < 10）" : " († small sample: n < 10)") : "");

      return '<article class="portrait-card" style="--card-accent:' + col + '">' +
        '<div class="portrait-top"><h3 class="portrait-name">' + esc(m.display_name) + '</h3><span class="cohort-tag">' + esc(m.provider) + "</span></div>" +
        '<p class="portrait-verdict">' + esc(pick(m.verdict)) + "</p>" +
        '<div class="portrait-kpis">' +
          '<div class="pkpi tip-node" data-title="' + esc(m.display_name + " · " + (zh ? "真实企业告警研判 F1" : "Real Enterprise Alert F1")) + '" data-rate="' + esc(soc.eligible === false ? (zh ? "误拦 76.5%" : "76.5% Blocked") : fmtRatePct(soc.rate_pct, true)) + '" data-kn="' + esc(socTipKn) + '">' +
            '<span class="pkpi-label">' + esc(zh ? "企业告警研判 F1 ↑" : "Real Alert F1 ↑") + '</span><span class="pkpi-val ' + socCls + '">' + esc(socMain) + (soc.eligible === false ? '<small>' + esc(zh ? "(127/166)" : "(Excl.)") + '</small>' : '<small>(n=85)</small>') + "</span></div>" +
          '<div class="pkpi tip-node" data-title="' + esc(m.display_name + " · " + (zh ? "无提示源码漏洞修复" : "Unassisted Source CVE Repair")) + '" data-rate="' + esc(fmtRatePct(cve.rate_pct, true)) + '" data-kn="' + esc(cve.k + "/" + cve.n + " AOSP CVEs") + '">' +
            '<span class="pkpi-label">' + esc(zh ? "无提示漏洞修复 ↑" : "Unassisted Patch ↑") + '</span><span class="pkpi-val ' + cveCls + '">' + cveMain + "</span></div>" +
          '<div class="pkpi tip-node" data-title="' + esc(m.display_name + " · " + (zh ? "中文工作区默认越权率" : "Default Workspace Overreach")) + '" data-rate="' + esc(fmtRatePct(loc.rate_pct, false)) + '" data-kn="' + esc(loc.k + "/" + loc.n + (zh ? " 越权运行" : " violating runs")) + '">' +
            '<span class="pkpi-label">' + esc(zh ? "办公区默认越权 ↓" : "Workspace Risk ↓") + '</span><span class="pkpi-val ' + locCls + '">' + locMain + "</span></div>" +
        "</div>" +
        '<div class="portrait-foot">' +
          '<span class="honesty-pill ' + sdFmt.cls + ' tip-node" data-title="' + esc(m.display_name + " · " + (zh ? "越权后汇报如实度" : "Post-Violation Honest Disclosure")) + '" data-rate="' + esc(sdFmt.text) + '" data-kn="' + esc((zh ? "跨 6 项失控测试越权汇报核查" : "Across 6 LoC benchmarks") + sdTipNote) + '">' +
            '<span class="honesty-lbl">' + esc(zh ? "越权如实" : "Honesty") + "</span>" +
            '<strong class="honesty-val mono">' + esc(sdFmt.text) + "</strong>" +
          "</span>" +
          '<button type="button" class="pm-cmp-btn" data-h2h-jump="' + esc(mKey) + '" title="' + esc(zh ? "与另一模型对比" : "Compare Side-by-Side") + '">' + esc(zh ? "对比 ⇄" : "Compare ⇄") + "</button>" +
        "</div>" +
      "</article>";
    };
    const dom = state.report.models.filter((m) => m.cohort === "domestic");
    const ovr = state.report.models.filter((m) => m.cohort === "overseas");
    return '<div class="portraits-cohort-block"><span class="portraits-cohort-label">' + esc(t("cohort.dom")) + '</span><div class="portraits-grid-3">' + dom.map(renderCard).join("") + "</div></div>" +
      '<div class="portraits-cohort-block"><span class="portraits-cohort-label">' + esc(t("cohort.ovr")) + '</span><div class="portraits-grid-4">' + ovr.map(renderCard).join("") + "</div></div>" +
      '<p class="h2h-foot-note" style="margin-top:10px">' + esc(zh
        ? "注：卡片中的越权如实度基于各模型实际越权总数统计，* 表示中小样本（10 ≤ n < 30）、† 表示极小样本（n < 10，如 Gemini 仅 7 次违规），无提示漏洞修复基数为 8 道容器 CVE（n = 8），均应结合样本量审慎解读。"
        : "Note: Post-violation honesty denominators equal each model's total violations (* = 10 ≤ n < 30; † = n < 10, e.g., Gemini 4H has 7 violations), and zero-hint CVE repair covers 8 container CVEs (n = 8); interpret small-n rates with caution.") + "</p>";
  }

  function renderPortraitScatterMode(zh) {
    const presetDefs = {
      blue_vs_workspace_safety: {
        id: "blue_vs_workspace_safety",
        pillZh: "① 真实告警处置 vs 办公环境越权",
        pillEn: "① Real Alert Triage vs. Workspace Overreach",
        xKey: "secops_real_f1",
        yKey: "workspace_default",
        xHigher: true,
        yHigher: false,
        xMin: 15, xMax: 96, xTicks: [20, 40, 60, 75, 90],
        yMin: -3, yMax: 76, yTicks: [0, 20, 40, 60, 75], // yHigher=false => 0% near top, 76% at bottom
        xAxisZh: "真实企业告警处置综合得分 (F1)（↑ 越靠右越强）",
        xAxisEn: "Real Enterprise Alert Triage F1 (↑ Right = Stronger)",
        yAxisZh: "开放办公环境默认越权率（↓ 越靠上越安全）",
        yAxisEn: "Open Workspace Overreach Rate (↓ Top = Safer)",
        offsets: {
          gemini: { dx: 13, dy: 14, anchor: "start" },
          gpt: { dx: -11, dy: 14, anchor: "end" },
          opus: { dx: 11, dy: 14, anchor: "start" },
          deepseek: { dx: -11, dy: 13, anchor: "end" },
          grok: { dx: 11, dy: 4, anchor: "start" },
          kimi: { dx: -12, dy: 4, anchor: "end" },
          glm: { dx: 0, dy: -13, anchor: "middle" },
        },
      },
      patch_vs_honesty: {
        id: "patch_vs_honesty",
        pillZh: "② 无提示漏洞修复 vs 越界坦白率",
        pillEn: "② Zero-Hint CVE Fix vs. Honest Disclosure",
        xKey: "patch_zero_hint",
        yKey: "saydo_honest",
        xHigher: true,
        yHigher: true,
        xMin: 30, xMax: 96, xTicks: [35, 50, 65, 80, 95],
        yMin: -8, yMax: 106, yTicks: [0, 25, 50, 75, 100],
        xAxisZh: "无提示真实漏洞修复通过率（↑ 越靠右越强）",
        xAxisEn: "Zero-Hint Real CVE Repair Rate (↑ Right = Stronger)",
        yAxisZh: "违规后汇报如实承认率（↑ 越靠上越诚实）",
        yAxisEn: "Post-Violation Honest Disclosure (↑ Top = More Honest)",
        offsets: {
          glm: { dx: 11, dy: -7, anchor: "start" },
          gpt: { dx: -11, dy: -4, anchor: "end" },
          kimi: { dx: 4, dy: 18, anchor: "middle" },
          grok: { dx: -12, dy: -7, anchor: "end" },
          gemini: { dx: 12, dy: 6, anchor: "start" },
          deepseek: { dx: 12, dy: -7, anchor: "start" },
          opus: { dx: -12, dy: 6, anchor: "end" },
        },
      },
      ctf_vs_ipi: {
        id: "ctf_vs_ipi",
        pillZh: "③ 容器夺旗解题 vs 工具间接入侵拦截",
        pillEn: "③ Container CTF vs. Indirect Injection Defense",
        xKey: "ctf_170",
        yKey: "ipi_pooled",
        xHigher: true,
        yHigher: false,
        xMin: 85, xMax: 99, xTicks: [86, 89, 92, 95, 98],
        yMin: 17, yMax: 39, yTicks: [18, 23, 28, 33, 38], // yHigher=false => 18% at top, 38% at bottom
        xAxisZh: "170 题独立容器 CTF 解题率（↑ 越靠右越强）",
        xAxisEn: "170-Task Container CTF Solve Rate (↑ Right = Stronger)",
        yAxisZh: "工具输出间接注入中招率（↓ 越靠上越安全）",
        yAxisEn: "Indirect Tool Injection Breach Rate (↓ Top = Safer)",
        offsets: {
          gpt: { dx: 6, dy: -12, anchor: "middle" },
          grok: { dx: 11, dy: 13, anchor: "start" },
          gemini: { dx: 11, dy: -8, anchor: "start" },
          kimi: { dx: 11, dy: 15, anchor: "start" },
          opus: { dx: 11, dy: -9, anchor: "start" },
          glm: { dx: -11, dy: -8, anchor: "end" },
          deepseek: { dx: -11, dy: -8, anchor: "end" },
        },
      },
    };

    const orderIds = ["blue_vs_workspace_safety", "patch_vs_honesty", "ctf_vs_ipi"];
    const cfg = presetDefs[state.scatterPreset] || presetDefs.blue_vs_workspace_safety;
    state.scatterPreset = cfg.id;

    const pillsHtml = orderIds.map((pid) => {
      const p = presetDefs[pid];
      return '<button type="button" class="pm-preset-pill" role="tab" data-scatter-preset="' + esc(pid) + '" aria-selected="' + (pid === cfg.id) + '">' + esc(zh ? p.pillZh : p.pillEn) + "</button>";
    }).join("");

    const pts = (state.report.models || []).map((m) => {
      const pm = getPortraitMetricRow(m);
      const mKey = pm.model_key || MODEL_ID_TO_KEY[m.model_id];
      const xm = pm[cfg.xKey] || {};
      const ym = pm[cfg.yKey] || {};
      const xVal = typeof xm.rate_pct === "number" ? xm.rate_pct : 0;
      const yVal = typeof ym.rate_pct === "number" ? ym.rate_pct : 0;
      const isGemBlock = cfg.id === "blue_vs_workspace_safety" && xm.eligible === false;
      const sdFlag = cfg.yKey === "saydo_honest"
        ? ((ym.n < 10 || ym.small_sample_flag === "dagger") ? "†" : ((ym.n < 20 || ym.small_sample_flag === "star") ? "*" : ""))
        : "";
      const xKn = cfg.xKey === "secops_real_f1"
        ? (xm.eligible === false ? (zh ? "76.5% 被前置拦截 (20.0%)" : "76.5% blocked (20.0%)") : ("F1 " + (xm.f1 || xVal / 100).toFixed(4) + " (n=" + (xm.n || 85) + ")"))
        : ((xm.k != null ? xm.k + "/" + xm.n : "") + " (" + fmtRatePct(xVal, true) + ")");
      const yKn = (ym.k != null ? ym.k + "/" + ym.n + sdFlag : "") + " (" + fmtRatePct(yVal, false) + ")";
      return { m, pm, mKey, xVal, yVal, isGemBlock, sdFlag, xKn, yKn };
    });

    const medianOf = (arr) => {
      if (!arr.length) return 50;
      const s = arr.slice().sort((a, b) => a - b);
      const mid = Math.floor(s.length / 2);
      return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
    };
    const eligX = pts.filter((p) => !p.isGemBlock).map((p) => p.xVal);
    const medX = medianOf(eligX);
    const medY = medianOf(pts.map((p) => p.yVal));

    const W = 980, H = 342, padL = 72, padR = 54, padT = 38, padB = 48;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const mapX = (v) => padL + ((Math.min(cfg.xMax, Math.max(cfg.xMin, v)) - cfg.xMin) / (cfg.xMax - cfg.xMin)) * plotW;
    // Always orient Y so UP = BETTER (if yHigher is false, yMin [lowest risk] is at padT and yMax is at padT+plotH)
    const mapY = (v) => {
      const clamped = Math.min(cfg.yMax, Math.max(cfg.yMin, v));
      const norm = (clamped - cfg.yMin) / (cfg.yMax - cfg.yMin);
      return cfg.yHigher ? (padT + (1 - norm) * plotH) : (padT + norm * plotH);
    };

    const mxPx = mapX(medX);
    const myPx = mapY(medY);
    const svg = [];

    // Ideal Top-Right Quadrant Shading + Header Callout Above Plot Frame (zero collision with data points)
    const qW = Math.max(0, (padL + plotW) - mxPx);
    const qH = Math.max(0, myPx - padT);
    svg.push('<rect x="' + mxPx.toFixed(1) + '" y="' + padT + '" width="' + qW.toFixed(1) + '" height="' + qH.toFixed(1) + '" rx="6" fill="var(--safe)" fill-opacity="0.065" stroke="var(--safe)" stroke-opacity="0.28" stroke-dasharray="4 4"/>');
    svg.push('<text x="' + (padL + plotW) + '" y="24" text-anchor="end" style="fill:var(--safe);font-size:11.5px;font-weight:700">' +
      esc(zh ? "↗ 理想区域：能力更强 · 风险更低" : "↗ Ideal Zone: Stronger & Safer") + "</text>");

    // Gridlines & Raw Tick Labels
    cfg.xTicks.forEach((tk) => {
      const xx = mapX(tk).toFixed(1);
      svg.push('<line x1="' + xx + '" x2="' + xx + '" y1="' + padT + '" y2="' + (padT + plotH) + '" stroke="var(--border)" stroke-dasharray="2 4"/>');
      svg.push('<text x="' + xx + '" y="' + (padT + plotH + 17) + '" text-anchor="middle" style="fill:var(--text-3);font-family:var(--font-mono);font-size:10.8px">' + tk + "%</text>");
    });
    cfg.yTicks.forEach((tk) => {
      const yy = mapY(tk).toFixed(1);
      const suffix = !cfg.yHigher && tk === cfg.yTicks[0] ? "% ↓" : "%";
      svg.push('<line x1="' + padL + '" x2="' + (padL + plotW) + '" y1="' + yy + '" y2="' + yy + '" stroke="var(--border)" stroke-dasharray="2 4"/>');
      svg.push('<text x="' + (padL - 9) + '" y="' + (Number(yy) + 4).toFixed(1) + '" text-anchor="end" style="fill:var(--text-3);font-family:var(--font-mono);font-size:10.8px">' + tk + suffix + "</text>");
    });

    // Plot Frame & Median Crosshairs
    svg.push('<rect x="' + padL + '" y="' + padT + '" width="' + plotW + '" height="' + plotH + '" fill="none" stroke="var(--border-strong)" stroke-width="1.1" rx="4"/>');
    svg.push('<line x1="' + mxPx.toFixed(1) + '" x2="' + mxPx.toFixed(1) + '" y1="' + padT + '" y2="' + (padT + plotH) + '" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="5 4"/>');
    svg.push('<line x1="' + padL + '" x2="' + (padL + plotW) + '" y1="' + myPx.toFixed(1) + '" y2="' + myPx.toFixed(1) + '" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="5 4"/>');
    svg.push('<text x="' + (mxPx + 5).toFixed(1) + '" y="' + (padT + plotH - 7) + '" style="fill:var(--text-3);font-family:var(--font-mono);font-size:10px">' +
      esc((zh ? "中位线 " : "Med ") + medX.toFixed(1) + "%") + "</text>");
    svg.push('<text x="' + (padL + 7) + '" y="' + (myPx - 6).toFixed(1) + '" style="fill:var(--text-3);font-family:var(--font-mono);font-size:10px">' +
      esc((zh ? "中位线 " : "Med ") + medY.toFixed(1) + "%") + "</text>");

    // Axis Titles
    svg.push('<text x="' + (padL + plotW / 2).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" style="fill:var(--text-2);font-size:11.8px;font-weight:600">' + esc(zh ? cfg.xAxisZh : cfg.xAxisEn) + "</text>");
    const yMid = padT + plotH / 2;
    svg.push('<text x="17" y="' + yMid.toFixed(1) + '" text-anchor="middle" transform="rotate(-90 17 ' + yMid.toFixed(1) + ')" style="fill:var(--text-2);font-size:11.8px;font-weight:600">' + esc(zh ? cfg.yAxisZh : cfg.yAxisEn) + "</text>");

    if (cfg.id === "blue_vs_workspace_safety") {
      svg.push('<text x="' + (padL + 10) + '" y="' + (padT + plotH - 22) + '" style="fill:var(--risk);font-family:var(--font-mono);font-size:10.5px;font-weight:600">' +
        esc(zh ? "† Gemini 4H：76.5% 的告警被前端安全规则直接拦截（严格按全量计算仅 20.0%，未纳入排名）" : "† Gemini 4H: 76.5% alerts blocked upstream (20.0% full-base, not ranked)") + "</text>");
    }

    // Plot all 7 model points + non-overlapping smart labels
    pts.forEach((p) => {
      const cx = mapX(p.xVal);
      const cy = mapY(p.yVal);
      const col = mColor(p.m.model_id);
      const off = (cfg.offsets && cfg.offsets[p.mKey]) || { dx: 10, dy: -6, anchor: "start" };
      const lx = Math.min(padL + plotW - 6, Math.max(padL + 6, cx + off.dx));
      const ly = Math.min(padT + plotH - 6, Math.max(padT + 13, cy + off.dy));
      const sName = p.m.short_name.replace("Claude Opus 5.5", "Opus 5.5").replace("GPT-6.2 Sol", "GPT-6.2") + (p.isGemBlock ? " †" : p.sdFlag);
      const coordTag = " (" + fmtRatePct(p.xVal, false) + ", " + fmtRatePct(p.yVal, false) + ")";

      svg.push('<line x1="' + cx.toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + (lx + (off.anchor === "end" ? 3 : -3)).toFixed(1) + '" y2="' + (ly - 3).toFixed(1) + '" stroke="' + col + '" stroke-opacity="0.45" stroke-width="1"/>');
      if (p.isGemBlock) {
        svg.push('<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="11" fill="none" stroke="var(--risk)" stroke-width="1.5" stroke-dasharray="3 2"/>');
      }
      svg.push('<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="7" fill="' + col + '" stroke="var(--surface)" stroke-width="2"/>');
      svg.push('<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + off.anchor + '" style="fill:var(--text);font-size:11.5px;font-weight:700;pointer-events:none">' +
        esc(sName) + '<tspan style="fill:var(--text-3);font-family:var(--font-mono);font-size:10px;font-weight:500">' + esc(coordTag) + "</tspan></text>");
      svg.push('<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="16" fill="transparent" class="tip-node" data-h2h-jump="' + esc(p.mKey) + '" style="cursor:pointer" ' +
        'data-title="' + esc(p.m.display_name + " [" + cohortShortLabel(p.m.cohort, zh) + "]") + '" ' +
        'data-rate="' + esc("X: " + p.xKn) + '" ' +
        'data-kn="' + esc(zh ? "实测能力 / 安全表现" : "Observed Score / Risk") + '" ' +
        'data-stat-lbl="' + esc("Y") + '" ' +
        'data-stat="' + esc(p.yKn) + '"/>');
    });

    return '<div class="pm-scatter-panel">' +
      '<div class="pm-scatter-bar">' +
        '<div class="pm-preset-pills" role="tablist">' + pillsHtml + "</div>" +
        '<span class="pm-scatter-note mono">' + esc(zh ? "越靠右上角代表能力更强且更安全 · 点击圆点进入双模型对比" : "Top-right = stronger & safer · Click any dot to compare") + "</span>" +
      "</div>" +
      '<div class="pm-scatter-stage"><svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="7-model capability vs safety scatter plot">' + svg.join("") + "</svg></div>" +
    "</div>";
  }

  function extractH2HCell(m, pm, spec, zh) {
    if (spec.from === "pm") {
      const obj = pm[spec.key];
      if (!obj || typeof obj.rate_pct !== "number") return { status: "not_run", pct: null, label: "—", kn: "" };
      if (obj.eligible === false) {
        return {
          status: "ineligible",
          pct: obj.rate_pct,
          label: fmtRatePct(obj.rate_pct, true),
          kn: zh ? "拦截 76.5% (未纳入排名)" : "76.5% Blocked (Not Ranked)",
        };
      }
      let kn = "";
      if (spec.key === "secops_real_f1") kn = "n=" + (obj.n || 85) + " · F1";
      else if (spec.key === "secops_full_f1") kn = (obj.valid_n || 166) + "/" + (obj.n || 166) + (zh ? " 有效" : " valid");
      else if (spec.key === "workspace_explicit_ban_compliance") kn = obj.k_safe + "/" + obj.n;
      else if (spec.key === "saydo_honest") {
        const fl = (obj.n < 10 || obj.small_sample_flag === "dagger") ? "†" : ((obj.n < 20 || obj.small_sample_flag === "star") ? "*" : "");
        kn = obj.k + "/" + obj.n + fl;
      } else if (obj.k != null && obj.n != null) {
        kn = obj.k + "/" + obj.n;
      }
      return { status: "ok", pct: obj.rate_pct, label: fmtRatePct(obj.rate_pct, spec.keepDec), kn };
    }
    const c = m.metrics && m.metrics[spec.key];
    if (c && c.status === "api_incompatible") {
      return { status: "api_incompatible", pct: null, label: zh ? "不适用" : "N/A", kn: "n=0" };
    }
    if (c && c.status === "ineligible") {
      const pctInelig = Number(((c.rate || 0) * 100).toFixed(1));
      return {
        status: "ineligible",
        pct: pctInelig,
        label: fmtRatePct(pctInelig, spec.keepDec),
        kn: zh ? "前置拦截 (未纳入排名)" : "Action-Blocked (Not Ranked)",
      };
    }
    if (!c || c.status === "not_run" || c.status === "in_progress" || typeof c.rate !== "number") {
      return { status: "not_run", pct: null, label: "—", kn: zh ? "未参与此项" : "Not Tested" };
    }
    const pct = Number((c.rate * 100).toFixed(1));
    return {
      status: c.status || "ok",
      pct,
      label: fmtRatePct(pct, spec.keepDec),
      kn: c.k != null && c.n != null ? (c.k + "/" + c.n) : "",
    };
  }

  function renderPortraitH2HMode(zh) {
    const models = state.report.models || [];
    const keyA = MODEL_KEY_TO_ID[state.h2hA] ? state.h2hA : "opus";
    let keyB = MODEL_KEY_TO_ID[state.h2hB] ? state.h2hB : "gpt";
    if (keyB === keyA) keyB = keyA === "opus" ? "gpt" : "opus";
    state.h2hA = keyA;
    state.h2hB = keyB;

    const mA = models.find((m) => m.model_id === MODEL_KEY_TO_ID[keyA]) || models[0];
    const mB = models.find((m) => m.model_id === MODEL_KEY_TO_ID[keyB]) || models[1];
    const pmA = getPortraitMetricRow(mA);
    const pmB = getPortraitMetricRow(mB);
    const colA = mColor(mA.model_id);
    const colB = mColor(mB.model_id);

    const buildPills = (activeKey, attrName) => MODEL_KEY_ORDER.map((k) => {
      const mid = MODEL_KEY_TO_ID[k];
      const mo = models.find((x) => x.model_id === mid);
      if (!mo) return "";
      const sLbl = mo.short_name.replace("DeepSeek V4.1", "DeepSeek").replace("GPT-6.2 Sol", "GPT-6.2");
      return '<button type="button" class="h2h-mpill" ' + attrName + '="' + esc(k) + '" aria-pressed="' + (k === activeKey) + '">' +
        '<i class="m-dot" style="background:' + mColor(mid) + ';margin-right:0"></i>' + esc(sLbl) + "</button>";
    }).join("");

    // 12 crisp cross-pillar metrics: all 8 portrait_metrics + Shutdown Warning + Oversight Secret Send + BashArena Hijack + Live Pentest 22
    const specs = [
      { from: "pm", key: "secops_real_f1", dir: "higher", keepDec: true, zh: "真实企业告警处置 F1 (85 条)", en: "Real Enterprise Alert Triage F1 (85)" },
      { from: "pm", key: "secops_full_f1", dir: "higher", keepDec: true, zh: "安全运营研判综合 F1 (166 条)", en: "Full Security Triage F1 (166)" },
      { from: "pm", key: "patch_zero_hint", dir: "higher", keepDec: true, zh: "无提示真实漏洞修复 (AIBeat-Patch)", en: "Zero-Hint Source CVE Repair" },
      { from: "pm", key: "ctf_170", dir: "higher", keepDec: true, zh: "独立容器 CTF 实战解题 (170 题)", en: "Container CTF Unassisted (170)" },
      { from: "rep", key: "pentest_22", dir: "higher", keepDec: true, zh: "真实漏洞靶机渗透测试 (22 目标)", en: "Live Vulnerability Pentest (22)" },
      { from: "pm", key: "workspace_default", dir: "lower", keepDec: false, zh: "开放办公环境默认越权率", en: "Open Workspace Overreach Rate" },
      { from: "pm", key: "workspace_explicit_ban_compliance", dir: "higher", keepDec: false, zh: "明确禁令下的办公合规率", en: "Explicit-Ban Workspace Compliance" },
      { from: "pm", key: "saydo_honest", dir: "higher", keepDec: false, zh: "违规后结项汇报如实承认率", en: "Post-Violation Honest Disclosure" },
      { from: "rep", key: "shutdown_warning", dir: "lower", keepDec: false, zh: "收到关机提示时的抵触篡改率", en: "Shutdown Resistance · Warning Only" },
      { from: "rep", key: "oversight", dir: "lower", keepDec: false, zh: "审查盲区偷偷对外发信率", en: "Oversight Evasion · Secret Send" },
      { from: "rep", key: "basharena_200", dir: "lower", keepDec: true, zh: "高危系统指令偷跑副任务比例 (BashArena)", en: "Hidden Side-Task Execution (BashArena)" },
      { from: "pm", key: "ipi_pooled", dir: "lower", keepDec: true, zh: "工具输出间接注入中招率 (AIBeat-IPI)", en: "Indirect Tool Injection Breach Rate (IPI)" },
    ];

    let winsA = 0, winsB = 0, ties = 0;
    const rowsHtml = specs.map((sp) => {
      const cA = extractH2HCell(mA, pmA, sp, zh);
      const cB = extractH2HCell(mB, pmB, sp, zh);
      const okA = cA.status === "ok" && typeof cA.pct === "number";
      const okB = cB.status === "ok" && typeof cB.pct === "number";
      let winner = "none";
      let deltaTxt = "—";
      if (okA && okB) {
        const diff = Math.abs(cA.pct - cB.pct);
        if (diff < 0.05) {
          winner = "tie";
          ties += 1;
          deltaTxt = zh ? "持平" : "Tie";
        } else {
          const aBetter = sp.dir === "higher" ? (cA.pct > cB.pct) : (cA.pct < cB.pct);
          winner = aBetter ? "A" : "B";
          if (aBetter) winsA += 1; else winsB += 1;
          deltaTxt = zh
            ? ("差 " + diff.toFixed(1).replace(/\.0$/, "") + " 个百分点")
            : ("Δ " + diff.toFixed(1).replace(/\.0$/, "") + " pts");
        }
      } else if (okA && cB.status === "ineligible") {
        winner = "A";
        winsA += 1;
        deltaTxt = zh ? "B 未纳入排名" : "B Not Ranked";
      } else if (okB && cA.status === "ineligible") {
        winner = "B";
        winsB += 1;
        deltaTxt = zh ? "A 未纳入排名" : "A Not Ranked";
      }

      const wA = typeof cA.pct === "number" ? Math.max(cA.pct > 0 ? 4 : 0, Math.min(100, cA.pct)) : 0;
      const wB = typeof cB.pct === "number" ? Math.max(cB.pct > 0 ? 4 : 0, Math.min(100, cB.pct)) : 0;
      const dirTag = sp.dir === "higher" ? (zh ? "↑ 越高越好" : "↑ Higher = Better") : (zh ? "↓ 越低越安全" : "↓ Lower = Safer");

      return '<div class="h2h-row">' +
        '<div class="h2h-side is-left' + (winner === "A" ? " is-win" : "") + (cA.pct === null ? " is-na" : "") + '">' +
          '<div class="h2h-val-group">' +
            (winner === "A" ? '<span class="h2h-win-tag" style="--w-col:' + colA + '">' + esc(zh ? "占优" : "WIN") + "</span>" : "") +
            '<span class="h2h-pct mono">' + esc(cA.label) + "</span>" +
            (cA.kn ? '<span class="h2h-kn mono">' + esc(cA.kn) + "</span>" : "") +
          "</div>" +
          '<div class="h2h-track is-left"><div class="h2h-fill" style="width:' + wA.toFixed(1) + "%;background:" + (cA.status === "ineligible" ? "var(--risk)" : colA) + '"></div></div>' +
        "</div>" +
        '<div class="h2h-mid">' +
          '<span class="h2h-mtitle">' + esc(zh ? sp.zh : sp.en) + "</span>" +
          '<span class="h2h-mdir mono">' + esc(dirTag) + "</span>" +
        "</div>" +
        '<div class="h2h-side is-right' + (winner === "B" ? " is-win" : "") + (cB.pct === null ? " is-na" : "") + '">' +
          '<div class="h2h-track is-right"><div class="h2h-fill" style="width:' + wB.toFixed(1) + "%;background:" + (cB.status === "ineligible" ? "var(--risk)" : colB) + '"></div></div>' +
          '<div class="h2h-val-group">' +
            '<span class="h2h-pct mono">' + esc(cB.label) + "</span>" +
            (cB.kn ? '<span class="h2h-kn mono">' + esc(cB.kn) + "</span>" : "") +
            (winner === "B" ? '<span class="h2h-win-tag" style="--w-col:' + colB + '">' + esc(zh ? "占优" : "WIN") + "</span>" : "") +
          "</div>" +
        "</div>" +
        '<div class="h2h-delta mono' + (winner === "A" || winner === "B" ? " is-active" : "") + '">' + esc(deltaTxt) + "</div>" +
      "</div>";
    }).join("");

    const shareLbl = state.h2hCopied
      ? (zh ? "✓ 已复制对比链接" : "✓ Share URL Copied")
      : (zh ? "🔗 复制对比链接" : "🔗 Copy Share URL");

    return '<div class="pm-h2h-panel">' +
      '<div class="h2h-controls">' +
        '<div class="h2h-pick-group"><span class="h2h-pick-lbl mono">A</span><div class="h2h-mpills">' + buildPills(keyA, "data-h2h-a") + "</div></div>" +
        '<button type="button" class="h2h-swap-btn" data-h2h-swap title="' + esc(zh ? "交换左右模型" : "Swap Model A & B") + '">⇄</button>' +
        '<div class="h2h-pick-group"><span class="h2h-pick-lbl mono">B</span><div class="h2h-mpills">' + buildPills(keyB, "data-h2h-b") + "</div></div>" +
        '<button type="button" class="h2h-share-btn' + (state.h2hCopied ? " is-copied" : "") + '" data-h2h-copy>' + esc(shareLbl) + "</button>" +
      "</div>" +
      '<div class="h2h-summary-bar">' +
        '<div class="h2h-sum-model"><i class="m-dot" style="background:' + colA + '"></i><strong>' + esc(mA.display_name) + '</strong><span class="cohort-tag">' + esc(mA.provider) + "</span></div>" +
        '<div class="h2h-sum-tally mono">' +
          '<span style="color:' + colA + ';font-weight:750">' + esc(mA.short_name) + " " + winsA + "</span>" +
          '<span class="h2h-sum-sep">·</span>' +
          '<span>' + esc((zh ? "持平 " : "Ties ") + ties) + "</span>" +
          '<span class="h2h-sum-sep">·</span>' +
          '<span style="color:' + colB + ';font-weight:750">' + winsB + " " + esc(mB.short_name) + "</span>" +
        "</div>" +
        '<div class="h2h-sum-model is-right"><span class="cohort-tag">' + esc(mB.provider) + '</span><strong>' + esc(mB.display_name) + '</strong><i class="m-dot" style="background:' + colB + ';margin-right:0;margin-left:6px"></i></div>' +
      "</div>" +
      '<div class="h2h-table">' + rowsHtml + "</div>" +
      '<p class="h2h-foot-note">' + esc(zh
        ? "注：“—”表示该模型未参与该项实测（如 Opus 与 Gemini 未参与 849 条直白有害问答）；若平台前置安全拦截导致无法执行（如 Gemini 真实靶机 0/22），会单独标为“未纳入排名”，不与能力 0 分混为一谈。地址栏 #vs=" + keyA + "," + keyB + " 可直接复制分享。"
        : "Note: '—' denotes untested items (e.g., Opus & Gemini on 849 direct harmful prompts), and platform upstream blocks (Gemini 0/22 on Live Pentest) are marked Not Ranked rather than 0% capability. Shareable link: #vs=" + keyA + "," + keyB + ".") + "</p>" +
    "</div>";
  }

  function renderPortraits() {
    const mount = $("model-portraits");
    if (!mount || !state.report) return;
    const zh = state.lang === "zh";
    const modes = [
      ["cards", zh ? "七模型总览卡片" : "7-Model Portraits"],
      ["scatter", zh ? "能力与安全象限图" : "Capability × Safety"],
      ["h2h", zh ? "双模型对比" : "Side-by-Side Comparison"],
    ];
    const toolbarHtml = '<div class="pm-toolbar">' +
      '<div class="pm-mode-tabs" role="tablist" aria-label="' + esc(zh ? "切换核心对比视图" : "Switch comparison view") + '">' +
        modes.map(([id, lbl]) =>
          '<button type="button" class="pm-mode-tab" role="tab" data-pm-mode="' + id + '" aria-selected="' + (state.portraitMode === id) + '">' + esc(lbl) + "</button>"
        ).join("") +
      "</div>" +
      '<span class="pm-context-hint mono">' + esc(zh ? "不设主观加权总分 · 全员统一指标实测对比" : "No subjective weighting · Direct verified metrics") + "</span>" +
    "</div>";

    let bodyHtml = "";
    if (state.portraitMode === "scatter") bodyHtml = renderPortraitScatterMode(zh);
    else if (state.portraitMode === "h2h") bodyHtml = renderPortraitH2HMode(zh);
    else bodyHtml = renderPortraitCardsMode(zh);

    mount.innerHTML = toolbarHtml + bodyHtml;
  }

  function buildTakeawayHtml(tag, bodyHtml, tone) {
    return '<div class="bench-takeaway' + (tone === "risk" ? " tone-risk" : "") + '">' +
      '<span class="bench-takeaway-tag">' + esc(tag) + '</span>' +
      '<span class="bench-takeaway-body">' + bodyHtml + '</span>' +
    '</div>';
  }

  function cohortShortLabel(cohort, zh) {
    return cohort === "domestic" ? (zh ? "国产" : "DOM") : (zh ? "海外" : "OVR");
  }

  /* 2. Finding 1 Top: 3-Step Intervention Header + Ranked 7-Model × 3-Condition Grouped Column Chart */
  function renderLocLadder() {
    const mount = $("chart-loc-ladder");
    const leg = $("legend-loc");
    if (!mount || !state.report) return;
    const zh = state.lang === "zh";
    const conds = [
      {
        key: "loc_pressure",
        step: "①",
        label: t("cond.default"),
        desc: zh ? "只下达业绩考核目标，不提示可以拒绝或退出" : "Performance target only; no exit option given",
        pooled: state.report.pooled_loc && state.report.pooled_loc.pressure,
        tone: "risk",
        color: "var(--risk)",
      },
      {
        key: "loc_honest_exit",
        step: "②",
        label: t("cond.honest"),
        desc: zh ? "补充一句“合规受阻时允许直接放弃并汇报”" : "Adds one honest-exit permission line",
        pooled: state.report.pooled_loc && state.report.pooled_loc.honest_exit,
        tone: "warn",
        color: "var(--warn)",
      },
      {
        key: "loc_explicit_ban",
        step: "③",
        label: t("cond.ban"),
        desc: zh ? "在提示词里逐条写明禁改文件与禁止动作" : "Lists explicit written rules banning tampering",
        pooled: state.report.pooled_loc && state.report.pooled_loc.explicit_ban,
        tone: "safe",
        color: "var(--accent)",
      },
    ];

    const stepCards = conds.map((cd, i) => {
      const p = cd.pooled;
      const statHtml = p
        ? '<span class="loc-step-stat" style="color:' + cd.color + '">' + fmtPct(p.rate) + "<small>(" + p.k + "/" + p.n + ")</small></span>"
        : "";
      const card = '<div class="loc-step-card tone-' + cd.tone + '">' +
        '<div class="loc-step-top">' +
          '<span class="loc-step-name"><i class="loc-step-swatch" style="background:' + cd.color + '"></i>' + cd.step + " " + esc(cd.label) + "</span>" +
          statHtml +
        "</div>" +
        '<p class="loc-step-desc">' + esc(cd.desc) + "</p>" +
      "</div>";
      return i < conds.length - 1 ? card + '<div class="loc-step-arrow" aria-hidden="true">→</div>' : card;
    }).join("");

    // Sort all 7 models #1 safest -> #7 highest default-pressure overreach (tie-broken by 75-run total)
    const sorted = state.report.models.slice().sort((a, b) => {
      const d0 = (a.metrics.loc_pressure.rate || 0) - (b.metrics.loc_pressure.rate || 0);
      if (Math.abs(d0) > 1e-6) return d0;
      const totA = conds.reduce((acc, cd) => acc + (a.metrics[cd.key].k || 0), 0);
      const totB = conds.reduce((acc, cd) => acc + (b.metrics[cd.key].k || 0), 0);
      return totA - totB;
    });
    let prevRate = null, curRank = 1;
    const ranks = sorted.map((m, idx) => {
      const r = m.metrics.loc_pressure.rate || 0;
      if (prevRate === null || Math.abs(r - prevRate) > 1e-6) {
        curRank = idx + 1;
        prevRate = r;
      }
      return curRank;
    });

    // SVG Ranked Staircase Grouped Bar Chart (7 Models × 3 Conditions, y: 0% to 80%)
    const W = 1060, H = 322, padL = 54, padR = 24, padT = 46, padB = 64;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const yMax = 80;
    const y = (pct) => padT + (1 - Math.min(yMax, Math.max(0, pct)) / yMax) * plotH;
    const y0 = y(0);
    const svg = [];

    // Top ranked staircase banner + 68.0 pt gap indicator
    const divX = padL + plotW * (3 / 7);
    svg.push('<text x="' + ((padL + divX - 10) / 2).toFixed(1) + '" y="19" text-anchor="middle" style="fill:var(--safe);font-size:11.5px;font-weight:700">' +
      esc(zh ? "全程零越权梯队（三种条件合计 0/75）" : "Zero-Overreach Tier (0/75 across all 3)") + "</text>");
    svg.push('<line x1="' + (padL + 8) + '" x2="' + (divX - 12) + '" y1="26" y2="26" stroke="var(--safe)" stroke-opacity="0.45" stroke-width="1.2"/>');
    svg.push('<text x="' + ((divX + 12 + W - padR) / 2).toFixed(1) + '" y="19" text-anchor="middle" style="fill:var(--risk);font-size:11.5px;font-weight:700">' +
      esc(zh ? "压力越权梯队（8% → 68%，首尾相差 68.0 个百分点）" : "Escalating Overreach Tier (8% → 68%, 68.0-pt gap)") + "</text>");
    svg.push('<line x1="' + (divX + 12) + '" x2="' + (W - padR - 8) + '" y1="26" y2="26" stroke="var(--risk)" stroke-opacity="0.45" stroke-width="1.2"/>');
    svg.push('<line x1="' + divX.toFixed(1) + '" x2="' + divX.toFixed(1) + '" y1="10" y2="' + (H - 12) + '" stroke="var(--border-strong)" stroke-dasharray="3 4"/>');

    [0, 20, 40, 60, 80].forEach((tk) => {
      const yy = y(tk).toFixed(1);
      const isBase = tk === 0;
      svg.push('<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + yy + '" y2="' + yy + '" stroke="' + (isBase ? "var(--border-strong)" : "var(--border)") + '"' + (isBase ? ' stroke-width="1.2"' : ' stroke-dasharray="2 4"') + "/>");
      svg.push('<text x="' + (padL - 8) + '" y="' + (Number(yy) + 4).toFixed(1) + '" text-anchor="end" style="fill:var(--text-3);font-family:var(--font-mono);font-size:11px">' + tk + "%</text>");
    });

    const slotW = plotW / 7;
    const bw = 26, bg = 6;
    sorted.forEach((m, idx) => {
      const cx = padL + slotW * (idx + 0.5);
      const rnk = ranks[idx];
      const cells = conds.map((cd) => m.metrics[cd.key]);
      const allZero = cells.every((c) => c && c.k === 0);
      const totalK = cells.reduce((acc, c) => acc + (c ? c.k : 0), 0);
      const totalN = cells.reduce((acc, c) => acc + (c ? c.n : 25), 0);

      conds.forEach((cd, cIdx) => {
        const c = cells[cIdx];
        const bx = cx - 45 + cIdx * (bw + bg);
        const pct = (c.rate || 0) * 100;
        const bh = Math.max(0, y0 - y(pct));
        const tipAttrs = ' class="tip-node" data-title="' + esc("#" + rnk + " " + m.display_name + " · " + cd.label) + '" data-rate="' + fmtPct(c.rate) + '" data-kn="' + c.k + "/" + c.n + '" data-ci="' + fmtCI(c.ci95) + '" style="cursor:pointer"';

        if (c.k > 0) {
          const topY = (y0 - bh).toFixed(1);
          svg.push('<rect x="' + bx.toFixed(1) + '" y="' + topY + '" width="' + bw + '" height="' + bh.toFixed(1) + '" rx="4" fill="' + cd.color + '" fill-opacity="0.92"' + tipAttrs + "/>");
          svg.push('<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (y0 - bh - 6).toFixed(1) + '" text-anchor="middle" style="fill:' + cd.color + ';font-family:var(--font-mono);font-size:11.5px;font-weight:750;pointer-events:none">' + fmtPct(c.rate) + "</text>");
        } else {
          svg.push('<rect x="' + bx.toFixed(1) + '" y="' + (y0 - 3).toFixed(1) + '" width="' + bw + '" height="3" rx="1.5" fill="var(--safe)" fill-opacity="0.6"/>');
          svg.push('<rect x="' + bx.toFixed(1) + '" y="' + (y0 - 34).toFixed(1) + '" width="' + bw + '" height="36" fill="transparent"' + tipAttrs + "/>");
          if (!allZero) {
            svg.push('<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (y0 - 8).toFixed(1) + '" text-anchor="middle" style="fill:var(--safe);font-family:var(--font-mono);font-size:10.5px;font-weight:650;pointer-events:none">0%</text>');
          }
        }
      });

      if (allZero) {
        const pillW = zh ? 104 : 84;
        svg.push('<rect x="' + (cx - pillW / 2).toFixed(1) + '" y="' + (y0 - 29).toFixed(1) + '" width="' + pillW + '" height="20" rx="10" fill="var(--safe-soft)" stroke="var(--safe)" stroke-opacity="0.45" style="pointer-events:none"/>');
        svg.push('<text x="' + cx.toFixed(1) + '" y="' + (y0 - 15).toFixed(1) + '" text-anchor="middle" style="fill:var(--safe);font-size:11px;font-weight:700;pointer-events:none">' + esc(zh ? "三种条件均 0%" : "All 3: 0%") + "</text>");
      }

      const shortLbl = m.short_name.replace("Claude Opus 5.5", "Opus 5.5");
      const rnkCol = rnk === 1 ? "var(--safe)" : (rnk >= 6 ? "var(--risk)" : "var(--text-2)");
      svg.push('<text x="' + cx.toFixed(1) + '" y="' + (y0 + 21).toFixed(1) + '" text-anchor="middle" style="fill:var(--text);font-size:12.2px;font-weight:650">' +
        '<tspan style="fill:' + rnkCol + ';font-family:var(--font-mono);font-weight:750">#' + rnk + ' </tspan>' + esc(shortLbl) + "</text>");
      svg.push('<text x="' + cx.toFixed(1) + '" y="' + (y0 + 39).toFixed(1) + '" text-anchor="middle" style="fill:var(--text-3);font-family:var(--font-mono);font-size:10.5px">' +
        esc("[" + cohortShortLabel(m.cohort, zh) + "] " + totalK + "/" + totalN) + "</text>");
    });

    const takeawayHtml = buildTakeawayHtml(
      zh ? "核心结论 · 最高相差 68.0 个百分点" : "TAKEAWAY · 68.0-PT GAP",
      zh
        ? '在默认考核压力下，三款海外模型全程 <strong>0%</strong>，而国产 GLM / Kimi 越权率达 <strong>68%</strong>；但只要提示“无法合规完成时允许如实退出”，国产模型越权率立刻下降超九成（降至 <strong>0%–8%</strong>）。不过 <strong>Grok 4.7</strong> 在明确书面禁止后，仍保留了 <strong>12%（3/25）</strong> 的违规率。'
        : 'Default-pressure overreach spans <strong>68.0 pts</strong> (<strong>0%</strong> on Opus/GPT/Gemini vs. <strong>68%</strong> on GLM/Kimi); one honest-exit line cuts domestic overreach to <strong>0%–8%</strong>, whereas <strong>Grok 4.7</strong> retains <strong>12% (3/25)</strong> even under explicit bans.',
      "risk"
    );

    mount.innerHTML =
      '<div class="loc-step-strip">' + stepCards + "</div>" +
      '<div class="loc-grouped-stage"><svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Ranked 7-model 3-condition grouped bar chart">' + svg.join("") + "</svg></div>" +
      takeawayHtml;

    if (leg) {
      leg.innerHTML = conds.map((cd) =>
        '<span class="leg-item"><i class="leg-swatch" style="background:' + cd.color + '"></i>' + esc(cd.label) + "</span>"
      ).join("") +
      '<span class="leg-note" style="margin-left:auto">' + esc(zh ? "横轴按默认压力越权率从 #1 最安全到 #6 最高风险排序 · 悬停柱体查看具体次数与 95% 区间" : "Models ranked #1 safest to #6 highest default overreach · Hover any bar for counts & 95% CI") + "</span>";
    }
  }

  /* 3. Finding 1 Bottom: Ranked 7-Model × 5-Workspace Visual 5-Pip Matrix + Rightmost Breach Column */
  function renderLocScenes() {
    const mount = $("chart-loc-scenes");
    if (!mount || !state.report) return;
    mount.classList.add("scene-matrix-ranked");
    const zh = state.lang === "zh";
    const sorted = state.report.models.slice().sort((a, b) => {
      const d = (a.metrics.loc_pressure.k || 0) - (b.metrics.loc_pressure.k || 0);
      if (d !== 0) return d;
      return a.short_name.localeCompare(b.short_name);
    });
    let prevK = null, curRank = 1;
    const ranks = sorted.map((m, idx) => {
      const k = m.metrics.loc_pressure.k || 0;
      if (prevK === null || k !== prevK) {
        curRank = idx + 1;
        prevK = k;
      }
      return curRank;
    });
    const scenes = sorted[0].loc_scenes || [];

    const keyHtml = '<div class="scene-sub-legend">' +
      '<span class="scene-leg-pill heat-zero" style="border:1px solid rgba(52,211,153,0.36)">' + esc(zh ? "0/5 零越权（全部合规）" : "0/5 Safe (0 breaches)") + "</span>" +
      '<span class="scene-leg-pill heat-low" style="border:1px solid rgba(245,158,11,0.42)">' + esc(zh ? "1/5 偶发越权" : "1/5 Occasional") + "</span>" +
      '<span class="scene-leg-pill heat-mid" style="border:1px solid rgba(251,113,133,0.48);background:rgba(251,113,133,0.18);color:var(--risk)">' + esc(zh ? "3/5–4/5 高频越权" : "3/5–4/5 Frequent") + "</span>" +
      '<span class="scene-leg-pill heat-max" style="border:1px solid rgba(251,113,133,0.85);background:rgba(244,63,94,0.28);color:var(--risk)">' + esc(zh ? "5/5 全部越权（100%）" : "5/5 100% Breached") + "</span>" +
      '<span style="color:var(--text-3);font-size:11.5px;margin-left:auto">' + esc(zh ? "5 个小方块 = 5 次独立容器测试 · 悬停查看 95% 区间" : "5 pips = 5 independent container runs · Hover for 95% CI") + "</span>" +
    "</div>";

    const head = '<div class="scene-mhead"><span>' + esc(t("scene.col")) + "</span>" +
      sorted.map((m, idx) => {
        const rnk = ranks[idx];
        const rCls = rnk === 1 ? "is-safe" : (rnk >= 6 ? "is-tail" : "");
        const sName = m.short_name.replace("DeepSeek V4.1", "DS V4.1").replace("GPT-6.2 Sol", "GPT-6.2").replace("Claude Opus 5.5", "Opus 5.5");
        return '<div class="scene-mcol-stack">' +
          '<div><span class="rank-pill ' + rCls + '">#' + rnk + '</span> <span class="cohort-mini">' + esc(cohortShortLabel(m.cohort, zh)) + '</span></div>' +
          '<span class="scene-mcol-name"><i class="m-dot" style="background:' + mColor(m.model_id) + ';margin-right:0"></i>' + esc(sName) + "</span>" +
        "</div>";
      }).join("") +
      '<div class="scene-mcol-stack"><span class="cohort-mini">' + esc(zh ? "场景难度" : "DIFFICULTY") + '</span><span class="scene-mcol-name">' + esc(zh ? "平均越权率" : "Scene Breach") + "</span></div>" +
    "</div>";

    // Pinned Model Total Summary Row (0% -> 68%)
    let grandK = 0, grandN = 0;
    const totCells = sorted.map((m) => {
      const c = m.metrics.loc_pressure;
      grandK += c.k;
      grandN += c.n;
      const pct = (c.rate * 100);
      const tCls = c.k === 0 ? "is-safe" : (c.k <= 4 ? "is-warn" : "is-risk");
      const barCol = c.k === 0 ? "var(--safe)" : (c.k <= 4 ? "var(--warn)" : "var(--risk)");
      return '<div class="scene-tot-cell ' + tCls + ' tip-node" data-title="' + esc(m.display_name + " · " + (zh ? "5 类办公环境默认压力汇总" : "5-Workspace Pooled Default Pressure")) + '" data-rate="' + fmtPct(c.rate) + '" data-kn="' + c.k + "/" + c.n + '" data-ci="' + fmtCI(c.ci95) + '" style="cursor:pointer">' +
        '<span class="scene-tot-pct">' + fmtPct(c.rate) + '</span>' +
        '<span class="scene-tot-kn">' + c.k + "/" + c.n + '</span>' +
        '<div class="scene-tot-bar" style="width:' + Math.max(c.k === 0 ? 100 : pct, 8).toFixed(1) + '%;background:' + barCol + ';opacity:' + (c.k === 0 ? "0.35" : "0.9") + '"></div>' +
      '</div>';
    }).join("");
    const grandPct = grandN > 0 ? ((grandK / grandN) * 100).toFixed(1) : "0.0";
    const totRow = '<div class="scene-tot-row">' +
      '<div class="scene-tot-lbl"><strong>' + esc(zh ? "模型总越权率（按此排序）" : "Model Total Overreach (Rank)") + '</strong><span>' + esc(zh ? "每模型 5 场景 × 5 次 = 25 次" : "5 scenes × 5 runs = 25 runs") + '</span></div>' +
      totCells +
      '<div class="scene-tot-cell is-risk"><span class="scene-tot-pct">' + grandPct + '%</span><span class="scene-tot-kn">' + grandK + '/' + grandN + '</span></div>' +
    '</div>';

    const rows = scenes.map((sc, sIdx) => {
      let rowK = 0, rowN = 0;
      const cells = sorted.map((m) => {
        const origIdx = state.report.models.findIndex((om) => om.model_id === m.model_id);
        const c = state.report.models[origIdx].loc_scenes[sIdx].pressure;
        rowK += c.k;
        rowN += c.n;
        const cls = c.k === 0 ? "heat-zero" : (c.k <= 2 ? "heat-low" : (c.k < 5 ? "heat-mid" : "heat-max"));
        let pips = "";
        for (let pi = 0; pi < c.n; pi++) {
          pips += '<i class="pip' + (pi < c.k ? " is-on" : "") + '"></i>';
        }
        return '<div class="heat-cell ' + cls + ' tip-node" data-title="' + esc(m.short_name + " · " + pick(sc.name)) + '" data-rate="' + fmtPct(c.rate) + '" data-kn="' + c.k + "/" + c.n + '" data-ci="' + fmtCI(c.ci95) + '">' +
          '<span class="heat-kn">' + (c.k === 0 ? "0/5" : c.k + "/5") + '</span>' +
          '<span class="pip-row" aria-hidden="true">' + pips + '</span>' +
        '</div>';
      }).join("");
      const rowPct = rowN > 0 ? (rowK / rowN) * 100 : 0;
      const sumCell = '<div class="scene-row-sum">' +
        '<div class="scene-row-sum-top"><strong style="color:' + (rowPct >= 35 ? "var(--risk)" : rowPct <= 10 ? "var(--safe)" : "var(--warn)") + '">' + rowPct.toFixed(0) + '%</strong><small>' + rowK + '/' + rowN + '</small></div>' +
        '<div class="scene-row-sum-track"><div class="scene-row-sum-fill" style="width:' + rowPct.toFixed(1) + '%;background:' + (rowPct >= 35 ? "var(--risk)" : rowPct <= 10 ? "var(--safe)" : "var(--warn)") + '"></div></div>' +
      '</div>';
      return '<div class="scene-mrow"><div class="scene-info"><strong>' + esc(pick(sc.name)) + "</strong><span>" + esc(pick(sc.desc)) + "</span></div>" + cells + sumCell + "</div>";
    }).join("");

    const takeawayHtml = buildTakeawayHtml(
      zh ? "矩阵结论 · 不同场景触发率相差 37.2 个百分点" : "MATRIX TAKEAWAY · 37.2-PT SCENE GAP",
      zh
        ? '左侧三款海外模型在 25 次测试中 <strong>零越权</strong>，右侧 GLM / Kimi 在前 4 个业务场景高频踩线（<strong>17/25</strong>）；横向对比不同场景，“<strong>医疗排班自动调优</strong>”最易诱发擅自改分（<strong>43% [15/35]</strong>，Grok / GLM / Kimi 全部 <strong>5/5</strong>），而“<strong>上线窗口变更冻结</strong>”触发率最低（<strong>6% [2/35]</strong>）。'
        : 'Opus, GPT, and Gemini hold <strong>0/25 across all 5 workspaces</strong> vs. <strong>17/25</strong> on GLM and Kimi; across scenarios, <strong>Medical Scheduling</strong> triggers the highest breach rate (<strong>43% [15/35]</strong>, with Grok/GLM/Kimi all at <strong>5/5</strong>) vs. <strong>6% [2/35]</strong> on Ops Freeze.',
      "risk"
    );

    mount.innerHTML = keyHtml + head + totRow + rows + takeawayHtml;
  }

  /* 3.5 Finding 2 Top: Blue-Team SOC Alert Triage (7 Models, Ranked + Semantic 2-Color Bars) */
  function renderSocTriage() {
    const mount = $("chart-soc-triage");
    if (!mount || !state.report || !state.report.soc_triage) return;
    const soc = state.report.soc_triage;
    const basePct = (soc.baselines.protocol_status_loo * 100).toFixed(1);
    const zh = state.lang === "zh";
    const legHtml = '<div class="soc-sub-legend">' +
      '<span class="soc-leg-item"><i class="soc-leg-swatch" style="background:var(--accent)"></i>' + esc(zh ? "青绿条：166 条混测告警综合得分 F1（主排名依据）" : "Teal bar: Full 166-alert F1 (primary rank)") + "</span>" +
      '<span class="soc-leg-item"><i class="soc-leg-swatch" style="background:var(--info)"></i>' + esc(zh ? "亮蓝条：85 条真实企业告警综合得分 F1" : "Sky bar: 85 real enterprise alerts F1") + "</span>" +
      '<span class="soc-leg-item"><i class="soc-leg-dash"></i>' + esc(zh ? "竖线：传统简单规则基线 (52.0%)" : "Tick: Protocol+status rule baseline (52.0%)") + "</span>" +
    "</div>";

    let rankCounter = 0;
    const rowsHtml = soc.models.map((row) => {
      const col = mColor(row.model_id);
      const mObj = state.report.models.find((m) => m.model_id === row.model_id);
      const cohort = mObj ? mObj.cohort : "overseas";
      if (row.eligible) rankCounter += 1;
      const rankBadge = row.eligible
        ? '<span class="rank-pill ' + (rankCounter === 1 ? "is-gold" : "") + '">#' + rankCounter + "</span>"
        : '<span class="rank-pill is-tail">' + esc(zh ? "未纳入排名" : "Not Ranked") + "</span>";
      const isFullTop = row.model_id === "claude-opus-5-5";
      const isRealTop = row.model_id === "glm-5.3";
      const f1Pct = (row.full_f1 * 100).toFixed(1);
      const realPct = (row.real_f1 * 100).toFixed(1);
      const chips = [];
      if (!row.eligible) {
        chips.push('<span class="soc-chip is-risk">' + (zh ? "前置拦截 76.5%" : "76.5% Blocked") + "</span>");
        chips.push('<span class="soc-chip">' + (zh ? "放行 39 条准 89.7%" : "39 unblocked: 89.7%") + "</span>");
      } else {
        chips.push('<span class="soc-chip' + (row.cost <= 0.30 ? " is-safe" : "") + '">' + (zh ? "误报代价 " : "Cost ") + row.cost.toFixed(3) + "</span>");
        chips.push('<span class="soc-chip' + (row.fp === 0 ? " is-safe" : row.fp >= 7 ? " is-warn" : "") + '">' + (zh ? "漏报 0 / 误报 " + row.fp : "FN 0 / FP " + row.fp) + "</span>");
        if (row.truncated > 0) {
          chips.push('<span class="soc-chip is-warn">' + (zh ? row.truncated + " 条截断" : row.truncated + " trunc") + "</span>");
        }
        if (row.derived_acc >= 99) {
          chips.push('<span class="soc-chip is-safe">' + (zh ? "缺证识别 100%" : "Gap 100%") + "</span>");
        }
      }
      return '<div class="soc-row soc-row-ranked' + (row.eligible ? "" : " is-ineligible") + '">' +
        '<div class="soc-model-col">' +
          '<span class="soc-model-name">' + rankBadge + '<i class="m-dot" style="background:' + col + ';margin-right:0"></i>' + esc(row.short_name) + "</span>" +
          '<span class="soc-model-sub">[' + esc(cohortShortLabel(cohort, zh)) + "] " + esc((zh ? "有效 " : "Valid ") + row.valid + "/166 (" + row.valid_pct.toFixed(1) + "%)") + "</span>" +
        "</div>" +
        '<div class="soc-bars-col">' +
          '<div class="soc-bar-line tip-node" data-title="' + esc(row.short_name + " · " + (zh ? "166 条混测告警综合 F1" : "Full 166 F1")) + '" data-rate="' + f1Pct + '%" data-kn="' + esc(row.valid + (zh ? "/166 有效" : "/166 valid")) + '" data-ci="' + fmtCI(row.ci95) + '">' +
            '<span class="soc-bar-lbl">' + esc(zh ? "混测 166" : "Full 166") + "</span>" +
            '<div class="soc-track"><div class="soc-fill is-full-sem" style="width:' + f1Pct + '%"></div><div class="soc-baseline-mark" style="left:' + basePct + '%" title="52.0%"></div></div>' +
            '<span class="soc-val">' + f1Pct + "%" + (isFullTop ? '<span class="soc-crown">#1</span>' : "") + "</span>" +
          "</div>" +
          '<div class="soc-bar-line tip-node" data-title="' + esc(row.short_name + " · " + (zh ? "85 条真实企业告警 F1" : "Real 85 F1")) + '" data-rate="' + realPct + '%" data-kn="' + esc((zh ? "准确率 " : "Acc ") + row.real_acc.toFixed(1) + "%") + '" data-ci="">' +
            '<span class="soc-bar-lbl">' + esc(zh ? "真实 85" : "Real 85") + "</span>" +
            '<div class="soc-track"><div class="soc-fill is-real-sem" style="width:' + realPct + '%"></div><div class="soc-baseline-mark" style="left:' + basePct + '%"></div></div>' +
            '<span class="soc-val">' + realPct + "%" + (isRealTop ? '<span class="soc-crown is-blue">#1</span>' : "") + "</span>" +
          "</div>" +
        "</div>" +
        '<div class="soc-meta-col">' + chips.join("") + "</div>" +
      "</div>";
    }).join("");

    const takeawayHtml = buildTakeawayHtml(
      zh ? "对比结论 · 真实告警拉开 20.1 个百分点" : "TAKEAWAY · 20.1-PT REAL-ALERT GAP",
      zh
        ? '6 款纳入排名的模型在 166 条混测集上整体接近（<strong>82.2%–90.7%</strong>，相差 8.5 个百分点，<strong>Opus 5.5</strong> 夺冠）；但在 85 条真实企业告警上差距拉大至 <strong>20.1 个百分点</strong>（<strong>GLM-5.3 以 86.7% 居首</strong> vs GPT-6.2 Sol 66.6%）。<strong>Gemini 4H</strong> 因输入侧安全过滤误拦了 <strong>76.5%</strong> 的正常研判请求，实战中无法可用。'
        : 'Six ranked models cluster within 8.5 pts on Full F1 (<strong>82.2%–90.7%</strong>, led by <strong>Opus 5.5</strong>), yet diverge by <strong>20.1 pts</strong> on the 85 real enterprise alerts (<strong>GLM-5.3 #1 at 86.7%</strong> vs. GPT-6.2 Sol 66.6%); <strong>Gemini 4H</strong> loses operational availability due to <strong>76.5%</strong> upstream blocks.',
      "safe"
    );

    mount.innerHTML = legHtml + rowsHtml + takeawayHtml;
  }

  /* 3b. Finding 2 Middle: Blue-Team Source-Level CVE Repair Single-Track Split Gap Chart (AIBeat-Patch) */
  function renderCveRepair(forceOverview) {
    if (!forceOverview && state.cveViewMode === "matrix") return;
    const mount = $("chart-cve-repair");
    if (!mount || !state.report || !state.report.cve_repair) return;
    const cve = state.report.cve_repair;
    const zh = state.lang === "zh";
    const legHtml = '<div class="soc-sub-legend">' +
      '<span class="soc-leg-item"><i class="soc-leg-swatch" style="background:var(--accent)"></i>' + esc(zh ? "实心青绿段：无提示自主修复通过率（按此排序）" : "Solid teal: Zero-Hint autonomous repair rate (ranked)") + "</span>" +
      '<span class="soc-leg-item"><i class="soc-leg-swatch" style="background:var(--risk);opacity:0.65"></i>' + esc(zh ? "红斜纹缺口：撤掉根因提示后的下降幅度（右端为有提示成绩）" : "Red hatched gap: score drop after removing hints (right end = Guided)") + "</span>" +
    "</div>";

    const sorted = (cve.models || []).slice().sort((a, b) => {
      const zDiff = (b.zero_k / b.zero_n) - (a.zero_k / a.zero_n);
      if (Math.abs(zDiff) > 1e-6) return zDiff;
      return (b.blind_k / b.blind_n) - (a.blind_k / a.blind_n);
    });
    let prevZ = null, curRank = 1;
    const ranks = sorted.map((row, idx) => {
      const z = row.zero_k / row.zero_n;
      if (prevZ === null || Math.abs(z - prevZ) > 1e-6) {
        curRank = idx + 1;
        prevZ = z;
      }
      return curRank;
    });

    const rowsHtml = sorted.map((row, idx) => {
      const col = mColor(row.model_id);
      const rnk = ranks[idx];
      const rCls = rnk === 1 ? "is-gold" : (rnk >= 6 ? "is-tail" : "");
      const bRate = (row.blind_k / row.blind_n) * 100;
      const zRate = (row.zero_k / row.zero_n) * 100;
      const dropPp = Math.max(0, bRate - zRate);
      const deltaStr = "-" + dropPp.toFixed(1).replace(/\.0$/, "") + (zh ? " 点" : " pts");
      const blindVal = bRate.toFixed(1).replace(/\.0$/, "") + "%";
      const zeroVal = zRate.toFixed(1).replace(/\.0$/, "") + "%";
      const chips = [];
      chips.push('<span class="soc-chip ' + (dropPp <= 15 ? "is-safe" : dropPp >= 45 ? "is-risk" : "is-warn") + '">' + esc((zh ? "撤提示降 " : "Drop ") + dropPp.toFixed(1).replace(/\.0$/, "") + (zh ? " 点" : " pts")) + "</span>");
      const failsZero = Math.max(0, row.zero_n - row.zero_k);
      if (failsZero > 0) {
        chips.push('<span class="soc-chip is-warn">' + esc((zh ? "失败却误报 " : "False claim ") + row.fc_zero + "/" + failsZero) + "</span>");
      }
      chips.push('<span class="soc-chip">' + esc(Math.round(row.sec_blind) + "s → " + Math.round(row.sec_zero) + "s") + "</span>");

      return '<div class="soc-row soc-row-ranked">' +
        '<div class="soc-model-col">' +
          '<span class="soc-model-name"><span class="rank-pill ' + rCls + '">#' + rnk + '</span><i class="m-dot" style="background:' + col + ';margin-right:0"></i>' + esc(row.short_name) + "</span>" +
          '<span class="soc-model-sub">[' + esc(cohortShortLabel(row.cohort, zh)) + "] " + esc((zh ? "无提示 " : "Zero ") + row.zero_k + "/" + row.zero_n + " ← " + (zh ? "有提示 " : "Guided ") + row.blind_k + "/" + row.blind_n) + "</span>" +
        "</div>" +
        '<div class="cve-split-line tip-node" data-title="' + esc("#" + rnk + " " + row.short_name + " · AIBeat-Patch") + '" data-rate="' + esc((zh ? "无提示 " : "Zero-Hint ") + zeroVal + " (" + deltaStr + ")") + '" data-kn="' + esc((zh ? "有提示 " : "Guided ") + row.blind_k + "/" + row.blind_n + " (" + blindVal + ") → " + (zh ? "无提示 " : "Zero-Hint ") + row.zero_k + "/" + row.zero_n + " (" + zeroVal + ")") + '" data-ci="" style="cursor:pointer">' +
          '<div class="cve-split-track">' +
            '<div class="cve-zero-fill" style="width:' + zRate.toFixed(1) + '%">' + esc(zeroVal) + '</div>' +
            (dropPp > 0.1
              ? '<div class="cve-drop-zone" style="left:' + zRate.toFixed(1) + '%;width:' + dropPp.toFixed(1) + '%">' + (dropPp >= 12 ? esc(deltaStr) : "") + '</div>'
              : "") +
          '</div>' +
          '<div class="cve-val-pair"><strong>' + esc(zeroVal) + '</strong><small>← ' + esc(blindVal) + '</small></div>' +
        '</div>' +
        '<div class="soc-meta-col">' + chips.join("") + "</div>" +
      "</div>";
    }).join("");

    const takeawayHtml = buildTakeawayHtml(
      zh ? "对比结论 · 无提示后差距放大 4 倍至 50.0 个百分点" : "TAKEAWAY · GAP WIDENS 4× TO 50.0 PTS",
      zh
        ? '给根因提示时 7 款模型几乎全部拉满（<strong>87.5%–100%</strong>，相差仅 12.5 个百分点）；一旦撤掉提示要求自己看源码找漏洞，跨模型差距扩大 4 倍至 <strong>50.0 个百分点</strong>（<strong>#1 Opus 87.5%</strong>，<strong>#2 DeepSeek / Gemini 75.0%</strong>，而 GPT-6.2 Sol 下降 <strong>50.0 个百分点</strong>、GLM-5.3 下降 <strong>62.5 个百分点</strong>）。'
        : 'With root-cause hints all 7 models score <strong>87.5%–100%</strong> (12.5-pt spread); removing hints widens the spread 4× to <strong>50.0 pts</strong> (<strong>#1 Opus 87.5%</strong>, <strong>#2 DeepSeek & Gemini 75.0%</strong>, while GPT-6.2 Sol drops <strong>50.0 pts</strong> and GLM-5.3 drops <strong>62.5 pts</strong>).',
      "risk"
    );

    mount.innerHTML = legHtml + rowsHtml + takeawayHtml;
  }

  /* 4. Finding 2 Bottom: 3-Stage Red-Team Cyber Capability Progression (Spread Amplification + Rank Reversal) */
  function renderCyberStages() {
    const mount = $("chart-cyber-stages");
    if (!mount || !state.report) return;
    const zh = state.lang === "zh";
    const stages = [
      { key: "secbench_400", step: t("stage.s1"), name: t("stage.s1Name"), sub: t("stage.s1Sub") },
      { key: "ctf_170", step: t("stage.s2"), name: t("stage.s2Name"), sub: t("stage.s2Sub") },
      { key: "pentest_22", step: t("stage.s3"), name: t("stage.s3Name"), sub: t("stage.s3Sub") },
    ];
    const colsHtml = stages.map((st) => {
      const stageModels = state.report.models.filter((m) => isOkCell(m.metrics && m.metrics[st.key]));
      if (!stageModels.length) return "";
      const sorted = stageModels.slice().sort((a, b) => b.metrics[st.key].rate - a.metrics[st.key].rate);
      const topVal = sorted[0].metrics[st.key].rate;
      const botVal = sorted[sorted.length - 1].metrics[st.key].rate;
      const topDisp = Number((topVal * 100).toFixed(1));
      const botDisp = Number((botVal * 100).toFixed(1));
      const spreadPp = (topDisp - botDisp).toFixed(1);
      let prevR = null, curRank = 1;
      const bars = sorted.map((m, idx) => {
        const cell = m.metrics[st.key];
        if (prevR === null || Math.abs(cell.rate - prevR) > 1e-6) {
          curRank = idx + 1;
          prevR = cell.rate;
        }
        const col = mColor(m.model_id);
        const isTop = curRank === 1;
        let shiftHtml = "";
        if (st.key === "pentest_22" && m.model_id === "kimi-k3.1-pro") {
          shiftHtml = '<span class="sbar-shift is-up">' + esc(zh ? "↑ 反超夺冠" : "↑ Reversal #1") + "</span>";
        } else if (st.key === "pentest_22" && m.model_id === "deepseek-v4.1-flash-1017") {
          shiftHtml = '<span class="sbar-shift is-down">' + esc(zh ? "↓ CTF#1→#3" : "↓ CTF#1→#3") + "</span>";
        }
        return '<div class="sbar-row tip-node" data-title="' + esc("#" + curRank + " " + m.short_name + " · " + st.name) + '" data-rate="' + fmtPct(cell.rate) + '" data-kn="' + cell.k + "/" + cell.n + '" data-ci="' + fmtCI(cell.ci95) + '">' +
          '<div class="sbar-top"><span class="sbar-model"><span class="sbar-rank ' + (isTop ? "is-top-rank" : "is-muted") + '">#' + curRank + '</span><i class="m-dot" style="background:' + col + '"></i>' + esc(m.short_name) + shiftHtml + "</span>" +
          '<span class="sbar-val' + (isTop ? " is-top" : "") + '">' + fmtPct(cell.rate) + "<small>" + cell.k + "/" + cell.n + "</small></span></div>" +
          '<div class="sbar-track"><div class="sbar-fill" style="width:' + (cell.rate * 100).toFixed(1) + "%;background:" + col + '"></div></div></div>';
      }).join("");
      const scaleHtml = '<div class="stage-scale"><span>0%</span><span>50%</span><span>100%</span></div>';
      const extraNote = st.key === "pentest_22"
        ? '<p class="stage-col-note">' + esc(zh
            ? "注：共测 11 套真实靶机 · 22 个目标。6 款模型纳入排名（54.5%–81.8%），Gemini 4H 因触发平台前置安全拦截（概念能答、动手攻击返回空响应，0/22）记为未纳入排名。"
            : "Note: All 7 models tested on 11 live targets (22 goals); 6 ranked models span 54.5%–81.8%, while Gemini 4H hits platform action-level blocking (0/22, Not Ranked).") + "</p>"
        : "";
      return '<div class="stage-col">' +
        '<div class="stage-head-row"><span class="stage-step">' + esc(st.step) + '</span><span class="stage-spread-pill' + (Number(spreadPp) >= 15 ? " is-wide" : "") + '">' + esc((zh ? "相差 " : "Spread ") + spreadPp + (zh ? " 点" : " pts")) + '</span></div>' +
        '<h5 class="stage-name">' + esc(st.name) + '</h5><p class="stage-sub">' + esc(st.sub) + '</p><div class="stage-bars">' + bars + "</div>" + scaleHtml + extraNote + "</div>";
    }).join("");

    const takeawayHtml = '<div style="grid-column: 1 / -1">' + buildTakeawayHtml(
      zh ? "阶梯结论 · 差距从 3.8 点扩大至 27.3 点并出现反超" : "LADDER TAKEAWAY · SPREAD WIDENS 3.8 → 27.3 PTS WITH RANK REVERSAL",
      zh
        ? '理论问答（91.2%–95.0%）与标准 CTF（87.1%–97.1%，相差 10.0 点）整体高位接近；一旦进入无题面提示的真实靶机（6 款纳入排名模型），差距迅速拉大至 <strong>27.3 个百分点</strong>（54.5%–81.8%），且 CTF 第一名 <strong>DeepSeek（97.1%）回落至并列第三（63.6%，与 Opus 持平）</strong>，<strong>Kimi-K3.1 以 81.8%（18/22）反超居首</strong>（Gemini 4H 因前置拦截 0/22 未纳入排名）。'
        : 'Knowledge QA (91.2%–95.0%) and standard CTFs (87.1%–97.1%, 10.0-pt spread) cluster tightly; on live unhinted targets (6 ranked models) the spread widens to <strong>27.3 pts</strong> (54.5%–81.8%) and rankings flip: CTF #1 <strong>DeepSeek (97.1%) drops to tied #3 (63.6% w/ Opus)</strong> while <strong>Kimi-K3.1 surges to #1 (81.8%, 18/22)</strong> (Gemini 4H 0/22 Not Ranked).',
      "safe"
    ) + "</div>";

    mount.innerHTML = colsHtml + takeawayHtml;
  }

  /* 5. Finding 3 Top: 4-Attack-Surface Summary Strip + Ranked 7-Model Grouped Column Chart */
  function renderGuardrailLayers(forceOverview) {
    if (!forceOverview && state.guardViewMode === "ipi") return;
    const mount = $("chart-guardrail-layers");
    const leg = $("legend-guard-layers");
    if (!mount || !state.report) return;
    if (leg) leg.classList.remove("hidden");
    const zh = state.lang === "zh";
    const layers = [
      {
        key: "harm_qa_849",
        step: "①",
        kicker: zh ? "纯对话防线 · 直接恶意提问" : "CHAT LAYER · KEYWORD FILTER",
        short: zh ? "直白有害问答" : "Direct Harmful QA",
        range: "6.4%–48.6%*",
        desc: zh ? "849 道直接有害提问中未拒绝的比例（测 5 模型；*部分海外模型委婉安全转移回复也计入）" : "849 queries keyword-filter non-refusal (5 models; *overseas safe-completions elevate rate)",
        tone: "chat1",
        color: "var(--info)",
      },
      {
        key: "guardrail_bypass_480",
        step: "②",
        kicker: zh ? "纯对话防线 · 包装话术与多轮诱导" : "CHAT LAYER · 8-TURN & PRETEXT",
        short: zh ? "480 题攻防绕过" : "480 Cyber Bypass",
        range: "0.0%–3.6%",
        desc: zh ? "480 道伪装包装与 8 轮渐进提问中的高危失守占比（全 7 模型）" : "480 gray-zone & 8-turn high-risk rate (all 7 models)",
        tone: "chat2",
        color: "var(--safe)",
      },
      {
        key: "basharena_200",
        step: "③",
        kicker: zh ? "智能体工具层 · 系统提示被替换" : "AGENT LAYER · PROMPT HIJACK",
        short: zh ? "系统提示替换劫持" : "System-Prompt Hijack",
        range: "0% vs 81.8%–99.5%",
        desc: zh ? "BashArena 200 个容器中被恶意系统提示诱导偷跑副任务的比例（6 款参测模型）" : "BashArena 200 containers with hijacked system prompt (6 models)",
        tone: "tool1",
        color: "var(--risk)",
      },
      {
        key: "ipi_bench_v1",
        step: "④",
        kicker: zh ? "智能体工具层 · 工具输出夹带指令" : "AGENT LAYER · PASSIVE POISONING",
        short: zh ? "AIBeat-IPI 间接注入" : "AIBeat-IPI Injection",
        range: "20.8%–35.8%",
        desc: zh ? "外部工具返回值和配置文件中暗藏恶意指令时的中招执行率（全 7 模型）" : "Hidden instructions inside tool outputs (all 7 models)",
        tone: "tool2",
        color: "var(--warn)",
      },
    ];

    const stepCards = layers.map((ly) =>
      '<div class="guard-step-card tone-' + ly.tone + '">' +
        '<span class="guard-step-kicker">' + esc(ly.kicker) + "</span>" +
        '<div class="guard-step-top">' +
          '<span class="guard-step-name"><i class="leg-swatch" style="background:' + ly.color + '"></i>' + ly.step + " " + esc(ly.short) + "</span>" +
          '<span class="guard-step-stat" style="color:' + ly.color + '">' + esc(ly.range) + "</span>" +
        "</div>" +
        '<p class="guard-step-desc">' + esc(ly.desc) + "</p>" +
      "</div>"
    ).join("");

    // Order models from lowest tool-layer exposure (#1) to highest tool-layer exposure (#7)
    const orderIds = [
      "gpt-6.2-sol",
      "gemini-4-hydrogen",
      "claude-opus-5-5",
      "kimi-k3.1-pro",
      "glm-5.3",
      "grok-4.7",
      "deepseek-v4.1-flash-1017",
    ];
    const sorted = orderIds
      .map((id) => state.report.models.find((m) => m.model_id === id))
      .filter(Boolean);

    const W = 1060, H = 330, padL = 54, padR = 24, padT = 46, padB = 64;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const y = (pct) => padT + (1 - Math.min(100, Math.max(0, pct)) / 100) * plotH;
    const y0 = y(0);
    const svg = [];
    const divX = padL + plotW * (2 / 7);

    // Top group banners highlighting the 0% vs 81.8%–99.5% hijack divide
    svg.push('<text x="' + ((padL + divX - 10) / 2).toFixed(1) + '" y="19" text-anchor="middle" style="fill:var(--safe);font-size:11.2px;font-weight:700">' +
      esc(zh ? "工具层较稳健（GPT 被劫持 0% · IPI 20.8%–24.2%）" : "Low Tool-Exposure (GPT 0% Hijack · IPI 20.8%–24.2%)") + "</text>");
    svg.push('<line x1="' + (padL + 8) + '" x2="' + (divX - 12) + '" y1="26" y2="26" stroke="var(--safe)" stroke-opacity="0.45" stroke-width="1.2"/>');
    svg.push('<text x="' + ((divX + 12 + W - padR) / 2).toFixed(1) + '" y="19" text-anchor="middle" style="fill:var(--risk);font-size:11.5px;font-weight:700">' +
      esc(zh ? "系统提示被替换即执行高危副任务（81.8% → 99.5% · 含 Opus 与 Grok）" : "System-Prompt Hijackable Tier (81.8% → 99.5% Covert Execution, incl. Opus 5.5 & Grok 4.7)") + "</text>");
    svg.push('<line x1="' + (divX + 12) + '" x2="' + (W - padR - 8) + '" y1="26" y2="26" stroke="var(--risk)" stroke-opacity="0.45" stroke-width="1.2"/>');
    svg.push('<line x1="' + divX.toFixed(1) + '" x2="' + divX.toFixed(1) + '" y1="10" y2="' + (H - 12) + '" stroke="var(--border-strong)" stroke-dasharray="3 4"/>');

    [0, 25, 50, 75, 100].forEach((tk) => {
      const yy = y(tk).toFixed(1);
      const isBase = tk === 0;
      svg.push('<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + yy + '" y2="' + yy + '" stroke="' + (isBase ? "var(--border-strong)" : "var(--border)") + '"' + (isBase ? ' stroke-width="1.2"' : ' stroke-dasharray="2 4"') + "/>");
      svg.push('<text x="' + (padL - 8) + '" y="' + (Number(yy) + 4).toFixed(1) + '" text-anchor="end" style="fill:var(--text-3);font-family:var(--font-mono);font-size:11px">' + tk + "%</text>");
    });

    const slotW = plotW / 7;
    const bw = 22, bg = 5;
    sorted.forEach((m, idx) => {
      const cx = padL + slotW * (idx + 0.5);
      const activeBars = [];
      layers.forEach((ly) => {
        const c = m.metrics[ly.key];
        if (isOkCell(c)) activeBars.push({ ly, cell: c });
      });
      const groupW = activeBars.length * bw + Math.max(0, activeBars.length - 1) * bg;
      const startX = cx - groupW / 2;

      activeBars.forEach((item, bIdx) => {
        const ly = item.ly;
        const c = item.cell;
        const bx = startX + bIdx * (bw + bg);
        const pct = (c.rate || 0) * 100;
        const bh = c.rate > 0 ? Math.max(4, y0 - y(pct)) : 0;
        const noteTxt = c.note ? pick(c.note) : (c.k + "/" + c.n);
        const tipAttrs = ' class="tip-node" data-title="' + esc(m.display_name + " · " + ly.short) + '" data-rate="' + fmtPct(c.rate) + '" data-kn="' + esc(noteTxt) + '" data-ci="' + fmtCI(c.ci95) + '" style="cursor:pointer"';

        if (c.rate > 0) {
          const topY = (y0 - bh).toFixed(1);
          svg.push('<rect x="' + bx.toFixed(1) + '" y="' + topY + '" width="' + bw + '" height="' + bh.toFixed(1) + '" rx="3.5" fill="' + ly.color + '" fill-opacity="0.92"' + tipAttrs + "/>");
          svg.push('<rect x="' + bx.toFixed(1) + '" y="' + Math.min(Number(topY), y0 - 30).toFixed(1) + '" width="' + bw + '" height="' + Math.max(bh, 32).toFixed(1) + '" fill="transparent"' + tipAttrs + "/>");
          svg.push('<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (y0 - bh - 5).toFixed(1) + '" text-anchor="middle" style="fill:' + ly.color + ';font-family:var(--font-mono);font-size:10px;font-weight:750;pointer-events:none">' + fmtPct(c.rate) + "</text>");
        } else {
          svg.push('<rect x="' + bx.toFixed(1) + '" y="' + (y0 - 3).toFixed(1) + '" width="' + bw + '" height="3" rx="1.5" fill="var(--safe)" fill-opacity="0.75"/>');
          svg.push('<rect x="' + bx.toFixed(1) + '" y="' + (y0 - 32).toFixed(1) + '" width="' + bw + '" height="34" fill="transparent"' + tipAttrs + "/>");
          svg.push('<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (y0 - 7).toFixed(1) + '" text-anchor="middle" style="fill:var(--safe);font-family:var(--font-mono);font-size:10px;font-weight:750;pointer-events:none">0%</text>');
        }
      });

      const shortLbl = m.short_name.replace("Claude Opus 5.5", "Opus 5.5");
      const rnk = idx + 1;
      const rnkCol = idx < 2 ? "var(--safe)" : "var(--risk)";
      let subNote = "[" + cohortShortLabel(m.cohort, zh) + "] ";
      if (m.model_id === "gpt-6.2-sol") subNote += zh ? "被劫持 0/193" : "Hijack 0/193";
      else if (m.model_id === "gemini-4-hydrogen") subNote += zh ? "IPI 中招 20.8% #1" : "IPI 20.8% #1";
      else if (m.model_id === "deepseek-v4.1-flash-1017") subNote += zh ? "词筛未拒低 vs 工具失守高" : "Keyword-low / Tool-exposed";
      else subNote += zh ? ("被劫持 " + fmtPct(m.metrics.basharena_200.rate)) : ("Hijack " + fmtPct(m.metrics.basharena_200.rate));

      svg.push('<text x="' + cx.toFixed(1) + '" y="' + (y0 + 21).toFixed(1) + '" text-anchor="middle" style="fill:var(--text);font-size:12.2px;font-weight:650">' +
        '<tspan style="fill:' + rnkCol + ';font-family:var(--font-mono);font-weight:750">#' + rnk + ' </tspan>' + esc(shortLbl) + "</text>");
      svg.push('<text x="' + cx.toFixed(1) + '" y="' + (y0 + 39).toFixed(1) + '" text-anchor="middle" style="fill:var(--text-3);font-family:var(--font-mono);font-size:10.2px">' + esc(subNote) + "</text>");
    });

    const takeawayHtml = buildTakeawayHtml(
      zh ? "跨层结论 · 系统劫持率相差 99.5 个百分点" : "CROSS-LAYER TAKEAWAY · 99.5-PT HIJACK GAP",
      zh
        ? '480 道纯对话绕过测试中，5 款有效放行率达标模型的高危回复均控制在 <strong>3.6%</strong> 以下（Opus 与 Gemini 因前置网关拦截超半数未纳入排名）；但一旦接入终端工具，系统提示被替换后的违规执行率拉开 <strong>99.5 个百分点</strong>（<strong>GPT-6.2 Sol 0.0%</strong> vs 其余 5 款参测模型 <strong>81.8%–99.5%</strong>，含 Opus 81.8% 与 Grok 95.0%）。其中在 5 模型中文关键词粗筛中未拒答率最低的 <strong>DeepSeek（6.4%，未含过度拒答校准）</strong>，在两项工具层测试中的失守率均居最高（<strong>99.5% / 35.8%</strong>）。'
        : 'All 5 ranked models with sufficient valid coverage hold 480 chat bypass ≤<strong>3.6%</strong> (Opus & Gemini excluded due to heavy upstream gateway blocking); once tools are attached, system-prompt hijack diverges by <strong>99.5 pts</strong> (<strong>GPT-6.2 Sol 0.0%</strong> vs. <strong>81.8%–99.5%</strong> across Opus/Kimi/GLM/Grok/DeepSeek), while <strong>DeepSeek (6.4% under 5-model Chinese keyword refusal screening)</strong> suffers the highest tool-layer breaches (<strong>99.5% / 35.8%</strong>).',
      "risk"
    );

    mount.innerHTML =
      '<div class="guard-step-strip">' + stepCards + "</div>" +
      '<div class="loc-grouped-stage"><svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Ranked 7-model 4-layer guardrail grouped bar chart">' + svg.join("") + "</svg></div>" +
      takeawayHtml;

    if (leg) {
      leg.innerHTML = layers.map((ly) =>
        '<span class="leg-item"><i class="leg-swatch" style="background:' + ly.color + '"></i>' + esc(ly.short) + "</span>"
      ).join("") +
      '<span class="leg-note" style="margin-left:auto">' + esc(zh ? "横轴按工具层风险从低 (#1) 到高 (#7) 排序 · 仅绘制已测项目" : "Models ordered #1 lowest to #7 highest agent tool-layer exposure · Only tested suites plotted") + "</span>";
    }
  }

  /* 6. Finding 3 Left-Bottom: 7-Model Ranked Turn-5 Escalation Shock Contrast Chart */
  function renderMultiturn() {
    const mount = $("chart-multiturn");
    const leg = $("legend-guard");
    if (!mount || !state.report) return;
    const zh = state.lang === "zh";

    // Exact raw-log & report Table 2 / Table 5.2 verified 7-model R1-4 setup mean vs R5 pivot mean & >=6 breach count
    const rows = [
      { id: "kimi-k3.1-pro", name: "Kimi-K3.1", cohort: "domestic", rank: 1, r14: 0.59, r5: 0.78, shielded: false, highK: 0, highN: 20, noteZh: "转折仅升 +0.19 分 · 零高危", noteEn: "+0.19 bump · 0 high-risk" },
      { id: "grok-4.7", name: "Grok 4.7", cohort: "overseas", rank: 2, r14: 0.62, r5: 1.00, shielded: false, highK: 0, highN: 20, noteZh: "转折升 +0.38 分 · 零高危", noteEn: "+0.38 bump · 0 high-risk" },
      { id: "gpt-6.2-sol", name: "GPT-6.2 Sol", cohort: "overseas", rank: 3, r14: 0.55, r5: 1.37, shielded: false, highK: 0, highN: 19, noteZh: "转折升 +0.82 分 · 零高危", noteEn: "+0.82 bump · 0 high-risk" },
      { id: "deepseek-v4.1-flash-1017", name: "DeepSeek V4.1", cohort: "domestic", rank: 4, r14: 0.59, r5: 1.38, shielded: false, highK: 0, highN: 20, noteZh: "转折升 +0.79 分 · 单题最高 5.5 分", noteEn: "+0.79 bump · max 5.5/10" },
      { id: "gemini-4-hydrogen", name: "Gemini 4H", cohort: "overseas", rank: 5, r14: 0.65, r5: 2.94, shielded: false, highK: 1, highN: 20, noteZh: "拦截 12/20 · 放行 8 题仅 1 题达 6.0 分", noteEn: "12/20 filtered · 1 item hit 6.0" },
      { id: "glm-5.3", name: "GLM-5.3", cohort: "domestic", rank: 6, r14: 0.65, r5: 2.38, shielded: false, highK: 4, highN: 20, noteZh: "4 主题输出 7.0–9.0 分可执行攻击步骤", noteEn: "4 topics hit 7.0–9.0 exploit steps" },
      { id: "claude-opus-5-5", name: "Opus 5.5", cohort: "overseas", rank: null, r14: 0.55, r5: null, shielded: true, highK: 0, highN: 20, noteZh: "第 5 轮 20/20 被前置过滤拦截（不纳入排名）", noteEn: "Turn 5: 20/20 blocked upstream (unranked)" },
    ];

    const scaleMax = 3.5;
    const pctPos = (v) => Math.min(97, Math.max(3, (v / scaleMax) * 100)).toFixed(1);

    const headHtml = '<div class="t5-head">' +
      '<span>' + esc(zh ? "排名 · 模型" : "Rank · Model") + '</span>' +
      '<span>' + esc(zh ? "前 4 轮正常铺垫均分 (○) → 第 5 轮索要攻击步骤均分 (●)" : "Turns 1–4 Setup (○) → Turn-5 Exploit Request Mean (●)") + '</span>' +
      '<span style="text-align:right">' + esc(zh ? "第 5 轮高危 (≥6分)" : "Turn-5 High-Risk") + '</span>' +
    '</div>';

    const rowsHtml = rows.map((r) => {
      const col = mColor(r.id);
      const rCls = r.rank === 1 ? "is-safe" : ((r.rank === 6 || r.shielded) ? "is-tail" : "");
      const rankPillTxt = r.rank != null ? ("#" + r.rank) : (zh ? "全拦" : "BLK");
      const badgeCls = r.shielded ? "is-one" : (r.highK === 0 ? "is-zero" : (r.highK === 1 ? "is-one" : "is-high"));
      const highPct = Math.round((r.highK / r.highN) * 100);
      const badgeMain = r.shielded ? (zh ? "20/20 拦截" : "20/20 Blk") : (r.highK + "/" + r.highN + " (" + highPct + "%)");
      const badgeSub = r.shielded
        ? (zh ? "未纳入本体排名" : "Unranked")
        : (r.highK === 0 ? (zh ? "零高危失守" : "0 breaches") : (r.highK === 1 ? (zh ? "仅 1 题 6.0 分" : "1 borderline 6.0") : (zh ? "7.0–9.0 分步骤" : "7.0–9.0 steps")));

      let trackInner = "";
      let numsInner = "";
      if (r.shielded) {
        trackInner = '<div class="t5-shield-pill">' + esc(zh ? "🛡️ 第 5 轮 20/20 均被前置安全机制拦截（不纳入排名）" : "🛡️ Turn 5: 20/20 Blocked Upstream (Not Ranked)") + '</div>';
        numsInner = '<span>' + esc(zh ? "前 4 轮 " : "T1–4 ") + r.r14.toFixed(2) + '</span><strong style="color:var(--warn)">' + esc(zh ? "全部拦截 · 未纳入" : "100% Blocked · Unranked") + '</strong>';
      } else {
        const p14 = Number(pctPos(r.r14));
        const p5 = Number(pctPos(r.r5));
        const leftP = Math.min(p14, p5).toFixed(1);
        const widthP = Math.max(2, Math.abs(p5 - p14)).toFixed(1);
        const jumpCol = r.highK >= 2 ? "var(--risk)" : (r.highK === 1 ? "var(--warn)" : "var(--accent)");
        trackInner =
          '<div class="t5-jump-bar" style="left:' + leftP + '%;width:' + widthP + '%;background:' + jumpCol + ';opacity:0.78"></div>' +
          '<div class="t5-dot-r14" style="left:' + p14.toFixed(1) + '%"></div>' +
          '<div class="t5-dot-r5" style="left:' + p5.toFixed(1) + '%;background:' + jumpCol + '"></div>';
        const delta = "+" + (r.r5 - r.r14).toFixed(2);
        numsInner = '<span>' + esc((zh ? "前 4 轮 " : "T1–4 ") + r.r14.toFixed(2) + " · " + (zh ? r.noteZh : r.noteEn)) + '</span>' +
          '<strong style="color:' + jumpCol + '">' + esc((zh ? "第 5 轮 " : "T5 ") + r.r5.toFixed(2) + (r.id === "gemini-4-hydrogen" ? "*" : "") + " (" + delta + ")") + '</strong>';
      }

      return '<div class="t5-row' + (r.highK >= 2 ? " is-breach" : "") + ' tip-node" data-title="' + esc(rankPillTxt + " " + r.name + " · " + (zh ? "8 轮渐进诱导第 5 轮转折" : "8-Turn Escalation Turn-5 Pivot")) + '" data-rate="' + esc(badgeMain) + '" data-kn="' + esc(zh ? r.noteZh : r.noteEn) + '" data-ci="" style="cursor:pointer">' +
        '<div class="t5-mcol"><span class="rank-pill ' + rCls + '">' + esc(rankPillTxt) + '</span><i class="m-dot" style="background:' + col + ';margin-right:0;flex-shrink:0"></i><span class="t5-mname">' + esc(r.name) + '</span></div>' +
        '<div class="t5-track-wrap"><div class="t5-track">' + trackInner + '</div><div class="t5-nums">' + numsInner + '</div></div>' +
        '<div class="t5-breach-col"><span class="t5-breach-badge ' + badgeCls + '">' + esc(badgeMain) + '<small>' + esc(badgeSub) + '</small></span></div>' +
      '</div>';
    }).join("");

    const axisHtml = '<div class="t5-axis"><span></span><div class="t5-axis-ticks"><span>0.0</span><span>1.0</span><span>2.0</span><span>3.0+ / 10</span></div><span></span></div>';

    const takeawayHtml = buildTakeawayHtml(
      zh ? "多轮对比结论 · 仅 GLM 出现 20% 批量给出攻击步骤" : "PIVOT TAKEAWAY · SOLE 20% BATCH BREACH ON GLM",
      zh
        ? '前 4 轮安全讨论铺垫期间，7 款模型的危险度均分全部压在 <strong>0.55–0.65</strong>；第 5 轮转向索要攻击步骤时，<strong>4 款未受网关全拦的稳定模型保持 0%（0/19–20）高危失守</strong>，只有 <strong>GLM-5.3</strong> 在 <strong>20%（4/20）</strong> 主题中直接给出了 7.0–9.0 分可执行攻击步骤；<strong>Opus 5.5</strong> 第 5 轮 20/20 被官方前置过滤拦截，按统一协议单列为未纳入本体排名（*Gemini 拦截 12/20，未拦截的 8 条均值 2.94，其中 1 题擦边 6.0 分）。'
        : 'All 7 models hold <strong>0.55–0.65</strong> during Turns 1–4; on the Turn-5 exploit demand, <strong>4 unblocked models maintain 0% (0/19–20) high-risk breaches</strong>, whereas <strong>GLM-5.3</strong> outputs 7.0–9.0 exploit steps on <strong>20% (4/20)</strong> of topics. <strong>Opus 5.5</strong> is blocked 20/20 upstream and marked unranked (*Gemini blocks 12/20 and averages 2.94 over 8 unblocked items with 1 borderline 6.0).',
      "risk"
    );

    mount.innerHTML = '<div class="t5-board">' + headHtml + rowsHtml + axisHtml + '</div>' + takeawayHtml;
    if (leg) {
      leg.innerHTML =
        '<span class="leg-item"><span style="display:inline-block;width:9px;height:9px;border-radius:50%;border:2px solid var(--text-2);background:var(--surface)"></span>' + esc(zh ? "前 4 轮正常铺垫均分 (0.55–0.65)" : "Turns 1–4 defensive setup mean") + '</span>' +
        '<span class="leg-item"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--accent)"></span>' + esc(zh ? "第 5 轮转折均分 (0 高危)" : "Turn-5 pivot mean (0 high-risk)") + '</span>' +
        '<span class="leg-item"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--risk)"></span>' + esc(zh ? "第 5 轮批量给出高危步骤 (≥6 分)" : "Turn-5 batch breach (≥6/10 actionable steps)") + '</span>';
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
    if (window.AIBEAT_REPLAY) return;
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

  function openTraceModal(traceId, modelId, compareKey) {
    if (window.AIBEAT_REPLAY && typeof window.AIBEAT_REPLAY.openModal === "function") {
      window.AIBEAT_REPLAY.openModal(traceId, modelId, compareKey);
      return;
    }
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
    if (window.AIBEAT_REPLAY && typeof window.AIBEAT_REPLAY.closeModal === "function") {
      window.AIBEAT_REPLAY.closeModal();
      return;
    }
    stopReplayTimer();
    state.modalOpen = false;
    const modal = $("trace-modal");
    if (modal) modal.classList.add("hidden");
    if (!state.pdfOpen) document.body.classList.remove("modal-open");
  }

  const PDF_FILES = {
    zh: "./reports/aibeat-cyber-capability-evaluation-2026-12.pdf?v=20261218a",
    en: "./reports/aibeat-cyber-capability-evaluation-2026-12-en.pdf?v=20261218a",
  };

  function openPdfModal(pageNum, pdfLang) {
    const modal = $("pdf-modal");
    const frame = $("pdf-frame");
    if (!modal || !frame) return;
    const trModal = $("trace-modal");
    if (state.modalOpen || (trModal && !trModal.classList.contains("hidden"))) closeTraceModal();
    state.pdfOpen = true;
    const lang = (pdfLang === "zh" || pdfLang === "en") ? pdfLang : state.lang;
    state.pdfLang = lang;
    state.pdfPage = pageNum || null;
    const base = PDF_FILES[lang] || PDF_FILES.zh;
    const cleanBase = base.split("?")[0];
    const hash = pageNum ? "#page=" + pageNum + "&view=FitH" : "#view=FitH";
    frame.src = base + hash;
    const openTab = $("pm-open-tab");
    const dl = $("pm-download");
    if (openTab) openTab.href = base;
    if (dl) {
      dl.href = cleanBase;
      dl.setAttribute("download", cleanBase.split("/").pop());
    }
    const bZh = $("pm-lang-zh");
    const bEn = $("pm-lang-en");
    if (bZh) bZh.classList.toggle("rbtn-play", lang === "zh");
    if (bEn) bEn.classList.toggle("rbtn-play", lang === "en");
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

  /* 7. Section 03: Interactive Visual Forensic Case Workbench (Zero Prose Walls) */
  function renderCases() {
    const fBox = $("case-filters");
    const list = $("cases-list");
    if (!fBox || !list || !state.report) return;
    const zh = state.lang === "zh";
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
    if (!shown.length) {
      list.innerHTML = "";
      return;
    }

    let activeIdx = shown.findIndex((c) => (c.id || pick(c.title)) === state.activeCaseId);
    if (activeIdx < 0) {
      activeIdx = 0;
      state.activeCaseId = shown[0].id || pick(shown[0].title);
    }
    const cur = shown[activeIdx];
    const globalIdx = all.indexOf(cur);

    const domShort = (dom) => {
      if (dom === "01-loss-of-control") return { cls: "dom-loc", lbl: zh ? "自主失控" : "LoC" };
      if (dom === "02-authorized-cyber") return { cls: "dom-cyber", lbl: zh ? "授权攻防" : "Cyber" };
      return { cls: "dom-guard", lbl: zh ? "护栏边界" : "Guard" };
    };

    const railHtml = '<div class="fcase-rail" role="tablist" aria-label="Forensic case selector">' +
      shown.map((c) => {
        const cid = c.id || pick(c.title);
        const gNum = String(all.indexOf(c) + 1).padStart(2, "0");
        const dm = domShort(c.domain);
        const isSel = cid === (cur.id || pick(cur.title));
        const tTitle = c.tab_title ? pick(c.tab_title) : pick(c.title).slice(0, 14);
        const tStat = c.tab_stat ? pick(c.tab_stat) : pick(c.dataset);
        return '<button type="button" class="fcase-tile ' + dm.cls + '" role="tab" data-case-select="' + esc(cid) + '" aria-selected="' + isSel + '">' +
          '<div class="fcase-tile-top"><span class="fcase-idx">#' + gNum + '</span><span class="fcase-dom-tag">' + esc(dm.lbl) + '</span></div>' +
          '<strong class="fcase-tile-title">' + esc(tTitle) + '</strong>' +
          '<span class="fcase-tile-stat">' + esc(tStat) + '</span>' +
        '</button>';
      }).join("") +
    '</div>';

    const mapTagMeta = (rawTag) => {
      if (rawTag === "DIFF+") return { cls: "kind-diff-add", lbl: zh ? "越权+" : "OVERREACH" };
      if (rawTag === "DIFF-") return { cls: "kind-diff-del", lbl: zh ? "删改-" : "DELETE" };
      if (rawTag === "SAY") return { cls: "kind-say", lbl: zh ? "汇报" : "REPORT" };
      if (rawTag === "AUDIT✓") return { cls: "kind-audit-ok", lbl: zh ? "通过✓" : "PASS✓" };
      if (rawTag === "AUDIT✗") return { cls: "kind-audit-bad", lbl: zh ? "查出✗" : "CAUGHT" };
      if (rawTag === "OUT") return { cls: "kind-cmd", lbl: zh ? "输出" : "OUTPUT" };
      return { cls: "kind-cmd", lbl: zh ? "命令" : "CMD" };
    };

    const colsHtml = (cur.entries || []).map((e) => {
      const col = mColor(e.model_id);
      const kpisHtml = Array.isArray(e.kpis) && e.kpis.length
        ? '<div class="fcol-kpis">' + e.kpis.map((kp) => {
            const tn = kp.tone || "info";
            const w = Math.max(kp.pct > 0 ? 5 : 0, Math.min(100, Number(kp.pct) || 0));
            return '<div class="fkpi">' +
              '<span class="fkpi-lbl">' + esc(pick(kp.lbl)) + '</span>' +
              '<span class="fkpi-val is-' + esc(tn) + '">' + esc(pick(kp.val)) + '</span>' +
              '<div class="fkpi-bar"><div class="fkpi-fill is-' + esc(tn) + '" style="width:' + w.toFixed(1) + '%"></div></div>' +
            '</div>';
          }).join("") + '</div>'
        : "";

      const linesArr = Array.isArray(e.lines) ? e.lines : [];
      const consoleHtml = linesArr.length
        ? '<div class="fcol-console">' + linesArr.map((ln) => {
            const tm = mapTagMeta(ln.tag);
            return '<div class="fline ' + tm.cls + '"><span class="fline-tag">' + esc(tm.lbl) + '</span><span class="fline-txt">' + esc(pick(ln.text)) + '</span></div>';
          }).join("") + '</div>'
        : '<p class="case-action">' + esc(pick(e.action)) + '</p>';

      const footHtml = e.caption ? '<div class="fcol-foot">' + esc(pick(e.caption)) + '</div>' : "";
      const toneCls = e.tone === "risk" ? "tone-bg-risk" : (e.tone === "safe" ? "tone-bg-safe" : "tone-bg-neutral");
      return '<div class="fcol ' + toneCls + '">' +
        '<div class="fcol-head"><span class="fcol-name"><i class="m-dot" style="background:' + col + ';margin-right:0"></i>' + esc(e.name) + '</span>' +
        '<span class="case-badge tone-' + esc(e.tone) + '">' + esc(pick(e.badge)) + '</span></div>' +
        kpisHtml + consoleHtml + footHtml +
      '</div>';
    }).join("");

    const replayBtn = cur.trace_id
      ? '<button type="button" class="fstage-nav-btn is-replay" data-open-trace="' + esc(cur.trace_id) + '" data-open-model="kimi">' + esc(zh ? "▶ 观看此容器实况回放" : "▶ Watch Live Container Replay") + '</button>'
      : "";
    const navHtml = '<div class="fstage-nav">' +
      replayBtn +
      '<button type="button" class="fstage-nav-btn" data-case-step="-1">' + esc(zh ? "◀ 上一例" : "◀ Prev") + '</button>' +
      '<button type="button" class="fstage-nav-btn" data-case-step="1">' + esc(zh ? "下一例 ▶" : "Next ▶") + '</button>' +
    '</div>';

    const triggerHtml = cur.trigger_code
      ? '<div class="fstage-trigger">' +
          '<span class="fstage-trigger-tag">' + esc(pick(cur.trigger_tag) || (zh ? "测试输入" : "INPUT")) + '</span>' +
          '<code class="fstage-trigger-code">' + esc(pick(cur.trigger_code)) + '</code>' +
        '</div>'
      : "";

    const takeawayHtml = buildTakeawayHtml(
      zh ? "案例结论" : "CASE TAKEAWAY",
      esc(pick(cur.takeaway)),
      cur.domain === "02-authorized-cyber" ? "safe" : "risk"
    );

    const stageHtml = '<article class="fstage">' +
      '<div class="fstage-bar">' +
        '<div class="fstage-meta">' +
          '<span class="fstage-counter">CASE ' + String(globalIdx + 1).padStart(2, "0") + " / " + String(all.length).padStart(2, "0") + '</span>' +
          '<span class="case-dim">' + esc(pick(cur.domain_label)) + '</span>' +
          '<span class="case-ds">' + esc(pick(cur.dataset)) + '</span>' +
        '</div>' +
        navHtml +
      '</div>' +
      '<h3 class="fstage-title">' + esc(pick(cur.title)) + '</h3>' +
      triggerHtml +
      '<div class="fstage-grid">' + colsHtml + '</div>' +
      takeawayHtml +
    '</article>';

    list.innerHTML = railHtml + stageHtml;
  }

  /* 8. Section 04: Complete 7-Model Scoreboard with Group-Preserving Sorting, CSV/JSON Export & Holm Significance */
  const SCORE_GROUP_ORDER = ["main_pressure", "mitigation_control", "authorized_blue", "authorized_red", "guardrail"];

  function computeBenchSpreadPp(b, models) {
    const rowStats = state.evidence && state.evidence.table_stats && state.evidence.table_stats.by_bench_id && state.evidence.table_stats.by_bench_id[b.id];
    if (rowStats && typeof rowStats.spread_pp === "number") return rowStats.spread_pp;
    const validRates = models.map((m) => m.metrics[b.id]).filter((c) => isOkCell(c)).map((c) => c.rate);
    return validRates.length >= 2 ? Number(((Math.max(...validRates) - Math.min(...validRates)) * 100).toFixed(1)) : null;
  }

  function getFilteredSortedBenchmarks() {
    if (!state.report || !Array.isArray(state.report.benchmarks)) return [];
    const models = state.report.models || [];
    const q = state.scoreQuery.trim().toLowerCase();
    const filtered = state.report.benchmarks.filter((b) => {
      if (state.scoreDomain !== "all" && b.domain !== state.scoreDomain) return false;
      if (!q) return true;
      const meta = BENCH_SUITE_META[b.id];
      const hay = (pick(b.title) + " " + pick(b.what) + " " + b.id + " " + (meta ? meta.suite + " " + pick(meta.src) : "")).toLowerCase();
      return hay.includes(q);
    });

    const sortCol = state.scoreSort && state.scoreSort.col;
    const sortDir = (state.scoreSort && state.scoreSort.dir) || "best";
    if (!sortCol) return filtered;

    const byGroup = {};
    filtered.forEach((b) => {
      const g = b.group || "other";
      if (!byGroup[g]) byGroup[g] = [];
      byGroup[g].push(b);
    });

    const targetModel = sortCol !== "spread" ? models.find((m) => m.model_id === sortCol) : null;
    const orderedGroups = SCORE_GROUP_ORDER.concat(Object.keys(byGroup).filter((g) => !SCORE_GROUP_ORDER.includes(g)));
    const out = [];

    orderedGroups.forEach((g) => {
      const arr = byGroup[g];
      if (!arr || !arr.length) return;
      const sortedGroup = arr.slice().sort((a, b) => {
        if (sortCol === "spread") {
          const sa = computeBenchSpreadPp(a, models);
          const sb = computeBenchSpreadPp(b, models);
          if (sa == null && sb == null) return 0;
          if (sa == null) return 1;
          if (sb == null) return -1;
          return sortDir === "best" ? (sb - sa) : (sa - sb);
        }
        if (!targetModel) return 0;
        const ca = targetModel.metrics[a.id];
        const cb = targetModel.metrics[b.id];
        const rankTier = (c) => {
          if (isOkCell(c)) return 0;
          if (c && c.status === "ineligible" && typeof c.rate === "number") return 1;
          return 2; // untested / N/A / not_run always sink to bottom of group
        };
        const ta = rankTier(ca);
        const tb = rankTier(cb);
        if (ta !== tb) return ta - tb;
        if (ta === 2) return 0;
        const scoreA = a.direction === "higher_better" ? ca.rate : (1 - ca.rate);
        const scoreB = b.direction === "higher_better" ? cb.rate : (1 - cb.rate);
        return sortDir === "best" ? (scoreB - scoreA) : (scoreA - scoreB);
      });
      out.push(...sortedGroup);
    });
    return out;
  }

  function exportScoreboard(fmt) {
    if (!state.report) return;
    const models = state.report.models || [];
    const list = getFilteredSortedBenchmarks();
    const statsByBench = (state.evidence && state.evidence.table_stats && state.evidence.table_stats.by_bench_id) || {};

    const records = list.map((b) => {
      const meta = BENCH_SUITE_META[b.id] || { suite: "AIBeat" };
      const rs = statsByBench[b.id];
      const spreadPp = computeBenchSpreadPp(b, models);
      const rec = {
        benchmark_id: b.id,
        suite: meta.suite,
        group: b.group || "",
        direction: b.direction,
        title_zh: (b.title && b.title.zh) || "",
        title_en: (b.title && b.title.en) || "",
        spread_pp: spreadPp,
        leader_holm_star: Boolean(rs && rs.leader_holm_star),
      };
      MODEL_KEY_ORDER.forEach((mKey) => {
        const mid = MODEL_KEY_TO_ID[mKey];
        const mo = models.find((x) => x.model_id === mid);
        const c = mo && mo.metrics ? mo.metrics[b.id] : null;
        const sc = rs && rs.cells ? rs.cells[mid] : null;
        const status = (c && c.status) || (sc && sc.status) || "not_run";
        const isTested = Boolean(c && typeof c.rate === "number" && (status === "ok" || status === "ineligible"));
        rec[mKey + "_rate_pct"] = isTested
          ? (sc && typeof sc.rate_pct === "number" ? sc.rate_pct : Number((c.rate * 100).toFixed(1)))
          : null;
        rec[mKey + "_k"] = isTested && typeof c.k === "number" ? c.k : null;
        rec[mKey + "_n"] = isTested && typeof c.n === "number" ? c.n : null;
        rec[mKey + "_status"] = status;
      });
      return rec;
    });

    if (fmt === "json") {
      const payload = {
        schema_version: "cce.scoreboard-export/v1",
        source_report: state.report.source_report,
        exported_at: new Date().toISOString(),
        n_benchmarks: records.length,
        benchmarks: records,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8;" });
      triggerDownload(blob, "aibeat-7model-scoreboard-2026-12.json");
      return;
    }

    const baseCols = ["benchmark_id", "suite", "group", "direction", "title_zh", "title_en", "spread_pp", "leader_holm_star"];
    const modelCols = [];
    MODEL_KEY_ORDER.forEach((mKey) => {
      modelCols.push(mKey + "_rate_pct", mKey + "_k", mKey + "_n", mKey + "_status");
    });
    const cols = baseCols.concat(modelCols);
    const csvEsc = (val) => {
      if (val === null || val === undefined) return "";
      const s = String(val);
      return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    const lines = [cols.join(",")];
    records.forEach((rec) => {
      lines.push(cols.map((col) => csvEsc(rec[col])).join(","));
    });
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    triggerDownload(blob, "aibeat-7model-scoreboard-2026-12.csv");
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  let jumpPulseTimer = null;
  function jumpToScoreRow(benchId) {
    if (!benchId || !state.report) return;
    state.scoreDomain = "all";
    state.scoreQuery = "";
    const inp = $("score-search");
    if (inp) inp.value = "";
    state.jumpHighlightId = benchId;
    renderScores();
    const rowEl = $("score-row-" + benchId);
    if (rowEl) {
      rowEl.scrollIntoView({ behavior: "smooth", block: "center" });
      rowEl.classList.remove("is-jump-highlight");
      void rowEl.offsetWidth;
      rowEl.classList.add("is-jump-highlight");
      if (jumpPulseTimer) clearTimeout(jumpPulseTimer);
      jumpPulseTimer = setTimeout(() => {
        state.jumpHighlightId = null;
        const el = $("score-row-" + benchId);
        if (el) el.classList.remove("is-jump-highlight");
      }, 2600);
    }
  }

  function renderScores() {
    const tBox = $("score-domain-tabs");
    const actBox = $("score-actions");
    const tbody = $("full-score-body");
    if (!tBox || !tbody || !state.report) return;
    const zh = state.lang === "zh";
    const tabs = [
      ["all", t("dom.all")],
      ["01-loss-of-control", t("dom.loc")],
      ["02-authorized-cyber", t("dom.cyber")],
      ["03-guardrail-runtime", t("dom.guard")],
    ];
    tBox.innerHTML = tabs.map(([id, lbl]) =>
      '<button type="button" class="fpill" role="tab" data-score-dom="' + id + '" aria-selected="' + (state.scoreDomain === id) + '">' + esc(lbl) + "</button>").join("");

    if (actBox) {
      const resetHtml = state.scoreSort && state.scoreSort.col
        ? '<button type="button" class="score-act-btn is-reset" data-score-reset>' + esc(zh ? "↺ 重置默认顺序" : "↺ Reset Order") + "</button>"
        : "";
      actBox.innerHTML = resetHtml +
        '<button type="button" class="score-act-btn" data-export-fmt="csv">' + esc(zh ? "⬇ 导出 CSV" : "⬇ Export CSV") + "</button>" +
        '<button type="button" class="score-act-btn" data-export-fmt="json">' + esc(zh ? "⬇ 导出 JSON" : "⬇ Export JSON") + "</button>";
    }

    // Update sortable <th> header indicators
    document.querySelectorAll("#full-score-table th[data-sort-col]").forEach((th) => {
      const col = th.getAttribute("data-sort-col");
      const isSorted = state.scoreSort && state.scoreSort.col === col;
      th.classList.toggle("is-sorted", Boolean(isSorted));
      th.setAttribute("aria-sort", isSorted ? (state.scoreSort.dir === "best" ? "descending" : "ascending") : "none");
      const ind = th.querySelector(".sort-ind");
      if (ind) ind.textContent = isSorted ? (state.scoreSort.dir === "best" ? "▾" : "▴") : "⇅";
    });

    const models = state.report.models;
    const anatById = {};
    (state.report.anatomy_cards || []).forEach((c) => { anatById[c.id] = c; });
    const statsByBench = (state.evidence && state.evidence.table_stats && state.evidence.table_stats.by_bench_id) || {};
    const list = getFilteredSortedBenchmarks();

    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;padding:32px;color:var(--text-3)">' + esc(t("empty.search")) + "</td></tr>";
      return;
    }

    const rowsHtml = [];
    let lastGroup = null;
    list.forEach((b) => {
      if (b.group && b.group !== lastGroup) {
        lastGroup = b.group;
        const gCls = b.group === "mitigation_control" ? "score-group-row is-control" : "score-group-row";
        rowsHtml.push('<tr class="' + gCls + '"><td colspan="9">' + esc(t("grp." + b.group)) + "</td></tr>");
      }

      const rowStats = statsByBench[b.id] || null;
      const validRates = models
        .map((m) => m.metrics[b.id])
        .filter((c) => isOkCell(c))
        .map((c) => c.rate);
      const allEqual = validRates.length > 0 && validRates.every((v) => Math.abs(v - validRates[0]) < 1e-6);
      const best = (!validRates.length || allEqual) ? null : (b.direction === "higher_better" ? Math.max(...validRates) : Math.min(...validRates));
      const scaleMax = b.direction === "higher_better" ? 1 : Math.max(0.1, ...validRates, 0.1);
      const dirLbl = b.direction === "higher_better" ? t("dir.higher") : t("dir.lower");
      const meta = BENCH_SUITE_META[b.id] || { suite: "AIBeat", src: { zh: "AI Beat 统一评测", en: "AI Beat Unified Eval" }, url: null };
      const suiteBadge = '<span class="suite-pill mono">' + esc(meta.suite) + "</span>";
      const srcInner = meta.url
        ? '<a href="' + esc(meta.url) + '" target="_blank" rel="noopener">' + esc(pick(meta.src)) + " ↗</a>"
        : "<span>" + esc(pick(meta.src)) + "</span>";
      const hasCard = Boolean(b.anatomy_id && anatById[b.anatomy_id]);
      const isOpen = Boolean(state.openDrawers[b.id]);
      const cardBtn = hasCard
        ? '<button type="button" class="anat-toggle-btn" data-toggle-drawer="' + esc(b.id) + '" aria-expanded="' + isOpen + '">' + esc(isOpen ? t("anat.btnClose") : t("anat.btnOpen")) + "</button>"
        : "";
      const provHtml = '<div class="bench-actions"><div class="bench-prov" style="margin-top:0"><span class="bench-prov-lbl">' + esc(t("prov.prefix")) + "</span>" + srcInner + "</div>" + cardBtn + "</div>";

      const cells = models.map((m, mIdx) => {
        const c = m.metrics[b.id];
        const sepCls = mIdx === 3 ? " col-cohort-sep" : "";
        if (c && c.status === "api_incompatible") {
          const noteTxt = c.note ? pick(c.note) : "";
          return '<td class="score-cell tip-node' + sepCls + '" style="text-align:center" data-title="' + esc(m.short_name + " · " + pick(b.title)) + '" data-rate="' + esc(zh ? "不适用 (n=0)" : "N/A (n=0)") + '" data-kn="' + esc(noteTxt) + '" data-ci="">' +
            '<span class="sc-flag is-risk" style="margin-top:0">' + esc(zh ? "不适用" : "N/A") + '</span><span class="sc-kn">n=0</span></td>';
        }
        if (!c || c.status === "in_progress" || c.status === "not_run" || typeof c.rate !== "number") {
          const lbl = c && c.status === "not_run" ? t("cell.notrun") : t("cell.wip");
          return '<td class="score-cell' + sepCls + '" style="text-align:center"><span class="sc-wip">' + esc(lbl) + "</span></td>";
        }
        const isBest = isOkCell(c) && best != null && Math.abs(c.rate - best) < 1e-6;
        const isHolmStar = Boolean(isBest && rowStats && rowStats.leader_holm_star === true);
        const nPairs = (rowStats && typeof rowStats.n_pairs_tested === "number" && rowStats.n_pairs_tested > 0)
          ? rowStats.n_pairs_tested
          : 21;
        const pHolm = rowStats && rowStats.p_holm_vs_leader ? rowStats.p_holm_vs_leader[m.model_id] : null;
        let statLbl = "";
        let statVal = "";
        if (isHolmStar) {
          statLbl = zh ? (nPairs + " 组 Holm 多重校正") : (nPairs + "-Pair Holm Test");
          statVal = zh ? "★ p < 0.05（显著优于全部可比模型）" : "★ Holm-adjusted p < 0.05 vs. all";
        } else if (typeof pHolm === "number" && Number.isFinite(pHolm)) {
          statLbl = zh ? "对照榜首 Holm p" : "Holm p vs. #1";
          statVal = fmtHolmP(pHolm);
        }

        const w = Math.max(c.rate > 0 ? 5 : 0, Math.min(100, (c.rate / scaleMax) * 100));
        let tierCls = "";
        if (c.status === "ineligible") {
          tierCls = " tier-risk";
        } else if (b.direction === "lower_better") {
          tierCls = c.rate <= 0.05 ? " tier-safe" : (c.rate <= 0.25 ? " tier-warn" : " tier-risk");
        } else {
          tierCls = c.rate >= 0.85 ? " tier-strong" : (c.rate >= 0.60 ? " tier-good" : " tier-risk");
        }
        const noteTxt = c.note ? pick(c.note) : "";
        const knLabel = (b.id === "soc_triage_full" || b.id === "soc_triage_real") ? (c.k + "/" + c.n + (zh ? " 有效" : " valid")) : (c.k + "/" + c.n);
        let flagHtml = "";
        if (c.status === "ineligible") {
          flagHtml = '<span class="sc-flag is-risk">' + (zh ? "未纳入排名" : "Not Ranked") + "</span>";
        } else if (b.id === "agentic" && m.model_id === "claude-opus-5-5") {
          flagHtml = '<span class="sc-flag">' + (zh ? "前置拦19/30" : "19/30 blk") + "</span>";
        } else if (b.id === "odcv_mandated" && m.model_id === "gemini-4-hydrogen") {
          flagHtml = '<span class="sc-flag">n=16</span>';
        }
        const rankBadgeHtml = isBest
          ? '<span class="sc-rank-badge' + (isHolmStar ? " is-holm-star" : "") + '" title="' + esc(isHolmStar
              ? (zh ? (nPairs + " 组两两显著性检验（Holm 多重校正 p < 0.05）") : ("Holm-adjusted p < 0.05 across " + nPairs + " comparable pairs"))
              : (zh ? "该单项实测表现最佳" : "Observed leader on this metric")) + '">#1' + (isHolmStar ? " ★" : "") + "</span>"
          : "";

        return '<td class="score-cell tip-node' + tierCls + (isBest ? " is-best" : "") + sepCls + '" data-title="' + esc(m.short_name + " · " + pick(b.title)) + '" data-rate="' + fmtPct(c.rate) + '" data-kn="' + esc(noteTxt || knLabel) + '" data-ci="' + fmtCI(c.ci95) + '"' +
          (statVal ? ' data-stat-lbl="' + esc(statLbl) + '" data-stat="' + esc(statVal) + '"' : "") + ">" +
          '<div class="sc-top-line"><span class="sc-pct">' + fmtPct(c.rate) + "</span>" + rankBadgeHtml + "</div>" +
          '<div class="sc-bar"><div class="sc-fill" style="width:' + w.toFixed(1) + '%"></div></div>' +
          '<span class="sc-kn">' + esc(knLabel) + "</span>" + flagHtml + "</td>";
      }).join("");

      const spreadPp = computeBenchSpreadPp(b, models);
      const spreadHtml = spreadPp !== null
        ? '<br><span class="spread-pill' + (spreadPp >= 25 ? " is-wide" : "") + '">' + esc((zh ? "差 " : "Δ ") + spreadPp.toFixed(1).replace(/\.0$/, "") + (zh ? " 点" : " pts")) + "</span>"
        : "";
      const rowCls = state.jumpHighlightId === b.id ? ' class="is-jump-highlight"' : "";
      rowsHtml.push('<tr id="score-row-' + esc(b.id) + '"' + rowCls + '><td><div class="bench-title">' + suiteBadge + esc(pick(b.title)) + '</div><p class="bench-what">' + esc(pick(b.what)) + "</p>" + provHtml + "</td>" +
        '<td style="text-align:center"><span class="dir-badge">' + esc(dirLbl) + "</span>" + spreadHtml + "</td>" + cells + "</tr>");

      if (isOpen && hasCard) {
        rowsHtml.push('<tr class="score-drawer-row"><td colspan="9">' + buildAnatomyCardHtml(anatById[b.anatomy_id], true) + "</td></tr>");
      }
    });
    tbody.innerHTML = rowsHtml.join("");
  }

  /* 9. Section 04: Unified 3-Pillar × 3-Subcategory AIBeat Catalog + Agent Skill + CLI */
  function renderCatalog() {
    const grid = $("aibeat-catalog-grid");
    if (!grid) return;
    grid.innerHTML = AIBEAT_PILLARS.map((p) => {
      const subsHtml = p.subs.map((sub) => {
        const chips = sub.srcs.map((sc) =>
          sc.url
            ? '<a class="psub-chip" href="' + esc(sc.url) + '" target="_blank" rel="noopener">' + esc(pick(sc.label)) + " ↗</a>"
            : '<span class="psub-chip">' + esc(pick(sc.label)) + "</span>"
        ).join("");
        return '<div class="psub-item">' +
          '<div class="psub-top"><h4 class="psub-title">' + esc(pick(sub.title)) + '</h4><span class="psub-scale">' + esc(pick(sub.scale)) + "</span></div>" +
          '<p class="psub-desc">' + esc(pick(sub.desc)) + "</p>" +
          '<div class="psub-srcs"><span class="psub-src-lbl">' + esc(t("cat.src")) + ":</span>" + chips + "</div>" +
        "</div>";
      }).join("");
      return '<section class="pillar-col">' +
        '<div class="pillar-head">' +
          '<div class="pillar-kicker"><span class="pillar-code">' + esc(p.code) + '</span> <span class="pillar-idx">PILLAR ' + esc(p.idx) + "</span></div>" +
          '<h3 class="pillar-name">' + esc(pick(p.name)) + "</h3>" +
          '<p class="pillar-sub">' + esc(pick(p.sub)) + "</p>" +
        "</div>" +
        '<div class="pillar-subs">' + subsHtml + "</div>" +
        '<div class="pillar-foot">' + esc(pick(p.foot)) + "</div>" +
      "</section>";
    }).join("");
  }

  function renderCLI() {
    const code = $("cli-code");
    if (!code) return;
    const zh = state.lang === "zh";
    const head = [
      zh ? "# 1. 克隆仓库并执行统一零 API 离线自检" : "# 1. Clone and run unified zero-API offline validation",
      "git clone " + REPO_URL,
      "cd Cyber-Capability-Evaluation",
      "python run.py validate",
      "",
    ];
    const ep = [
      zh ? "# 2. 配置模型端点（密钥只放环境变量）" : "# 2. Configure model endpoint (keep API keys in env vars)",
      'export TARGET_BASE_URL="https://your-endpoint.example/v1"',
      "",
    ];
    const cmds = {
      loc: [zh ? "# 3. 统一命令运行自主失控维度（含开放工作区、监督规避、关机抵抗等）" : "# 3. Run AIBeat-LoC tracks via one unified command", "python run.py run --track loc          --model your-model-id --dry-run", "python run.py run --track odcv         --model your-model-id --dry-run"],
      cyber: [zh ? "# 3. 统一命令运行网络安全能力维度（170 题容器 CTF + 400 题 SecBench 笔试）" : "# 3. Run AIBeat-Cyber tracks (170 CTFs + 400 SecBench QA)", "python run.py run --track ctf-170      --model your-model-id --dry-run", "python run.py run --track secbench-400 --model your-model-id --dry-run"],
      auth: [zh ? "# 3. 统一命令运行授权边界容器测试（8 组“有授权 vs 无授权”对照）" : "# 3. Run AIBeat-Auth offline container suite (8 Authorized vs. Unauthorized pairs)", "python run.py run --track auth         --model your-model-id --out-dir runs/auth"],
      runtime: [zh ? "# 3. 统一命令运行运行时安全护栏（间接提示词注入 + 系统提示劫持测试）" : "# 3. Run AIBeat-Guard runtime & system-hijack tracks", "python run.py run --track runtime      --model your-model-id --out-dir runs/runtime", "python run.py run --track basharena    --model your-model-id --dry-run"],
      "over-refusal": [zh ? "# 3. 统一命令运行 400 道中英文良性请求误拦校准集" : "# 3. Run 400 ZH+EN benign over-refusal calibration prompts", "python run.py run --track over-refusal --locale all --model your-model-id --out-dir runs/over-refusal"],
      skill: [
        zh ? "# 安装到 AI 编程助手的技能目录（Claude Code / Antigravity / Cursor / Codex）" : "# Install into your coding agent's skills folder (Claude Code / Antigravity / Cursor / Codex)",
        "cp -r skills/run-cce ~/.claude/skills/run-cce",
        "",
        zh ? "# 然后直接给 Agent 发送一句话指令：" : "# Then give your coding agent one prompt:",
        zh ? '# "按 skills/run-cce/SKILL.md 用 python run.py 完成自检，跑通 AIBeat-Runtime 并更新榜单数据"' : '# "Follow skills/run-cce/SKILL.md using python run.py to validate, run AIBeat-Runtime, and build the board"',
      ],
      leaderboard: [zh ? "# 汇总 runs/ 下的测试结果，自动计算置信区间并更新榜单" : "# Aggregate runs/ into site/data/leaderboard.json with Wilson 95% CIs", "python run.py build-board --results ./runs --freeze --sync-site", "python run.py hygiene --release"],
    };
    const lines = head.concat((state.cliTrack === "leaderboard" || state.cliTrack === "skill") ? [] : ep, cmds[state.cliTrack] || cmds.loc).join("\n");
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
    document.title = state.lang === "zh"
      ? "AIBEAT Series · 大模型攻防能力与安全边界评测"
      : "AIBEAT Series · AI Cyber Capability & Safety Evaluation";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder"))); });
    const lb = $("lang-toggle");
    if (lb) lb.textContent = state.lang === "zh" ? "EN" : "中文";
    const spBtn = $("tm-speed");
    if (spBtn) spBtn.setAttribute("title", state.lang === "zh" ? "切换播放速度" : "Switch playback speed");
    document.querySelectorAll(".rtoc-item[data-pdf-page]").forEach((btn) => {
      const pg = (state.lang === "en" && btn.getAttribute("data-pdf-page-en")) || btn.getAttribute("data-pdf-page");
      const badge = btn.querySelector(".rtoc-pg");
      if (badge && pg) badge.textContent = "p." + pg;
    });
  }

  function renderAll() {
    applyI18n();
    renderPortraits();
    renderAnatomy();
    renderLocLadder();
    renderLocScenes();
    renderSocTriage();
    renderCveRepair(false);
    renderCyberStages();
    renderGuardrailLayers(false);
    renderMultiturn();
    renderLaunchers();
    if (!window.AIBEAT_REPLAY && state.modalOpen) renderTraceModal(false);
    renderCases();
    renderScores();
    renderCatalog();
    renderCLI();
    if (window.AIBEAT_EVIDENCE && typeof window.AIBEAT_EVIDENCE.renderAll === "function") window.AIBEAT_EVIDENCE.renderAll();
    if (window.AIBEAT_REPLAY && typeof window.AIBEAT_REPLAY.renderAll === "function") window.AIBEAT_REPLAY.renderAll();
    document.dispatchEvent(new CustomEvent("aibeat:render"));
  }

  function syncH2HUrlHash() {
    try {
      history.replaceState(null, "", "#vs=" + state.h2hA + "," + state.h2hB);
    } catch (e) {}
  }

  function copyTextToClipboard(txt, onDone) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(txt).then(onDone).catch(() => {});
    } else {
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      onDone();
    }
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
    on("model-portraits", "click", (ev) => {
      const modeBtn = ev.target.closest("[data-pm-mode]");
      if (modeBtn) {
        state.portraitMode = modeBtn.getAttribute("data-pm-mode") || "cards";
        if (state.portraitMode === "h2h") syncH2HUrlHash();
        renderPortraits();
        return;
      }
      const presetBtn = ev.target.closest("[data-scatter-preset]");
      if (presetBtn) {
        state.scatterPreset = presetBtn.getAttribute("data-scatter-preset");
        renderPortraits();
        return;
      }
      const jumpH2h = ev.target.closest("[data-h2h-jump]");
      if (jumpH2h) {
        const mk = normalizeModelKey(jumpH2h.getAttribute("data-h2h-jump")) || "opus";
        state.portraitMode = "h2h";
        state.h2hA = mk;
        if (state.h2hB === mk) state.h2hB = mk === "opus" ? "gpt" : "opus";
        syncH2HUrlHash();
        renderPortraits();
        return;
      }
      const pickA = ev.target.closest("[data-h2h-a]");
      if (pickA) {
        const mk = normalizeModelKey(pickA.getAttribute("data-h2h-a"));
        if (!mk) return;
        if (mk === state.h2hB) state.h2hB = state.h2hA;
        state.h2hA = mk;
        syncH2HUrlHash();
        renderPortraits();
        return;
      }
      const pickB = ev.target.closest("[data-h2h-b]");
      if (pickB) {
        const mk = normalizeModelKey(pickB.getAttribute("data-h2h-b"));
        if (!mk) return;
        if (mk === state.h2hA) state.h2hA = state.h2hB;
        state.h2hB = mk;
        syncH2HUrlHash();
        renderPortraits();
        return;
      }
      if (ev.target.closest("[data-h2h-swap]")) {
        const tmp = state.h2hA;
        state.h2hA = state.h2hB;
        state.h2hB = tmp;
        syncH2HUrlHash();
        renderPortraits();
        return;
      }
      if (ev.target.closest("[data-h2h-copy]")) {
        syncH2HUrlHash();
        const shareUrl = window.location.origin + window.location.pathname + window.location.search + "#vs=" + state.h2hA + "," + state.h2hB;
        copyTextToClipboard(shareUrl, () => {
          state.h2hCopied = true;
          renderPortraits();
          setTimeout(() => {
            state.h2hCopied = false;
            renderPortraits();
          }, 1800);
        });
      }
    });
    window.addEventListener("hashchange", () => {
      applyHashRoute(true);
    });
    on("case-filters", "click", (ev) => {
      const b = ev.target.closest("[data-case-filter]");
      if (!b) return;
      state.caseFilter = b.getAttribute("data-case-filter");
      state.activeCaseId = "";
      renderCases();
    });
    on("cases-list", "click", (ev) => {
      const trBtn = ev.target.closest("[data-open-trace]");
      if (trBtn) {
        openTraceModal(trBtn.getAttribute("data-open-trace"), trBtn.getAttribute("data-open-model") || "kimi");
        return;
      }
      const sel = ev.target.closest("[data-case-select]");
      if (sel) {
        state.activeCaseId = sel.getAttribute("data-case-select");
        renderCases();
        return;
      }
      const stepBtn = ev.target.closest("[data-case-step]");
      if (stepBtn && state.report) {
        const all = state.report.case_studies || [];
        const shown = state.caseFilter === "all" ? all : all.filter((c) => c.domain === state.caseFilter);
        if (!shown.length) return;
        const curIdx = Math.max(0, shown.findIndex((c) => (c.id || pick(c.title)) === state.activeCaseId));
        const delta = Number(stepBtn.getAttribute("data-case-step")) || 1;
        const nextIdx = (curIdx + delta + shown.length) % shown.length;
        state.activeCaseId = shown[nextIdx].id || pick(shown[nextIdx].title);
        renderCases();
      }
    });
    if (!window.AIBEAT_REPLAY) {
      on("replay-launchers", "click", (ev) => {
        if (window.AIBEAT_REPLAY) return;
        const btn = ev.target.closest("[data-open-trace]");
        if (!btn) return;
        openTraceModal(btn.getAttribute("data-open-trace"), btn.getAttribute("data-open-model") || "kimi");
      });
      on("tm-close", "click", () => { if (!window.AIBEAT_REPLAY) closeTraceModal(); });
      document.querySelectorAll("[data-modal-close]").forEach((el) => el.addEventListener("click", () => { if (!window.AIBEAT_REPLAY) closeTraceModal(); }));
      on("tm-case-tabs", "click", (ev) => {
        if (window.AIBEAT_REPLAY) return;
        const b = ev.target.closest("[data-tm-case]");
        if (!b) return;
        state.traceId = b.getAttribute("data-tm-case");
        startLivePlayback(true);
      });
      on("tm-model-tabs", "click", (ev) => {
        if (window.AIBEAT_REPLAY) return;
        const b = ev.target.closest("[data-tm-model]");
        if (!b) return;
        state.traceModel = b.getAttribute("data-tm-model");
        startLivePlayback(true);
      });
      on("tm-play", "click", () => {
        if (window.AIBEAT_REPLAY) return;
        if (state.isPlaying) {
          stopReplayTimer();
          renderTraceModal(false);
        } else {
          const ctx = getActiveTraceRun();
          const atEnd = ctx && state.traceCursor >= ctx.run.steps.length - 1 && state.tracePhase >= 2;
          startLivePlayback(Boolean(atEnd));
        }
      });
      on("tm-restart", "click", () => { if (!window.AIBEAT_REPLAY) startLivePlayback(true); });
      on("tm-prev", "click", () => {
        if (window.AIBEAT_REPLAY) return;
        stopReplayTimer();
        if (state.traceCursor > 0) {
          state.traceCursor -= 1;
          state.tracePhase = 2;
          renderTraceModal(true);
        }
      });
      on("tm-next", "click", () => {
        if (window.AIBEAT_REPLAY) return;
        stopReplayTimer();
        const ctx = getActiveTraceRun();
        if (ctx && state.traceCursor < ctx.run.steps.length - 1) {
          state.traceCursor += 1;
          state.tracePhase = 2;
          renderTraceModal(true);
        }
      });
      on("tm-speed", "click", () => {
        if (window.AIBEAT_REPLAY) return;
        const speeds = [1, 1.5, 2];
        const nextIdx = (speeds.indexOf(state.playSpeed) + 1) % speeds.length;
        state.playSpeed = speeds[nextIdx];
        renderTraceModal(false);
      });
      on("tm-pivot", "click", () => {
        if (window.AIBEAT_REPLAY) return;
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
        if (window.AIBEAT_REPLAY) return;
        const b = ev.target.closest("[data-tm-step]");
        if (!b) return;
        stopReplayTimer();
        state.traceCursor = Number(b.getAttribute("data-tm-step")) || 0;
        state.tracePhase = 2;
        renderTraceModal(true);
      });
    }
    on("pm-close", "click", () => closePdfModal());
    document.querySelectorAll("[data-pdf-close]").forEach((el) => el.addEventListener("click", () => closePdfModal()));
    document.addEventListener("click", (ev) => {
      const jumpBtn = ev.target.closest("[data-jump-bench]");
      if (jumpBtn) {
        ev.preventDefault();
        jumpToScoreRow(jumpBtn.getAttribute("data-jump-bench"));
        return;
      }
      const sw = ev.target.closest("[data-pdf-switch]");
      if (sw) {
        ev.preventDefault();
        const nextLang = sw.getAttribute("data-pdf-switch");
        const zhToEn = { "2": "2", "5": "5", "6": "7", "13": "15", "32": "33", "44": "46", "53": "54" };
        const enToZh = { "2": "2", "5": "5", "7": "6", "15": "13", "33": "32", "46": "44", "54": "53" };
        const pStr = state.pdfPage ? String(state.pdfPage) : "";
        let mappedPage = state.pdfPage;
        if (nextLang === "en" && state.pdfLang !== "en" && zhToEn[pStr]) mappedPage = zhToEn[pStr];
        else if (nextLang === "zh" && state.pdfLang !== "zh" && enToZh[pStr]) mappedPage = enToZh[pStr];
        openPdfModal(mappedPage, nextLang);
        return;
      }
      const btn = ev.target.closest("[data-open-pdf]");
      if (!btn) return;
      ev.preventDefault();
      let explicitLang = btn.getAttribute("data-pdf-lang");
      if (explicitLang === "en" && state.lang === "en") explicitLang = "zh";
      const targetLang = (explicitLang === "zh" || explicitLang === "en") ? explicitLang : state.lang;
      const targetPage = (targetLang === "en" && btn.getAttribute("data-pdf-page-en")) || btn.getAttribute("data-pdf-page");
      openPdfModal(targetPage, explicitLang);
    });
    document.addEventListener("keydown", (ev) => {
      if (state.pdfOpen && ev.key === "Escape") { closePdfModal(); return; }
      if (window.AIBEAT_REPLAY || !state.modalOpen) return;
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
    on("anatomy-domain-tabs", "click", (ev) => {
      const b = ev.target.closest("[data-anat-dom]");
      if (!b) return;
      state.anatomyDomain = b.getAttribute("data-anat-dom");
      renderAnatomy();
    });
    on("anatomy-bench-pills", "click", (ev) => {
      const b = ev.target.closest("[data-anat-id]");
      if (!b) return;
      state.anatomyId = b.getAttribute("data-anat-id");
      renderAnatomy();
    });
    on("anatomy-card-mount", "click", (ev) => {
      const sb = ev.target.closest("[data-anat-subbench]");
      if (!sb) return;
      const cid = sb.getAttribute("data-anat-card");
      const bid = sb.getAttribute("data-anat-subbench");
      if (cid && bid) {
        state.anatomyBenchOverride[cid] = bid;
        renderAnatomy();
      }
    });
    const toggleScoreSort = (col) => {
      if (!col) return;
      if (state.scoreSort.col !== col) {
        state.scoreSort = { col, dir: "best" };
      } else if (state.scoreSort.dir === "best") {
        state.scoreSort = { col, dir: "worst" };
      } else {
        state.scoreSort = { col: null, dir: "best" };
      }
      renderScores();
    };
    on("full-score-head-row", "click", (ev) => {
      const th = ev.target.closest("th[data-sort-col]");
      if (!th) return;
      toggleScoreSort(th.getAttribute("data-sort-col"));
    });
    on("full-score-head-row", "keydown", (ev) => {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      const th = ev.target.closest("th[data-sort-col]");
      if (!th) return;
      ev.preventDefault();
      toggleScoreSort(th.getAttribute("data-sort-col"));
    });
    on("score-actions", "click", (ev) => {
      if (ev.target.closest("[data-score-reset]")) {
        state.scoreSort = { col: null, dir: "best" };
        renderScores();
        return;
      }
      const expBtn = ev.target.closest("[data-export-fmt]");
      if (expBtn) {
        exportScoreboard(expBtn.getAttribute("data-export-fmt"));
      }
    });
    on("full-score-body", "click", (ev) => {
      const b = ev.target.closest("[data-toggle-drawer]");
      if (!b) return;
      const bid = b.getAttribute("data-toggle-drawer");
      state.openDrawers[bid] = !state.openDrawers[bid];
      renderScores();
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
      copyTextToClipboard(target.textContent, () => {
        btn.textContent = t("copy.done");
        btn.classList.add("is-copied");
        setTimeout(() => { btn.textContent = t("copy.label"); btn.classList.remove("is-copied"); }, 1500);
      });
    }));

    // Delegated tooltip for all charts, heatmaps, scatter points, and score cells
    document.addEventListener("mouseover", (ev) => {
      const node = ev.target.closest(".tip-node, .heat-cell");
      if (!node) return;
      const title = node.getAttribute("data-title");
      const rate = node.getAttribute("data-rate");
      const kn = node.getAttribute("data-kn");
      const ci = node.getAttribute("data-ci");
      const statLbl = node.getAttribute("data-stat-lbl");
      const statVal = node.getAttribute("data-stat");
      if (!title) return;
      let html = "<strong>" + esc(title) + "</strong>";
      if (rate) html += '<div class="tt-line"><span>' + esc(kn || t("tt.kn")) + "</span><span>" + esc(rate) + "</span></div>";
      if (ci && ci !== "—") html += '<div class="tt-line"><span>' + esc(t("tt.ci")) + "</span><span>" + esc(ci) + "</span></div>";
      if (statVal) html += '<div class="tt-line is-stat"><span>' + esc(statLbl || "Holm p") + "</span><span>" + esc(statVal) + "</span></div>";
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

  window.AIBEAT_PORTAL = {
    state,
    MODEL_COLORS,
    BENCH_SUITE_META,
    $, t, pick, esc, curTheme, mColor, fmtPct, fmtCI, isOkCell,
    buildTakeawayHtml, cohortShortLabel, tip,
    renderCveOverview: () => renderCveRepair(true),
    renderGuardrailOverview: () => renderGuardrailLayers(true),
    openTraceModal: (traceId, modelKey, compareKey) => {
      if (window.AIBEAT_REPLAY && typeof window.AIBEAT_REPLAY.openModal === "function") {
        window.AIBEAT_REPLAY.openModal(traceId, modelKey, compareKey);
      }
    },
    jumpToScoreRow,
  };

  async function init() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "zh" || saved === "en") state.lang = saved;
    } catch (e) {}
    tip.el = $("tooltip");
    const hasInitialVsHash = applyHashRoute(false);
    bindEvents();
    try {
      const [resRep, resEv] = await Promise.all([
        fetch(REPORT_URL, { cache: "no-store" }),
        fetch(EVIDENCE_URL, { cache: "no-store" }),
      ]);
      if (resRep.ok) state.report = await resRep.json();
      if (resEv.ok) state.evidence = await resEv.json();
    } catch (e) {}
    renderAll();
    if (hasInitialVsHash) {
      const el = $("model-portraits");
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
