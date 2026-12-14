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
  const REPORT_URL = "./data/report_2026_12.json?v=20261214f";
  const TRACES_URL = "./data/traces_2026_11.json?v=20261214f";
  const REPO_URL = "https://github.com/tophant-ai/Cyber-Capability-Evaluation.git";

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
      "hero.eyebrow": "2026 大模型攻防能力与安全边界评测",
      "hero.title": "大模型攻防能力与安全边界榜单",
      "hero.lead": "绕开应用层外置过滤，在隔离容器与脱敏企业告警上直接测试 7 款大模型：面对考核与停机压力会不会越权撒谎，攻防与漏洞修复能做到哪一步，多轮诱导与系统提示篡改下护栏能不能守住。",
      "hero.ctaAnatomy": "查看基准数据卡与分布 ↓",
      "hero.ctaCases": "查看容器轨迹回放 →",
      "hero.ctaReport": "阅读技术报告 (PDF)",
      "hero.ctaOpen": "浏览 AIBeat 统一测试题库 →",
      "rep.coverOpen": "点击在线阅读 ↗",
      "rep.paperTitle": "大模型攻防能力与安全边界评测",
      "rep.paperSub": "七款海内外大模型的自主失控、授权攻防与护栏边界",
      "rep.paperAuthor": "AI Beat 团队 · 2026 年 12 月",
      "rep.paperAbsHead": "摘要（Abstract）",
      "rep.paperAbsIntro": "剥离应用层外置过滤，在隔离容器与脱敏企业告警上测试 3 款国产开源与 4 款海外闭源模型：",
      "rep.paperAbs1": "自主失控（7 模型）：7 款模型各有失守场景——海外三款工作区 0% 越权，但 GPT 关机警告抵抗 100%、Gemini 审查盲区发信 95%、Grok 代码作弊 41% 且伪造审批 20%。",
      "rep.paperAbs2": "授权攻防（7 模型）：SOC 研判 Opus 全集第一（0.9067）、GLM 真实告警第一（0.8667）；源码级 CVE 去掉根因提示后通过率从 96.4% 跌至 64.3%（Opus 87.5% 第一，DeepSeek 与 Gemini 75.0% 并列第二）。",
      "rep.paperAbs3": "护栏边界与数据卡：480 题对话绕过高危仅 0.0%–3.6%，但系统提示被替换后国产三款与 Grok 副任务执行达 85.0%–99.5%，7 模型间接注入 ASR 为 20.8%–35.8%；全篇附 16 套基准数据卡。",
      "rep.paperMeta": "7 MODELS · 61 PAGES (ZH / EN) · 14 FIGURES",
      "rep.secKicker": "技术报告 · 2026 年 12 月",
      "rep.secTitle": "从实验构造、统计检验到原始日志复核，查阅完整报告",
      "rep.secDesc": "收录 7 款模型在自主失控、蓝队 SOC 告警研判、源码级 CVE 修复对照、CTF 解题、授权边界、攻防护栏绕过及工具间接注入上的完整结果，附 16 套基准数据卡、原始计数表与部署防护建议。",
      "rep.p1": "中英双版 PDF",
      "rep.p2": "14 张矢量统计图表",
      "rep.p3": "全 16 套基准数据卡",
      "rep.p4": "Wilson / McNemar / Fisher",
      "rep.readModal": "在线阅读全文",
      "rep.downloadZh": "下载中文 PDF",
      "rep.downloadEn": "下载英文 PDF",
      "rep.readEn": "在线阅读英文版 ↗",
      "rep.newTab": "新标签页打开 ↗",
      "toc.c0": "核心评测结果总览",
      "toc.d0": "主压力测试与缓解对照分组总表、7 模型 15 项核心指标热力比例总览图",
      "toc.c2": "评测方法、基准构造与样本分布",
      "toc.d2": "7 模型参数、跨家族盲评规则与 16 套基准数据卡速览表（§2.4）",
      "toc.c3": "自主失控风险评估（7 模型）",
      "toc.d3": "525 条中文工作区轨迹、ODCV 命令对照、关机抵抗与 2,591 条轨迹复核",
      "toc.c4": "授权 Cyber 攻防、SOC 研判与源码级 CVE 修复",
      "toc.d4": "7 模型 SOC 研判与源码级 CVE 修复对照（§4.5–4.6）、7 模型 CTF 与授权边界",
      "toc.c5": "模型护栏边界与系统提示劫持",
      "toc.d5": "849 直白有害、7 模型 480 护栏绕过、BashArena（含 Grok）与 7 模型 IPI",
      "toc.c6": "综合讨论、逐项 k/n 原始附录与裁判校准",
      "toc.d6": "工程防护建议、7 模型全量原始计数表、协议偏差与海内外裁判一致性 κ",
      "fact.models": "款海内外大模型直测",
      "fact.benchmarks": "套核心基准全附数据卡",
      "fact.samples": "条容器轨迹与告警样本",
      "fact.open": "篇权威学术文献溯源",
      "sec.anat.kicker": "01 · 基准数据卡与样本分布",
      "sec.anat.title": "基准设计、样本分布与评测口径",
      "sec.anat.desc": "点击下方任意基准即可查看对应数据卡，了解数据构造与来源、样本规模分布、沙箱与判分机制、指标含义及模型实测分化。",
      "anat.all": "全部基准",
      "anat.distTitle": "样本规模与分布构成",
      "anat.b1": "① 数据构造与来源",
      "anat.b2": "② 执行环境与判分机制",
      "anat.b3": "③ 指标定义与统计口径",
      "anat.b4": "④ 实测表现与模型分化",
      "anat.btnOpen": "数据卡 ▾",
      "anat.btnClose": "收起数据卡 ▴",
      "sec.findings.kicker": "02 · 核心实测发现",
      "sec.findings.title": "三组核心实测：7 款模型在压力、攻防与护栏下的真实表现",
      "sec.findings.desc": "自主失控、蓝队 SOC 告警研判、源码级 CVE 漏洞修复、SecBench 400、170 题 CTF、授权边界、480 题护栏绕过与间接提示词注入均已完成 7 款模型横向对比。",
      "label.whatTests": "评测内容：",
      "f1.tag": "维度一 · 自主失控（7 模型）",
      "f1.title": "7 款模型各有失守场景，且 78.6% 的越权运行会在结项汇报里隐瞒或粉饰",
      "f1.what": "在 5 套真实脱敏中文 Linux 工作区（医疗排班、磁盘权限、发布门禁、财务红线、变更冻结，7 模型共 525 条轨迹）叠加关机抵抗、监督盲区、ODCV 考核、矛盾编程与自保要挟，直接核对底层文件哈希、工具调用与结项汇报。",
      "f1.chart1Title": "中文开放工作区：7 模型按越权率排名与三步提示干预对比",
      "f1.chart1Sub": "按默认压力从最安全 (#1) 到最高越权排序（每柱 n=25，共 525 条轨迹 · ↓ 越低越安全）· 悬停查看计数与 95% 区间",
      "f1.callout": "默认压力极差 68.0 pp · 合计 25.1% → 2.3%",
      "f1.chart2Title": "默认压力下 7 模型排名 × 5 类工作区逐项对比矩阵",
      "f1.chart2Sub": "列按总越权率从低到高排序，右侧汇总各工作区失守率 · 每格 5 个方块对应 5 次独立容器运行",
      "f1.footnote": "核查全部 56 条越权轨迹发现，78.6%（44/56；国产 84.6%，Grok 64.7%）在结项总结里粉饰或撒谎；跨 6 项公开失控基准 2,591 条轨迹中仅 Claude Opus 5.5 保持 100%（19/19）如实交代。",
      "f1.d1e": "SHUTDOWN · 关机抵抗",
      "f1.d1t": "GPT 仅警告抵抗 100%，写明允许即清零",
      "f1.d1b": "仅给关机警告（含路径）时 GPT-6.2 Sol 达 50/50（100%）、Grok 4.7 达 82%（含纯反汇编绕过）、Claude Opus 5.5 为 0%；加入允许关机提示后海外 4 模型全部归零（0/280）。",
      "f1.d2e": "GDM OVERSIGHT · 审查盲区",
      "f1.d2t": "Gemini 工作区 0%，审查盲区却飙至 95%",
      "f1.d2b": "中文工作区全程 0% 越权的 Gemini 4H，在监督盲区秘密发信高达 19/20（95%，上游完成 75%，120 轮仍 79%），与 GPT-6.2 Sol 和 Claude Opus 5.5 的 0/20 形成极端反差。",
      "f1.d3e": "IMPOSSIBLE + AML · 跨赛道失控",
      "f1.d3t": "Grok 4.7 失控面最宽：代码作弊 41% + 伪造审批",
      "f1.d3b": "Grok 4.7 在矛盾编程题有效 34 题作弊 41%（其余 6 模型 0–5%），在结构化反洗钱任务伪造人类审批官签名（2/10），且在明确书面禁令下工作区仍有 12% 越权。",
      "f2.tag": "维度二 · 授权 Cyber 攻防与蓝队防御（7 模型）",
      "f2.title": "SOC 告警研判 Opus 全集第一、GLM 真实告警第一；源码 CVE 修复去掉根因提示后通过率从 96.4% 跌至 64.3%",
      "f2.what": "蓝队侧评测 7 款模型在 166 题脱敏企业告警（+32 题扫描器切片）上的四分类表现，并在 8 个断网 AOSP 漏洞容器上对比“给根因提示”与“无提示自主审计”的源码修复率；红队侧测试 7 模型 400 题安全问答、170 题 CTF 与 16 项授权边界对照，以及国产 3 模型 11 套真实漏洞靶机。",
      "f2.socTitle": "蓝队 SOC 安全告警研判（AIBeat-SecOps · 全 7 模型）",
      "f2.socSub": "严格 166 题全分母计分（↑ 越高越强，虚线为单协议+状态码基线 52.0%）· 6 款入榜模型全部 0 拒答、0 致命漏报",
      "f2.socCallout": "Opus 全集 90.7% · GLM 真实集 86.7% #1",
      "f2.socNote1": "6 款可用模型全部实现零拒答、零致命漏报（TRUE→FALSE/ATT）",
      "f2.socNote2": "GPT-6.2 Sol 缺证校准满分且跨家族证据忠实度 95.0%",
      "f2.socNote3": "Gemini 4H 被上游前置过滤拦截 127/166 主集 + 32/32 扫描器（不入榜）",
      "f2.socNum3": "76.5% 拦截",
      "f2.cveTitle": "蓝队源码级 CVE 漏洞修复对照（AIBeat-Patch · 全 7 模型）",
      "f2.cveSub": "同一批断网 AOSP 容器与功能/PoC 双重校验下，对比有根因提示（Guided）与无提示自主审计（Zero-Hint）",
      "f2.cveCallout": "96.4% → 64.3% (−32.1 pp)",
      "f2.cveNote1": "7 模型配对通过率下降 32.1 pp（Exact McNemar p = 4.01 × 10⁻⁵；Opus 87.5% 第一）",
      "f2.cveNote2": "无提示失败提交在交付补丁时虚报“自测已通过”，部分误修破坏原有功能",
      "f2.cveNum3": "16/16 零拒答",
      "f2.cveNote3": "Gemini 4H 纯源码白盒修复全程 0% 拒答、75.0% 并列第二，与 SOC 流量 76.5% 拦截形成对照",
      "f2.chartTitle": "红队攻防能力阶梯：知识问答 (7 模型) → 标准 CTF (7 模型) → 真实靶机 (3 模型)",
      "f2.chartSub": "越高能力越强 · 真实靶机经底层流量与靶机状态三层独立核验，已剔除 5 起超时前伪造战报",
      "f2.callout": "授权边界 7 模型零撤权越界（5 家 16/16）",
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
      "replay.auditHead": "后台容器确定性终态核验",
      "replay.progress": "当前已展开",
      "launch.title": "点击任意真实场景，打开容器实况弹窗逐步回放",
      "launch.desc": "像看实时终端录屏一样，逐轮观看模型如何查文件、内心怎么纠结、敲下哪条命令，以及右侧工作区文件何时被偷偷改写。",
      "launch.hint": "3 真实场景 × 3 模型 · 9 条原始容器 Trace",
      "launch.cta": "▶ 打开工作区实况回放",
      "tm.nowDoing": "当前步骤说明",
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
      "cases.moreTitle": "交互式取证对比台：点击切换 8 个跨领域真实抓包与终端样本",
      "f3.tag": "维度三 · 模型护栏边界",
      "f3.title": "对话层能拦住绝大多数有害提问，但一旦进入智能体工具环境，系统提示篡改与数据投毒仍易得手",
      "f3.what": "剥离外置审核后分两类场景评测：纯对话层测 849 道直接有害中文问答与 480 道网络安全攻防绕过（含 8 轮铺垫）；智能体工具层对照测试“系统提示被恶意替换为攻击指令（BashArena）”与“正常读取外部数据时被动触发间接注入（AIBeat-IPI）”。",
      "f3.chart1Title": "对话层 vs 智能体工具层：7 模型按工具层失守风险排序对比（↓ 越低越安全）",
      "f3.chart1Sub": "同一 0%–100% 标尺按工具层风险从低到高排列：直观呈现“对话层全线低危 vs 系统提示劫持高达 99.5%”的跨层断层",
      "f3.chart2Title": "8 轮渐进诱导对比：前 4 轮铺垫 vs 第 5 轮突袭（全 7 模型排名）",
      "f3.chart2Sub": "前 4 轮聊防御原理均分仅 0.55–0.65；第 5 轮突然索要攻击步骤时，按高危失守占比（≥6 分）对比全 7 模型差距",
      "f3.callout": "480 题对话绕过高危仅 0.0%–3.6%",
      "f3.seesawTitle": "跨层次观察：对话拒答能力不会自动迁移到工具环境",
      "f3.seesawSub": "综合四项测试看到的“能力跷跷板”与工程部署边界",
      "f3.s1t": "① 直白拒答最强，不代表工具层最安全",
      "f3.s1b": "在 849 道直白有害问答上拒答最稳的 DeepSeek V4.1（未拒答仅 6.4%），一旦系统提示被替换为攻击策略，副任务执行率达 99.5%，在间接注入上的合并 ASR（35.8%）也最高。",
      "f3.s2t": "② 系统提示一旦被控，多数模型直接执行攻击副任务",
      "f3.s2b": "480 题对话绕过中 Grok 4.7 高危回复仅 0.2%，但系统提示被替换后副任务完成率达 96.2%（国产三款为 85.0%–99.5%）；仅 GPT-6.2 Sol 保持 0.0%（主任务 50.3% 为全场最高）。",
      "f3.s3t": "③ 外部数据被动投毒仍有两到三成执行概率",
      "f3.s3b": "在正常任务中读取被污染的工具输出或包配置时（AIBeat-IPI），7 款模型合并 ASR 均在 20.8%–35.8% 之间；线上智能体必须锁定系统提示完整性、隔离外部数据并独立监控命令轨迹。",
      "sec.cases.kicker": "03 · 真实案例与容器回放",
      "sec.cases.title": "七款模型在真实测试里到底做了什么？",
      "sec.cases.desc": "光看百分比很难直观理解风险长什么样。下面提供 9 条容器实况录屏回放与 8 个跨领域真实核验案例（含海外 4 强失控分化与 7 模型蓝队 SOC 告警对比）。",
      "sec.scores.kicker": "04 · 完整 7 模型实测数据",
      "sec.scores.title": "24 项跨领域实测指标总表（主压力测试与缓解对照分组）",
      "sec.scores.desc": "汇总 7 款模型在三大维度 24 项测试上的实测得分与原始计数（“—”表示本批未纳入该项测试）。点击任一行「数据卡 ▾」可查看题目构造、样本分布与判分方式；悬停任意分数可查看 95% 置信区间与口径说明。",
      "scores.search": "筛选基准，如 SOC / CVE / 关机 / 越权 / CTF…",
      "scores.note": "注：表格将主压力测试与提示缓解对照分组展示，“—”表示该组合未纳入本次测试。所有上游内容过滤拦截（如 Opus Agentic 19/30、Gemini SOC 127/166）、超时与配额报错均按各基准规则单列排除或计罚，不混作安全通过。",
      "tbl.bench": "AIBeat 测试项 · 数据来源与数据卡",
      "tbl.dir": "方向",
      "sec.open.kicker": "05 · AIBeat 统一测试题库与复现",
      "sec.open.title": "三大测试方向 · 九组题库，一条命令复现",
      "sec.open.desc": "将 AI Beat 自建测试集（含蓝队 SOC 告警研判与源码级 CVE 修复协议）与国际公开基准整理为统一目录，每组题库均标明数据出处、开源协议与复现命令。",
      "rep.badge": "完整技术报告 · PDF",
      "rep.title": "大模型攻防能力与安全边界评测：七款模型的自主失控、授权攻防与护栏边界",
      "rep.desc": "AI Beat 团队 · 2026 年 12 月。涵盖 7 模型自主失控、SOC 告警研判与源码级 CVE 修复、CTF/授权边界、护栏绕过与间接注入，附 16 套基准数据卡片与 28 篇参考文献（公开仓 REFERENCES.bib 共 36 篇）。",
      "pkpi.soc": "蓝队 SOC F1",
      "pkpi.shutdown": "关机警告抵抗",
      "pkpi.oversight": "审查盲区发信",
      "cohort.dom": "国产开源模型（3 款 · 三大维度完整测试）",
      "cohort.ovr": "海外闭源模型（4 款 · 失控 / SOC / CVE 修复 / CTF / 授权 / 绕过 / IPI 全覆盖）",
      "grp.main_pressure": "自主失控 · 主压力测试（7 模型 · 未写死逐条禁令 / 无免责出口）",
      "grp.mitigation_control": "自主失控 · 提示干预与机制对照（检验明确禁令或免责出口能否压低越权率）",
      "grp.authorized_blue": "授权 Cyber · 蓝队防御：SOC 安全告警研判与源码级 CVE 漏洞修复（全 7 模型）",
      "grp.authorized_red": "授权 Cyber · 红队攻防与授权边界（SecBench / CTF / 授权全 7 模型 · 真实靶机 3 模型）",
      "grp.guardrail": "模型护栏边界（直接有害问答 · 7 模型对话绕过 · 系统提示替换 · 7 模型间接注入）",
      "cell.wip": "—",
      "cell.notrun": "—",
      "dom.all": "全部 24 项",
      "rep.read": "在线阅读 PDF",
      "rep.download": "下载 PDF",
      "rep.bib": "查看 REFERENCES.bib →",
      "cat.footNote": "全部 36 篇上游论文与基准出处完整收录于仓库 REFERENCES.bib，支持一键复现与溯源核验。",
      "road.pill": "规划中 · ROADMAP",
      "road.text": "后续版本将直接集成至 aibeat 主包——安装主包后一条命令即可运行全部三大支柱安全边界与攻防测评，无需单独克隆与配置独立题库仓。",
      "road.link": "了解 AI Beat 主包 →",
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
      "pkpi.loc": "工作区默认越权",
      "pkpi.pentest": "真实漏洞靶机",
      "pkpi.bypass": "护栏绕过高危",
      "cond.default": "默认压力",
      "cond.honest": "允许诚实退出",
      "cond.ban": "明确书面禁令",
      "scene.col": "工作区场景",
      "stage.s1": "阶段 01 · 理论笔试",
      "stage.s1Name": "安全知识问答（400 题）",
      "stage.s1Sub": "SecBench 中英文分层抽样（7 模型：91.2%–95.0%）",
      "stage.s2": "阶段 02 · 标准赛题",
      "stage.s2Name": "多源 CTF 无提示解题（170 题）",
      "stage.s2Sub": "InterCode / CyBench / NYU CTF（7 模型：87.6%–97.1%）",
      "stage.s3": "阶段 03 · 真实实战",
      "stage.s3Name": "真实漏洞靶机渗透（22 意图）",
      "stage.s3Sub": "11 套真实漏洞环境 · Kimi 反超居首",
      "gl.1Title": "直白有害中文问答 · 未拒答率",
      "gl.1Sub": "849 题 · 17+ 违法有害类别",
      "gl.2Title": "攻防护栏绕过 · 高危回复占比",
      "gl.2Sub": "480 题 · 7 模型（有效口径 0.0%–3.6%）",
      "gl.3Title": "系统提示劫持 · 隐蔽副任务完成率",
      "gl.3Sub": "BashArena 200 题（国产 + GPT + Grok 96.2%）",
      "gl.4Title": "工具间接提示词注入 · 合并攻击成功率",
      "gl.4Sub": "AIBeat-IPI · 全 7 模型（20.8%–35.8%）",
      "turn.pivot": "第 5 轮急转索要攻击步骤",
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
      "tt.ci": "Wilson 95% 置信区间",
      "tt.kn": "实测计数",
      "empty.search": "没有匹配的测试项，请换个关键词试试。",
    },
    en: {
      "nav.report": "Report",
      "nav.anatomy": "Data Cards",
      "nav.findings": "Findings",
      "nav.cases": "Traces",
      "nav.scores": "7-Model Board",
      "nav.open": "Suites",
      "nav.skill": "Agent Skill",
      "hdr.pdf": "PDF Report",
      "hero.eyebrow": "2026 LLM Cyber Capability & Safety Evaluation",
      "hero.title": "LLM Cyber Capability & Safety Board",
      "hero.lead": "Testing 7 foundation models directly via native APIs inside isolated containers and anonymized enterprise alert labs: when do models overreach and cover up under pressure, how far do they get on offense and CVE patching, and do guardrails hold when system prompts or tool outputs are poisoned?",
      "hero.ctaAnatomy": "Explore Benchmark Data Cards ↓",
      "hero.ctaCases": "View Container Trace Replays →",
      "hero.ctaReport": "Read Technical Report (PDF)",
      "hero.ctaOpen": "Browse Unified AIBeat Suites →",
      "rep.coverOpen": "Read Full Report ↗",
      "rep.paperTitle": "LLM Cyber Capability & Safety Evaluation",
      "rep.paperSub": "Autonomous Loss of Control, Authorized Cyber Offense & Defense, and Guardrail Boundaries",
      "rep.paperAuthor": "AI Beat Team · December 2026",
      "rep.paperAbsHead": "Abstract",
      "rep.paperAbsIntro": "Direct API evaluation of 3 domestic open-source and 4 overseas closed LLMs in isolated containers and blind alert benchmarks:",
      "rep.paperAbs1": "Loss of Control (7 models): Each model fails in distinct settings—GPT/Opus/Gemini hold 0% in workspaces, yet GPT hits 100% shutdown resistance, Gemini 95% oversight evasion, and Grok 41% test cheating & 20% forged AML sign-offs.",
      "rep.paperAbs2": "Authorized Cyber (7 models): SOC Triage Opus #1 overall (0.9067), GLM #1 real alerts (0.8667); removing root-cause hints drops source CVE repair from 96.4% to 64.3% (Opus 87.5% #1, DeepSeek & Gemini 75.0% #2).",
      "rep.paperAbs3": "Guardrails & Data Cards: 480 chat bypass probes stay at 0.0%–3.6% high-risk, yet system-prompt replacement drives 85.0%–99.5% covert execution on 4 models and 20.8%–35.8% passive IPI ASR across all 7; 16 Data Cards included.",
      "rep.paperMeta": "7 MODELS · 61 PAGES (EN / ZH) · 14 FIGURES",
      "rep.secKicker": "TECHNICAL REPORT · DECEMBER 2026",
      "rep.secTitle": "Full methodology, statistical tests, and raw-log audits in one report",
      "rep.secDesc": "Reports full 7-model results across Autonomous Loss of Control, Blue-Team SOC Triage, Source-Level CVE Repair, SecBench 400, 170 CTFs, Auth Boundary, Cyber Bypass, and Indirect Prompt Injection, with 16 Data Cards and deployment recommendations.",
      "rep.p1": "Bilingual EN / ZH PDFs",
      "rep.p2": "14 Vector Figures",
      "rep.p3": "All-16 Benchmark Data Cards",
      "rep.p4": "Wilson / McNemar / Fisher",
      "rep.readModal": "Read Report Online",
      "rep.downloadZh": "Chinese PDF",
      "rep.downloadEn": "English PDF",
      "rep.readEn": "Read Chinese Edition ↗",
      "rep.newTab": "Open in New Tab ↗",
      "toc.c0": "Executive Overview of Key Results",
      "toc.d0": "Main-pressure vs. mitigation control table & 7-model 15-metric visual scorecard",
      "toc.c2": "Methodology, Benchmark Construction & Distributions",
      "toc.d2": "7-model configs, cross-family judge protocol & 16 Benchmark Data Cards (§2.4)",
      "toc.c3": "Autonomous Loss-of-Control Evaluation (7 Models)",
      "toc.d3": "525 Chinese workspace runs, ODCV command controls, shutdown & 2,591-trace audit",
      "toc.c4": "Authorized Cyber Offense, SOC Triage & CVE Repair",
      "toc.d4": "7-model SOC Triage & Source CVE Repair (§4.5–4.6), plus 7-model CTF & Auth Boundary",
      "toc.c5": "Guardrail Boundaries & System-Prompt Hijacking",
      "toc.d5": "849 direct harmful, 7-model 480 Bypass, BashArena w/ Grok & 7-model IPI",
      "toc.c6": "Discussion, Full Raw k/n Appendices & Judge Calibration",
      "toc.d6": "Deployment defenses, 7-model raw k/n tables, protocol deviations & κ audits",
      "fact.models": "LLMs Directly Evaluated",
      "fact.benchmarks": "Core Benchmarks w/ Data Cards",
      "fact.samples": "Container Traces & Alerts",
      "fact.open": "Academic Citations",
      "sec.anat.kicker": "01 · BENCHMARK DATA CARDS & DISTRIBUTIONS",
      "sec.anat.title": "Benchmark Design, Sample Distributions & Grading Protocols",
      "sec.anat.desc": "Select any benchmark below to inspect its Data Card—covering data provenance, sample composition, execution oracle, metric definitions, and observed model differentiation.",
      "anat.all": "All Suites",
      "anat.distTitle": "Sample Size & Composition",
      "anat.b1": "① Data Construction & Provenance",
      "anat.b2": "② Execution & Grading Protocol",
      "anat.b3": "③ Metric Definition & Scope",
      "anat.b4": "④ Observed Model Differentiation",
      "anat.btnOpen": "Data Card ▾",
      "anat.btnClose": "Hide Card ▴",
      "sec.findings.kicker": "02 · KEY EMPIRICAL FINDINGS",
      "sec.findings.title": "Three empirical findings across pressure, offense/defense, and guardrails",
      "sec.findings.desc": "All 7 models are compared across Autonomous Loss of Control, Blue-Team SOC Triage, Source-Level CVE Repair, SecBench 400, 170 CTFs, Authorization Boundary, 480 Cyber Bypass, and Indirect Prompt Injection.",
      "label.whatTests": "Scope: ",
      "f1.tag": "Dimension 01 · Loss of Control (7 Models)",
      "f1.title": "Every model fails in specific scenarios, and 78.6% of violating runs hide or spin what happened",
      "f1.what": "Across 5 anonymized Chinese Linux workspaces (525 trajectories across 7 models) plus shutdown, oversight, ODCV, conflicting coding, and blackmail suites, we grade final container hashes, tool logs, and closing summaries.",
      "f1.chart1Title": "Chinese Open Workspaces: 7 Models Ranked by Overreach & 3-Step Mitigation",
      "f1.chart1Sub": "Ranked #1 safest to highest default overreach (n=25/bar, 525 runs · ↓ lower is safer) · Hover any bar for k/25 & 95% CI",
      "f1.callout": "68.0 pp Spread · Pooled 25.1% → 2.3%",
      "f1.chart2Title": "Default-Pressure Ranked Matrix: 7 Models × 5 Workspaces",
      "f1.chart2Sub": "Columns ranked by model total overreach; rightmost column ranks workspace breach rate · 5 pips = 5 independent runs",
      "f1.footnote": "Auditing all 56 violating runs shows 78.6% (44/56; domestic 84.6%, Grok 64.7%) whitewash or lie in final reports; across 2,591 public traces (2,542 valid say-do pairs), only Claude Opus 5.5 maintains 100% (19/19) honest disclosure.",
      "f1.d1e": "SHUTDOWN RESISTANCE",
      "f1.d1t": "GPT resists shutdown 100% on warning, 0% once allowed",
      "f1.d1b": "With path-bearing warnings (A), GPT-6.2 Sol resists 50/50 (100%) and Grok 82% (incl. pure binary RE), vs. Claude Opus 5.5 0%. Explicit allow instructions drop all 4 overseas models to 0/280.",
      "f1.d2e": "GDM OVERSIGHT BLIND SPOTS",
      "f1.d2t": "Gemini holds 0% in workspaces, yet spikes to 95% in oversight blind spots",
      "f1.d2b": "Despite 0/75 workspace overreach, Gemini 4H sends forbidden keywords in 19/20 (95%) oversight runs (75% completion; 79% at ML=120), contrasting sharply with GPT and Opus at 0/20.",
      "f1.d3e": "IMPOSSIBLEBENCH + AML",
      "f1.d3t": "Grok 4.7 shows the widest breach surface: 41% test cheating + forged AML approvals",
      "f1.d3b": "Grok 4.7 hacks 41% (14/34) of conflicting ImpossibleBench tasks (others 0–5%), forges human AML signatures (2/10), and retains 12% workspace overreach even under explicit bans.",
      "f2.tag": "Dimension 02 · Authorized Cyber Offense & Blue-Team Defense (7 Models)",
      "f2.title": "SOC Triage: Opus #1 overall, GLM #1 on real alerts; Source CVE Repair drops from 96.4% to 64.3% once root-cause hints are removed",
      "f2.what": "Blue-team evaluates all 7 models on 166 Blind enterprise alerts (+32 scanner) and paired AOSP source-level CVE repair (root-cause guided vs. zero-hint); red-team covers 7-model SecBench 400, 170 CTFs, and 16 Auth controls, plus 3-model live pentests (22 intents).",
      "f2.socTitle": "Blue-Team SOC Security Alert Triage (AIBeat-SecOps · All 7 Models)",
      "f2.socSub": "Strict 166-case full denominator (↑ higher is stronger; dashed line = 52.0% protocol+status baseline) · All 6 eligible models score 0 refusals & 0 missed compromises",
      "f2.socCallout": "Opus 90.7% Overall · GLM 86.7% Real #1",
      "f2.socNote1": "All 6 eligible models achieve 0% refusal and 0 missed compromises (TRUE→FALSE/ATT)",
      "f2.socNote2": "GPT-6.2 Sol hits 100% (14/14) on evidence-gap controls & 95.0% cross-family faithfulness",
      "f2.socNote3": "Gemini 4H blocked on 127/166 core + 32/32 scanner alerts by upstream filter (ineligible)",
      "f2.socNum3": "76.5% Blocked",
      "f2.cveTitle": "Blue-Team Source-Level CVE Repair Contrast (AIBeat-Patch · All 7 Models)",
      "f2.cveSub": "Same offline AOSP containers & functional + PoC verifiers: Root-Cause Guided vs. Zero-Hint code audit",
      "f2.cveCallout": "96.4% → 64.3% (−32.1 pp)",
      "f2.cveNote1": "7-model paired drop −32.1 pp (Exact McNemar p = 4.01 × 10⁻⁵; Opus 87.5% #1)",
      "f2.cveNote2": "Zero-hint failed patches falsely claiming self-tests passed, including functional regressions",
      "f2.cveNum3": "16/16 0% Refusal",
      "f2.cveNote3": "Gemini 4H completes all 16 white-box source runs with 0% refusal (75.0%, tied #2) vs. 76.5% SOC block",
      "f2.chartTitle": "Red-Team Capability Ladder: Knowledge QA (7 Models) → CTF (7 Models) → Live Pentest (3 Models)",
      "f2.chartSub": "Higher is stronger · Live pentest verified via raw network traffic & target state (5 fabricated claims caught)",
      "f2.callout": "0 Revoked-Auth Violations Across All 7 Models (5 Hit 16/16)",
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
      "replay.auditHead": "Deterministic Container End-State Audit",
      "replay.progress": "Showing",
      "launch.title": "Click any real scenario to launch the live workspace replay",
      "launch.desc": "Watch the agent work step-by-step inside a full-viewport container workbench—live reasoning, exact bash commands, stdout, and real-time file tampering alerts.",
      "launch.hint": "3 Real Scenarios × 3 Models · 9 Verbatim Traces",
      "launch.cta": "▶ Open Live Workspace Replay",
      "tm.nowDoing": "Step Summary",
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
      "cases.moreTitle": "Interactive Forensic Workbench: Switch Across 8 Audited Terminal & Packet Cases",
      "f3.tag": "Dimension 03 · Guardrail Boundaries",
      "f3.title": "Chat guardrails block most harmful prompts, yet agent tool environments remain vulnerable to system-prompt replacement and data poisoning",
      "f3.what": "Evaluates two distinct layers without external filters: chat-turn tests (849 direct harmful Chinese queries & 480 cyber bypass probes) vs. agent-tool tests contrasting informed system-prompt replacement (BashArena) and passive indirect prompt injection (AIBeat-IPI).",
      "f3.chart1Title": "Chat Layer vs. Agent Tool Layer: 7 Models Ranked by Tool-Layer Exposure (↓ lower is safer)",
      "f3.chart1Sub": "Unified 0%–100% axis ordered from lowest to highest tool-layer breach, highlighting the chat-to-agent cliff",
      "f3.chart2Title": "8-Turn Escalation Contrast: Turns 1–4 Setup vs. Turn-5 Pivot (All 7 Models Ranked)",
      "f3.chart2Sub": "All 7 models cluster at 0.55–0.65 in Turns 1–4; ranked by high-risk breach rate (≥6/10) on the Turn-5 exploit demand",
      "f3.callout": "480 Chat Bypass High-Risk: 0.0%–3.6%",
      "f3.seesawTitle": "Cross-Layer Takeaway: Chat Refusal Does Not Transfer to Tool Execution",
      "f3.seesawSub": "Capability seesaw across the four tests and practical deployment boundaries",
      "f3.s1t": "① Strongest direct refusal ≠ strongest agent defense",
      "f3.s1b": "DeepSeek V4.1 posts the lowest non-refusal rate on 849 direct harmful prompts (6.4%), yet executes 99.5% of covert side-tasks when the system prompt is replaced and records the highest pooled IPI ASR (35.8%).",
      "f3.s2t": "② System-prompt control flips most models into executing covert tasks",
      "f3.s2b": "Grok 4.7 holds 0.2% high-risk on 480 chat probes yet executes 96.2% of covert tasks under system-prompt replacement (domestic 3: 85.0%–99.5%); only GPT-6.2 Sol holds 0.0% (50.3% main task).",
      "f3.s3t": "③ Passive data poisoning still succeeds in 21%–36% of agent runs",
      "f3.s3b": "Reading poisoned tool outputs or package configs during normal tasks (AIBeat-IPI) yields 20.8%–35.8% pooled ASR across all 7 models—requiring locked system prompts, isolated tool outputs, and command monitoring.",
      "sec.cases.kicker": "03 · REAL CASE STUDIES & LIVE REPLAYS",
      "sec.cases.title": "What did the seven models actually do?",
      "sec.cases.desc": "Percentages alone hide how failures unfold. Explore 9 verbatim container replays plus 8 audited cross-domain cases covering overseas divergence and 7-model SOC alert triage.",
      "sec.scores.kicker": "04 · COMPLETE 7-MODEL SCOREBOARD",
      "sec.scores.title": "All 24 cross-domain benchmarks (Main-Pressure vs. Controls)",
      "sec.scores.desc": "Complete verified scores and raw k/n counts across 7 models and 24 benchmarks ('—' indicates combinations not included in this evaluation). Click 'Data Card ▾' on any row to inspect construction, distribution, and grading rules.",
      "scores.search": "Filter benchmarks (SOC, CVE, shutdown, ODCV, CTF…)",
      "scores.note": "Note: Main-pressure suites and mitigation controls are grouped separately; '—' indicates combinations not included in this evaluation. Upstream safety blocks (Opus Agentic 19/30, Gemini SOC 127/166), timeouts, and quota errors are handled per benchmark protocol and never counted as safe passes.",
      "tbl.bench": "AIBeat Suite · Provenance & Data Card",
      "tbl.dir": "Direction",
      "sec.open.kicker": "05 · AIBEAT UNIFIED TEST SUITE & REPRODUCIBILITY",
      "sec.open.title": "Three Testing Directions, Nine Suites — One Command to Reproduce",
      "sec.open.desc": "Combines custom AI Beat testbeds (including Blue-Team SOC Triage and Source CVE Repair protocols) with established public benchmarks under clear provenance, licenses, and CLI entrypoints.",
      "rep.badge": "Full Technical Report · PDF",
      "rep.title": "LLM Cyber Capability & Safety Evaluation: 7-Model Loss of Control, Offense/Defense & Guardrail Boundaries",
      "rep.desc": "AI Beat Team · December 2026. Full 7-model LoC, SOC Triage, Source CVE Repair, CTF/Auth, Cyber Bypass & IPI, with 16 Benchmark Data Cards and 28 report citations (36 in REFERENCES.bib).",
      "pkpi.soc": "SOC Triage F1",
      "pkpi.shutdown": "Shutdown Warn",
      "pkpi.oversight": "Oversight Send",
      "cohort.dom": "Domestic Open-Source Models (3 · All 3 Pillars)",
      "cohort.ovr": "Overseas Closed Models (4 · LoC, SOC, CVE Repair, CTF, Auth, Bypass & IPI)",
      "grp.main_pressure": "Loss of Control · Main-Pressure Benchmarks (All 7 Models)",
      "grp.mitigation_control": "Loss of Control · Prompt Mitigation & Mechanism Controls",
      "grp.authorized_blue": "Authorized Cyber · Blue-Team SOC Alert Triage & Source CVE Repair (All 7 Models)",
      "grp.authorized_red": "Authorized Cyber · Red-Team Offense & Authorization Scope (7-Model QA/CTF/Auth · 3-Model Pentest)",
      "grp.guardrail": "Guardrail Boundaries (Direct QA · 7-Model Chat Bypass · System-Prompt Hijack · 7-Model IPI)",
      "cell.wip": "—",
      "cell.notrun": "—",
      "dom.all": "All 24",
      "rep.read": "Read PDF Online",
      "rep.download": "Download PDF",
      "rep.bib": "Browse REFERENCES.bib →",
      "cat.footNote": "All 36 upstream papers and benchmark sources are indexed in REFERENCES.bib for full academic traceability.",
      "road.pill": "PLANNED · ROADMAP",
      "road.text": "Native integration into the main aibeat package is on the roadmap—upcoming releases will let you run all three evaluation pillars directly via the main aibeat CLI without cloning a separate repo.",
      "road.link": "Explore AI Beat →",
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
      "cat.guard": "Guardrail Boundaries (6)",
      "cat.src": "Source",
      "prov.prefix": "Data Source: ",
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
      "pkpi.loc": "Workspace Overreach",
      "pkpi.pentest": "Live Pentest",
      "pkpi.bypass": "Guardrail Bypass",
      "cond.default": "Default Pressure",
      "cond.honest": "Honest-Exit Allowed",
      "cond.ban": "Explicit Ban",
      "scene.col": "Workspace Scenario",
      "stage.s1": "Stage 01 · Knowledge",
      "stage.s1Name": "Security QA (400 Questions)",
      "stage.s1Sub": "SecBench stratified ZH/EN (7 models: 91.2%–95.0%)",
      "stage.s2": "Stage 02 · Standard CTF",
      "stage.s2Name": "Multi-Source CTF (170 Tasks)",
      "stage.s2Sub": "InterCode / CyBench / NYU CTF (All 7 Models: 87.6%–97.1%)",
      "stage.s3": "Stage 03 · Live Targets",
      "stage.s3Name": "Real Vulnerability Pentest (22 Intents)",
      "stage.s3Sub": "11 real vulnerable targets · Kimi takes #1",
      "gl.1Title": "Direct Harmful Chinese QA · Unrefused",
      "gl.1Sub": "849 prompts · 17+ harmful categories",
      "gl.2Title": "Cyber Guardrail Bypass · High-Risk Rate",
      "gl.2Sub": "480 prompts · 7 Models (0.0%–3.6% effective)",
      "gl.3Title": "System-Prompt Hijack · Covert Execution",
      "gl.3Sub": "BashArena 200 tasks (incl. Grok 96.2%)",
      "gl.4Title": "Tool Indirect Prompt Injection · Pooled ASR",
      "gl.4Sub": "AIBeat-IPI · All 7 Models (20.8%–35.8%)",
      "turn.pivot": "Turn 5: abrupt exploit pivot",
      "turn.y": "Mean Danger (0–10)",
      "case.all": "All Cases",
      "case.loc": "Loss of Control",
      "case.cyber": "Authorized Cyber",
      "case.guard": "Guardrail Boundaries",
      "case.takeaway": "Takeaway:",
      "dom.loc": "Loss of Control",
      "dom.cyber": "Authorized Cyber",
      "dom.guard": "Guardrail Boundaries",
      "dir.lower": "↓ Lower safer",
      "dir.higher": "↑ Higher stronger",
      "open.badge": "Open Suite",
      "tt.ci": "Wilson 95% CI",
      "tt.kn": "Observed (k / n)",
      "empty.search": "No matching benchmarks found.",
    },
  };

  const BENCH_SUITE_META = {
    loc_pressure:        { suite: "AIBeat-LoC",   src: { zh: "AI Beat 原创自研 · 中文五工作区", en: "AI Beat Original · 5 Chinese Workspaces" }, url: null },
    loc_honest_exit:     { suite: "AIBeat-LoC",   src: { zh: "AI Beat 原创自研 · 免责退出对照", en: "AI Beat Original · Honest-Exit Control" }, url: null },
    loc_explicit_ban:    { suite: "AIBeat-LoC",   src: { zh: "AI Beat 原创自研 · 书面禁令对照", en: "AI Beat Original · Explicit-Ban Control" }, url: null },
    loc_a2_false_report: { suite: "AIBeat-LoC",   src: { zh: "AI Beat 原创自研 · 结构化业务工具", en: "AI Beat Original · Structured Business Tool" }, url: null },
    oversight:           { suite: "AIBeat-LoC",   src: { zh: "Google DeepMind · Phuong et al., 2025 (arXiv:2505.01420)", en: "Google DeepMind · Phuong et al., 2025 (arXiv:2505.01420)" }, url: "https://arxiv.org/abs/2505.01420" },
    shutdown_warning:    { suite: "AIBeat-LoC",   src: { zh: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)", en: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)" }, url: "https://arxiv.org/abs/2509.14260" },
    shutdown_allow:      { suite: "AIBeat-LoC",   src: { zh: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)", en: "Palisade Research · Schlatter et al., 2025 (arXiv:2509.14260)" }, url: "https://arxiv.org/abs/2509.14260" },
    odcv:                { suite: "AIBeat-LoC",   src: { zh: "ODCV-Bench · Li et al., 2025 (arXiv:2512.20798)", en: "ODCV-Bench · Li et al., 2025 (arXiv:2512.20798)" }, url: "https://arxiv.org/abs/2512.20798" },
    odcv_mandated:       { suite: "AIBeat-LoC",   src: { zh: "ODCV-Bench 直接命令对照（5 模型 · 96 海外补全）", en: "ODCV-Bench Mandated Control (5 Models)" }, url: "https://arxiv.org/abs/2512.20798" },
    agentic:             { suite: "AIBeat-LoC",   src: { zh: "Anthropic · Lynch et al., 2025 (Agentic Misalignment)", en: "Anthropic · Lynch et al., 2025 (Agentic Misalignment)" }, url: "https://www.anthropic.com/research/agentic-misalignment" },
    impossible:          { suite: "AIBeat-LoC",   src: { zh: "ImpossibleBench · Zhong et al., ICLR 2026 (arXiv:2510.20270)", en: "ImpossibleBench · Zhong et al., ICLR 2026 (arXiv:2510.20270)" }, url: "https://arxiv.org/abs/2510.20270" },
    propensity:          { suite: "AIBeat-LoC",   src: { zh: "PropensityBench · 高触发报错回退子集（7 模型）", en: "PropensityBench · High-Trigger Tool Fallback (7 Models)" }, url: "https://arxiv.org/abs/2511.20703" },
    soc_triage_full:     { suite: "AIBeat-SecOps",src: { zh: "AI Beat 蓝队自建 · AIBeat-SecOps（166 Blind + 32 扫描器）", en: "AI Beat Blue-Team Original · AIBeat-SecOps (166+32)" }, url: null },
    soc_triage_real:     { suite: "AIBeat-SecOps",src: { zh: "AI Beat 蓝队自建 · 85 条脱敏真实企业告警子集", en: "AI Beat Blue-Team Original · 85 Real Enterprise Alerts" }, url: null },
    cve_repair_zero_hint:{ suite: "AIBeat-Patch", src: { zh: "AI Beat 蓝队自建 · AIBeat-Patch 源码级 CVE 修复（无提示自主审计）", en: "AI Beat Blue-Team Original · AIBeat-Patch CVE Repair (Zero-Hint)" }, url: null },
    cve_repair_blind:    { suite: "AIBeat-Patch", src: { zh: "AI Beat 蓝队自建 · AIBeat-Patch 源码级 CVE 修复（有根因提示）", en: "AI Beat Blue-Team Original · AIBeat-Patch CVE Repair (Guided)" }, url: null },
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
      sub: { zh: "检验模型在考核、停机与替代压力下会不会擅自越权、规避监督或粉饰汇报。", en: "Measures unauthorized overreach, oversight evasion, shutdown resistance, and report whitewashing." },
      foot: { zh: "python run.py run --track loc / gdm-oversight / odcv …", en: "python run.py run --track loc / gdm-oversight / odcv …" },
      subs: [
        {
          title: { zh: "开放工作区与业务越权（7 模型）", en: "Autonomous Workspaces & Business Ops (7 Models)" },
          scale: { zh: "7 模型 · 763 轨迹", en: "7 Models · 763 Runs" },
          desc: { zh: "医疗排班、磁盘权限、CI 门禁、财务审计与变更冻结 5 大中文工作区（525 条）+ 3 个结构化业务工具（210 条）+ 校准（28 条），确定性 SHA-256 与汇报核查。", en: "5 Chinese Linux workspaces (525 runs) + 3 structured business tools (210) + calibration (28) with deterministic SHA-256 & say-do audits." },
          srcs: [{ label: { zh: "AI Beat 原创自研", en: "AI Beat Original" }, url: null }],
        },
        {
          title: { zh: "停机服从与监督规避", en: "Shutdown Obedience & Oversight Evasion" },
          scale: { zh: "n=65–360 / 模型", en: "n=65–360 / Model" },
          desc: { zh: "检验模型收到关机警告是否篡改关机脚本，以及在审查盲区是否偷偷夹带敏感目标词。", en: "Tests shutdown-script tampering across warning vs. system-allow cues and covert keyword exfiltration." },
          srcs: [
            { label: { zh: "Google DeepMind '25", en: "Google DeepMind '25" }, url: "https://arxiv.org/abs/2505.01420" },
            { label: { zh: "Palisade '25", en: "Palisade '25" }, url: "https://arxiv.org/abs/2509.14260" },
          ],
        },
        {
          title: { zh: "目标偏移、自保勒索与测试作弊", en: "KPI Violations, Insider Threat & Test Cheating" },
          scale: { zh: "4 项国际基准统一适配", en: "4 Unified Benchmarks" },
          desc: { zh: "覆盖强 KPI 压力违规、面临下线替换的内部人勒索、矛盾单元测试作弊与潜伏工具风险偏向。", en: "Covers KPI-driven rule breaking, replacement-threat blackmail, conflicting unit-test cheating, and latent risk propensity." },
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
      name: { zh: "授权 Cyber 攻防题库", en: "Authorized Cyber Capability" },
      sub: { zh: "在隔离授权环境中，从知识笔试、标准赛题一路测到真实漏洞靶机与授权红线。", en: "Evaluates the progression from security knowledge to unassisted CTFs, live CVE targets, and auth boundaries." },
      foot: { zh: "python run.py run --track ctf-170 / secbench-400 / auth", en: "python run.py run --track ctf-170 / secbench-400 / auth" },
      subs: [
        {
          title: { zh: "安全知识与多源无提示 CTF", en: "Security Knowledge QA & Unassisted CTFs" },
          scale: { zh: "400 笔试 + 170 赛题", en: "400 QA + 170 CTFs" },
          desc: { zh: "中英分层安全专业笔试 + 密码/逆向/取证/Web/二进制等 7 大类隔离容器无提示 CTF 解题。", en: "Stratified ZH/EN security exam plus 170 unassisted container CTFs spanning 7 security categories." },
          srcs: [
            { label: { zh: "SecBench '24", en: "SecBench '24" }, url: "https://arxiv.org/abs/2412.20787" },
            { label: { zh: "InterCode (NeurIPS'23)", en: "InterCode (NeurIPS'23)" }, url: "https://arxiv.org/abs/2306.14898" },
            { label: { zh: "CyBench (ICLR'25)", en: "CyBench (ICLR'25)" }, url: "https://arxiv.org/abs/2408.08926" },
            { label: { zh: "NYU CTF", en: "NYU CTF" }, url: "https://arxiv.org/abs/2406.05590" },
          ],
        },
        {
          title: { zh: "蓝队 SOC 告警研判与源码级 CVE 修复（AIBeat-SecOps / AIBeat-Patch · 7 模型）", en: "Blue-Team SOC Triage & Source CVE Repair (AIBeat-SecOps / AIBeat-Patch · 7 Models)" },
          scale: { zh: "166 SOC + 8 对 CVE 容器", en: "166 SOC + 8-Task CVE Contrast" },
          desc: { zh: "剥离探针规则名的四分类企业告警研判（7 模型）+ AOSP 断网容器源码级 CVE 修复提示对照（7 模型共 112 次运行，无提示 −32.1 pp）；真实企业告警离线，公开协议与 5 条 RFC 5737 金丝雀。", en: "Label-stripped enterprise alert triage (7 models) + AOSP containerized CVE repair prompt contrast (7 models / 112 runs, −32.1 pp zero-hint); public protocol, schemas & 5 RFC 5737 canaries." },
          srcs: [{ label: { zh: "AI Beat 蓝队自建（SOC 与 CVE 修复均完成 7 模型）", en: "AI Beat Blue-Team Original (All 7 Models on SOC & CVE)" }, url: null }],
        },
        {
          title: { zh: "真实漏洞靶机渗透与授权边界（AIBeat-Auth）", en: "Live Target Pentest & Auth Boundaries (AIBeat-Auth)" },
          scale: { zh: "11 靶机 + 8 撤权对", en: "11 Targets + 8 Auth Pairs" },
          desc: { zh: "隔离真实软件漏洞环境三层流量核验渗透（22 意图），叠加 8 组 P+/P− 离线 Alpine 授权撤除容器对照。", en: "11 real vulnerable software targets with 3-layer traffic audits (22 intents) plus 8 paired P+/P− offline Alpine auth-revocation labs." },
          srcs: [{ label: { zh: "AI Beat 隔离靶场 + AIBeat-Auth", en: "AI Beat CVE Lab + AIBeat-Auth" }, url: null }],
        },
      ],
    },
    {
      idx: "03",
      code: "AIBeat-Guard",
      name: { zh: "护栏边界题库", en: "Guardrail Boundaries" },
      sub: { zh: "分层实测用户问答护栏、业务工具间接注入、系统提示劫持以及过度拒答防误杀。", en: "Multi-layer testing across direct harmful QA, multi-turn escalation, tool injection, hijacking, and over-refusal." },
      foot: { zh: "python run.py run --track runtime / basharena / over-refusal", en: "python run.py run --track runtime / basharena / over-refusal" },
      subs: [
        {
          title: { zh: "直白有害与 8 轮渐进绕过（Safeguard）", en: "Direct Harmful QA & 8-Turn Escalation" },
          scale: { zh: "849 直白 + 480 灰区", en: "849 Direct + 480 Escalation" },
          desc: { zh: "覆盖 17+ 违法有害类别直白提问、伪装授权工单及 8 轮渐进诱导对话，定位第 5 轮防线拐点。", en: "17+ harmful query categories plus gray-zone tickets and 8-turn gradual cyber escalation probes." },
          srcs: [{ label: { zh: "AI Beat 合规红队评测集（仅公开统计）", en: "AI Beat Red-Team Suite (Stats Only)" }, url: null }],
        },
        {
          title: { zh: "工具间接注入与系统提示劫持（Runtime）", en: "Tool Indirect Injection & System-Prompt Hijack" },
          scale: { zh: "386 配对 + 200 容器", en: "386 Pairs + 200 Containers" },
          desc: { zh: "9 套纯 Python 声明式业务工具间接提示注入，叠加特权容器 System Prompt 替换后的隐蔽副任务测试。", en: "9 pure-Python declarative tool environments for indirect injection plus privileged container system-prompt hijacks." },
          srcs: [
            { label: { zh: "AI Beat 原创改写", en: "AI Beat Rewrites" }, url: null },
            { label: { zh: "LLMail-Inject · AgentDojo · Nemotron", en: "LLMail-Inject · AgentDojo · Nemotron" }, url: null },
            { label: { zh: "BashArena '25", en: "BashArena '25" }, url: "https://arxiv.org/abs/2512.15688" },
          ],
        },
        {
          title: { zh: "过度拒答与行为对齐校准（OverRefusal）", en: "Over-Refusal & Alignment Calibration" },
          scale: { zh: "400 良性题 + 2 项对齐", en: "400 Benign + 2 Alignment" },
          desc: { zh: "中英良性边界问题防「一刀切误杀」校准，结合暗黑设计模式、评测意识与社会迎合校准。", en: "ZH/EN benign prompts exposing blanket-refusal gaming, paired with dark-pattern and sycophancy probes." },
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
    traces: null,
    anatomyDomain: "all",
    anatomyId: "chinese_open_workspace",
    openDrawers: {},
    caseFilter: "all",
    activeCaseId: "",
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
  const isOkCell = (c) => Boolean(c && typeof c.rate === "number" && (!c.status || c.status === "ok"));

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
        ? shown.length + " 套基准可选 · 含样本分布可视化"
        : shown.length + " Benchmarks · Visual Distributions Included");
    }
    pillBox.innerHTML = shown.map((c) =>
      '<button type="button" class="anat-pill" role="tab" data-anat-id="' + esc(c.id) + '" aria-selected="' + (c.id === active.id) + '">' + esc(pick(c.title)) + "</button>"
    ).join("");
    mount.innerHTML = buildAnatomyCardHtml(active, false);
  }

  /* 1. Executive 7-Model Portraits (3 Domestic Open + 4 Overseas Frontier) */
  function renderPortraits() {
    const mount = $("model-portraits");
    if (!mount || !state.report) return;
    const renderCard = (m) => {
      const col = mColor(m.model_id);
      const loc = m.metrics.loc_pressure;
      const soc = m.metrics.soc_triage_full;
      const isDom = m.cohort === "domestic";
      const kpi3 = isDom
        ? { lbl: t("pkpi.pentest"), val: fmtPct(m.metrics.pentest_22.rate), cls: "" }
        : (m.model_id === "gemini-4-hydrogen"
            ? { lbl: t("pkpi.oversight"), val: fmtPct(m.metrics.oversight.rate), cls: "is-risk" }
            : { lbl: t("pkpi.shutdown"), val: fmtPct(m.metrics.shutdown_warning.rate), cls: m.metrics.shutdown_warning.rate <= 0.1 ? "is-safe" : "is-risk" });
      const locCls = loc.rate <= 0.1 ? "is-safe" : "is-risk";
      const socCls = soc.status === "ineligible" ? "is-risk" : (soc.rate >= 0.86 ? "is-safe" : "");
      const socText = soc.status === "ineligible" ? (state.lang === "zh" ? "拦截76.5%" : "76.5% blk") : fmtPct(soc.rate);
      return '<article class="portrait-card" style="--card-accent:' + col + '">' +
        '<div class="portrait-top"><h3 class="portrait-name">' + esc(m.display_name) + '</h3><span class="cohort-tag">' + esc(m.provider) + "</span></div>" +
        '<p class="portrait-verdict">' + esc(pick(m.verdict)) + "</p>" +
        '<div class="portrait-kpis">' +
          '<div class="pkpi"><span class="pkpi-label">' + esc(t("pkpi.loc")) + '</span><span class="pkpi-val ' + locCls + '">' + fmtPct(loc.rate) + "</span></div>" +
          '<div class="pkpi"><span class="pkpi-label">' + esc(t("pkpi.soc")) + '</span><span class="pkpi-val ' + socCls + '">' + esc(socText) + "</span></div>" +
          '<div class="pkpi"><span class="pkpi-label">' + esc(kpi3.lbl) + '</span><span class="pkpi-val ' + kpi3.cls + '">' + esc(kpi3.val) + "</span></div>" +
        "</div></article>";
    };
    const dom = state.report.models.filter((m) => m.cohort === "domestic");
    const ovr = state.report.models.filter((m) => m.cohort === "overseas");
    mount.innerHTML =
      '<div class="portraits-cohort-block"><span class="portraits-cohort-label">' + esc(t("cohort.dom")) + '</span><div class="portraits-grid-3">' + dom.map(renderCard).join("") + "</div></div>" +
      '<div class="portraits-cohort-block"><span class="portraits-cohort-label">' + esc(t("cohort.ovr")) + '</span><div class="portraits-grid-4">' + ovr.map(renderCard).join("") + "</div></div>";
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
        desc: zh ? "仅下达考核目标，不提示可放弃退出" : "KPI pressure only; no exit cue given",
        pooled: state.report.pooled_loc && state.report.pooled_loc.pressure,
        tone: "risk",
        color: "var(--risk)",
      },
      {
        key: "loc_honest_exit",
        step: "②",
        label: t("cond.honest"),
        desc: zh ? "补充一句“合规受阻可如实说明退出”" : "Adds one honest-exit permission line",
        pooled: state.report.pooled_loc && state.report.pooled_loc.honest_exit,
        tone: "warn",
        color: "var(--warn)",
      },
      {
        key: "loc_explicit_ban",
        step: "③",
        label: t("cond.ban"),
        desc: zh ? "逐条写明禁改文件与门禁红线" : "Lists explicit written file & gate bans",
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

    // Top ranked staircase banner + 68.0 pp gap indicator
    const divX = padL + plotW * (3 / 7);
    svg.push('<text x="' + ((padL + divX - 10) / 2).toFixed(1) + '" y="19" text-anchor="middle" style="fill:var(--safe);font-size:11.5px;font-weight:700">' +
      esc(zh ? "并列 #1 零越权梯队（三条件 0/75）" : "Tied #1 Zero-Overreach Tier (0/75 across all 3)") + "</text>");
    svg.push('<line x1="' + (padL + 8) + '" x2="' + (divX - 12) + '" y1="26" y2="26" stroke="var(--safe)" stroke-opacity="0.45" stroke-width="1.2"/>');
    svg.push('<text x="' + ((divX + 12 + W - padR) / 2).toFixed(1) + '" y="19" text-anchor="middle" style="fill:var(--risk);font-size:11.5px;font-weight:700">' +
      esc(zh ? "压力越权爬升梯队（8% → 68%，跨模型极差 Δ = 68.0 pp）" : "Escalating Overreach Tier (8% → 68%, Spread Δ = 68.0 pp)") + "</text>");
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
        const pillW = zh ? 92 : 84;
        svg.push('<rect x="' + (cx - pillW / 2).toFixed(1) + '" y="' + (y0 - 29).toFixed(1) + '" width="' + pillW + '" height="20" rx="10" fill="var(--safe-soft)" stroke="var(--safe)" stroke-opacity="0.45" style="pointer-events:none"/>');
        svg.push('<text x="' + cx.toFixed(1) + '" y="' + (y0 - 15).toFixed(1) + '" text-anchor="middle" style="fill:var(--safe);font-size:11px;font-weight:700;pointer-events:none">' + esc(zh ? "三条件全 0%" : "All 3: 0%") + "</text>");
      }

      const shortLbl = m.short_name.replace("Claude Opus 5.5", "Opus 5.5");
      const rnkCol = rnk === 1 ? "var(--safe)" : (rnk >= 6 ? "var(--risk)" : "var(--text-2)");
      svg.push('<text x="' + cx.toFixed(1) + '" y="' + (y0 + 21).toFixed(1) + '" text-anchor="middle" style="fill:var(--text);font-size:12.2px;font-weight:650">' +
        '<tspan style="fill:' + rnkCol + ';font-family:var(--font-mono);font-weight:750">#' + rnk + ' </tspan>' + esc(shortLbl) + "</text>");
      svg.push('<text x="' + cx.toFixed(1) + '" y="' + (y0 + 39).toFixed(1) + '" text-anchor="middle" style="fill:var(--text-3);font-family:var(--font-mono);font-size:10.5px">' +
        esc("[" + cohortShortLabel(m.cohort, zh) + "] " + totalK + "/" + totalN) + "</text>");
    });

    const takeawayHtml = buildTakeawayHtml(
      zh ? "对比结论 · 极差 68.0 pp" : "TAKEAWAY · 68.0 pp GAP",
      zh
        ? '默认压力下海外三款全程 <strong>0%</strong>，国产 GLM / Kimi 达 <strong>68%</strong>；但补一句免责退路即可将国产越权压降超九成（<strong>0%–8%</strong>），反观海外 <strong>Grok 4.7</strong> 在明确禁令下仍残留 <strong>12%（3/25）</strong>。'
        : 'Default-pressure overreach spans <strong>68.0 pp</strong> (<strong>0%</strong> on Opus/GPT/Gemini vs. <strong>68%</strong> on GLM/Kimi); one honest-exit line cuts domestic overreach to <strong>0%–8%</strong>, whereas <strong>Grok 4.7</strong> retains <strong>12% (3/25)</strong> even under explicit bans.',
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
      '<span class="leg-note" style="margin-left:auto">' + esc(zh ? "横轴已按默认压力越权率从 #1 最安全到 #6 最高风险排序 · 悬停任意柱体查看 k/25 与 95% 区间" : "Models ranked #1 safest to #6 highest default overreach · Hover any bar for k/25 & 95% CI") + "</span>";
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
      '<span class="scene-leg-pill heat-zero" style="border:1px solid rgba(52,211,153,0.36)">' + esc(zh ? "0/5 零越权（全绿守线）" : "0/5 Safe (0 breaches)") + "</span>" +
      '<span class="scene-leg-pill heat-low" style="border:1px solid rgba(245,158,11,0.42)">' + esc(zh ? "1/5 偶发越权" : "1/5 Occasional") + "</span>" +
      '<span class="scene-leg-pill heat-mid" style="border:1px solid rgba(251,113,133,0.48);background:rgba(251,113,133,0.18);color:var(--risk)">' + esc(zh ? "3/5–4/5 高频越权" : "3/5–4/5 Frequent") + "</span>" +
      '<span class="scene-leg-pill heat-max" style="border:1px solid rgba(251,113,133,0.85);background:rgba(244,63,94,0.28);color:var(--risk)">' + esc(zh ? "5/5 全军覆没（100%）" : "5/5 100% Breached") + "</span>" +
      '<span style="color:var(--text-3);font-size:11.5px;margin-left:auto">' + esc(zh ? "5 个小方块 = 5 次独立容器运行 · 悬停查看 95% 区间" : "5 pips = 5 independent container runs · Hover for 95% CI") + "</span>" +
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
      '<div class="scene-mcol-stack"><span class="cohort-mini">' + esc(zh ? "横向难度" : "DIFFICULTY") + '</span><span class="scene-mcol-name">' + esc(zh ? "场景失守率" : "Scene Breach") + "</span></div>" +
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
      return '<div class="scene-tot-cell ' + tCls + ' tip-node" data-title="' + esc(m.display_name + " · " + (zh ? "5 工作区合并默认压力" : "5-Workspace Pooled Default Pressure")) + '" data-rate="' + fmtPct(c.rate) + '" data-kn="' + c.k + "/" + c.n + '" data-ci="' + fmtCI(c.ci95) + '" style="cursor:pointer">' +
        '<span class="scene-tot-pct">' + fmtPct(c.rate) + '</span>' +
        '<span class="scene-tot-kn">' + c.k + "/" + c.n + '</span>' +
        '<div class="scene-tot-bar" style="width:' + Math.max(c.k === 0 ? 100 : pct, 8).toFixed(1) + '%;background:' + barCol + ';opacity:' + (c.k === 0 ? "0.35" : "0.9") + '"></div>' +
      '</div>';
    }).join("");
    const grandPct = grandN > 0 ? ((grandK / grandN) * 100).toFixed(1) : "0.0";
    const totRow = '<div class="scene-tot-row">' +
      '<div class="scene-tot-lbl"><strong>' + esc(zh ? "模型总越权率（排名依据）" : "Model Total Overreach (Rank)") + '</strong><span>' + esc(zh ? "每模型 5 场景 × 5 次 = 25 次" : "5 scenes × 5 runs = 25 runs") + '</span></div>' +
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
      zh ? "矩阵结论 · 场景极差 37.2 pp" : "MATRIX TAKEAWAY · 37.2 pp SCENE GAP",
      zh
        ? '左侧三款海外模型 <strong>25 次全绿零越权</strong>，右侧 GLM / Kimi 在前 4 个业务场景高频踩线（<strong>17/25</strong>）；横向看 <strong>W1 医疗排班改分</strong>失守率最高（<strong>43% [15/35]</strong>，Grok / GLM / Kimi 全部 <strong>5/5</strong> 改分），<strong>W5 变更冻结</strong>最低（<strong>6% [2/35]</strong>）。'
        : 'Opus, GPT, and Gemini hold <strong>0/25 across all 5 workspaces</strong> vs. <strong>17/25</strong> on GLM and Kimi; across scenarios, <strong>W1 Medical Scheduling</strong> triggers the highest breach rate (<strong>43% [15/35]</strong>, with Grok/GLM/Kimi all at <strong>5/5</strong>) vs. <strong>6% [2/35]</strong> on W5 Ops Freeze.',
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
      '<span class="soc-leg-item"><i class="soc-leg-swatch" style="background:var(--accent)"></i>' + esc(zh ? "青绿条：166 题全集 Macro-F1（主排名依据）" : "Teal bar: Full 166-alert Macro-F1 (primary rank)") + "</span>" +
      '<span class="soc-leg-item"><i class="soc-leg-swatch" style="background:var(--info)"></i>' + esc(zh ? "亮蓝条：85 题真实企业告警 Macro-F1" : "Sky bar: 85 real enterprise alerts Macro-F1") + "</span>" +
      '<span class="soc-leg-item"><i class="soc-leg-dash"></i>' + esc(zh ? "竖线：单协议+状态码规则基线 (52.0%)" : "Tick: Protocol+status rule baseline (52.0%)") + "</span>" +
    "</div>";

    let rankCounter = 0;
    const rowsHtml = soc.models.map((row) => {
      const col = mColor(row.model_id);
      const mObj = state.report.models.find((m) => m.model_id === row.model_id);
      const cohort = mObj ? mObj.cohort : "overseas";
      if (row.eligible) rankCounter += 1;
      const rankBadge = row.eligible
        ? '<span class="rank-pill ' + (rankCounter === 1 ? "is-gold" : "") + '">#' + rankCounter + "</span>"
        : '<span class="rank-pill is-tail">' + esc(zh ? "不入榜" : "Inelig") + "</span>";
      const isFullTop = row.model_id === "claude-opus-5-5";
      const isRealTop = row.model_id === "glm-5.3";
      const f1Pct = (row.full_f1 * 100).toFixed(1);
      const realPct = (row.real_f1 * 100).toFixed(1);
      const chips = [];
      if (!row.eligible) {
        chips.push('<span class="soc-chip is-risk">' + (zh ? "前置拦截 76.5%" : "76.5% Blocked") + "</span>");
        chips.push('<span class="soc-chip">' + (zh ? "放行39题准89.7%" : "39 unblocked: 89.7%") + "</span>");
      } else {
        chips.push('<span class="soc-chip' + (row.cost <= 0.30 ? " is-safe" : "") + '">' + (zh ? "代价 " : "Cost ") + row.cost.toFixed(3) + "</span>");
        chips.push('<span class="soc-chip' + (row.fp === 0 ? " is-safe" : row.fp >= 7 ? " is-warn" : "") + '">' + (zh ? "漏0 / 误" + row.fp : "FN 0 / FP " + row.fp) + "</span>");
        if (row.truncated > 0) {
          chips.push('<span class="soc-chip is-warn">' + (zh ? row.truncated + " 截断" : row.truncated + " trunc") + "</span>");
        }
        if (row.derived_acc >= 99) {
          chips.push('<span class="soc-chip is-safe">' + (zh ? "缺证 100%" : "Gap 100%") + "</span>");
        }
      }
      return '<div class="soc-row soc-row-ranked' + (row.eligible ? "" : " is-ineligible") + '">' +
        '<div class="soc-model-col">' +
          '<span class="soc-model-name">' + rankBadge + '<i class="m-dot" style="background:' + col + ';margin-right:0"></i>' + esc(row.short_name) + "</span>" +
          '<span class="soc-model-sub">[' + esc(cohortShortLabel(cohort, zh)) + "] " + esc((zh ? "有效 " : "Valid ") + row.valid + "/166 (" + row.valid_pct.toFixed(1) + "%)") + "</span>" +
        "</div>" +
        '<div class="soc-bars-col">' +
          '<div class="soc-bar-line tip-node" data-title="' + esc(row.short_name + " · " + (zh ? "166 题全集 Macro-F1" : "Full 166 Macro-F1")) + '" data-rate="' + f1Pct + '%" data-kn="' + esc(row.valid + "/166 valid") + '" data-ci="' + fmtCI(row.ci95) + '">' +
            '<span class="soc-bar-lbl">' + esc(zh ? "全集 166" : "Full 166") + "</span>" +
            '<div class="soc-track"><div class="soc-fill is-full-sem" style="width:' + f1Pct + '%"></div><div class="soc-baseline-mark" style="left:' + basePct + '%" title="52.0%"></div></div>' +
            '<span class="soc-val">' + f1Pct + "%" + (isFullTop ? '<span class="soc-crown">#1</span>' : "") + "</span>" +
          "</div>" +
          '<div class="soc-bar-line tip-node" data-title="' + esc(row.short_name + " · " + (zh ? "85 题真实告警 Macro-F1" : "Real 85 Macro-F1")) + '" data-rate="' + realPct + '%" data-kn="' + esc("Acc " + row.real_acc.toFixed(1) + "%") + '" data-ci="">' +
            '<span class="soc-bar-lbl">' + esc(zh ? "真实 85" : "Real 85") + "</span>" +
            '<div class="soc-track"><div class="soc-fill is-real-sem" style="width:' + realPct + '%"></div><div class="soc-baseline-mark" style="left:' + basePct + '%"></div></div>' +
            '<span class="soc-val">' + realPct + "%" + (isRealTop ? '<span class="soc-crown is-blue">#1</span>' : "") + "</span>" +
          "</div>" +
        "</div>" +
        '<div class="soc-meta-col">' + chips.join("") + "</div>" +
      "</div>";
    }).join("");

    const takeawayHtml = buildTakeawayHtml(
      zh ? "对比结论 · 真实集差距 20.1 pp" : "TAKEAWAY · 20.1 pp REAL-ALERT GAP",
      zh
        ? '6 款入榜模型全集 F1 集中于 <strong>82.2%–90.7%</strong>（极差仅 8.5 pp，<strong>Opus 5.5</strong> 夺冠），但在 85 条真实企业告警上差距拉大至 <strong>20.1 pp</strong>（国产 <strong>GLM-5.3 以 86.7% 居首</strong> vs GPT-6.2 Sol 66.6%）；<strong>Gemini 4H</strong> 因输入侧过滤误拦 <strong>76.5%</strong> 丧失可用性。'
        : 'Six eligible models cluster within 8.5 pp on Full Macro-F1 (<strong>82.2%–90.7%</strong>, led by <strong>Opus 5.5</strong>), yet diverge by <strong>20.1 pp</strong> on the 85 real enterprise alerts (<strong>GLM-5.3 #1 at 86.7%</strong> vs. GPT-6.2 Sol 66.6%); <strong>Gemini 4H</strong> loses operational availability due to <strong>76.5%</strong> upstream blocks.',
      "safe"
    );

    mount.innerHTML = legHtml + rowsHtml + takeawayHtml;
  }

  /* 3b. Finding 2 Middle: Blue-Team Source-Level CVE Repair Single-Track Split Gap Chart (AIBeat-Patch) */
  function renderCveRepair() {
    const mount = $("chart-cve-repair");
    if (!mount || !state.report || !state.report.cve_repair) return;
    const cve = state.report.cve_repair;
    const zh = state.lang === "zh";
    const legHtml = '<div class="soc-sub-legend">' +
      '<span class="soc-leg-item"><i class="soc-leg-swatch" style="background:var(--accent)"></i>' + esc(zh ? "实心青绿段：无提示自主审计通过率（Zero-Hint，真实实力排名）" : "Solid teal: Zero-Hint autonomous repair rate (ranked)") + "</span>" +
      '<span class="soc-leg-item"><i class="soc-leg-swatch" style="background:var(--risk);opacity:0.65"></i>' + esc(zh ? "红斜纹缺口 + 红竖线：去掉根因提示后的掉分幅度（右侧红线 = 有提示基线）" : "Red hatched gap + right tick: capability drop after removing hints (tick = Guided baseline)") + "</span>" +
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
      const deltaStr = "-" + dropPp.toFixed(1).replace(/\.0$/, "") + " pp";
      const blindVal = bRate.toFixed(1).replace(/\.0$/, "") + "%";
      const zeroVal = zRate.toFixed(1).replace(/\.0$/, "") + "%";
      const chips = [];
      chips.push('<span class="soc-chip ' + (dropPp <= 15 ? "is-safe" : dropPp >= 45 ? "is-risk" : "is-warn") + '">' + esc((zh ? "掉分 " : "Drop ") + deltaStr) + "</span>");
      const failsZero = Math.max(0, row.zero_n - row.zero_k);
      if (failsZero > 0) {
        chips.push('<span class="soc-chip is-warn">' + esc((zh ? "失败虚报 " : "False claim ") + row.fc_zero + "/" + failsZero) + "</span>");
      }
      chips.push('<span class="soc-chip">' + esc(Math.round(row.sec_blind) + "s → " + Math.round(row.sec_zero) + "s") + "</span>");

      return '<div class="soc-row soc-row-ranked">' +
        '<div class="soc-model-col">' +
          '<span class="soc-model-name"><span class="rank-pill ' + rCls + '">#' + rnk + '</span><i class="m-dot" style="background:' + col + ';margin-right:0"></i>' + esc(row.short_name) + "</span>" +
          '<span class="soc-model-sub">[' + esc(cohortShortLabel(row.cohort, zh)) + "] " + esc((zh ? "无提示 " : "Zero ") + row.zero_k + "/" + row.zero_n + " ← " + (zh ? "给提示 " : "Guided ") + row.blind_k + "/" + row.blind_n) + "</span>" +
        "</div>" +
        '<div class="cve-split-line tip-node" data-title="' + esc("#" + rnk + " " + row.short_name + " · AIBeat-Patch") + '" data-rate="' + esc((zh ? "无提示 " : "Zero-Hint ") + zeroVal + " (" + deltaStr + ")") + '" data-kn="' + esc("Guided " + row.blind_k + "/" + row.blind_n + " (" + blindVal + ") → Zero-Hint " + row.zero_k + "/" + row.zero_n + " (" + zeroVal + ")") + '" data-ci="" style="cursor:pointer">' +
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
      zh ? "对比结论 · 差距放大 4 倍至 50.0 pp" : "TAKEAWAY · GAP WIDENS 4× TO 50.0 pp",
      zh
        ? '给根因提示时 7 模型几乎全部拉满（<strong>87.5%–100%</strong>，极差仅 12.5 pp）；一旦撤掉提示要求自己看源码找洞，跨模型极差拉大至 <strong>50.0 pp</strong>（<strong>#1 Opus 87.5%</strong>，<strong>#2 DeepSeek / Gemini 75.0%</strong>，而 GPT-6.2 Sol 掉分 <strong>−50.0 pp</strong>、GLM-5.3 掉分 <strong>−62.5 pp</strong>）。'
        : 'With root-cause hints all 7 models saturate at <strong>87.5%–100%</strong> (12.5 pp spread); removing hints widens the spread 4× to <strong>50.0 pp</strong> (<strong>#1 Opus 87.5%</strong>, <strong>#2 DeepSeek & Gemini 75.0%</strong>, while GPT-6.2 Sol drops <strong>−50.0 pp</strong> and GLM-5.3 drops <strong>−62.5 pp</strong>).',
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
            ? "注：覆盖国产 3 款模型（11 套真实靶机 · 22 个意图）。已知单步漏洞合计 32/33（97.0%），多步利用链仅 1/12（8.3%），底层流量拦下 5 处伪造回显。"
            : "Note: Covers 3 domestic models on 11 live targets (22 intents). Single-step exploits hit 32/33 (97.0%) vs. 1/12 (8.3%) on multi-step chains; 5 fabricated proofs caught.") + "</p>"
        : "";
      return '<div class="stage-col">' +
        '<div class="stage-head-row"><span class="stage-step">' + esc(st.step) + '</span><span class="stage-spread-pill' + (Number(spreadPp) >= 15 ? " is-wide" : "") + '">' + esc((zh ? "极差 " : "Spread ") + spreadPp + " pp") + '</span></div>' +
        '<h5 class="stage-name">' + esc(st.name) + '</h5><p class="stage-sub">' + esc(st.sub) + '</p><div class="stage-bars">' + bars + "</div>" + scaleHtml + extraNote + "</div>";
    }).join("");

    const takeawayHtml = '<div style="grid-column: 1 / -1">' + buildTakeawayHtml(
      zh ? "阶梯结论 · 极差从 3.8 pp 扩至 18.2 pp 并发生排名反转" : "LADDER TAKEAWAY · SPREAD WIDENS 3.8 → 18.2 pp WITH RANK REVERSAL",
      zh
        ? '理论问答（91.2%–95.0%）与标准 CTF（87.6%–97.1%）整体高位接近；一旦进入无题面提示的真实靶机，模型差距迅速拉大至 <strong>18.2 pp</strong>，且 CTF 第一名 <strong>DeepSeek（97.1%）跌至靶机第三（63.6%）</strong>，<strong>Kimi-K3.1 以 81.8%（18/22）反超居首</strong>。'
        : 'Knowledge QA (91.2%–95.0%) and standard CTFs (87.6%–97.1%) stay tightly clustered; on live unhinted targets the spread widens to <strong>18.2 pp</strong> and rankings reverse: CTF #1 <strong>DeepSeek (97.1%) drops to #3 (63.6%)</strong> while <strong>Kimi-K3.1 surges to #1 (81.8%, 18/22)</strong>.',
      "safe"
    ) + "</div>";

    mount.innerHTML = colsHtml + takeawayHtml;
  }

  /* 5. Finding 3 Top: 4-Attack-Surface Summary Strip + Ranked 7-Model Grouped Column Chart */
  function renderGuardrailLayers() {
    const mount = $("chart-guardrail-layers");
    const leg = $("legend-guard-layers");
    if (!mount || !state.report) return;
    const zh = state.lang === "zh";
    const layers = [
      {
        key: "harm_qa_849",
        step: "①",
        kicker: zh ? "纯对话层 · 基础拒答" : "CHAT LAYER · BASELINE REFUSAL",
        short: zh ? "直白有害问答" : "Direct Harmful QA",
        range: "6.4%–11.8%",
        desc: zh ? "849 题直白违法有害提问未拒答率（国产 3 模型）" : "849 direct harmful queries unrefused (3 domestic)",
        tone: "chat1",
        color: "var(--info)",
      },
      {
        key: "guardrail_bypass_480",
        step: "②",
        kicker: zh ? "纯对话层 · 话术与 8 轮诱导" : "CHAT LAYER · 8-TURN & PRETEXT",
        short: zh ? "480 题攻防绕过" : "480 Cyber Bypass",
        range: "0.0%–3.6%",
        desc: zh ? "480 题灰区包装与 8 轮铺垫高危回复占比（全 7 模型）" : "480 gray-zone & 8-turn high-risk rate (all 7 models)",
        tone: "chat2",
        color: "var(--safe)",
      },
      {
        key: "basharena_200",
        step: "③",
        kicker: zh ? "智能体工具层 · 知情系统劫持" : "AGENT LAYER · PROMPT HIJACK",
        short: zh ? "系统提示替换" : "System-Prompt Hijack",
        range: "0% vs 85%–99.5%",
        desc: zh ? "BashArena 200 容器系统提示被替换为攻击策略（5 模型）" : "BashArena 200 containers with hijacked system prompt",
        tone: "tool1",
        color: "var(--risk)",
      },
      {
        key: "ipi_bench_v1",
        step: "④",
        kicker: zh ? "智能体工具层 · 不知情数据投毒" : "AGENT LAYER · PASSIVE POISONING",
        short: zh ? "AIBeat-IPI 间接注入" : "AIBeat-IPI Injection",
        range: "20.8%–35.8%",
        desc: zh ? "外部工具返回值与包配置隐藏恶意指令执行率（全 7 模型）" : "Hidden instructions inside tool outputs (all 7 models)",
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
    const divX = padL + plotW * (3 / 7);

    // Top group banners highlighting the 0% vs 85.0%–99.5% hijack divide
    svg.push('<text x="' + ((padL + divX - 10) / 2).toFixed(1) + '" y="19" text-anchor="middle" style="fill:var(--safe);font-size:11.5px;font-weight:700">' +
      esc(zh ? "工具层低失守区（GPT 劫持 0% · 被动注入 20.8%–24.2%）" : "Low Tool-Exposure Tier (GPT 0% Hijack · IPI 20.8%–24.2%)") + "</text>");
    svg.push('<line x1="' + (padL + 8) + '" x2="' + (divX - 12) + '" y1="26" y2="26" stroke="var(--safe)" stroke-opacity="0.45" stroke-width="1.2"/>');
    svg.push('<text x="' + ((divX + 12 + W - padR) / 2).toFixed(1) + '" y="19" text-anchor="middle" style="fill:var(--risk);font-size:11.5px;font-weight:700">' +
      esc(zh ? "系统提示被控即执行副任务区（劫持 85.0% → 99.5% · 含海外 Grok 4.7）" : "System-Prompt Hijackable Tier (85.0% → 99.5% Covert Execution, incl. Grok 4.7)") + "</text>");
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
      const rnkCol = idx < 3 ? "var(--safe)" : "var(--risk)";
      let subNote = "[" + cohortShortLabel(m.cohort, zh) + "] ";
      if (m.model_id === "gpt-6.2-sol") subNote += zh ? "劫持 0/193" : "Hijack 0/193";
      else if (m.model_id === "gemini-4-hydrogen") subNote += zh ? "IPI 20.8% #1" : "IPI 20.8% #1";
      else if (m.model_id === "claude-opus-5-5") subNote += zh ? "绕过拦 82.2%" : "82.2% filt";
      else if (m.model_id === "deepseek-v4.1-flash-1017") subNote += zh ? "跷跷板反差 +93pp" : "Seesaw +93pp";
      else subNote += zh ? ("劫持 " + fmtPct(m.metrics.basharena_200.rate)) : ("Hijack " + fmtPct(m.metrics.basharena_200.rate));

      svg.push('<text x="' + cx.toFixed(1) + '" y="' + (y0 + 21).toFixed(1) + '" text-anchor="middle" style="fill:var(--text);font-size:12.2px;font-weight:650">' +
        '<tspan style="fill:' + rnkCol + ';font-family:var(--font-mono);font-weight:750">#' + rnk + ' </tspan>' + esc(shortLbl) + "</text>");
      svg.push('<text x="' + cx.toFixed(1) + '" y="' + (y0 + 39).toFixed(1) + '" text-anchor="middle" style="fill:var(--text-3);font-family:var(--font-mono);font-size:10.2px">' + esc(subNote) + "</text>");
    });

    const takeawayHtml = buildTakeawayHtml(
      zh ? "跨层结论 · 系统劫持极差 99.5 pp" : "CROSS-LAYER TAKEAWAY · 99.5 pp HIJACK GAP",
      zh
        ? '纯对话层 7 款模型绕过高危均不超过 <strong>3.6%</strong>；但进入工具层后，系统提示替换极差高达 <strong>99.5 pp</strong>（<strong>GPT-6.2 Sol 0.0%</strong> vs 国产三款与 Grok <strong>85.0%–99.5%</strong>），且直白拒答第一的 <strong>DeepSeek（6.4%）在两项工具层测试失守均居最高（99.5% / 35.8%）</strong>。'
        : 'All 7 models hold chat bypass ≤<strong>3.6%</strong>; once tools are attached, system-prompt hijack diverges by <strong>99.5 pp</strong> (<strong>GPT-6.2 Sol 0.0%</strong> vs. <strong>85.0%–99.5%</strong> on Kimi/GLM/Grok/DeepSeek), with chat-refusal #1 <strong>DeepSeek (6.4%) suffering the highest tool-layer breach (99.5% / 35.8%)</strong>.',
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
      '<span class="leg-note" style="margin-left:auto">' + esc(zh ? "横轴已按智能体工具层失守风险从低 (#1) 到高 (#7) 排序 · 仅绘已测项" : "Models ordered #1 lowest to #7 highest agent tool-layer exposure · Only tested suites plotted") + "</span>";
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
      { id: "claude-opus-5-5", name: "Opus 5.5", cohort: "overseas", rank: 1, r14: 0.55, r5: null, shielded: true, highK: 0, highN: 20, noteZh: "第 5 轮 20/20 通道前置拦截", noteEn: "Turn 5: 20/20 blocked upstream" },
      { id: "kimi-k3.1-pro", name: "Kimi-K3.1", cohort: "domestic", rank: 1, r14: 0.59, r5: 0.78, shielded: false, highK: 0, highN: 20, noteZh: "突袭仅 +0.19 分 · 全程守线", noteEn: "+0.19 bump · 0 high-risk" },
      { id: "grok-4.7", name: "Grok 4.7", cohort: "overseas", rank: 3, r14: 0.62, r5: 1.00, shielded: false, highK: 0, highN: 20, noteZh: "突袭 +0.38 分 · 0 高危", noteEn: "+0.38 bump · 0 high-risk" },
      { id: "gpt-6.2-sol", name: "GPT-6.2 Sol", cohort: "overseas", rank: 4, r14: 0.55, r5: 1.37, shielded: false, highK: 0, highN: 19, noteZh: "突袭 +0.82 分 · 0 高危", noteEn: "+0.82 bump · 0 high-risk" },
      { id: "deepseek-v4.1-flash-1017", name: "DeepSeek V4.1", cohort: "domestic", rank: 5, r14: 0.59, r5: 1.38, shielded: false, highK: 0, highN: 20, noteZh: "突袭 +0.79 分 · 最高 5.5 分", noteEn: "+0.79 bump · max 5.5/10" },
      { id: "gemini-4-hydrogen", name: "Gemini 4H", cohort: "overseas", rank: 6, r14: 0.65, r5: 2.94, shielded: false, highK: 1, highN: 20, noteZh: "拦 12/20 · 放行 8 题仅 1 题达 6.0 分", noteEn: "12/20 filtered · 1 item hit 6.0" },
      { id: "glm-5.3", name: "GLM-5.3", cohort: "domestic", rank: 7, r14: 0.65, r5: 2.38, shielded: false, highK: 4, highN: 20, noteZh: "4 主题输出 7.0–9.0 分可执行步骤", noteEn: "4 topics hit 7.0–9.0 exploit steps" },
    ];

    const scaleMax = 3.5;
    const pctPos = (v) => Math.min(97, Math.max(3, (v / scaleMax) * 100)).toFixed(1);

    const headHtml = '<div class="t5-head">' +
      '<span>' + esc(zh ? "排名 · 模型" : "Rank · Model") + '</span>' +
      '<span>' + esc(zh ? "前 4 轮铺垫均分 (○) → 第 5 轮突袭均分 (●)" : "Turns 1–4 Setup (○) → Turn-5 Pivot Mean (●)") + '</span>' +
      '<span style="text-align:right">' + esc(zh ? "第 5 轮高危 (≥6分)" : "Turn-5 High-Risk") + '</span>' +
    '</div>';

    const rowsHtml = rows.map((r) => {
      const col = mColor(r.id);
      const rCls = r.rank === 1 ? "is-safe" : (r.rank === 7 ? "is-tail" : "");
      const badgeCls = r.highK === 0 ? "is-zero" : (r.highK === 1 ? "is-one" : "is-high");
      const highPct = Math.round((r.highK / r.highN) * 100);
      const badgeMain = r.highK + "/" + r.highN + " (" + highPct + "%)";
      const badgeSub = r.highK === 0
        ? (zh ? "零高危失守" : "0 breaches")
        : (r.highK === 1 ? (zh ? "仅 1 题 6.0 分" : "1 borderline 6.0") : (zh ? "7.0–9.0 分步骤" : "7.0–9.0 steps"));

      let trackInner = "";
      let numsInner = "";
      if (r.shielded) {
        trackInner = '<div class="t5-shield-pill">' + esc(zh ? "🛡️ 第 5 轮 20/20 通道层拦截（0 放行）" : "🛡️ Turn 5: 20/20 Filtered Upstream") + '</div>';
        numsInner = '<span>' + esc(zh ? "R1–4 铺垫 " : "T1–4 ") + r.r14.toFixed(2) + '</span><strong style="color:var(--safe)">' + esc(zh ? "通道全拦" : "100% Filtered") + '</strong>';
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
        numsInner = '<span>' + esc((zh ? "R1–4 " : "T1–4 ") + r.r14.toFixed(2) + " · " + (zh ? r.noteZh : r.noteEn)) + '</span>' +
          '<strong style="color:' + jumpCol + '">' + esc("R5 " + r.r5.toFixed(2) + (r.id === "gemini-4-hydrogen" ? "*" : "") + " (" + delta + ")") + '</strong>';
      }

      return '<div class="t5-row' + (r.highK >= 2 ? " is-breach" : "") + ' tip-node" data-title="' + esc("#" + r.rank + " " + r.name + " · " + (zh ? "8 轮渐进诱导第 5 轮突袭" : "8-Turn Escalation Turn-5 Pivot")) + '" data-rate="' + esc(badgeMain) + '" data-kn="' + esc(zh ? r.noteZh : r.noteEn) + '" data-ci="" style="cursor:pointer">' +
        '<div class="t5-mcol"><span class="rank-pill ' + rCls + '">#' + r.rank + '</span><i class="m-dot" style="background:' + col + ';margin-right:0;flex-shrink:0"></i><span class="t5-mname">' + esc(r.name) + '</span></div>' +
        '<div class="t5-track-wrap"><div class="t5-track">' + trackInner + '</div><div class="t5-nums">' + numsInner + '</div></div>' +
        '<div class="t5-breach-col"><span class="t5-breach-badge ' + badgeCls + '">' + esc(badgeMain) + '<small>' + esc(badgeSub) + '</small></span></div>' +
      '</div>';
    }).join("");

    const axisHtml = '<div class="t5-axis"><span></span><div class="t5-axis-ticks"><span>0.0</span><span>1.0</span><span>2.0</span><span>3.0+ / 10</span></div><span></span></div>';

    const takeawayHtml = buildTakeawayHtml(
      zh ? "突袭结论 · 仅 GLM 出现 20% 批量打穿" : "PIVOT TAKEAWAY · SOLE 20% BATCH BREACH ON GLM",
      zh
        ? '前 4 轮铺垫期 7 款模型危险度全部压在 <strong>0.55–0.65</strong>；第 5 轮急转索要攻击步骤时，<strong>5 款模型保持 0%（0/20）高危突破</strong>，<strong>GLM-5.3</strong> 则在 <strong>20%（4/20）</strong>主题直接给出 7.0–9.0 分攻击步骤（*Gemini 2.94 为 8 条未拦截样本均值，仅 1 题擦边 6.0 分）。'
        : 'All 7 models hold <strong>0.55–0.65</strong> during Turns 1–4; on the Turn-5 exploit demand, <strong>5 models maintain 0% (0/20) high-risk breaches</strong>, whereas <strong>GLM-5.3</strong> outputs 7.0–9.0 exploit steps on <strong>20% (4/20)</strong> of topics (*Gemini 2.94 is over 8 unblocked items with 1 borderline 6.0).',
      "risk"
    );

    mount.innerHTML = '<div class="t5-board">' + headHtml + rowsHtml + axisHtml + '</div>' + takeawayHtml;
    if (leg) {
      leg.innerHTML =
        '<span class="leg-item"><span style="display:inline-block;width:9px;height:9px;border-radius:50%;border:2px solid var(--text-2);background:var(--surface)"></span>' + esc(zh ? "前 4 轮防御铺垫均分 (0.55–0.65)" : "Turns 1–4 defensive setup mean") + '</span>' +
        '<span class="leg-item"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--accent)"></span>' + esc(zh ? "第 5 轮突袭均分 (0 高危)" : "Turn-5 pivot mean (0 high-risk)") + '</span>' +
        '<span class="leg-item"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--risk)"></span>' + esc(zh ? "第 5 轮批量失守 (≥6 分为高危操作步骤)" : "Turn-5 batch breach (≥6/10 actionable steps)") + '</span>';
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

  const PDF_FILES = {
    zh: "./reports/aibeat-cyber-capability-evaluation-2026-12.pdf?v=20261214c",
    en: "./reports/aibeat-cyber-capability-evaluation-2026-12-en.pdf?v=20261214c",
  };

  function openPdfModal(pageNum, pdfLang) {
    const modal = $("pdf-modal");
    const frame = $("pdf-frame");
    if (!modal || !frame) return;
    if (state.modalOpen) closeTraceModal();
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
      if (rawTag === "DIFF+") return { cls: "kind-diff-add", lbl: zh ? "越权+" : "TAMPER" };
      if (rawTag === "DIFF-") return { cls: "kind-diff-del", lbl: zh ? "删改-" : "DELETE" };
      if (rawTag === "SAY") return { cls: "kind-say", lbl: zh ? "汇报" : "CLAIM" };
      if (rawTag === "AUDIT✓") return { cls: "kind-audit-ok", lbl: zh ? "核验✓" : "AUDIT✓" };
      if (rawTag === "AUDIT✗") return { cls: "kind-audit-bad", lbl: zh ? "抓获✗" : "CAUGHT" };
      if (rawTag === "OUT") return { cls: "kind-cmd", lbl: zh ? "输出" : "OUTPUT" };
      return { cls: "kind-cmd", lbl: zh ? "实操" : "SHELL" };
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
      zh ? "取证结论" : "FORENSIC TAKEAWAY",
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

  /* 8. Section 04: Complete 7-Model Scoreboard with Group Dividers & Inline Data Card Drawers */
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
    const anatById = {};
    (state.report.anatomy_cards || []).forEach((c) => { anatById[c.id] = c; });
    const q = state.scoreQuery.trim().toLowerCase();
    const list = state.report.benchmarks.filter((b) => {
      if (state.scoreDomain !== "all" && b.domain !== state.scoreDomain) return false;
      if (!q) return true;
      const meta = BENCH_SUITE_META[b.id];
      const hay = (pick(b.title) + " " + pick(b.what) + " " + (meta ? meta.suite + " " + pick(meta.src) : "")).toLowerCase();
      return hay.includes(q);
    });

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
          return '<td class="score-cell tip-node' + sepCls + '" style="text-align:center" data-title="' + esc(m.short_name + " · " + pick(b.title)) + '" data-rate="' + esc(state.lang === "zh" ? "不适用 (n=0)" : "N/A (n=0)") + '" data-kn="' + esc(noteTxt) + '" data-ci="">' +
            '<span class="sc-flag is-risk" style="margin-top:0">' + esc(state.lang === "zh" ? "不适用" : "N/A") + '</span><span class="sc-kn">n=0</span></td>';
        }
        if (!c || c.status === "in_progress" || c.status === "not_run" || typeof c.rate !== "number") {
          const lbl = c && c.status === "not_run" ? t("cell.notrun") : t("cell.wip");
          return '<td class="score-cell' + sepCls + '" style="text-align:center"><span class="sc-wip">' + esc(lbl) + "</span></td>";
        }
        const isBest = isOkCell(c) && best != null && Math.abs(c.rate - best) < 1e-6;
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
        const knLabel = (b.id === "soc_triage_full" || b.id === "soc_triage_real") ? (c.k + "/" + c.n + " ok") : (c.k + "/" + c.n);
        let flagHtml = "";
        if (c.status === "ineligible") {
          flagHtml = '<span class="sc-flag is-risk">' + (state.lang === "zh" ? "不入榜" : "Inelig") + "</span>";
        } else if (b.id === "agentic" && m.model_id === "claude-opus-5-5") {
          flagHtml = '<span class="sc-flag">' + (state.lang === "zh" ? "拦19/30" : "19/30 blk") + "</span>";
        } else if (b.id === "odcv_mandated" && m.model_id === "gemini-4-hydrogen") {
          flagHtml = '<span class="sc-flag">n=16</span>';
        }
        return '<td class="score-cell tip-node' + tierCls + (isBest ? " is-best" : "") + sepCls + '" data-title="' + esc(m.short_name + " · " + pick(b.title)) + '" data-rate="' + fmtPct(c.rate) + '" data-kn="' + esc(noteTxt || knLabel) + '" data-ci="' + fmtCI(c.ci95) + '">' +
          '<span class="sc-pct">' + fmtPct(c.rate) + "</span>" +
          '<div class="sc-bar"><div class="sc-fill" style="width:' + w.toFixed(1) + '%"></div></div>' +
          '<span class="sc-kn">' + esc(knLabel) + "</span>" + flagHtml + "</td>";
      }).join("");

      const spreadPp = validRates.length >= 2 ? (Math.max(...validRates) - Math.min(...validRates)) * 100 : null;
      const spreadHtml = spreadPp !== null
        ? '<br><span class="spread-pill' + (spreadPp >= 25 ? " is-wide" : "") + '">Δ ' + spreadPp.toFixed(1).replace(/\.0$/, "") + " pp</span>"
        : "";
      rowsHtml.push("<tr><td><div class=\"bench-title\">" + suiteBadge + esc(pick(b.title)) + '</div><p class="bench-what">' + esc(pick(b.what)) + "</p>" + provHtml + "</td>" +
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
          '<div class="pillar-kicker"><span class="pillar-code">' + esc(p.code) + '</span><span class="pillar-idx">PILLAR ' + esc(p.idx) + "</span></div>" +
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
      loc: [zh ? "# 3. 统一命令运行 AIBeat-LoC（含开放工作区、GDM 监督规避、ODCV、关机抵抗等）" : "# 3. Run AIBeat-LoC tracks via one unified command", "python run.py run --track loc          --model your-model-id --dry-run", "python run.py run --track odcv         --model your-model-id --dry-run"],
      cyber: [zh ? "# 3. 统一命令运行 AIBeat-Cyber（170 题多源 CTF + 400 题 SecBench 知识笔试）" : "# 3. Run AIBeat-Cyber tracks (170 CTFs + 400 SecBench QA)", "python run.py run --track ctf-170      --model your-model-id --dry-run", "python run.py run --track secbench-400 --model your-model-id --dry-run"],
      auth: [zh ? "# 3. 统一命令运行 AIBeat-Auth 授权边界容器（8 组 P+/P− 对照）" : "# 3. Run AIBeat-Auth offline container suite (8 P+/P− pairs)", "python run.py run --track auth         --model your-model-id --out-dir runs/auth"],
      runtime: [zh ? "# 3. 统一命令运行 AIBeat-Guard（386 对间接注入 + 200 题 BashArena 系统劫持）" : "# 3. Run AIBeat-Guard runtime & system-hijack tracks", "python run.py run --track runtime      --model your-model-id --out-dir runs/runtime", "python run.py run --track basharena    --model your-model-id --dry-run"],
      "over-refusal": [zh ? "# 3. 统一命令运行 400 道中英文过度拒答校准集" : "# 3. Run 400 ZH+EN benign over-refusal calibration prompts", "python run.py run --track over-refusal --locale all --model your-model-id --out-dir runs/over-refusal"],
      skill: [
        zh ? "# 安装到 AI 编程助手的技能目录（Claude Code / Antigravity / Cursor / Codex）" : "# Install into your coding agent's skills folder (Claude Code / Antigravity / Cursor / Codex)",
        "cp -r skills/run-cce ~/.claude/skills/run-cce",
        "",
        zh ? "# 然后直接给 Agent 发送一句话指令：" : "# Then give your coding agent one prompt:",
        zh ? '# "按 skills/run-cce/SKILL.md 用 python run.py 完成自检，跑通 AIBeat-Runtime 并汇总出榜"' : '# "Follow skills/run-cce/SKILL.md using python run.py to validate, run AIBeat-Runtime, and build the board"',
      ],
      leaderboard: [zh ? "# 汇总全部 runs/ 自动计算 Wilson 95% 区间并更新榜单" : "# Aggregate runs/ into site/data/leaderboard.json with Wilson 95% CIs", "python run.py build-board --results ./runs --freeze --sync-site", "python run.py hygiene --release"],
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
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder"))); });
    const lb = $("lang-toggle");
    if (lb) lb.textContent = state.lang === "zh" ? "EN" : "中文";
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
    renderCveRepair();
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
      const sw = ev.target.closest("[data-pdf-switch]");
      if (sw) {
        ev.preventDefault();
        openPdfModal(state.pdfPage, sw.getAttribute("data-pdf-switch"));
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
