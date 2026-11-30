export const TOPICS = ['sleep', 'workload', 'relationships', 'emotions', 'practical'];
// Fixed before the challenge-set evaluation. Transparent string-matching baseline.
export const KEYWORDS = {
  sleep: ['sleep','insomnia','night shift','body clock','睡','失眠','生理時鐘'],
  workload: ['workload','overtime','understaff','break','work hours','工作量','加班','人力','休息','工時'],
  relationships: ['bully','harass','colleague','coworker','supervisor','conflict','霸凌','排擠','同事','主管','溝通'],
  emotions: ['anxious','anxiety','sad','counsel','cry','guilt','lonely','情緒','焦慮','低落','心理師','諮商','自責'],
  practical: ['childcare','elder care','rent','money','benefit','caregiv','family','托育','照顧','房租','補助','經濟','家人'],
};
export function keywordRoute(text) {
  const q = text.normalize('NFKC').toLowerCase();
  const scores = TOPICS.map(topic => ({topic, count:KEYWORDS[topic].filter(w => q.includes(w)).length})).sort((a,b)=>b.count-a.count);
  return scores[0].count > 0 && scores[0].count > scores[1].count ? scores[0].topic : 'general';
}
