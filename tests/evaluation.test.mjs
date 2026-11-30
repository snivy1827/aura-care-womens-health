import test from 'node:test';
import assert from 'node:assert/strict';
import { routingMetrics, errorSummary } from '../evaluation/metrics.mjs';
test('evaluation counts abstentions as missed topics and reports selective error separately',()=>{
  const r=routingMetrics([{expected:'a',predicted:'a'},{expected:'a',predicted:'general'},{expected:'b',predicted:'a'},{expected:'b',predicted:'b'}],['a','b']);
  assert.equal(r.accuracy,0.5);
  assert.equal(r.coverage,0.75);
  assert.equal(r.wrongAutomatic,1);
  assert.equal(r.selectivePrecision,2/3);
  assert.ok(Math.abs(r.macroF1-(0.5+2/3)/2)<1e-12);
});
test('evaluation cannot turn zero covered cases into perfect precision',()=>{
  const r=routingMetrics([{expected:'a',predicted:'general'}],['a']);
  assert.equal(r.selectivePrecision,null);
  assert.equal(r.macroF1,0);
  assert.equal(r.accuracy,0);
});
test('reference metrics preserve units, sign and unmatched-case denominator',()=>{
  const r=errorSummary([{differences:{ms:-2}},{differences:{ms:4}},{differences:{ms:null}}],'ms');
  assert.deepEqual(r,{n:2,mae:3,maxAbsolute:4,meanSigned:1});
  assert.deepEqual(errorSummary([],'ms'),{n:0,mae:null,maxAbsolute:null,meanSigned:null});
});
