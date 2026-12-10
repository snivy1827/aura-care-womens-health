import { CARE_METRICS, CARE_RELATIONS } from "./caregiver";
import { CARE_GUIDE } from "./careGuideCopy";
import { tr, txt, type Lang } from "./types";

export function CaregiverStart({ lang, example, edit, privacy }: { lang: Lang; example: () => void; edit: () => void; privacy: () => void }) {
  return <section className="panel care-start" aria-labelledby="care-start-title">
    <h2 id="care-start-title">{txt(lang, "第一次使用，從這裡開始", "First visit? Start here")}</h2>
    <ol className="care-start-steps">
      <li><h3>{txt(lang, "先看一份完整範例", "Explore a complete example")}</h3><p>{txt(lang, "不用先填資料，直接看14天虛構紀錄。切換六組分析，再試試班別與健康情境篩選。", "Start with 14 fictional days, without filling anything in. Switch among the six comparisons, then try shift and health-context filters.")}</p><button type="button" className="button secondary" onClick={example}>{txt(lang, "先看14天範例", "Explore 14 fictional days")}</button></li>
      <li><h3>{txt(lang, "試填今天的生活情境", "Try today's context form")}</h3><p>{txt(lang, "先完成五題自評，再自願填寫六項情境。表單有逐欄說明及一鍵示範；試用請用虛構人物。", "Complete five self-ratings, then optionally add six context fields. The form includes field guidance and a sample-fill button. Use a fictional person for this demo.")}</p><button type="button" className="button secondary" onClick={edit}>{txt(lang, "開始試填", "Try the form")}</button></li>
      <li><h3>{txt(lang, "逐日記錄，再看變化", "Record days, then explore changes")}</h3><p>{txt(lang, "一個點代表同一天的兩個回答。同一天重填是更新；至少7個不同配對日且數值有變化，才顯示相關係數。", "Each point pairs two answers from the same day. Refilling a date updates it; a coefficient needs at least 7 distinct paired dates and varying values.")}</p><button type="button" className="text-button" onClick={privacy}>{txt(lang, "了解保存方式", "Check storage options")}</button></li>
    </ol>
    <p className="small-note">{txt(lang, "訪客模式只留本次頁面；重新整理會遺失。想跨日保留試用紀錄，可在「資料與隱私」自願啟用本機加密保存。", "Guest mode keeps records only in this page and loses them on refresh. To keep demo records across days, opt in to an encrypted local vault in Data & privacy.")}</p>
  </section>;
}

export function CaregiverOverview({ lang, choose }: { lang: Lang; choose: (id: string) => void }) {
  return <details className="care-guide-overview">
    <summary>{txt(lang, "六組分析：用途與填寫範例", "All six comparisons: purpose and input examples")}</summary>
    <div className="care-guide-grid">{CARE_RELATIONS.map(relation => {
      const guide = CARE_GUIDE[relation.metric];
      return <article className="care-guide-card" key={relation.id}>
        <h3>{tr(relation.label, lang)}</h3><p>{tr(guide.purpose, lang)}</p>
        <p className="care-guide-example"><strong>{txt(lang, "填寫例子：", "Input example: ")}</strong>{tr(guide.example, lang)}</p>
        <button type="button" className="text-button" onClick={() => choose(relation.id)}>{txt(lang, "選這組分析", "Explore this comparison")} →</button>
      </article>;
    })}</div>
  </details>;
}

export function SelectedCareGuide({ lang, relation }: { lang: Lang; relation: typeof CARE_RELATIONS[number] }) {
  const guide = CARE_GUIDE[relation.metric];
  return <aside className="care-selected-guide" aria-label={txt(lang, "目前分析的用途與填寫說明", "Purpose and input guidance for the selected comparison")}>
    <h3>{tr(relation.label, lang)}</h3>
    <p>{tr(guide.purpose, lang)}</p>
    <dl>
      <div><dt>{txt(lang, "怎麼填", "What to enter")}</dt><dd>{tr(guide.fill, lang)}<p className="care-guide-example">{tr(guide.example, lang)}</p></dd></div>
      <div><dt>{txt(lang, "怎麼看", "How to read it")}</dt><dd>{tr(guide.reading, lang)}</dd></div>
    </dl>
    <p className="small-note">{txt(lang, `橫軸是「${tr(CARE_METRICS[relation.metric].label, lang)}」；縱軸是「${tr(relation.y, lang)}」，1分較差、5分較好。`, `The horizontal axis is ${tr(CARE_METRICS[relation.metric].label, lang)}. The vertical axis is ${tr(relation.y, lang)}: 1 is worse, 5 is better.`)}</p>
  </aside>;
}

export function CareResultGuide({ lang }: { lang: Lang }) {
  return <details className="care-reading-guide">
    <summary>{txt(lang, "散點圖、相關係數與沒有結果，怎麼看？", "How do I read the plot, coefficient or missing results?")}</summary>
    <ul>
      <li>{txt(lang, "每個點是同一天的兩個回答；滑過點可看日期與數值，下方表格也有完整配對。不是每個點代表不同的人。", "Each point pairs two answers from one day, not two different people. Hover for its date and values, or use the table below.")}</li>
      <li>{txt(lang, "相關係數r介於−1與1：正值表示較常同向變化，負值表示較常反向變化。接近0表示目前沒有明顯直線關係，不代表完全沒有關係。正負不是好壞評分。", "The coefficient r ranges from −1 to 1. Positive means values tend to move together; negative means opposite directions. Near zero means no clear linear pattern in these records, not proof of no relationship. Its sign is not a good/bad score.")}</li>
      <li>{txt(lang, "只填一天會有1個配對日，未滿7個不同日期不顯示係數；不必連續7天。同一天重填只更新，數值都一樣也無法算係數。", "One date gives one paired day. A coefficient needs 7 distinct dates, which need not be consecutive. Refilling one day only updates it; constant values also prevent calculation.")}</li>
      <li>{txt(lang, "填0會保留；留白不補0。此組需要的欄位未填、未自願加入或資料標記為模擬，都不計入個人分析。篩選後也要重新滿足配對門檻。", "Zero is kept; blank is not replaced with zero. Missing inputs for a comparison, no opt-in, or a synthetic label excludes a record from personal analysis. Filtered results must meet the pairing rule again.")}</li>
      <li>{txt(lang, "14天範例全是產後／哺乳／復工情境，選大夜剩7日；選經期、孕期或更年期會沒有配對，這是篩選結果。健康標記只供篩選與找資源，不用來判斷疾病或荷爾蒙。", "All 14 example days are labelled postpartum / lactation / return to work. Night shifts leave 7 days; menstrual, pregnancy or menopause filters have no matching pairs. Labels support filtering and resource navigation, not disease or hormone inference.")}</li>
    </ul>
  </details>;
}
