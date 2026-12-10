import type { CareMetric } from "./caregiver";
import type { Localized } from "./types";

// Shared copy keeps the field instructions and analysis explanations consistent.
export const CARE_GUIDE: Record<CareMetric, {
  purpose: Localized;
  fill: Localized;
  example: Localized;
  reading: Localized;
  placeholder: string;
}> = {
  careHours: {
    purpose: { zh: "看看照顧家人較久的日子，最近一次睡眠的恢復感是否也跟著變化。", en: "Explore whether days with more family care are accompanied by changes in how restorative your latest sleep felt." },
    fill: { zh: "估計過去24小時照料家人、陪同看診或安排照顧所花的時間，不包含受薪照護工作。同時照顧兩人，那段時間只算一次。0–24小時，每0.5小時一格。", en: "Estimate time spent caring for family, accompanying appointments or arranging care in the past 24 hours. Exclude paid care work, and count overlapping care for two people only once. Use 0–24 hours in half-hour steps." },
    example: { zh: "例如照料孩子3小時、陪家人看診2小時，沒有重疊，就填5。", en: "For example, 3 hours caring for a child plus 2 non-overlapping hours at a family appointment: enter 5." },
    reading: { zh: "若照顧時數較高的點，睡眠自評多半較低，可把照顧安排與休息空間一起拿來討論；不能只憑這張圖認定照顧造成睡眠變差。", en: "If points with more care hours tend to have lower sleep ratings, consider discussing care arrangements and room for rest together. The chart cannot establish that care caused worse sleep." },
    placeholder: "5",
  },
  restHours: {
    purpose: { zh: "看看能自己安排休息的日子，精力是否比較充足。", en: "Explore whether having more time for self-directed rest accompanies higher energy." },
    fill: { zh: "估計過去24小時清醒時、不需工作或照顧、能自行安排的休息時間。本欄不計睡眠。0–24小時，每0.5小時一格。", en: "Estimate awake time in the past 24 hours that you could use for rest without work or care demands. Do not include sleep in this field. Use 0–24 hours in half-hour steps." },
    example: { zh: "例如有半小時能安心散步或坐著休息，就填0.5；完全沒有這段時間就填0。", en: "For example, half an hour for an uninterrupted walk or seated rest: enter 0.5. Enter 0 if there was no such time." },
    reading: { zh: "觀察休息時數增加時，精力自評是上升、下降，還是沒有一致方向。睡眠、班別與身體狀況也可能一起影響精力。", en: "Look for energy ratings rising, falling or showing no consistent direction as rest time increases. Sleep, shifts and physical wellbeing may also affect energy." },
    placeholder: "0.5",
  },
  sleepInterruptions: {
    purpose: { zh: "看看最近一次睡眠被照顧責任打斷的次數，與睡醒後的恢復感如何一起變化。", en: "Explore how care-related interruptions of your latest sleep accompany your sense of recovery after waking." },
    fill: { zh: "只算最近一次睡眠因照顧家人而醒來的次數，不是所有醒來次數，也不是醒著幾分鐘。填0–30的整數。", en: "Count awakenings during your latest sleep caused by family care. Do not count unrelated awakenings or minutes awake. Enter a whole number from 0 to 30." },
    example: { zh: "例如因孩子或長輩需要照料而醒來3次，就填3；沒有因照顧醒來就填0。", en: "For example, waking 3 times to care for a child or older relative: enter 3. Enter 0 if care did not interrupt that sleep." },
    reading: { zh: "如果中斷較多時恢復感也偏低，這是一個可討論的線索。它沒有同時量到總睡眠長度或中斷多久。", en: "More interruptions alongside lower recovery ratings may be a useful discussion point. This comparison does not measure total sleep duration or how long each interruption lasted." },
    placeholder: "3",
  },
  discomfort: {
    purpose: { zh: "看看身體不適對日常影響較大的日子，精力如何變化。", en: "Explore how energy varies on days when physical discomfort affects daily life more." },
    fill: { zh: "依今天身體不適對日常活動的影響，自行評0–4分。這裡記錄影響程度，不要求填診斷或判定不適原因。", en: "Rate the impact of physical discomfort on today's daily activities from 0 to 4. Record the impact without entering a diagnosis or deciding its cause." },
    example: { zh: "例如虛構人物因經期不適做事需要放慢，自己覺得影響中等，可填2；不是所有經期都要填2。", en: "For example, a fictional person slows down because of menstrual discomfort and considers the impact moderate: they may enter 2. Menstrual context does not automatically mean a score of 2." },
    reading: { zh: "可觀察不適影響較高時，精力是否有一致變化。健康情境由你自行標記，這張圖不會推測疾病、荷爾蒙或更年期。", en: "Look for a consistent energy pattern when discomfort impact is higher. Health context is self-labelled; the chart does not infer disease, hormones or menopause." },
    placeholder: "2",
  },
  emotionalLoad: {
    purpose: { zh: "看看協調輪班、工作與家庭事務比較費心的日子，心情是否也有變化。", en: "Explore whether mood changes on days when coordinating shifts, work and family care takes more mental effort." },
    fill: { zh: "評估今天安排、記掛與協調工作和家庭責任的心理負荷，填0–4分。它和實際照顧幾小時是不同問題。", en: "Rate today's mental load of planning, remembering and coordinating work and family responsibilities from 0 to 4. This is different from hours spent actively caring." },
    example: { zh: "例如反覆安排輪班、接送及家人回診，感覺佔用很多心力，可自行評4。", en: "For example, repeatedly coordinating shifts, pickups and family appointments feels very demanding: the fictional person may rate it 4." },
    reading: { zh: "若負荷較高的日子心情也較低落，可一起討論事情如何分擔。分數不會被解讀成焦慮、憂鬱或其他心理疾病。", en: "Higher load alongside lower mood may prompt a discussion about sharing responsibilities. Scores are not interpreted as anxiety, depression or another mental illness." },
    placeholder: "4",
  },
  supportBarrier: {
    purpose: { zh: "看看越難取得所需協助時，是否也比較覺得缺乏支持。", en: "Explore whether difficulty obtaining help accompanies feeling less supported." },
    fill: { zh: "依今天取得所需協助的困難程度填0–4分，例如時間不合、找不到入口或不清楚保密方式。不是填你有幾位朋友。", en: "Rate how difficult it was to access needed support today from 0 to 4, such as unsuitable hours, unclear entry points or unclear confidentiality. Do not enter the number of friends you have." },
    example: { zh: "例如諮詢時段常和大夜作息衝突，自己覺得明顯困難，可填3；不想評估就留白。", en: "For example, counselling hours often clash with night-shift rest and feel clearly difficult: the fictional person may enter 3. Leave blank if you prefer not to rate it." },
    reading: { zh: "較高的求助障礙配上較低的支持感，可作為改善服務時間與入口的討論線索；這不是在評量你的求助能力。", en: "Higher access barriers alongside lower support ratings may inform discussion about service hours and access. This is not a rating of your ability to seek help." },
    placeholder: "3",
  },
};
