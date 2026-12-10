import { CARE_METRICS, CARE_NEEDS, CARE_SHIFTS, HEALTH_CONTEXTS, emptyCareContext, type CareContext, type CareMetric } from "./caregiver";
import { tr, txt, type Lang } from "./types";
import { CARE_GUIDE } from "./careGuideCopy";

export function CaregiverFields({ lang, value, change }: { lang: Lang; value: CareContext | undefined; change: (value: CareContext | undefined) => void }) {
  const toggle = (key: "healthContexts" | "needs", id: string) => value && change({ ...value, [key]: value[key].includes(id) ? value[key].filter(x => x !== id) : [...value[key], id] });
  return <section className="care-fields">
    <h3>{txt(lang, "女性輪班照顧者：今天的生活情境", "Women working shifts and caring for family: today's context")}</h3>
    <p>{txt(lang, "本展示請用虛構人物。所有項目皆可略過；不詢問性別、月經日期或醫療診斷。0是明確回答，留白表示未填。", "Use fictional people in this demo. Every field is optional. No gender, period dates or medical diagnoses are requested. Zero is an answer; blank means not provided.")}</p>
    <label className="checkbox-row"><input type="checkbox" checked={!!value} onChange={e => change(e.target.checked ? emptyCareContext() : undefined)} />
      <span>{txt(lang, "自願加入本次情境紀錄，依頁面顯示的模式保存", "Opt in to this context record using the displayed storage mode")}</span></label>
    {value && <>
      <div className="care-input-grid">
        <label>{txt(lang, "今天的班別（選填）", "Today's shift (optional)")}<select value={value.shift ?? ""} onChange={e => change({ ...value, shift: e.target.value || null })}>
          <option value="">{txt(lang, "不填寫", "Not provided")}</option>{Object.entries(CARE_SHIFTS).map(([id, label]) => <option key={id} value={id}>{tr(label, lang)}</option>)}
        </select></label>
        {(Object.keys(CARE_METRICS) as CareMetric[]).map(key => <div className="care-field" key={key}>
          <label htmlFor={`care-input-${key}`}>{tr(CARE_METRICS[key].label, lang)}
            <input id={`care-input-${key}`} aria-describedby={`care-help-${key} care-example-${key}`} type="number" min="0" max={CARE_METRICS[key].max} step={CARE_METRICS[key].step} placeholder={txt(lang, `例如 ${CARE_GUIDE[key].placeholder}`, `e.g. ${CARE_GUIDE[key].placeholder}`)} value={value[key] ?? ""} onChange={e => change({ ...value, [key]: e.target.value === "" ? null : Number(e.target.value) })} />
          </label>
          <p id={`care-help-${key}`} className="care-field-help">{tr(CARE_GUIDE[key].fill, lang)}</p>
          <p id={`care-example-${key}`} className="care-field-example">{tr(CARE_GUIDE[key].example, lang)}</p>
        </div>)}
      </div>
      <p className="small-note">{txt(lang, "家庭照顧與清醒休息時數各自估計，不必加總成24小時。0–4分可依自己的感受：0沒有、1輕微、2中等、3明顯、4很大；沒有標準答案，也不是疾病或風險分數。", "Estimate family care and awake rest separately; they do not need to total 24 hours. For 0–4 ratings, use your own sense of 0 none, 1 slight, 2 moderate, 3 noticeable, 4 a great deal. There is no correct answer or disease/risk score.")}</p>
      <fieldset className="care-tag-group"><legend>{txt(lang, "想自行標記的健康情境（選填，可複選）", "Health context you choose to label (optional, multiple allowed)")}</legend>
        <p className="small-note">{txt(lang, "只勾選虛構人物適用、且你願意提供的情境，可複選或全部略過。它們只用來篩選紀錄與找資源，不會改變自評分數。未勾選表示未提供，不能解讀為沒有情境。", "Select only contexts relevant to your fictional person that you choose to provide; multiple selections or none are fine. Labels filter records and help find resources without changing ratings. Unchecked means not provided, not absence.")}</p>
        {Object.entries(HEALTH_CONTEXTS).map(([id, label]) => <label className="checkbox-row" key={id}><input type="checkbox" checked={value.healthContexts.includes(id)} onChange={() => toggle("healthContexts", id)} />{tr(label, lang)}</label>)}
      </fieldset>
      <fieldset className="care-tag-group"><legend>{txt(lang, "你希望先找到哪種支持？（選填，可複選）", "What support would you like to explore? (optional, multiple allowed)")}</legend>
        {Object.entries(CARE_NEEDS).map(([id, need]) => <label className="checkbox-row" key={id}><input type="checkbox" checked={value.needs.includes(id)} onChange={() => toggle("needs", id)} />{tr(need.label, lang)}</label>)}
      </fieldset>
      <p className="small-note">{txt(lang, "取消勾選只移除本次草稿的情境；已保存的舊版本請到「照顧與健康分析」一併移除，或在資料與隱私刪除整筆。", "Opting out removes context from this draft. Remove saved context including revisions in Care & health patterns, or delete complete entries in Data & privacy.")}</p>
    </>}
  </section>;
}
