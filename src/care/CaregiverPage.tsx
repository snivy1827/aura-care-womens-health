import { useRef, useState } from "react";
import { CaregiverStart, CaregiverOverview, SelectedCareGuide, CareResultGuide } from "./CaregiverGuide";
import { CARE_METRICS, CARE_NEEDS, CARE_RELATIONS, CARE_SHIFTS, CARE_SOURCES, HEALTH_CONTEXTS, careCorrelation, careExample, carePairs } from "./caregiver";
import { Scatter } from "./RelationshipsPage";
import { tr, txt, type CheckIn, type Lang, type Topic } from "./types";

export function CaregiverPage({ lang, records, hospital, persona, edit, privacy, support, remove }: {
  lang: Lang; records: CheckIn[]; hospital: string; persona: string;
  edit: () => void; privacy: () => void; support: (topic: Topic) => void; remove: () => Promise<boolean>;
}) {
  const [mode, setMode] = useState<"personal" | "example">("personal");
  const [relationId, setRelation] = useState("care-sleep");
  const [shift, setShift] = useState("all"), [context, setContext] = useState("all");
  const [confirm, setConfirm] = useState(false), [busy, setBusy] = useState(false), [message, setMessage] = useState("");
  const explorer = useRef<HTMLElement>(null);
  const showExample = () => { setMode("example"); setShift("all"); setContext("all"); explorer.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const chooseRelation = (id: string) => { setRelation(id); explorer.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const scope = { hospital, persona };
  const scoped = records.filter(c => c.hospital === hospital && c.persona === persona);
  const personal = scoped.filter(c => !c.simulated && c.careContext);
  const examples = careExample(scope, new Date());
  // Example eligibility is only lifted inside this display branch. Fixtures are never saved.
  const displayed = mode === "example" ? examples.map(c => ({ ...c, simulated: false })) : scoped;
  const pairs = carePairs(displayed, scope, relationId, shift, context);
  const summary = careCorrelation(pairs);
  const relation = CARE_RELATIONS.find(r => r.id === relationId)!;
  const latest = [...(mode === "example" ? examples : personal)].sort((a, b) => a.date.localeCompare(b.date)).at(-1);
  const needs = latest?.careContext?.needs ?? [];
  const contexts = latest?.careContext?.healthContexts ?? [];
  const sources = CARE_SOURCES.filter(s => s.needs.some(n => needs.includes(n)) || s.contexts.some(c => contexts.includes(c)));
  return <div className="care-page">
    <section className="panel care-intro">
      <span className="tag muted">WOMEN · SHIFT WORK · CAREGIVING</span>
      <h2>{txt(lang, "工作與家庭之間，也留一點空間給自己。", "Make room for yourself between shifts and family care.")}</h2>
      <p>{txt(lang, "從自己選擇記錄的照顧負荷、休息與健康情境，找出值得討論的線索。以女性輪班照顧者的需求設計，所有使用者均可自行選擇適用項目。", "Explore patterns in the care workload, rest and health context you choose to record. Designed around women balancing shift work and family care; everyone can choose the fields relevant to them.")}</p>
      <p className="small-note">{txt(lang, "這些自訂項目未經臨床驗證；不提供疾病、荷爾蒙、懷孕或工作適任性判斷。既有ECG計算與文字分類評估沒有驗證本模組的成效。", "These custom items are not clinically validated. No disease, hormone, pregnancy or fitness-for-duty inference is made. Existing ECG and text-routing evaluations do not validate this module's impact.")}</p>
      <div className="form-actions"><button className="button primary" onClick={edit}>{txt(lang, "填寫／更新今日情境", "Add / update today's context")}</button></div>
    </section>
    <CaregiverStart lang={lang} example={showExample} edit={edit} privacy={privacy} />
    <section className="panel care-explorer" ref={explorer}>
      <h2>{txt(lang, "照顧與健康關聯探索", "Care and health pattern explorer")}</h2>
      <CaregiverOverview lang={lang} choose={chooseRelation} />
      <div className="measurement-mode" role="group" aria-label={txt(lang, "分析來源", "Analysis source")}>
        <button className={`button ${mode === "personal" ? "primary" : "secondary"}`} aria-pressed={mode === "personal"} onClick={() => { setMode("personal"); setShift("all"); setContext("all"); }}>{txt(lang, "我的自願紀錄", "My opt-in records")}</button>
        <button className={`button ${mode === "example" ? "primary" : "secondary"}`} aria-pressed={mode === "example"} onClick={showExample}>{txt(lang, "獨立14天虛構範例", "Separate 14-day fictional example")}</button>
      </div>
      <p className={mode === "example" ? "measurement-warning" : "small-note"} role="status">{mode === "example" ? txt(lang, "目前所有數值與資源選擇均為刻意建立的虛構範例，不保存、不計入我的紀錄，也不代表研究結果。", "All values and resource choices shown here are deliberately created fictional examples, never saved or included in your records, and not research findings.") : txt(lang, `本角色有 ${personal.length} 筆自願情境紀錄；${scoped.filter(c => c.simulated).length} 筆既有模擬自評排除。未填項目不補0。`, `${personal.length} opt-in context records for this persona; ${scoped.filter(c => c.simulated).length} existing synthetic check-ins excluded. Skipped fields are not replaced with zero.`)}</p>
      <div className="care-input-grid">
        <label>{txt(lang, "比較項目", "Comparison")}<select value={relationId} onChange={e => setRelation(e.target.value)}>{CARE_RELATIONS.map(r => <option key={r.id} value={r.id}>{tr(r.label, lang)}</option>)}</select></label>
        <label>{txt(lang, "同班別篩選", "Shift filter")}<select value={shift} onChange={e => setShift(e.target.value)}><option value="all">{txt(lang, "全部班別（可能混合情境）", "All shifts (mixed contexts possible)")}</option>{Object.entries(CARE_SHIFTS).map(([id, label]) => <option key={id} value={id}>{tr(label, lang)}</option>)}</select></label>
        <label>{txt(lang, "自行標記情境篩選", "Self-labelled context filter")}<select value={context} onChange={e => setContext(e.target.value)}><option value="all">{txt(lang, "所有／未標記情境", "All / unlabelled contexts")}</option><option value="unlabelled">{txt(lang, "未提供標記（不代表沒有情境）", "No label provided (does not imply absence)")}</option>{Object.entries(HEALTH_CONTEXTS).map(([id, label]) => <option key={id} value={id}>{tr(label, lang)}</option>)}</select></label>
      </div>
      <SelectedCareGuide lang={lang} relation={relation} />
      <div className="care-summary" role="status"><strong>{txt(lang, `${summary.n}個配對日`, `${summary.n} paired days`)}</strong><span>{summary.r === null ? txt(lang, summary.reason === "insufficient" ? "至少7個不同日期才顯示相關係數。" : "數值沒有足夠變化，無法計算相關係數。", summary.reason === "insufficient" ? "At least 7 distinct dates are needed to show a coefficient." : "Values do not vary enough to calculate a coefficient.") : `${mode === "example" ? txt(lang, "虛構範例 ", "Fictional example ") : ""}Pearson r = ${summary.r.toFixed(2)}`}</span></div>
      <CareResultGuide lang={lang} />
      <p className="small-note">{txt(lang, "只比對同日自評，每日最多一筆；1–5與0–4是有序自評，相關係數僅供探索。7日門檻是產品顯示規則，不代表統計顯著、因果或有效篩檢。輪班、疾病與其他因素可能同時影響結果。", "Same-day self-reports only, at most one entry per date. The 1–5 and 0–4 ratings are ordinal; correlations are exploratory. The 7-day display rule does not imply significance, causation or validated screening. Shifts, illness and other factors may affect results.")}</p>
      <Scatter pairs={pairs} xLabel={tr(CARE_METRICS[relation.metric].label, lang)} yLabel={tr(relation.y, lang)} lang={lang} />
      <div className="data-table-wrap"><table><caption>{txt(lang, "配對數值（最新50日；分析使用全部有效日期）", "Paired values (latest 50 days; analysis uses every eligible date)")}</caption><thead><tr><th>{txt(lang, "日期", "Date")}</th><th>{tr(CARE_METRICS[relation.metric].label, lang)}</th><th>{tr(relation.y, lang)}</th></tr></thead><tbody>{pairs.slice(-50).map(p => <tr key={p.date}><td>{p.date}</td><td>{p.x}</td><td>{p.y}</td></tr>)}</tbody></table></div>
    </section>
    <section className="panel">
      <h2>{txt(lang, "依你選擇的需求，探索支持", "Explore support for the needs you selected")}</h2>
      <p>{txt(lang, "下列排序只依最新一筆自願選擇的需求與情境，不依分數診斷，也不由AI推測。你可以隨時手動瀏覽全部資源。", "These options use only the needs and contexts you selected in your latest entry. They do not diagnose from scores or infer needs with AI. Browse every resource manually at any time.")}</p>
      <div className="care-support-grid">{(needs.length ? needs : Object.keys(CARE_NEEDS)).map(id => <button key={id} className="button secondary" onClick={() => support(CARE_NEEDS[id].topic)}>{tr(CARE_NEEDS[id].label, lang)}</button>)}</div>
      {sources.length > 0 && <p className="small-note">{txt(lang, "與你自行選擇的情境／需求相關：", "Related to your selected contexts / needs:")}</p>}
      <div className="care-support-grid">{(sources.length ? sources : CARE_SOURCES).map(s => <article className="care-source" key={s.id}>
        <a href={s.url} target="_blank" rel="noreferrer">{tr(s.title, lang)} ↗</a><p>{tr(s.region, lang)}</p>
        <small>{txt(lang, "官方連結查核：2026-12-09；開啟連結不會附帶你的紀錄。", "Official link checked: 2026-12-09. Opening it does not attach your records.")}</small>
      </article>)}</div>
      <p className="small-note">{txt(lang, "外部官方資訊與本站虛構院內服務分開；本站不會替你掛號、通報或向主管傳送資料。", "External official information is separate from fictional hospital services. The app does not book real appointments, file reports or send records to managers.")}</p>
    </section>
    <section className="panel">
      <h2>{txt(lang, "你的情境，由你決定", "Your context, your choice")}</h2>
      <p>{txt(lang, "情境隨自評保存，也包含於自評備份與刪除範圍。院方洞察維持獨立虛構統計，不讀取本頁健康標記。下方可一次移除本醫院／本角色所有結構化情境欄位，包含舊版本；原五題及自填備註保留。備註中的健康資訊需另刪整筆紀錄。舊下載備份需由你自行管理。", "Context is saved, backed up and deleted with its check-in. Hospital insights remain separate fictional statistics and never read these health labels. Remove structured context for this hospital/persona, including revisions, while keeping the five ratings and free-text notes. Delete complete records separately to remove health details in notes. Previously downloaded backups remain under your control.")}</p>
      {!confirm ? <button className="button secondary" onClick={() => setConfirm(true)}>{txt(lang, "移除本角色所有情境（含舊版本）", "Remove all context for this persona (including revisions)")}</button> : <div className="form-actions"><span>{txt(lang, "將清除目前保存的情境，確認移除？", "Remove every saved context in this scope?")}</span><button className="button primary" disabled={busy} onClick={async () => { setBusy(true); try { const ok = await remove(); setMessage(txt(lang, ok ? "已移除本角色目前及舊版本的情境。" : "保存未成功；本次記憶體已變更，請查看資料與隱私。", ok ? "Context removed from current entries and revisions for this persona." : "Saving did not succeed; this session has changes. Check Data & privacy.")); setConfirm(false); } finally { setBusy(false); } }}>{txt(lang, "確認移除情境", "Confirm context removal")}</button><button className="text-button" disabled={busy} onClick={() => setConfirm(false)}>{txt(lang, "取消", "Cancel")}</button></div>}
      {message && <p role="status">{message}</p>}
    </section>
  </div>;
}
