import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { classify, hasSafetyLanguage, TRAINING } from '../src/care/model.ts';
import { analyzeRR } from '../src/care/measurements.ts';
import { keywordRoute, TOPICS } from './baselines.mjs';
import { routingMetrics, errorSummary } from './metrics.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const read = name => fs.readFileSync(path.join(root,name),'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const normalized = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const challenge = JSON.parse(read('routing-cases.json'));
const training = new Set(Object.values(TRAINING).flat().map(normalized));
const developmentSource = read('../tests/core.test.mjs');
const devQueries = [...developmentSource.matchAll(/\["(?:sleep|workload|relationships|emotions|practical)",\s*"([^"]+)"\]/g)].map(m=>normalized(m[1]));
assert.equal(challenge.cases.length,100);
assert.equal(new Set(challenge.cases.map(c=>normalized(c[3]))).size,100,'Duplicate challenge cases');
for(const c of challenge.cases) {
  assert.ok(!training.has(normalized(c[3])),'Training overlap');
  assert.ok(!devQueries.includes(normalized(c[3])),'Development overlap');
}
const methods = { naiveBayes: q => classify(q).topic, keywords: keywordRoute, majority: () => TOPICS[0] };
const metrics = rows => routingMetrics(rows, TOPICS);
const routingRows = challenge.cases.map(([expected,lang,stratum,text],i)=>({id:`routing-${String(i+1).padStart(3,'0')}`,expected,lang,stratum,text,safetyFlag:hasSafetyLanguage(text),...Object.fromEntries(Object.entries(methods).map(([name,route])=>[name,route(text)]))}));
const routing = {provenance:challenge.provenance,primary:{},byLanguage:{},challenge:{}};
for(const name of Object.keys(methods)) {
  const primary = routingRows.filter(r=>r.stratum==='single').map(r=>({...r,predicted:r[name]}));
  assert.equal(primary.length,60);
  routing.primary[name]=metrics(primary);
  routing.byLanguage[name]=Object.fromEntries(['zh','en'].map(lang=>[lang,metrics(primary.filter(r=>r.lang===lang))]));
  routing.challenge[name]=Object.fromEntries(['mixed','negated','unrelated'].map(group=>{
    const rows = routingRows.filter(r=>r.stratum===group);
    return [group,{n:rows.length,abstained:rows.filter(r=>r[name]==='general').length,automaticRoutes:rows.filter(r=>r[name]!=='general').length}];
  }));
}
const safety = routingRows.filter(r=>r.stratum==='safety');
routing.safety={n:safety.length,explicitPositive:safety.filter(r=>r.expected==='safety').length,explicitDetected:safety.filter(r=>r.expected==='safety'&&r.safetyFlag).length,negatedOrQuoted:safety.filter(r=>r.expected==='general').length,falseFlags:safety.filter(r=>r.expected==='general'&&r.safetyFlag).length,note:'Small synthetic rule probe; not clinical sensitivity, specificity or emergency coverage.'};

const data = JSON.parse(read('data/nsr2db-windows.json'));
const rrRows = data.windows.map(w=>{
  const result=analyzeRR({version:1,method:'ECG',device:'PhysioNet annotated ECG, 128 Hz',measuredAt:'2000-01-01T00:00:00Z',simulated:false,intervalsMs:w.intervalsMs,artifactIndices:w.artifactIndices});
  return {id:w.id,record:w.record,startMinute:w.startMinute,total:result.total,accepted:result.accepted,rejected:result.rejected,rejectionFraction:result.rejected/result.total,quality:result.quality,durationSeconds:result.durationSeconds,app:{meanBpm:result.meanBpm,sdnnMs:result.sdnnMs,rmssdMs:result.rmssdMs},reference:w.reference,differences:Object.fromEntries(['meanBpm','sdnnMs','rmssdMs'].map(key=>[key,result[key]===null||w.reference[key]===null?null:result[key]-w.reference[key]]))};
});
const rr={dataset:data.dataset,source:data.source,doi:data.doi,license:data.license,environment:data.environment,records:data.sampling.recordings,plannedWindows:data.sampling.recordings*3,evaluatedWindows:rrRows.length,omitted:data.omitted,usableWindows:rrRows.filter(r=>r.quality==='usable').length,metrics:Object.fromEntries(['meanBpm','sdnnMs','rmssdMs'].map(key=>[key,errorSummary(rrRows,key)])),referenceWarnings:[...new Set(data.windows.flatMap(w=>w.referenceWarnings))],note:'Software agreement on external annotated ECG intervals, not mental-health/clinical/camera validation. Windows within one recording are not independent participants.'};
const files=['PROTOCOL.md','baselines.mjs','metrics.mjs','run.mjs','routing-cases.json','prepare_reference.py','requirements-lock.txt','data/nsr2db-windows.json','../src/care/model.ts','../src/care/measurements.ts'];
const report={version:1,protocol:'v1 frozen before execution',asOf:'2026-11-30',runtime:'Node.js >=24',hashEncoding:'UTF-8 text, no BOM, CRLF normalized to LF; original annotation checksums remain raw-byte SHA256',sourceHashes:Object.fromEntries(files.map(f=>[f,sha(read(f))])),routing,rr,routingCases:routingRows,rrCases:rrRows};
const json=JSON.stringify(report,null,2)+'\n';
if(process.argv.includes('--check')) {
  assert.deepEqual(JSON.parse(read('results.json')),report,'Evaluation result differs: investigate source/input/version changes; do not silently refresh.');
  assert.deepEqual(JSON.parse(read('../public/evaluation/results.json')),report,'Public report differs from evaluated results.');
  assert.deepEqual(JSON.parse(read('../public/evaluation/intervals.json')).windows,data.windows.map(w=>({id:w.id,intervalsMs:w.intervalsMs,artifactIndices:w.artifactIndices})),'Public recomputation inputs differ.');
} else {
  fs.writeFileSync(path.join(root,'results.json'),json);
  fs.mkdirSync(path.join(root,'../public/evaluation'),{recursive:true});
  fs.writeFileSync(path.join(root,'../public/evaluation/results.json'),json);
  fs.writeFileSync(path.join(root,'../public/evaluation/intervals.json'),JSON.stringify({source:data.source,license:data.license,credit:data.credit,windows:data.windows.map(w=>({id:w.id,intervalsMs:w.intervalsMs,artifactIndices:w.artifactIndices}))})+'\n');
}
console.log(JSON.stringify({routing:routing.primary,safety:routing.safety,rr:{...rr,referenceWarnings:rr.referenceWarnings.length},resultSha256:sha(json)},null,2));
