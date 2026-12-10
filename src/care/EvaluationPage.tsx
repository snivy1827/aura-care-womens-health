import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, FlaskConical, ShieldCheck } from "lucide-react";
import { analyzeRR, type RRDocument } from "./measurements";
import { classify } from "./model";
import { txt, type Lang } from "./types";
import "./evaluation.css";

type Metrics = { n: number; accuracy: number; macroF1: number; coverage: number; selectivePrecision: number | null; wrongAutomatic: number };
type Case = { id: string; expected: string; lang: string; stratum: string; text: string; naiveBayes: string; keywords: string; majority: string; safetyFlag: boolean };
type RRCase = { id: string; record: string; quality: string; durationSeconds: number; total: number; rejected: number; app: { meanBpm: number; sdnnMs: number; rmssdMs: number }; reference: { meanBpm: number; sdnnMs: number; rmssdMs: number } };
type Report = {
  version: number; asOf: string; sourceHashes: Record<string, string>;
  routing: { primary: Record<string, Metrics>; provenance: string; safety: { explicitDetected: number; explicitPositive: number; falseFlags: number; negatedOrQuoted: number } };
  rr: { records: number; plannedWindows: number; evaluatedWindows: number; usableWindows: number; omitted: unknown[]; metrics: Record<string, { n: number; mae: number; maxAbsolute: number }>; environment: Record<string, string> };
  routingCases: Case[]; rrCases: RRCase[];
};
const repo = "https://github.com/snivy1827/aura-care-womens-health";
const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
const num = (n: number | null, decimals = 3) => n === null ? "—" : n.toFixed(decimals);
const base = `${import.meta.env.BASE_URL}evaluation/`;
export function EvaluationPage({ lang }: { lang: Lang }) {
  const [report, setReport] = useState<Report | null>(null), [error, setError] = useState("");
  const [section, setSection] = useState<"intervals" | "routing" | "limits">("intervals");
  const [selected, setSelected] = useState(""), [stratum, setStratum] = useState("single");
  const [recomputed, setRecomputed] = useState<{ id: string; bpm: number; sdnn: number; rmssd: number | null } | null>(null);
  const [busy, setBusy] = useState(false), [live, setLive] = useState<{ id: string; topic: string } | null>(null);
  useEffect(() => {
    let stopped = false;
    fetch(base + "results.json").then(async response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const result = await response.json() as Report;
      if (result.version !== 1 || !result.rrCases?.length || !result.routingCases?.length) throw new Error("Invalid report");
      if (!stopped) { setReport(result); setSelected(result.rrCases[0].id); }
    }).catch(e => { if (!stopped) setError(String(e)); });
    return () => { stopped = true; };
  }, []);
  if (error) return <div role="alert" className="panel evidence-error">{txt(lang, "評估資料載入失敗，未顯示替代數字。", "Evaluation could not load; no replacement numbers are shown.")} {error}</div>;
  if (!report) return <div role="status" className="panel evidence-error">{txt(lang, "正在載入可重現評估…", "Loading reproducible evaluation…")}</div>;
  const windowCase = report.rrCases.find(r => r.id === selected) ?? report.rrCases[0];
  const rows = report.routingCases.filter(r => r.stratum === stratum);
  const recompute = async () => {
    setBusy(true); setError("");
    try {
      const response = await fetch(base + "intervals.json");
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json() as { windows: { id: string; intervalsMs: number[]; artifactIndices: number[] }[] };
      const w = data.windows.find(r => r.id === selected);
      if (!w) throw new Error("Missing interval window");
      const document: RRDocument = {version:1, method:"ECG", device:"PhysioNet annotations", measuredAt:"2000-01-01T00:00:00Z", simulated:false, intervalsMs:w.intervalsMs, artifactIndices:w.artifactIndices};
      const r = analyzeRR(document);
      setRecomputed({ id: w.id, bpm: r.meanBpm, sdnn: r.sdnnMs, rmssd: r.rmssdMs });
    } catch (e) { setError(String(e)); } finally { setBusy(false); }
  };
  return <div className="evidence-page">
    <section className="evidence-hero">
      <div><span className="evidence-kicker"><FlaskConical size={15} /> AI FOR MEDICINE · EVALUATION V1</span>
        <h2>{txt(lang, "把能證明的，與還不能證明的分開。", "Show what works. Name what remains unproven.")}</h2>
        <p>{txt(lang, "醫院提供資源，員工保有選擇。這份評估檢查資料計算與導航能力，不替人下診斷。", "Hospitals provide resources; employees retain choice. This evaluation checks calculations and navigation, without diagnosing people.")}</p>
        <a href={`${repo}/blob/main/evaluation/PROTOCOL.md`} target="_blank" rel="noreferrer">{txt(lang, "閱讀預先固定的評估規則", "Read the frozen protocol")} <ArrowUpRight size={15} /></a>
      </div><div className="evidence-seal"><ShieldCheck size={28} /><strong>{txt(lang, "不蒐集個人健康資料", "No personal health input")}</strong><span>{txt(lang, "公開研究間期＋虛構文字案例", "Public research intervals + fictional text")}</span></div>
    </section>
    <div className="evidence-tabs" role="tablist" aria-label="Evaluation sections">{([['intervals','外部間期比對','External interval comparison'],['routing','資源導航評估','Resource routing'],['limits','限制與潛在傷害','Limits & potential harms']] as const).map(([id,zh,en])=><button key={id} role="tab" aria-selected={section===id} onClick={()=>setSection(id)}>{txt(lang,zh,en)}</button>)}</div>
    {section === "intervals" && <>
      <div className="evidence-stats"><article><small>{txt(lang,"外部紀錄","External recordings")}</small><strong>{report.rr.records}</strong><span>PhysioNet NSR2DB</span></article><article><small>{txt(lang,"評估片段／預定片段","Evaluated / planned windows")}</small><strong>{report.rr.evaluatedWindows} / {report.rr.plannedWindows}</strong><span>{txt(lang,"固定五分鐘視窗；不挑結果","Fixed 5-minute windows; no result selection")}</span></article><article><small>{txt(lang,"通過目前品質條件","Current quality-rule coverage")}</small><strong>{report.rr.usableWindows} / {report.rr.evaluatedWindows}</strong><span>{txt(lang,"不是醫療可用性判定","Not a clinical usability verdict")}</span></article></div>
      <section className="panel evidence-panel"><h3>{txt(lang,"與 NeuroKit2 的差異","Difference from NeuroKit2")}</h3><p>{txt(lang,"相同保留間期與原始時間戳。這是參考軟體的一致性比較，不是鏡頭、疾病或心理健康準確率。","The same retained intervals and original timestamps. Software agreement is not camera, disease or mental-health accuracy.")}</p>
        <div className="evidence-table"><table><thead><tr><th>{txt(lang,"指標","Metric")}</th><th>MAE</th><th>{txt(lang,"最大絕對差異","Maximum absolute difference")}</th><th>n</th></tr></thead><tbody>{(['meanBpm','sdnnMs','rmssdMs'] as const).map(key=><tr key={key}><td>{{meanBpm:'Mean rate (bpm)',sdnnMs:'Sample SDNN (ms)',rmssdMs:'RMSSD (ms)'}[key]}</td><td>{report.rr.metrics[key].mae.toExponential(2)}</td><td>{report.rr.metrics[key].maxAbsolute.toExponential(2)}</td><td>{report.rr.metrics[key].n}</td></tr>)}</tbody></table></div>
      </section>
      <section className="panel evidence-panel"><span className="evidence-kicker">INSPECT & RECOMPUTE</span><h3>{txt(lang,"選一個片段，直接在瀏覽器重算。","Choose a window. Recompute it in your browser.")}</h3>
        <label htmlFor="evidence-window">{txt(lang,"公開 ECG 註記片段","Public ECG annotation window")}</label><select id="evidence-window" value={selected} onChange={e=>{setSelected(e.target.value);setRecomputed(null);}}>{report.rrCases.map(r=><option value={r.id} key={r.id}>{r.id} · {r.quality}</option>)}</select>
        <p>{windowCase.total} {txt(lang,"個間期；排除","intervals; rejected")} {windowCase.rejected} · {num(windowCase.durationSeconds,1)} s · {windowCase.quality}</p>
        <div className="evidence-table"><table><thead><tr><th>{txt(lang,"實作","Implementation")}</th><th>bpm</th><th>SDNN (ms)</th><th>RMSSD (ms)</th></tr></thead><tbody><tr><td>AURA Care</td><td>{num(windowCase.app.meanBpm)}</td><td>{num(windowCase.app.sdnnMs)}</td><td>{num(windowCase.app.rmssdMs)}</td></tr><tr><td>NeuroKit2</td><td>{num(windowCase.reference.meanBpm)}</td><td>{num(windowCase.reference.sdnnMs)}</td><td>{num(windowCase.reference.rmssdMs)}</td></tr>{recomputed?.id===selected&&<tr><td><CheckCircle2 size={14}/> {txt(lang,"本次瀏覽器重算","Recomputed now")}</td><td>{num(recomputed.bpm)}</td><td>{num(recomputed.sdnn)}</td><td>{num(recomputed.rmssd)}</td></tr>}</tbody></table></div>
        <button className="button primary" onClick={recompute} disabled={busy}>{busy?txt(lang,"重算中…","Recomputing…"):txt(lang,"從公開間期重算這個片段","Recompute from public intervals")}</button><p className="evidence-note">{txt(lang,"只在本頁計算；不儲存到你的個人紀錄。每份紀錄的片段不是獨立受試者。","Calculated in this page only; never saved as your personal records. Windows from one recording are not independent participants.")}</p>
      </section>
    </>}
    {section === "routing" && <>
      <section className="panel evidence-panel"><h3>{txt(lang,"固定模型，對照簡單基準。","A frozen model, compared with simple baselines.")}</h3><p>{txt(lang,"主要組為 60 個單一需求案例，中英文各半、五類平衡。另有 40 個混合、否定、無關與安全用語案例。全部為開發後合成，非獨立真人驗證；沒有用這些結果調參。","The primary stratum has 60 balanced single-topic cases, half English and half Chinese. Forty further cases probe mixed needs, negation, unrelated text and safety wording. All are post-development synthetic cases, not independent staff validation; no result-based tuning.")}</p>
        <div className="evidence-table"><table><thead><tr><th>{txt(lang,"方法","Method")}</th><th>{txt(lang,"主題正確率","Exact topic accuracy")}</th><th>Macro-F1</th><th>{txt(lang,"自動分類比例","Coverage")}</th><th>{txt(lang,"錯誤自動分類","Wrong automatic routes")}</th></tr></thead><tbody>{Object.entries(report.routing.primary).map(([name,m])=><tr key={name}><td>{{naiveBayes:'Naive Bayes',keywords:'Fixed keywords',majority:'Majority prior'}[name]}</td><td>{pct(m.accuracy)}</td><td>{num(m.macroF1)}</td><td>{pct(m.coverage)}</td><td>{m.wrongAutomatic} / {m.n}</td></tr>)}</tbody></table></div>
      </section>
      <section className="panel evidence-panel"><h3>{txt(lang,"讓失敗案例也能被看見。","Inspect the failures, too.")}</h3><label htmlFor="case-stratum">{txt(lang,"案例組別","Case stratum")}</label><select id="case-stratum" value={stratum} onChange={e=>setStratum(e.target.value)}>{['single','mixed','negated','unrelated','safety'].map(s=><option key={s}>{s}</option>)}</select><div className="evidence-cases">{rows.map(r=><article key={r.id} className={r.naiveBayes===r.expected?'':'evidence-mismatch'}><small>{r.id} · {r.lang} · {txt(lang,"預期","Expected")}: {r.expected}</small><p>{r.text}</p><span>NB: {r.naiveBayes} · Keywords: {r.keywords}{r.safetyFlag?' · Safety flag':''}</span><button className="text-button" onClick={()=>setLive({id:r.id,topic:classify(r.text).topic})}>{txt(lang,"現在重跑","Run now")} →</button>{live?.id===r.id&&<strong role="status">{txt(lang,"本次結果","Live result")}: {live.topic}</strong>}</article>)}</div>
        <p className="evidence-note">{txt(lang,"安全字詞測試：","Safety-word probe: ")}{report.routing.safety.explicitDetected}/{report.routing.safety.explicitPositive} {txt(lang,"明確案例有觸發；","explicit cases flagged; ")}{report.routing.safety.falseFlags}/{report.routing.safety.negatedOrQuoted} {txt(lang,"否定或引用案例也觸發。不是危機辨識的臨床估計。","negated/quoted cases also flagged. Not clinical crisis-detection performance.")}</p>
      </section>
    </>}
    {section === "limits" && <section className="panel evidence-panel"><h3>{txt(lang,"誰受益？誰可能受到傷害？","Who benefits, and who could be harmed?")}</h3><p>{txt(lang,"潛在受益者是想自主探索支持選項的醫院員工，以及維護資源目錄的職業健康團隊。目前尚未證明會改善健康、求助或工作表現。","Potential beneficiaries are staff voluntarily exploring support and occupational-health teams maintaining reviewed directories. Improved health, help-seeking or work performance has not been demonstrated.")}</p><ul><li>{txt(lang,"錯誤分類可能延誤取得合適支持；保留一般瀏覽，分類不等於轉介。","Wrong routing may delay suitable support; manual browsing remains available and routing is not referral.")}</li><li>{txt(lang,"否定句、混合需求與安全字詞可能誤判；結果可檢查，沒有真人監控或緊急服務承諾。","Negation, mixed needs and safety words can be misread; outputs are inspectable, with no live monitoring or emergency-service promise.")}</li><li>{txt(lang,"研究資料沒有員工疲勞或心理標籤；HRV 計算一致不等於診斷準確。","Research intervals have no staff-fatigue or mental-health labels; HRV agreement does not establish diagnostic accuracy.")}</li><li>{txt(lang,"鏡頭與瀏覽器時間仍需實體裝置驗證；不同年齡、語言、設備與場域可能表現不同。","Camera and browser timing need physical-device validation; age, language, device and setting can change performance.")}</li><li>{txt(lang,"此獨立網站預設記憶體模式，可自願啟用本機密語加密；同源其他程式、裝置或 XSS 仍有風險。未接院內 SSO 或正式醫院。","This independent site defaults to memory, with optional encrypted local retention; same-origin apps, device compromise and XSS remain risks. No institutional SSO or live hospital connection.")}</li></ul><h3>{txt(lang,"下一個月","With another month")}</h3><p>{txt(lang,"先做取得同意的虛構情境可用性測試與獨立文字標記，再做同步參考裝置比對。正式串接需院方審核權限、分享同意、保存政策與資安。","Begin with consented fictional-scenario usability tests and independent text annotation, then synchronized reference-device comparison. Real integration requires reviewed access, sharing consent, retention policy and security.")}</p></section>}
    <footer className="evidence-links"><a href={`${repo}/blob/main/evaluation/REPORT.md`} target="_blank" rel="noreferrer">{txt(lang,"完整報告與重跑方式","Full report & rerun instructions")} ↗</a><a href={base+'results.json'} download>{txt(lang,"下載逐案結果 JSON","Download per-case results")}</a><a href={`${repo}/blob/main/evaluation/DATA-NOTICE.md`} target="_blank" rel="noreferrer">{txt(lang,"資料來源與授權","Data credit & license")} ↗</a><small>{report.asOf} · {txt(lang,"評估資料與員工個人紀錄分開","Evaluation inputs are separate from personal records")}</small></footer>
  </div>;
}
