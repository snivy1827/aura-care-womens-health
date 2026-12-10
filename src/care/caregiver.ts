import type { CheckIn, Localized, SavedState, Topic } from "./types.ts";
import { pearson, type Pair } from "./measurements.ts";

export const CARE_METRICS = {
  careHours: { label: { zh: "家庭照顧時數（過去24小時）", en: "Family care hours (past 24h)" }, max: 24, step: 0.5 },
  restHours: { label: { zh: "可自行安排的休息時數（過去24小時）", en: "Self-directed rest hours (past 24h)" }, max: 24, step: 0.5 },
  sleepInterruptions: { label: { zh: "最近一次睡眠被照顧責任打斷的次數", en: "Care-related interruptions in your last sleep" }, max: 30, step: 1 },
  discomfort: { label: { zh: "身體不適對日常的影響（0–4）", en: "Physical discomfort impact on daily life (0–4)" }, max: 4, step: 1 },
  emotionalLoad: { label: { zh: "工作與家庭協調的心理負荷（0–4）", en: "Mental load of coordinating work and care (0–4)" }, max: 4, step: 1 },
  supportBarrier: { label: { zh: "取得所需支持的困難程度（0–4）", en: "Difficulty accessing needed support (0–4)" }, max: 4, step: 1 },
} as const;
export type CareMetric = keyof typeof CARE_METRICS;
export const HEALTH_CONTEXTS: Record<string, Localized> = {
  menstrual: { zh: "經期相關情境", en: "Menstrual context" },
  pregnancy: { zh: "孕期相關情境", en: "Pregnancy context" },
  postpartum: { zh: "產後／哺乳／復工情境", en: "Postpartum / lactation / return to work" },
  menopause: { zh: "更年期相關情境", en: "Menopause context" },
};
export const CARE_SHIFTS: Record<string, Localized> = {
  day: { zh: "日班", en: "Day" }, evening: { zh: "小夜", en: "Evening" },
  night: { zh: "大夜", en: "Night" }, off: { zh: "休假", en: "Off duty" },
};
export const CARE_NEEDS: Record<string, { label: Localized; topic: Topic }> = {
  caregiving: { label: { zh: "家庭照顧／喘息資源", en: "Family care / respite resources" }, topic: "practical" },
  adjustments: { label: { zh: "輪班、休息或復工調整", en: "Shift, break or return-to-work adjustments" }, topic: "workload" },
  sleep: { label: { zh: "睡眠與休息支持", en: "Sleep and recovery support" }, topic: "sleep" },
  wellbeing: { label: { zh: "女性健康資訊與專業諮詢入口", en: "Women's health information and professional support" }, topic: "general" },
  emotions: { label: { zh: "心理支持", en: "Emotional support" }, topic: "emotions" },
  workplace: { label: { zh: "友善職場與保密界線", en: "Respectful workplace and confidentiality" }, topic: "relationships" },
};
export type CareContext = {
  version: 1;
  consent: true;
  shift: string | null;
  healthContexts: string[];
  needs: string[];
} & Record<CareMetric, number | null>;

export const emptyCareContext = (): CareContext => ({
  version: 1, consent: true, shift: null, healthContexts: [], needs: [],
  careHours: null, restHours: null, sleepInterruptions: null,
  discomfort: null, emotionalLoad: null, supportBarrier: null,
});
const own = (o: object, k: string) => Object.hasOwn(o, k);
export function validCareContext(value: unknown): value is CareContext {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const c = value as CareContext;
  const keys = Object.keys(emptyCareContext());
  const tags = (v: unknown, choices: object) => Array.isArray(v) && v.length <= Object.keys(choices).length && new Set(v).size === v.length && v.every(k => typeof k === "string" && own(choices, k));
  return Object.keys(c).every(k => keys.includes(k)) && keys.every(k => own(c, k)) &&
    c.version === 1 && c.consent === true &&
    (c.shift === null || (typeof c.shift === "string" && own(CARE_SHIFTS, c.shift))) &&
    tags(c.healthContexts, HEALTH_CONTEXTS) && tags(c.needs, CARE_NEEDS) &&
    (Object.entries(CARE_METRICS) as [CareMetric, typeof CARE_METRICS[CareMetric]][]).every(([key, rule]) => {
      const v = c[key];
      return v === null || (typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= rule.max && Number.isInteger(v / rule.step));
    });
}
export function copyCareContext(c: CareContext): CareContext {
  return { ...c, healthContexts: [...c.healthContexts], needs: [...c.needs] };
}
export type CareScope = { hospital: string; persona: string };
export const CARE_RELATIONS: { id: string; metric: CareMetric; dimension: number; label: Localized; y: Localized }[] = [
  { id: "care-sleep", metric: "careHours", dimension: 1, label: { zh: "照顧時數 × 睡眠恢復感", en: "Care hours × restorative sleep" }, y: { zh: "睡眠自評（1–5）", en: "Sleep self-report (1–5)" } },
  { id: "rest-energy", metric: "restHours", dimension: 2, label: { zh: "休息時數 × 精力", en: "Rest hours × energy" }, y: { zh: "精力自評（1–5）", en: "Energy self-report (1–5)" } },
  { id: "interrupt-sleep", metric: "sleepInterruptions", dimension: 1, label: { zh: "照顧中斷睡眠 × 睡眠恢復感", en: "Care-related sleep interruptions × restorative sleep" }, y: { zh: "睡眠自評（1–5）", en: "Sleep self-report (1–5)" } },
  { id: "discomfort-energy", metric: "discomfort", dimension: 2, label: { zh: "不適影響 × 精力", en: "Discomfort impact × energy" }, y: { zh: "精力自評（1–5）", en: "Energy self-report (1–5)" } },
  { id: "load-mood", metric: "emotionalLoad", dimension: 0, label: { zh: "協調心理負荷 × 心情", en: "Coordination load × mood" }, y: { zh: "心情自評（1–5）", en: "Mood self-report (1–5)" } },
  { id: "barrier-support", metric: "supportBarrier", dimension: 4, label: { zh: "求助障礙 × 支持感", en: "Access barriers × feeling supported" }, y: { zh: "支持自評（1–5）", en: "Support self-report (1–5)" } },
];
export function carePairs(records: CheckIn[], scope: CareScope, relationId: string, shift = "all", context = "all"): Pair[] {
  const relation = CARE_RELATIONS.find(r => r.id === relationId);
  if (!relation) return [];
  // One current entry per calendar day. Never substitute zero for a skipped field.
  const days = new Map<string, CheckIn>();
  for (const c of records) {
    if (c.hospital !== scope.hospital || c.persona !== scope.persona) continue;
    const old = days.get(c.date);
    const time = (r: CheckIn) => Date.parse(r.recordedAt ?? `${r.date}T00:00:00Z`);
    if (!old || time(c) >= time(old)) days.set(c.date, c);
  }
  return [...days.values()].filter(c => !c.simulated && validCareContext(c.careContext)).filter(c => (shift === "all" || c.careContext!.shift === shift) &&
    (context === "all" || (context === "unlabelled" ? c.careContext!.healthContexts.length === 0 : c.careContext!.healthContexts.includes(context))))
    .flatMap(c => {
      const x = c.careContext![relation.metric], y = c.values[relation.dimension];
      return x === null || !Number.isFinite(y) ? [] : [{ date: c.date, x, y }];
    }).sort((a, b) => a.date.localeCompare(b.date));
}
export function careCorrelation(pairs: Pair[]) {
  const n = new Set(pairs.map(p => p.date)).size;
  const r = n >= 7 && n === pairs.length ? pearson(pairs) : null;
  return { n, r, reason: n < 7 ? "insufficient" : r === null ? "constant" : "descriptive" };
}
export function clearCareContexts(state: SavedState, scope: CareScope): SavedState {
  const clear = (c: CheckIn) => {
    if (c.hospital !== scope.hospital || c.persona !== scope.persona) return c;
    const { careContext: _removed, ...rest } = c;
    return rest;
  };
  return { ...state, checkins: state.checkins.map(clear), checkinHistory: state.checkinHistory.map(clear) };
}
export function careExample(scope: CareScope, today: Date): CheckIn[] {
  return Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today); d.setDate(d.getDate() - 14 + i);
    const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return { id: `care-example-${i}`, ...scope, date, values: [2 + i % 3, 1 + i % 4, 2 + (i + 1) % 3, 2, 3],
      note: "", immediateSupport: false, simulated: true,
      careContext: { ...emptyCareContext(), shift: i % 2 ? "night" : "off", careHours: 2 + i % 6, restHours: (i % 5) / 2,
        sleepInterruptions: i % 4, discomfort: i % 5, emotionalLoad: 1 + i % 4, supportBarrier: i % 3,
        healthContexts: ["postpartum"], needs: ["caregiving", "adjustments"] } };
  });
}
export const CARE_SOURCES = [
  { id: "care", title: { zh: "衛福部家庭照顧者支持入口", en: "Taiwan MOHW long-term care and family support" }, url: "https://1966.gov.tw/LTC/mp-207.html", needs: ["caregiving"], contexts: [], region: { zh: "台灣 · 服務資格依官方公告", en: "Taiwan · eligibility determined by the service" } },
  { id: "maternal", title: { zh: "國健署孕產兒關懷與哺育資源", en: "Taiwan HPA pregnancy, postpartum and lactation resources" }, url: "https://mammy.hpa.gov.tw/AboutUs", needs: [], contexts: ["pregnancy", "postpartum"], region: { zh: "台灣 · 官方資訊與諮詢入口", en: "Taiwan · official information and support entry point" } },
  { id: "period", title: { zh: "NHS 經痛與求醫資訊", en: "NHS period pain information" }, url: "https://www.nhs.uk/symptoms/period-pain/", needs: [], contexts: ["menstrual"], region: { zh: "英國 · 英文衛教，非台灣預約入口", en: "UK · English education, not a Taiwan booking service" } },
  { id: "menopause", title: { zh: "NHS 更年期資訊與支持", en: "NHS menopause and perimenopause information" }, url: "https://www.nhs.uk/conditions/menopause-and-perimenopause/", needs: [], contexts: ["menopause"], region: { zh: "英國 · 英文衛教，非台灣預約入口", en: "UK · English education, not a Taiwan booking service" } },
] as const;
