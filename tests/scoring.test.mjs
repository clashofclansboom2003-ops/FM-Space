import assert from 'node:assert/strict';
import {test} from 'node:test';
import {minimumCoverage, models, score} from '../src/features/players/scoring.ts';
import {fields, scales} from '../src/features/players/catalog.ts';

test('versioned catalog contains 52 distinct numeric fields', () => {
  assert.equal(fields.length, 52);
  assert.equal(scales.size, 52);
  for (const {weights,essential} of Object.values(models)) {
    assert.ok(essential.every(field => weights[field] > 0));
    assert.ok(Object.keys(weights).every(field => scales.has(field)));
  }
});
test('outfield weighted mean and monotonicity', () => {
  const base = { Finishing:20, 'Off the ball':1, Composure:20, 'First touch':1, Acceleration:20 };
  assert.equal(score('ST',base).value,60);
  assert.equal(score('ST',{...base,'First touch':20}).value,80);
});
test('goalkeeper weighted mean and essentials', () => {
  const base = { Reflexes:20, Handling:1, 'One on ones':20, 'Aerial reach':1, Positioning:20 };
  assert.equal(score('GK',base).value,60);
  assert.equal(score('GK',base).coverage,100);
  const {Handling,...missing} = base;
  assert.equal(Handling,1);
  assert.deepEqual(score('GK',missing).missing,['Handling']);
  assert.equal(score('GK',missing).value,null);
});
test('at 80% observed weight, re-normalize over observed weights', () => {
  const result = score('CM',{Passing:20,Decisions:1,'First touch':20,Stamina:20});
  assert.equal(result.coverage,minimumCoverage);
  assert.equal(result.value,75);
  const below = score('CM',{Passing:20,Decisions:1,'First touch':20});
  assert.equal(below.coverage,70);
  assert.equal(below.value,null);
});
test('essential missing at the threshold still suppresses score', () => {
  const result = score('CM',{Passing:20,'First touch':20,Vision:20,Stamina:20});
  assert.equal(result.coverage,80);
  assert.equal(result.value,null);
});
test('valid extrema, invalid values and unknown fields', () => {
  const keys = Object.keys(models.GK.weights);
  for (const [attribute,expected] of [[1,0],[20,100]]) {
    const result = score('GK',Object.fromEntries(keys.map(key => [key,attribute])));
    assert.equal(result.value,expected);
    assert.equal(result.coverage,100);
  }
  for (const value of [0,21,11.5,'12',null,NaN]) assert.throws(() => score('GK',{Handling:value}),RangeError);
  assert.equal(score('GK',{}).coverage,0);
});
