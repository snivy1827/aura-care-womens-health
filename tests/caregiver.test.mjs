import test from "node:test";
import assert from "node:assert/strict";
import { emptyCareContext, validCareContext, carePairs, careCorrelation, clearCareContexts, careExample, CARE_RELATIONS } from "../src/care/caregiver.ts";
import { emptyState, validState, upsertCheckIn } from "../src/care/storage.ts";
import { normalizeState, createBackup, parseBackup, restoreBackup, removeRecords, encrypt, decrypt } from "../src/care/lifecycle.ts";
import { validDemoState } from "../src/care/demo.ts";

const scope = { hospital: "qingchuan", persona: "nurse" };
const entry = (i = 1, context = {}) => ({ id: `opt-in-${i}`, ...scope, date: `2026-12-${String(i).padStart(2,"0")}`, values: [1 + i % 5, 1 + i % 5, 1 + i % 5, 3, 1 + i % 5], note: "", immediateSupport: false, recordedAt: `2026-12-${String(i).padStart(2,"0")}T09:00:00+08:00`, careContext: { ...emptyCareContext(), careHours: i, restHours: i / 2, sleepInterruptions: i, discomfort: i % 5, emotionalLoad: i % 5, supportBarrier: i % 5, shift: "night", ...context } });
test("legacy checkins remain valid and opt-in is never manufactured", () => {
  const s = emptyState(); const {careContext, ...legacy} = entry(); s.checkins.push(legacy);
  assert.equal(validState(s), true);
  assert.equal(normalizeState(s).checkins[0].careContext, undefined);
  assert.deepEqual(carePairs(s.checkins, scope, "care-sleep"), []);
});
test("all fields can be skipped; zero is a valid explicit answer", () => {
  assert.ok(validCareContext(emptyCareContext()));
  const c = entry(1, { careHours: 0, restHours: null });
  assert.equal(carePairs([c], scope, "care-sleep")[0].x, 0);
  assert.deepEqual(carePairs([c], scope, "rest-energy"), []);
});
test("invalid, unconsented or undeclared health context is rejected on import", () => {
  for (const patch of [{consent:false},{careHours:-1},{careHours:24.5},{careHours:1.3},{restHours:NaN},{sleepInterruptions:1.5},{discomfort:5},{shift:"unknown"},{healthContexts:["diagnosis"]},{healthContexts:["postpartum","postpartum"]},{needs:["constructor"]},{pregnancyPrediction:true}]) {
    const s = emptyState(); s.checkins.push(entry(1,patch)); assert.equal(validState(s),false,JSON.stringify(patch));
  }
  const c = emptyCareContext(); delete c.restHours; assert.equal(validCareContext(c),false);
});
test("context changes alone create revisions; normalization makes independent copies", () => {
  let s = upsertCheckIn(emptyState(),entry());
  s = upsertCheckIn(s,{...entry(),id:"updated",careContext:{...entry().careContext,careHours:4,healthContexts:["postpartum"]}});
  assert.equal(s.checkinHistory.length,1);
  const clean = normalizeState(s); clean.checkins[0].careContext.healthContexts.push("menstrual");
  assert.deepEqual(s.checkins[0].careContext.healthContexts,["postpartum"]);
});
test("all six comparisons use their explicit paired field and exclude scopes and simulations", () => {
  const input=[entry(1),{...entry(2),simulated:true},{...entry(3),hospital:"harbor"},{...entry(4),persona:"admin"},entry(5,{careHours:null})];
  assert.deepEqual(carePairs(input,scope,"care-sleep").map(p=>p.date),["2026-12-01"]);
  for (const relation of CARE_RELATIONS) assert.equal(carePairs([entry()],scope,relation.id).length,1);
  assert.deepEqual(carePairs(input,scope,"not-a-comparison"),[]);
});
test("shift and self-labelled contexts filter without treating blank as absence", () => {
  const a=entry(1,{healthContexts:["postpartum","menstrual"]}),b=entry(2,{shift:"off"}),c=entry(3,{shift:null});
  assert.equal(carePairs([a,b,c],scope,"care-sleep","night","postpartum").length,1);
  assert.equal(carePairs([a,b,c],scope,"care-sleep","all","unlabelled").length,2);
  assert.equal(carePairs([a,b,c],scope,"care-sleep","off","postpartum").length,0);
});
test("one latest same-day entry is counted and fewer than seven dates hide r", () => {
  const records=Array.from({length:7},(_,i)=>entry(i+1));
  const duplicate={...entry(1,{careHours:12}),id:"newer",recordedAt:"2026-12-01T10:00:00+08:00"};
  const p=carePairs([...records,duplicate],scope,"care-sleep");
  assert.equal(p.length,7); assert.equal(p[0].x,12);
  assert.equal(careCorrelation(p.slice(0,6)).r,null);
  assert.notEqual(careCorrelation(p).r,null);
  assert.equal(careCorrelation(p.map(x=>({...x,x:1}))).reason,"constant");
  assert.equal(careCorrelation(Array(8).fill(p[0])).r,null);
});
test("separate fictional examples are schema-valid and never eligible for personal analysis", () => {
  const examples=careExample(scope,new Date("2026-12-09T12:00:00+08:00"));
  const s={...emptyState(),checkins:examples}; assert.ok(validState(s));
  assert.equal(examples.length,14); assert.ok(examples.every(c=>c.simulated));
  assert.deepEqual(carePairs(examples,scope,"care-sleep"),[]);
});
test("a newer same-day withdrawal or synthetic replacement cannot resurrect older context", () => {
  const original=entry();
  const {careContext,...withdrawn}=original;
  const newer={...withdrawn,id:"newer",recordedAt:"2026-12-01T02:00:00Z"};
  assert.deepEqual(carePairs([original,newer],scope,"care-sleep"),[]);
  assert.deepEqual(carePairs([original,{...newer,careContext,simulated:true}],scope,"care-sleep"),[]);
});
test("encrypted backup restores context and revisions while refusing malformed context", async () => {
  let s=upsertCheckIn(emptyState(),entry()); s=upsertCheckIn(s,{...entry(),id:"revision",careContext:{...entry().careContext,discomfort:4}});
  const b=createBackup(s,scope); const {envelope}=await encrypt(b,"fictional-test-passphrase");
  const {value}=await decrypt(envelope,"fictional-test-passphrase");
  const restored=restoreBackup(emptyState(),parseBackup(value,scope),"replace");
  assert.deepEqual(restored.checkins,s.checkins); assert.deepEqual(restored.checkinHistory,s.checkinHistory);
  b.data.checkins[0].careContext.careHours=-1; assert.throws(()=>parseBackup(b,scope));
});
test("context withdrawal removes every scoped revision while retaining base ratings and other scopes", () => {
  let s=upsertCheckIn(emptyState(),entry()); s=upsertCheckIn(s,{...entry(),id:"new",careContext:{...entry().careContext,careHours:5}});
  s.checkins.push({...entry(2),hospital:"harbor"});
  const cleared=clearCareContexts(s,scope);
  assert.equal(cleared.checkins[0].careContext,undefined); assert.equal(cleared.checkinHistory[0].careContext,undefined);
  assert.ok(cleared.checkins[1].careContext); assert.deepEqual(cleared.checkins[0].values,s.checkins[0].values);
  assert.ok(validState(cleared)); assert.equal(carePairs(cleared.checkins,scope,"care-sleep").length,0);
});
test("whole-record deletion includes attached context and old versions", () => {
  let s=upsertCheckIn(emptyState(),entry());s=upsertCheckIn(s,{...entry(),id:"new",careContext:{...entry().careContext,careHours:3}});
  const out=removeRecords(s,scope,{kind:"checkins",id:"new"});assert.equal(out.checkins.length,0);assert.equal(out.checkinHistory.length,0);
});
test("new context cannot be uploaded through the inherited synthetic-account policy",()=>{
  const s={...emptyState(),checkins:[{...entry(),simulated:true}]};assert.equal(validDemoState(s,scope),false);
});
