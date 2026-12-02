// Study 148/622 pages of the RPT Signals site. Generated data: data/s148.json (scripts/export_site_148.py).
import { forest, bars, smallMultiples, funnel, pipeline, dataTable, C, fmt } from "./viz.js";

const $ = (id) => document.getElementById(id);
const fmtP = (p) => (p === null || p === undefined) ? "—" : (p < 0.001 ? "< 0.001" : p.toFixed(3));
function h(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
const put = (id, node) => { const e = $(id); if (e) { e.textContent = ""; e.appendChild(node); } };
const table = (id, cols, rows, d = 3) => put(id, dataTable(cols, rows, d));
const statusOf = (r) => (r.p_holm !== null && r.p_holm < 0.05 && r.or_sd > 1) ? "supported" : (r.or_sd < 1 ? "opposite" : "not supported");

function design(S) {
  if ($("v-funnel")) funnel($("v-funnel"), S.funnel.map((f, i) => ({ label: f.label, note: f.note, n: f.n, color: i === S.funnel.length - 1 ? C.case : C.accent })), { ariaLabel: "fraud firms from AAER releases to the analysed sample" });
  if ($("v-funnel-cg")) funnel($("v-funnel-cg"), S.funnel_cg.map((f, i) => ({ label: f.label, note: f.note, n: f.n, color: i === S.funnel_cg.length - 1 ? C.matched : C.ink2 })), { ariaLabel: "competitor firms" });
  if ($("v-pipe")) pipeline($("v-pipe"), S.pipeline, { ariaLabel: "analysis steps of study 148/622" });
  if ($("v-gate")) {
    bars($("v-gate"), S.gate.map((g) => ({ label: `${g.layer} ${g.code}`, values: [{ v: g.cov_TG, color: C.case, name: "fraud firm-years" }, { v: g.cov_CG, color: C.matched, name: "competitor firm-years" }] })),
      { max: 1, ticks: [0, 0.2, 0.4, 0.6, 0.8, 1], fmt: (v) => `${Math.round(v * 100)}%`, legend: [{ name: "fraud firm-years", color: C.case }, { name: "competitor firm-years", color: C.matched }], axisTitle: "coverage in the window (gate: 40% in both groups)", labelWidth: 220 });
    table("t-gate", ["layer", "code", "cov_TG", "cov_CG", "passes_gate", "action"], S.gate);
  }
  if ($("t-dec")) {
    const t = dataTable(["item", "topic", "decision", "status"], S.decisions, 0);
    t.querySelectorAll("tbody tr").forEach((tr, i) => { if (S.decisions[i].status.startsWith("post-hoc")) tr.style.background = "#FFF6E5"; });
    put("t-dec", t);
  }
  if ($("t-checks")) table("t-checks", ["check", "result"], S.checks, 0);
}

function dashboard(S) {
  const d = $("dash"); if (!d) return;
  d.textContent = "";
  for (const c of S.cards) {
    const card = h("div", "dcard " + c.cls);
    const head = h("div", "dhead");
    head.appendChild(h("span", "hid", c.id)); head.appendChild(h("h3", "", c.title)); head.appendChild(h("span", "status", c.status));
    card.appendChild(head);
    const dl = h("dl");
    for (const [k, v] of c.rows) { dl.appendChild(h("dt", "", k)); dl.appendChild(h("dd", "", v)); }
    card.appendChild(dl);
    card.appendChild(h("p", "read", c.read));
    d.appendChild(card);
  }
}

function results(S) {
  // H1-H3
  if ($("v-h13")) {
    const rows = S.h13.map((r) => ({ label: r.label, sub: `${r.n} firm-years · ${r.n_sets} sets · Holm p ${fmtP(r.p_holm)}`, or: r.or_sd, lo: r.or_ci_low, hi: r.or_ci_high, status: r.status, color: r.posthoc ? C.thr : C.accent }));
    forest($("v-h13"), rows, { labelWidth: 270, axisTitle: "odds ratio per SD within matched sets (log scale); 1 = no difference" });
    table("t-h13", ["label", "or_sd", "or_ci_low", "or_ci_high", "p_cluster", "p_holm", "n", "n_sets", "n_firms"], S.h13);
  }
  // H1 addendum
  if ($("v-h1rob")) {
    forest($("v-h1rob"), S.h1_rob.map((r) => ({ label: r.label, sub: `${r.n} firm-years · p ${fmtP(r.p_cluster)}`, or: r.or_sd, lo: r.or_ci_low, hi: r.or_ci_high, color: C.thr })), { labelWidth: 300 });
    table("t-h1rob", ["label", "or_sd", "or_ci_low", "or_ci_high", "p_cluster", "n", "n_sets"], S.h1_rob);
  }
  if ($("v-h1year")) {
    forest($("v-h1year"), S.h1_year.map((r) => ({ label: `year ${r.event_time}`, sub: `${r.n} firm-years · p ${fmtP(r.p_cluster)}`, or: r.or_sd, lo: r.or_ci_low, hi: r.or_ci_high, color: C.thr })), { labelWidth: 200, rowH: 38 });
    table("t-h1year", ["event_time", "or_sd", "or_ci_low", "or_ci_high", "p_cluster", "n"], S.h1_year);
  }
  if ($("v-h1tg")) bars($("v-h1tg"), S.h1_tg.map((r) => ({ label: r.label, values: [{ v: r.share, color: r.group === "TG" ? C.case : C.matched, name: r.label }] })),
    { max: 0.5, ticks: [0, 0.1, 0.2, 0.3, 0.4, 0.5], fmt: (v) => `${(v * 100).toFixed(1)}%`, axisTitle: "share of firm-years with related-party lending", barH: 16 });
  // H4
  if ($("v-h4")) {
    const rows = S.h4.map((r) => ({ label: `${r.layer}, year ${r.event_time}`, sub: `${r.n} firm-years · p ${fmtP(r.p_cluster)}`, or: r.or_sd, lo: r.or_ci_low, hi: r.or_ci_high, color: r.layer.startsWith("L2") ? C.L2 : C.L3 }));
    forest($("v-h4"), rows, { labelWidth: 230, rowH: 34 });
    table("t-h4", ["layer", "event_time", "or_sd", "or_ci_low", "or_ci_high", "p_cluster", "n"], S.h4);
    table("t-h4t", ["measure", "term", "or_sd", "or_ci_low", "or_ci_high", "p_cluster"], S.h4_trend);
  }
  // H5
  if ($("v-h5")) {
    bars($("v-h5"), S.h5_auc.map((r) => ({ label: r.label, values: [{ v: r.A, color: C.matched, name: "Model A: audit signals + LEV + ROA" }, { v: r.B, color: C.accent, name: "Model B: A + RPT_FRS" }] })),
      { max: 0.8, ticks: [0, 0.2, 0.4, 0.5, 0.6, 0.8], fmt: (v) => fmt(v, 3), legend: [{ name: "Model A: audit signals + LEV + ROA", color: C.matched }, { name: "Model B: A + RPT_FRS", color: C.accent }], axisTitle: "held-out AUC (0.5 = chance)", barH: 14 });
    table("t-h5null", ["measure", "observed", "null_mean", "null_p025", "null_p975", "p_perm_one_sided", "shuffles"], S.h5_null);
    table("t-h5time", ["model", "fpr_target", "fraud_firms", "fraud_firms_flagged", "share_fraud_firms_flagged", "mean_first_flag_event_time"], S.h5_timing);
  }
  // ML
  if ($("v-ml")) {
    const sets = ["TRAD", "RPT", "ALL", "RPT_EXT"], col = { TRAD: C.matched, RPT: C.L2, ALL: C.accent, RPT_EXT: C.L3 };
    bars($("v-ml"), S.ml_models.map((m) => ({ label: S.ml_names[m], values: sets.map((s) => ({ v: S.ml_auc[m][s], color: col[s], name: s })) })),
      { max: 0.8, ticks: [0, 0.2, 0.4, 0.5, 0.6, 0.7, 0.8], fmt: (v) => fmt(v, 3), legend: sets.map((s) => ({ name: S.ml_set_names[s], color: col[s] })), axisTitle: "held-out AUC within matched sets", barH: 9, labelWidth: 210 });
    table("t-ml", ["feature_set", "model", "auc_within_set", "auc_within_lo", "auc_within_hi", "auc_pooled", "fraud_firms_flagged_fpr10", "share_fraud_firms_flagged_fpr10"], S.ml_perf);
  }
  if ($("v-mlgain")) {
    forest($("v-mlgain"), S.ml_delta.map((r) => ({ label: S.ml_names[r.model], sub: r.p_perm_delta_within === null ? "permutation test not run" : `permutation p ${fmtP(r.p_perm_delta_within)} (50 permutations)`, or: r.delta_within, lo: r.delta_within_lo, hi: r.delta_within_hi, color: r.model === "ensemble" ? C.accent : C.ink2 })),
      { linear: true, min: -0.05, max: 0.15, ticks: [-0.05, 0, 0.05, 0.1, 0.15], ref: 0, axisTitle: "gain in within-set AUC from adding the RPT variables (0 = no gain)", labelWidth: 260 });
    table("t-mlgain", ["model", "delta_within", "delta_within_lo", "delta_within_hi", "p_perm_delta_within", "delta_pooled", "p_perm_delta_pooled"], S.ml_delta);
  }
  if ($("v-mlmiss")) bars($("v-mlmiss"), S.ml_miss.map((r) => ({ label: r.label, values: [{ v: r.auc, color: r.color === "accent" ? C.accent : C.ink2, name: r.label }] })),
    { max: 0.8, ticks: [0, 0.2, 0.4, 0.5, 0.6, 0.8], fmt: (v) => fmt(v, 3), axisTitle: "within-set AUC (0.5 = chance)", barH: 14, labelWidth: 260 });
  if ($("v-shap")) {
    bars($("v-shap"), S.shap_layer.map((r) => ({ label: r.layer, values: [{ v: r.share, color: C.accent, name: r.layer }] })), { max: 0.6, ticks: [0, 0.2, 0.4, 0.6], fmt: (v) => `${Math.round(v * 100)}%`, axisTitle: "share of XGBoost SHAP importance", barH: 14 });
    bars($("v-shapf"), S.shap.slice(0, 12).map((r) => ({ label: r.feature, values: [{ v: r.share, color: r.layer.startsWith("L2") ? C.L2 : r.layer.startsWith("L3") ? C.L3 : r.layer.startsWith("reactive") ? C.matched : C.L1, name: r.layer }] })), { max: 0.2, ticks: [0, 0.05, 0.1, 0.15, 0.2], fmt: (v) => `${(v * 100).toFixed(1)}%`, axisTitle: "share of SHAP importance, top 12 features", barH: 11, labelWidth: 230 });
    table("t-shap", ["feature", "layer", "mean_abs_shap", "share", "corr_value_shap"], S.shap);
  }
  if ($("v-coef")) {
    forest($("v-coef"), S.coef.map((r) => ({ label: r.feature, sub: `${r.layer} · same sign in ${Math.round(Math.max(r.share_positive, 1 - r.share_positive) * 100)}% of folds`, or: r.or_per_sd, lo: r.lo, hi: r.hi, color: r.or_per_sd > 1 ? C.case : C.accent })), { labelWidth: 260, rowH: 34, axisTitle: "odds ratio per SD in the penalised conditional logit (log scale); whiskers: ±2 fold SD" });
    table("t-coef", ["feature", "layer", "or_per_sd", "mean_coef_per_sd", "sd_coef", "share_positive"], S.coef);
  }
  if ($("t-dry")) table("t-dry", ["feature_set", "model", "auc_within_set", "auc_within_lo", "auc_within_hi"], S.ml_dry);
  // fraud firms v competitors
  if ($("v-tg")) {
    bars($("v-tg"), S.tg_scores.map((r) => ({ label: r.label, values: [{ v: r.TG_mean, color: C.case, name: "fraud firms" }, { v: r.CG_mean, color: C.matched, name: "competitors" }] })),
      { max: 1, ticks: [0, 0.25, 0.5, 0.75, 1], fmt: (v) => fmt(v, 2), legend: [{ name: "fraud firms (mean)", color: C.case }, { name: "competitors (mean)", color: C.matched }], axisTitle: "mean in the window (scores 0–1; RPT_FRS ÷ 10, TRAD_INDEX ÷ 4)", labelWidth: 230 });
    table("t-tg", ["variable", "TG_firm_years", "TG_mean", "TG_median", "CG_firm_years", "CG_mean", "CG_median", "within_set_sets_TG_higher", "within_set_sets_TG_lower", "p_wilcoxon_within_set"], S.tg, 3);
  }
  if ($("v-tgyear")) {
    smallMultiples($("v-tgyear"), S.tg_year.map((p) => ({ title: p.title, color: C.ink, series: [
      { name: "fraud firms", x: p.x, y: p.tg, color: C.case }, { name: "competitors", x: p.x, y: p.cg, color: C.matched, dashed: true }] })),
    { yMin: 0, yMax: 1, legend: [{ name: "fraud firms (mean, scaled 0–1)", color: C.case }, { name: "competitors", color: C.matched, dashed: true }] });
  }
  if ($("t-rob")) table("t-rob", ["run", "hypothesis", "or_sd", "or_ci_low", "or_ci_high", "p_cluster", "p_holm", "n"], S.robust);
}

async function main() {
  const S = await fetch("data/s148.json", { cache: "no-cache" }).then((r) => r.json());
  design(S); dashboard(S); results(S);
  document.querySelectorAll("[data-s148]").forEach((e) => { const v = S.text[e.getAttribute("data-s148")]; if (v !== undefined) e.textContent = v; });
}
main().catch((e) => { const b = $("banner"); if (b) { b.hidden = false; b.textContent = "Could not load the study data: " + e.message; } });
