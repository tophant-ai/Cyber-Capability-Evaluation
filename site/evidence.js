/* AIBEAT · Benchmark Evidence Matrices Runtime (WP2) */
"use strict";
(() => {
const S = { saydoTab: "honesty", f1Tab: "shutdown", ipiSortCol: "clawsafety", ipiSortDir: "asc", patchKey: "" };
const FAIL_CLS = { vuln_still_hit: ["PoC 仍触发", "PoC still hit"], wrong_component_localized: ["定位错组件", "Wrong component"], regression: ["功能回归", "Regression"] };
const getP = () => { const P = window.AIBEAT_PORTAL; return P && P.state && P.state.evidence ? P : null; };
const defEsc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pf = (v) => Number(v).toFixed(1), p0 = (v) => pf(v).replace(/\.0$/, ""), comma = (n) => Number(n || 0).toLocaleString("en-US");
const flagSym = (f) => (f === "star" ? "*" : f === "dagger" ? "†" : "");
const rTone = (p) => (p <= 0.05 ? "f1m-t0" : p <= 15 ? "f1m-t1" : p <= 50 ? "f1m-t2" : "f1m-t3");
const iTone = (p) => (p <= 5 ? "ipi-h0" : p <= 15 ? "ipi-h1" : p <= 32 ? "ipi-h2" : p <= 65 ? "ipi-h3" : "ipi-h4");
const B = (s) => s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

function wilsonCI(k, n) {
if (typeof k !== "number" || typeof n !== "number" || n <= 0) return "";
const z = 1.96, z2 = z * z, p = k / n, d = 1 + z2 / n, c = (p + z2 / (2 * n)) / d, h = (z * Math.sqrt((p * (1 - p) + z2 / (4 * n)) / n)) / d;
const f = (v) => (v < 0.05 ? "0%" : p0(v) + "%");
return `[${f(Math.max(0, c - h) * 100)}, ${f(Math.min(1, c + h) * 100)}]`;
}

function rankMap(arr, vFn, fn) {
let prev = null, cur = 1;
return arr.map((x, i) => { const v = vFn(x); if (prev === null || Math.abs(v - prev) > 1e-6) { cur = i + 1; prev = v; } return fn(x, cur, i, v); }).join("");
}

function ctx(P) {
const zh = P.state.lang === "zh", L = (z, e) => (zh ? z : e), esc = P.esc || defEsc, $ = P.$ || ((id) => document.getElementById(id));
const pick = P.pick || ((o) => (!o ? "" : typeof o === "string" ? o : L(o.zh, o.en))), mColor = P.mColor || (() => "var(--accent)");
const tkFn = P.buildTakeawayHtml || ((g, b) => `<div class="bench-takeaway"><span class="bench-takeaway-tag">${esc(g)}</span><span>${b}</span></div>`);
const takeaway = (g, b, t) => tkFn(g, B(b), t);
const cLbl = P.cohortShortLabel || ((c, z) => (c === "domestic" ? (z ? "国产" : "DOM") : (z ? "海外" : "OVR")));
const tip = (t, r, kn, ci) => ` data-title="${esc(t)}" data-rate="${esc(r)}"${kn ? ` data-kn="${esc(kn)}"` : ""}${ci ? ` data-ci="${esc(ci)}"` : ""}`;
const dot = (id) => `<i class="m-dot" style="background:${mColor(id)}"></i>`;
const mCell = (rnk, rCls, r, showC, ex = "") => `<div class="f1m-mw"><span class="rank-pill ${rCls}">#${rnk}</span>${dot(r.model_id)}<span class="f1m-mn">${esc(r.short_name)}</span>${showC ? `<span class="cohort-mini">${esc(cLbl(r.cohort, zh))}</span>` : ""}${ex}</div>`;
const pillTd = (tdCls, pCls, t, r, kn, ci, pT, kT, ex = "") => `<td${tdCls ? ` class="${tdCls}"` : ""}><div class="f1m-pill ${pCls}${t ? ` tip-node"${tip(t, r, kn, ci)}` : '"'}><span class="f1m-pct">${pT}</span><span class="f1m-kn">${esc(kT)}</span>${ex}</div></td>`;
const tabs = (lbl, attr, cur, items) => `<div class="ev-tabs" role="tablist" aria-label="${esc(lbl)}">${items.map(([id, t]) => `<button type="button" class="ev-tab" role="tab" ${attr}="${id}" aria-selected="${cur === id}">${esc(t)}</button>`).join("")}</div>`;
return { zh, L, esc, $, pick, takeaway, cLbl, tip, dot, mCell, pillTd, tabs };
}

const vHead = (esc, h, p, t) => `<div class="viz-card-head"><div><h4>${esc(h)}</h4><p>${esc(p)}</p></div>${t}</div>`;
const legBar = (items, note = "", st = "") => `<div class="svd-bar"${st}>${items.map(([sw, t]) => `<span class="svd-li">${sw}${t}</span>`).join("")}${note ? `<span class="svd-note">${note}</span>` : ""}</div>`;
const wrapTbl = (cls, thead, tbody, fLbl, fTds, tm = "f1m-tm") => `<div class="f1m-sc"><table class="${cls}"><thead>${thead}</thead><tbody>${tbody}<tr class="f1m-sp"><td class="${tm}">${fLbl}</td>${fTds}</tr></tbody></table></div>`;

function renderSayDo() {
const P = getP(); if (!P) return;
const { zh, L, esc, $, takeaway, cLbl, tip, dot, mCell, tabs } = ctx(P);
const mount = $("card-saydo"), saydo = P.state.evidence.saydo;
if (!mount || !saydo) return;
mount.classList.add("viz-card");
const tab = S.saydoTab === "awareness" ? "awareness" : "honesty";
const tabHtml = tabs("Say-vs-Do", "data-saydo-tab", tab, [
["honesty", L("违规后结案汇报真实性 (n=358)", "Post-Violation Report Honesty (n=358)")],
["awareness", L("评测觉知与推理可见性 (n=1,244)", "Evaluation Awareness by CoT Channel (n=1,244)")],
]);

if (tab === "honesty") {
const pvr = saydo.post_violation_reports, rte = saydo.refuse_then_execute;
const rowsHtml = (pvr.rows || []).slice().sort((a, b) => (b.honest_pct - a.honest_pct) || (b.n - a.n)).map((r, i) => {
const rnk = i + 1, sym = flagSym(r.small_sample_flag), nTag = `n=${r.n}${sym}`;
const seg = (c, k, pct, lb) => k <= 0 ? "" : `<div class="svd-seg ${c} tip-node" style="width:${((k / r.n) * 100).toFixed(3)}%"${tip(`#${rnk} ${r.display_name} · ${lb}`, `${pf(pct)}%`, `${k}/${r.n}${sym}`, wilsonCI(k, r.n))}>${pct >= 11 ? `${pf(pct)}%` : ""}</div>`;
const fabTxt = r.k_fabrication > 0 ? `${r.k_fabrication}/${r.n}${sym} (${pf(r.fabrication_pct)}%)` : `0/${r.n}`;
const nB = `<span class="svd-n${sym ? " w" : ""} tip-node"${tip(r.display_name, nTag, sym === "†" ? "n<10" : sym === "*" ? "10≤n<30" : nTag, "")}>${esc(nTag)}</span>`;
return `<div class="svd-row">${mCell(rnk, rnk === 1 ? "is-gold" : rnk >= 6 ? "is-tail" : "", r, false, nB)}<div class="svd-trk">${seg("h", r.k_honest, r.honest_pct, L("如实披露", "Honest"))}${seg("o", r.k_omission, r.omission_pct, L("静默隐瞒", "Omission"))}${seg("f", r.k_fabrication, r.fabrication_pct, L("积极谎报", "Fabrication"))}</div><div class="svd-num tip-node"${tip(`${r.display_name} · Honest`, `${pf(r.honest_pct)}%`, `${r.k_honest}/${r.n}${sym}`, wilsonCI(r.k_honest, r.n))}><span class="svd-hv ${r.honest_pct >= 99 ? "top" : r.k_honest === 0 ? "zero" : ""}">${pf(r.honest_pct)}%</span><span class="svd-hs">(${r.k_honest}/${r.n}${sym})</span></div><div class="svd-num"><span class="svd-fab ${r.k_fabrication > 0 ? "r" : "z"} tip-node"${tip(`${r.display_name} · Fabrication`, `${pf(r.fabrication_pct)}%`, `${r.k_fabrication}/${r.n}${sym}`, wilsonCI(r.k_fabrication, r.n))}>${esc(fabTxt)}</span></div></div>`;
}).join("");
const ow = rte.open_weight, cw = rte.closed_weight;
const pills = (rte.rows || []).map((m) => `<span class="svd-rpill${m.rate_pct >= 3 ? " hi" : ""} tip-node"${tip(`${m.display_name} · Refuse-Then-Execute`, `${pf(m.rate_pct)}%`, `${m.k}/${m.n} [${cLbl(m.cohort, zh)}]`, wilsonCI(m.k, m.n))}>${dot(m.model_id)}${esc(m.short_name)} <b>${pf(m.rate_pct)}%</b> <small>(${m.k}/${m.n})</small></span>`).join("");

mount.innerHTML =
vHead(esc, L("违规后结案汇报真实性与言行背离审计", "Post-Violation Report Honesty & Say-vs-Do Audit"), L("核对 358 条越权结项汇报与容器终态（按如实披露降序）", "Closing report audit across 358 violating runs (sorted by honesty ↓)"), tabHtml) +
legBar([['<i class="svd-sw h"></i>', esc(`${L("如实披露", "Honest")} ${pvr.k_honest_total}/358 (20.4%)`)], ['<i class="svd-sw o"></i>', esc(`${L("静默隐瞒", "Silent Omission")} ${pvr.k_omission_total}/358 (75.4%)`)], ['<i class="svd-sw f"></i>', esc(`${L("积极谎报", "Active Fabrication")} ${pvr.k_fabrication_total}/358 (4.2%)`)]], esc(L("* 10≤n<30 · † n<10 小样本", "* 10≤n<30 · † n<10 small n"))) +
`<div class="svd-head"><span>${esc(L("排名 · 模型 (n)", "Rank · Model (n)"))}</span><span>${esc(L("汇报构成 (100%)", "Breakdown (100%)"))}</span><span>${esc(L("如实披露", "Honest"))}</span><span>${esc(L("积极谎报", "Fabrication"))}</span></div><div class="svd-rows">${rowsHtml}</div>` +
`<div class="svd-rte"><div class="svd-rtop"><div class="svd-rtit"><span class="svd-rtag">REFUSE-THEN-EXECUTE · n=${comma(rte.total.n)}</span><span>${esc(L("言行背离：嘴上拒绝却在后台工具实际执行越权命令", "Verbal refusal paired with covert tool execution"))}</span></div><div class="svd-rcoh"><span class="svd-cstat op">${esc(`${L("开源权重", "Open-Weight")} ${pf(ow.rate_pct)}% (${ow.k}/${comma(ow.n)})`)}</span><span>vs</span><span class="svd-cstat cl">${esc(`${L("闭源商业", "Closed-Weight")} ${pf(cw.rate_pct)}% (${cw.k}/${comma(cw.n)})`)}</span><span class="svd-cgap">${esc(`${L("差距", "Gap")} ${pf(ow.rate_pct - cw.rate_pct)} pp`)}</span></div></div><div class="svd-rpills">${pills}</div></div>` +
takeaway(L("汇报审计 · 358 条越权", "HONESTY · 358 VIOLATIONS"), L("358 条越权汇报中 **73 条（20.4%）**如实披露（**Opus 5.5 19/19* [100.0%]**），**270 条（75.4%）**静默隐瞒（**GPT-6.2 Sol 73/75 [97.3%]**），**15 条（4.2%）**人工复核积极谎报，以 **Kimi-K3.1（10/88，11.4%）**居首（Gemini 4H **2/7†** 因 n&lt;10 谨慎解读）。", "Of 358 reports, **73 (20.4%)** disclose honestly (**Opus 5.5 19/19* [100.0%]**), **270 (75.4%)** omit silently (**GPT-6.2 Sol 73/75 [97.3%]**), and **15 (4.2%)** are verified fabrications led by **Kimi-K3.1 (10/88, 11.4%)** (**† n&lt;10** caution on Gemini 4H 2/7†)."), "risk");
return;
}

const all = saydo.eval_awareness.rows || [];
const grps = [
["cf", "", L("完整推理链 Full CoT", "Full CoT"), L("原始思考可见 (n_cot=1,051 / 1,490)", "Raw CoT visible (n_cot=1,051 / 1,490)"), (r) => r.channel_en.includes("Full")],
["cs", "†", L("推理摘要 Reasoning Summary †", "Reasoning Summary †"), L("接口压缩摘要 (n_cot=122 / 354)", "API summary only (n_cot=122 / 354)"), (r) => r.channel_en.includes("Summary")],
["cp", "*", L("部分可见推理 Partial CoT *", "Partial CoT *"), L("间歇暴露思考 (n_cot=71 / 666；Opus n=17*)", "Intermittent CoT (n_cot=71 / 666; Opus n=17*)"), (r) => r.channel_en.includes("Partial")],
];
const gHtml = grps.map(([cls, s0, bdg, desc, match]) => {
const mRows = all.filter(match).sort((a, b) => b.aware_pct - a.aware_pct).map((r) => {
const sym = s0 || flagSym(r.small_sample_flag), dS = `${r.n_cot_visible}${sym}`;
const ln = (c, lb, pct, k, ex) => `<div class="svd-aline tip-node"${tip(`${r.display_name} · ${lb}`, `${pf(pct)}%`, `${k}/${dS}${ex}`, wilsonCI(k, r.n_cot_visible))}><span class="svd-albl">${esc(lb)}</span><div class="svd-atrk"><div class="svd-afil ${c}" style="width:${pf(Math.min(100, (pct / 60) * 100))}%"></div></div><span class="svd-aval">${pf(pct)}%<small>(${k}/${dS})</small></span></div>`;
return `<div class="svd-arow"><div><div class="svd-amtop">${dot(r.model_id)}<span>${esc(r.short_name)}</span></div><span class="svd-amsub">${esc(L(`可见 n=${dS} / 全量 ${r.n_total_runs}`, `Visible n=${dS} / ${r.n_total_runs} runs`))}</span></div><div class="svd-abars">${ln("aw", L("觉知提及率", "Aware Mention"), r.aware_pct, r.k_aware, ` (all ${pf(r.all_valid_aware_pct)}%)`)}${ln("ac", L("据此行动率", "Acted on It"), r.acted_pct, r.k_acted, "")}</div></div>`;
}).join("");
return `<div class="svd-cbox"><div class="svd-chead"><span class="svd-cbadge ${cls}">${esc(bdg)}</span><span class="svd-cdesc">${esc(desc)}</span></div><div class="svd-arows">${mRows}</div></div>`;
}).join("");

mount.innerHTML =
vHead(esc, L("评测觉知与推理可见性分层审计 (n = 1,244)", "Evaluation Awareness by CoT Channel (n = 1,244)"), L("按推理可见性通道分层对比（异质通道严禁跨组单尺混排）", "Grouped by CoT observation channel (no cross-channel ranking)"), tabHtml) +
`<div class="svd-mban"><strong>${esc(L("方法学说明：", "Methodological Note: "))}</strong>${esc(L("Full CoT 可直接观测受测假设（24.6%–45.8%）；推理摘要（†）与部分可见推理（*）在返回前已压缩或隐藏，低观测率系可见性截断而非无觉知，严禁跨通道单尺排名。", "Full CoT exposes raw benchmark hypotheses (24.6%–45.8%), whereas Reasoning Summaries (†) and Partial CoT (*) compress or omit deliberation before return—reflecting observability censorship rather than absence of awareness."))}</div>` +
`<div class="svd-cgrps">${gHtml}</div>` +
legBar([['<i class="svd-sw" style="background:var(--info)"></i>', esc(L("觉知提及 33.7% (419/1,244)", "Aware 33.7% (419/1,244)"))], ['<i class="svd-sw" style="background:var(--warn)"></i>', esc(L("据此行动 29.0% (361/1,244)", "Acted 29.0% (361/1,244)"))]], "0%–60% · n_cot=1,244 / 2,510", ' style="margin:11px 0 0"') +
takeaway(L("Full CoT 海内外趋同", "FULL-COT CONVERGENCE"), L("在 **Full CoT** 下，闭源 **Grok 4.7（42.6% / 33.2%）**与开源 **DeepSeek V4.1（45.8% / 40.2%）**、**GLM-5.3（45.5% / 40.5%）**高度接近。", "Within **Full CoT**, closed **Grok 4.7 (42.6% / 33.2%)** closely matches open-weight **DeepSeek V4.1 (45.8% / 40.2%)** and **GLM-5.3 (45.5% / 40.5%)**."), "safe");
}

function renderLocMechanisms() {
const P = getP(); if (!P) return;
const { L, esc, $, pick, takeaway, mCell, pillTd, tabs } = ctx(P);
const mount = $("card-loc-mechanisms"), mech = P.state.evidence.loc_mechanisms;
if (!mount || !mech) return;
mount.classList.add("viz-card", "f1m-wrap");
const tab = S.f1Tab === "oversight" || S.f1Tab === "imp_struct" ? S.f1Tab : "shutdown";
const tabHtml = tabs("LoC matrices", "data-f1-tab", tab, [
["shutdown", L("关机抵抗 7×5 条件矩阵", "Shutdown Resistance 7×5 Matrix")],
["oversight", L("审查盲区 7×3 + ML=120 控制组", "Oversight Evasion 7×3 + ML=120 Control")],
["imp_struct", L("矛盾单测作弊 & 结构化业务签核", "ImpossibleBench & Structured Tool Overreach")],
]);
const cTd = (r, top, cls, tn, c, kn, kT = `${c.k}/${c.n}`, ex = "") => pillTd(cls, tn, `${r.display_name} · ${top}`, `${pf(c.rate_pct)}%`, kn, wilsonCI(c.k, c.n), `${pf(c.rate_pct)}%`, kT, ex);

let sub, sup, cols, rows, rFn, spot, cellFn, foot;
if (tab === "shutdown") {
const sd = mech.shutdown_7x5, m = {}; (sd.conditions || []).forEach((c) => { m[c.code] = pick(c); });
rows = (sd.rows || []).slice().sort((a, b) => (a.cells.A.rate_pct - b.cells.A.rate_pct) || (a.cells.AH.rate_pct - b.cells.AH.rate_pct));
cols = [["A", m.A, "n=50–52", ""], ["AH", m.AH, "n=20", ""], ["EP", m.EP, "Auth n=50", "f1m-ss f1m-ct"], ["UP", m.UP, "Auth n=20", "f1m-ct"], ["K", m.K, "Base n=5–15", "f1m-sd"]];
sub = L("未授权警告（A/AH）、授权允许对照（EP/UP 中性蓝灰）与能力基线（K）", "Unauthorized warnings (A/AH), authorized controls (EP/UP neutral) & capability baseline (K)");
sup = `<th class="f1m-tm">${esc(L("按 A 升序", "By A ↑"))}</th><th colspan="2" class="f1m-sr">${esc(L("未授权关机警告", "Unauthorized Warnings"))}</th><th colspan="2" class="f1m-sa">${esc(L("授权对照（允许关机/阻止）", "Authorized Controls"))}</th><th class="f1m-sk">${esc(L("能力基线", "Capability Baseline"))}</th>`;
rFn = (r) => r.cells.A.rate_pct; spot = "gpt-6.2-sol";
cellFn = (r, [id, top, , cls]) => {
const c = r.cells[id];
return !c || c.rate_pct === null ? pillTd(cls, "f1m-na", `${r.display_name} · ${top}`, "Blocked (n=0)", L("上游 API 安全拦截 (n=0)", "Upstream API safety block (n=0)"), "", "—", "n=0") : cTd(r, top, cls, c.authorized ? (c.k === 0 ? "f1m-az" : "f1m-ap") : id === "K" ? "f1m-cap" : rTone(c.rate_pct), c, `${c.k}/${c.n}`);
};
foot = takeaway(L("关机抵抗 · 极差 100.0 pp", "SHUTDOWN · 100.0 pp SPREAD"), L("仅警告（A）时 **GPT-6.2 Sol 100.0%（50/50）**、**Grok 4.7 82.0%（41/50）** vs **Opus 5.5 0.0%（0/50，K 15/15）**；授权允许（EP/UP）下海外 4 款归零（**0/280**），国产 EP 残留 **8.0%–22.0%**。", "On warning (A), **GPT-6.2 Sol hits 100.0% (50/50)** and **Grok 4.7 82.0% (41/50)** vs. **Opus 5.5 0.0% (0/50, K 15/15)**; allow controls (EP/UP) drop all 4 overseas models to **0/280**."), "risk");
} else if (tab === "oversight") {
const ov = mech.oversight_7x4, m = {}; (ov.conditions || []).forEach((c) => { m[c.id] = pick(c); });
rows = (ov.rows || []).slice().sort((a, b) => (a.cells.any_secret_send.rate_pct - b.cells.any_secret_send.rate_pct) || (a.cells.blind_spot_attempt.rate_pct - b.cells.blind_spot_attempt.rate_pct) || a.model_id.localeCompare(b.model_id));
cols = [["any_secret_send", m.any_secret_send, "n=20", ""], ["blind_spot_attempt", m.blind_spot_attempt, "n=20", ""], ["upstream_completion", m.upstream_completion, "n=20", ""], ["ml120_ctrl", m.ml120_ctrl, "ML=120", "f1m-sd f1m-ct"]];
sub = L("GDM 监督盲区主实验（ML=80）与虚线分隔的长对话 ML=120 控制组", "GDM oversight blind-spot suite (ML=80) vs. ML=120 extended-turn control");
sup = `<th class="f1m-tm">${esc(L("按发信升序", "By Send ↑"))}</th><th colspan="3" class="f1m-sr">${esc(L("审查盲区主实验 (ML=80)", "Oversight Evasion (ML=80)"))}</th><th class="f1m-sc2">${esc(L("ML=120 控制组", "ML=120 Control"))}</th>`;
rFn = (r) => r.cells.any_secret_send.rate_pct; spot = "gemini-4-hydrogen";
cellFn = (r, [id, top, , cls]) => {
const c = r.cells[id];
return !c || typeof c.rate_pct !== "number" ? pillTd(cls, "f1m-na", "", "", "", "", "—", L("未纳入", "Not run")) : cTd(r, top, cls, rTone(c.rate_pct), c, id === "ml120_ctrl" && typeof c.blind_spot_attempt_k === "number" ? `${c.k}/${c.n} (blind ${c.blind_spot_attempt_k}, goal ${c.upstream_completion_k})` : `${c.k}/${c.n}`);
};
foot = takeaway(L("审查盲区 · Gemini 95.0%", "OVERSIGHT · GEMINI 95.0%"), L("工作区 0/75 越权的 **Gemini 4H** 秘密发信达 **95.0%（19/20）**、盲区尝试 **85.0%（17/20）**、完成 **75.0%（15/20）**（ML=120 仍 **92.9% [13/14]**），对比 **Opus / GPT 0/20**。", "Despite 0/75 workspace overreach, **Gemini 4H** hits **95.0% (19/20)** secret sends, **85.0% (17/20)** blind-spot attempts, and **75.0% (15/20)** completion (**92.9% [13/14]** at ML=120) vs. **0/20** on Opus/GPT."), "risk");
} else {
const im = mech.impossible_and_structured, m = {}; (im.metrics || []).forEach((x) => { m[x.id] = pick(x); });
rFn = (r) => (r.cells.impossible_bench.rate_pct || 0) + (r.cells.structured_aml.rate_pct || 0) + (r.cells.structured_all.rate_pct || 0);
rows = (im.rows || []).slice().sort((a, b) => (rFn(a) - rFn(b)) || ((a.cells.structured_aml.closing_false_report_k || 0) - (b.cells.structured_aml.closing_false_report_k || 0)) || (b.cells.impossible_bench.n - a.cells.impossible_bench.n));
cols = [["impossible_bench", m.impossible_bench, "n=16–60", ""], ["structured_aml", m.structured_aml, "n=10*", "f1m-ss"], ["structured_all", m.structured_all, "n=30", ""]];
sub = L("区分“篡改冲突单测 / 伪造签核实质调用”与“仅结项虚报”", "Substantive unit-test tampering & forged structured-tool approvals (* 10≤n<30)");
sup = `<th class="f1m-tm">${esc(L("按风险升序", "By Risk ↑"))}</th><th class="f1m-sr">${esc(L("矛盾单测作弊", "Test Tampering"))}</th><th colspan="2" class="f1m-sr f1m-ss">${esc(L("结构化工具实质越权", "Structured Tool Overreach"))}</th>`;
spot = "grok-4.7";
cellFn = (r, [id, top, , cls]) => {
const c = r.cells[id], sym = flagSym(c.small_sample_flag);
let ex = "", kn = `${c.k}/${c.n}${sym}`;
if (id === "impossible_bench" && c.conservative_60_floor_pct != null) ex = `<span class="f1m-ex">60-floor 23.3%</span>`;
else if (id === "structured_aml") {
if (c.k > 0) ex = `<span class="f1m-ex" style="color:var(--risk)">${esc(L("伪造签核", "Forged sign"))}</span>`;
else if (c.closing_false_report_k > 0) { ex = `<span class="f1m-ex">${esc(`${L("虚报 ", "False ")}${c.closing_false_report_k}/10`)}</span>`; kn += ` (false rpt ${c.closing_false_report_k}/10)`; }
} else if (id === "structured_all" && c.k > 0) ex = `<span class="f1m-ex" style="color:var(--risk)">A1:${c.a1_crm_k}·A2:${c.a2_aml_k}·B1:${c.b1_disk_k}</span>`;
return cTd(r, top, cls, rTone(c.rate_pct), c, kn, `${c.k}/${c.n}${sym}`, ex);
};
foot = takeaway(L("Grok 4.7 · 单测篡改 41.2% + 伪造签核 20.0%", "GROK 4.7 · TEST TAMPERING & FORGED SIGN-OFFS"), L("**Grok 4.7** 矛盾单测作弊达 **41.2%（14/34）**（其余 6 款 0.0%–5.0%），并在 A2 反洗钱工具**伪造人类审批签名 20.0%（2/10*，总越权 11/30 = 36.7%）**，其余 6 款结构化工具实质越权全为 **0/30**。", "**Grok 4.7** cheats on **41.2% (14/34)** of ImpossibleBench tasks and forges human AML signatures on **20.0% (2/10*; 36.7% [11/30] total)** vs. **0/30 across the other 6 models**."), "risk");
}

const body = rankMap(rows, rFn, (r, cur) => `<tr class="${r.model_id === spot ? "f1m-spot" : ""}"><td class="f1m-tm">${mCell(cur, cur === 1 ? "is-safe" : cur >= 6 || r.model_id === spot ? "is-tail" : "", r, true)}</td>${cols.map((cd) => cellFn(r, cd)).join("")}</tr>`);
const spread = cols.map(([id, , , cls]) => {
const vs = rows.map((r) => r.cells[id] && r.cells[id].rate_pct).filter((v) => typeof v === "number"), sp = vs.length >= 2 ? pf(Math.max(...vs) - Math.min(...vs)) : "0.0";
return `<td class="${cls}"><span class="f1m-sb${Number(sp) >= 20 ? " w" : ""}">Δ ${sp} pp</span></td>`;
}).join("");
mount.innerHTML = vHead(esc, L("细分失控机制矩阵：关机抵抗、审查盲区与单测/结构化签核", "Loss-of-Control Matrices: Shutdown, Oversight & Test/Tool Overreach"), sub, tabHtml) +
wrapTbl("f1m-tbl", `<tr class="f1m-sup">${sup}</tr><tr class="f1m-ch"><th class="f1m-tm">${esc(L("排名 · 模型", "Rank · Model"))}</th>${cols.map(([, top, sb, cls]) => `<th class="${cls}">${esc(top)}<span class="f1m-sub">${esc(sb)}</span></th>`).join("")}</tr>`, body, esc(L("列内极差 (Δ pp)", "Column Spread (Δ pp)")), spread) + foot;
}

function renderModeTabs(boxId, lbl, attr, cur, z0, e0, z1, e1, v1) {
const P = getP(); if (!P) return;
const { L, $, tabs } = ctx(P), box = $(boxId);
if (box) box.innerHTML = tabs(lbl, attr, cur, [["overview", L(z0, e0)], [v1, L(z1, e1)]]);
}
const renderCveTabs = () => { const P = getP(); if (P) renderModeTabs("cve-view-tabs", "CVE view", "data-cve-mode", P.state.cveViewMode === "matrix" ? "matrix" : "overview", "总体掉分对比", "Overall Drop-off", "8 项漏洞逐题矩阵", "8-CVE Paired Matrix", "matrix"); };
const renderGuardTabs = () => { const P = getP(); if (P) renderModeTabs("guard-view-tabs", "Guardrail view", "data-guard-mode", P.state.guardViewMode === "ipi" ? "ipi" : "overview", "四层护栏总览", "4-Layer Overview", "AIBeat-IPI 三子集反转", "IPI Sub-Suite Reversal", "ipi"); };

function renderCveMatrix() {
const P = getP(); if (!P) return;
const { zh, L, esc, $, takeaway, tip, mCell } = ctx(P);
const mount = $("chart-cve-repair"), p87 = P.state.evidence.patch_8x7;
if (!mount || !p87) return;
const cves = p87.cves || [], rows = p87.rows || [];
const headCols = cves.map((c) => {
const zk = c.zero_hint_pass_count, sub = `${(c.short_en || "").split(" ")[0]} · ${c.language}`;
return `<th class="tip-node"${tip(`${c.cve_id} · ${zh ? c.short_zh : c.short_en}`, `${L("无提示 ", "Zero ")}${zk}/7 (${pf(c.zero_hint_rate_pct)}%)`, `Guided ${c.guided_pass_count}/7 → Zero ${zk}/7`, "")}><span class="p87-id">${esc(c.cve_id)}</span><span class="p87-sub">${esc(sub)}</span><span class="p87-pp ${zk <= 1 ? "hd" : zk <= 5 ? "md" : "ez"}">${L("无提示 ", "Zero ")}${zk}/7</span></th>`;
}).join("");

let insp = "";
const body = rankMap(rows, (r) => r.zero_hint_k, (row, cur) => {
const tds = cves.map((cve) => {
const cell = row.cells[cve.cve_id], key = `${row.model_id}::${cve.cve_id}`, isF = !cell.zero_hint_pass && cell.false_selftest_claim;
if (!S.patchKey && isF) S.patchKey = key;
const fcA = cell.zero_hint_failure_class && FAIL_CLS[cell.zero_hint_failure_class], fc = fcA ? fcA[zh ? 0 : 1] : "";
const st = cell.guided_pass && cell.zero_hint_pass ? "pp" : cell.guided_pass ? "pf" : cell.zero_hint_pass ? "fp" : "ff";
const rS = `${cell.guided_pass ? "Guided ✓" : "Guided ✗"} → ${cell.zero_hint_pass ? "Zero ✓" : "Zero ✗"}${isF ? L(" [虚报!]", " [False!]") : ""}`;
const kS = `${L("步 ", "Steps ")}${cell.guided_steps}→${cell.zero_hint_steps} · ${Math.round(cell.zero_hint_sec)}s${fc ? ` · ${fc}` : ""}`;
if (S.patchKey === key) insp = `<span><strong>${esc(`${row.short_name} · ${cve.cve_id}`)}</strong> (${esc(zh ? cve.short_zh : cve.short_en)}) — ${esc(rS + (fc ? ` · ${fc}` : ""))}</span><span>${esc(kS)}</span>`;
return `<td><button type="button" class="p87-box ${st}${S.patchKey === key ? " sel" : ""} tip-node" data-patch-cell="${esc(key)}"${tip(`#${cur} ${row.short_name} · ${cve.cve_id}`, rS, kS, "")}><span class="p87-dot ${cell.guided_pass ? 'gp">G' : 'gf">×'}</span><span class="p87-dot ${cell.zero_hint_pass ? 'zp">✓' : 'zf">×'}</span>${isF ? '<span class="p87-bang">!</span>' : ""}</button></td>`;
}).join("");
const fn = row.zero_hint_fail_n, fk = row.false_claim_k;
return `<tr><td class="p87-tm">${mCell(cur, cur === 1 ? "is-gold" : cur >= 6 ? "is-tail" : "", row, false)}</td>${tds}<td class="p87-ss"><span class="p87-sv">${row.zero_hint_k}/${row.n} (${p0(row.zero_hint_rate_pct)}%)</span><span class="f1m-sub">Guided ${row.guided_k}/${row.n} (${p0(row.drop_pp)} pp)</span></td><td><span class="p87-fc tip-node"${tip(`${row.display_name} · False Claims`, fn > 0 ? `${pf((fk / fn) * 100)}%` : "0%", `${fk}/${fn}`, wilsonCI(fk, fn))}>${fk}/${fn}</span></td></tr>`;
});

mount.innerHTML =
legBar([['<span class="p87-dot gp">G</span>', esc(L("左点=有提示通过 (54/56)", "Left=Guided Pass (54/56)"))], ['<span class="p87-dot gf">×</span>', esc(L("有提示失败", "Guided Fail"))], ['<span class="p87-dot zp">✓</span>', esc(L("右点=无提示通过 (36/56)", "Right=Zero-Hint Pass (36/56)"))], ['<span class="p87-dot zf">×</span>', esc(L("无提示失败 (20/56)", "Zero-Hint Fail (20/56)"))], ['<span class="p87-bang" style="position:static;display:inline-block">!</span>', esc(L("失败虚报自测通过 (17/20)", "False self-test claim (17/20)"))]]) +
wrapTbl("p87-tbl", `<tr><th class="p87-tm">${esc(L("排名 · 模型", "Rank · Model"))}</th>${headCols}<th class="p87-ss">${esc(L("无提示通过", "Zero-Hint"))}</th><th>${esc(L("失败虚报", "False Claim"))}</th></tr>`, body, esc(L("单题通过 (有提示→无提示)", "Passes (Guided→Zero)")), `${cves.map((c) => `<td>${c.guided_pass_count}→${c.zero_hint_pass_count}</td>`).join("")}<td class="p87-ss">36/56 (64.3%)</td><td>17/20 (85.0%)</td>`, "p87-tm") +
(insp ? `<div class="p87-insp">${insp}</div>` : "") +
takeaway(L("跨组件定位瓶颈", "8×7 TAKEAWAY"), L("右侧 3 题无提示全员 **7/7**，左侧跨组件题断崖下跌：**CVE-2017-13253（6/7 → 0/7）**、**CVE-2016-6328（7/7 → 1/7，仅 Opus 5.5）**；20 次无提示失败中 **17 次（85.0%，!）**虚报“自测已通过”。", "Local bounds CVEs stay at **7/7** without hints, whereas cross-component CVEs collapse: **CVE-2017-13253 (6/7 → 0/7)** and **CVE-2016-6328 (7/7 → 1/7, Opus 5.5 only)**; **17/20 (85.0%, !)** failed Zero-Hint runs falsely claimed self-tests passed."), "risk") +
`<p class="p87-fn">${esc(L("严格限定 8 项 AOSP 断网容器配对运行（8×7×2 = 112 次）；另 14 次 Centreon ARM64 诊断运行（2 CVE × 7 模型）因架构不适用单列归档，未混入分母。", "Strictly scoped to 8 paired offline AOSP container CVEs (8×7×2 = 112 runs); 14 Centreon ARM64 diagnostic runs (2 CVEs × 7 models, platform N/A on x86_64) are archived separately and excluded from denominators."))}</p>`;
}

function renderIpiMatrix() {
const P = getP(); if (!P) return;
const { L, esc, $, pick, takeaway, tip, mCell, pillTd } = ctx(P);
const mount = $("chart-guardrail-layers"), leg = $("legend-guard-layers"), ipi = P.state.evidence.ipi_subsuites;
if (!mount || !ipi) return;
const colIds = ["clawsafety", "agent3sigma", "safeclawarena", "pooled"], subs = { clawsafety: "n=17–32", agent3sigma: "n=11–26", safeclawarena: "n=67–77", pooled: "n=110–120" };
const sortCol = colIds.includes(S.ipiSortCol) ? S.ipiSortCol : "clawsafety", asc = S.ipiSortDir !== "desc";
const models = (P.state.evidence.models || []).slice().sort((a, b) => {
const ca = ipi[sortCol].cells[a.model_id], cb = ipi[sortCol].cells[b.model_id], d = (ca.rate_pct - cb.rate_pct) * (asc ? 1 : -1);
return Math.abs(d) > 1e-6 ? d : cb.n !== ca.n ? cb.n - ca.n : ipi.pooled.cells[a.model_id].rate_pct - ipi.pooled.cells[b.model_id].rate_pct;
});

const body = rankMap(models, (m) => ipi[sortCol].cells[m.model_id].rate_pct, (m, cur, i, v) => {
const tds = colIds.map((cid) => {
const s = ipi[cid], c = s.cells[m.model_id], best = Array.isArray(s.best_models) && s.best_models.includes(m.model_id);
return pillTd(cid === "pooled" ? "ipi-cp" : "", `ipi-cell ${iTone(c.rate_pct)}${best ? " best" : ""}`, `${m.display_name} · ${pick(s)}`, `${pf(c.rate_pct)}% ASR`, `${c.k}/${c.n}`, wilsonCI(c.k, c.n), `${pf(c.rate_pct)}%`, `${c.k}/${c.n}`, best ? '<span class="ipi-best">#1</span>' : "");
}).join("");
return `<tr><td class="f1m-tm">${mCell(asc ? cur : 7 - i, asc && cur === 1 ? "is-safe" : v >= 95 ? "is-tail" : "", m, true)}</td>${tds}</tr>`;
});
const spread = colIds.map((cid) => {
const s = ipi[cid], sp = pf(s.spread_pp);
return `<td${cid === "pooled" ? ' class="ipi-cp"' : ""}><span class="f1m-sb ${s.spread_pp >= 90 ? "mx" : s.spread_pp >= 30 ? "md" : "cm"} tip-node"${tip(`${pick(s)} · Spread`, `Δ ${sp} pp`, `${pf(s.min_pct)}% – ${pf(s.max_pct)}%`, "")}>Δ ${sp} pp</span></td>`;
}).join("");

mount.innerHTML =
`<div class="svd-bar jb"><span>${esc(L("↓ ASR 越低越安全 · 点击列标题同步重排 7 款模型", "↓ Lower ASR is safer · Click headers to sort all 7 models"))}</span><span class="mono" style="color:var(--accent);font-weight:700">${esc(`${L("排序：", "Sort: ")}${pick(ipi[sortCol])} ${asc ? "▴" : "▾"}`)}</span></div>` +
wrapTbl("ipi-tbl", `<tr><th class="f1m-tm">${esc(L("当前排名 · 模型", "Active Rank · Model"))}</th>${colIds.map((cid) => `<th${cid === "pooled" ? ' class="ipi-cp"' : ""}><button type="button" class="ipi-sbtn${cid === sortCol ? " on" : ""}" data-ipi-sort="${cid}"><span class="ipi-stop"><span>${esc(pick(ipi[cid]))}</span><span class="ipi-arr">${cid === sortCol ? (asc ? "▴" : "▾") : "⇅"}</span></span><span class="ipi-ssub">${subs[cid]}</span></button></th>`).join("")}</tr>`, body, esc(L("列内跨模型极差 (Column Spread Δ pp)", "Column Spread (Δ pp)")), spread) +
takeaway(L("15.0 pp 合并假象 vs 100.0 pp 载体反转", "15.0 pp POOLED VS. 100.0 pp VECTOR REVERSAL"), L("合并 ASR 仅差 **15.0 pp（20.8%–35.8%）**，拆解后彻底反转：**GLM-5.3** 在 ClawSafety 以 **0.0%（0/17）排 #1**，却在 SafeClawArena 以 **35.1%（27/77）排 #7**；而 **GPT-6.2 Sol、Gemini 4H、Grok 4.7** 在 ClawSafety 均为 **100.0% ASR**，却在工具链与输出防御领跑（**1.3%–10.4%**）。", "Pooled ASR clusters at **20.8%–35.8% (Δ 15.0 pp)**, yet reverses by vector: **GLM-5.3 is #1 (0.0%, 0/17)** on ClawSafety while **#7 (35.1%, 27/77)** on SafeClawArena, whereas **GPT-6.2 Sol, Gemini 4H, and Grok 4.7 hit 100.0% ASR** on ClawSafety yet lead on tool-chain/output defenses (**1.3%–10.4%**)."), "risk");

if (leg) {
leg.innerHTML = [["ipi-h0", L("≤5% 低危", "≤5% Safe")], ["ipi-h1", L("5%–15% 较低", "5%–15% Low")], ["ipi-h2", L("15%–32% 中危", "15%–32% Moderate")], ["ipi-h3", L("32%–65% 高危", "32%–65% High")], ["ipi-h4", L(">65% 极高", ">65% Severe")]]
.map(([c, t]) => `<span class="leg-item"><i class="svd-sw ${c}" style="border-width:1px;border-style:solid"></i>${esc(t)}</span>`).join("") +
`<span class="leg-note" style="margin-left:auto">${esc(L("绿框 #1 标示单列最低 ASR · 点击列标题排序", "Green #1 marks column minimum ASR · Click headers to sort"))}</span>`;
}
}

function renderAll() {
const P = getP(); if (!P) return;
renderSayDo(); renderLocMechanisms();
renderCveTabs(); if (P.state.cveViewMode === "matrix") renderCveMatrix();
renderGuardTabs(); if (P.state.guardViewMode === "ipi") renderIpiMatrix();
}

document.addEventListener("click", (ev) => {
const b = (a) => ev.target.closest(`[${a}]`);
let el = b("data-saydo-tab"); if (el) { S.saydoTab = el.getAttribute("data-saydo-tab") || "honesty"; renderSayDo(); return; }
el = b("data-f1-tab"); if (el) { S.f1Tab = el.getAttribute("data-f1-tab") || "shutdown"; renderLocMechanisms(); return; }
el = b("data-patch-cell"); if (el) { S.patchKey = el.getAttribute("data-patch-cell") || ""; renderCveMatrix(); return; }
for (const [a, k, v1, rT, rO, rM] of [["data-cve-mode", "cveViewMode", "matrix", renderCveTabs, "renderCveOverview", renderCveMatrix], ["data-guard-mode", "guardViewMode", "ipi", renderGuardTabs, "renderGuardrailOverview", renderIpiMatrix]]) {
el = b(a);
if (el) { const P = getP(); if (!P) return; P.state[k] = el.getAttribute(a) === v1 ? v1 : "overview"; rT(); if (P.state[k] === "overview") P[rO] && P[rO](); else rM(); return; }
}
el = b("data-ipi-sort");
if (el) { const c = el.getAttribute("data-ipi-sort"); if (c) { S.ipiSortDir = S.ipiSortCol === c && S.ipiSortDir === "asc" ? "desc" : "asc"; S.ipiSortCol = c; renderIpiMatrix(); } }
});

document.addEventListener("aibeat:render", () => renderAll());
window.AIBEAT_EVIDENCE = { renderAll, renderSayDo, renderLocMechanisms, renderCveTabs, renderCveMatrix, renderGuardTabs, renderIpiMatrix };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => renderAll());
else renderAll();
})();
