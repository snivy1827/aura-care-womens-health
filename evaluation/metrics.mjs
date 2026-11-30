export function routingMetrics(rows, topics) {
  const covered = rows.filter(r=>r.predicted!=='general');
  const correct = rows.filter(r=>r.predicted===r.expected).length;
  const perClass = topics.map(topic=>{
    const tp=rows.filter(r=>r.expected===topic&&r.predicted===topic).length;
    const fp=rows.filter(r=>r.expected!==topic&&r.predicted===topic).length;
    const fn=rows.filter(r=>r.expected===topic&&r.predicted!==topic).length;
    return {topic,tp,fp,fn,f1:2*tp+fp+fn?2*tp/(2*tp+fp+fn):0};
  });
  return {n:rows.length,correct,accuracy:rows.length?correct/rows.length:null,macroF1:perClass.reduce((s,r)=>s+r.f1,0)/topics.length,coverage:rows.length?covered.length/rows.length:null,covered:covered.length,selectivePrecision:covered.length?covered.filter(r=>r.predicted===r.expected).length/covered.length:null,wrongAutomatic:covered.filter(r=>r.predicted!==r.expected).length,perClass};
}
export function errorSummary(rows,key) {
  const diffs=rows.map(r=>r.differences[key]).filter(v=>v!==null&&Number.isFinite(v));
  return {n:diffs.length,mae:diffs.length?diffs.reduce((s,v)=>s+Math.abs(v),0)/diffs.length:null,maxAbsolute:diffs.length?Math.max(...diffs.map(Math.abs)):null,meanSigned:diffs.length?diffs.reduce((s,v)=>s+v,0)/diffs.length:null};
}
