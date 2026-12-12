import assert from 'node:assert/strict';
import { test } from 'node:test';
import { callScenarios, getCallFeedback } from '../src/calls/scenarios.ts';

test('five calls cover different requests and include an expected callback', () => {
  assert.deepEqual(callScenarios.map(({ id, bestChoice }) => [id, bestChoice]), [
    ['bank', 'verify'],
    ['help-desk', 'verify'],
    ['family', 'verify'],
    ['refund', 'verify'],
    ['shop', 'continue'],
  ]);

  for (const call of callScenarios) {
    assert.ok(call.caller && call.context && call.opening && call.followUp);
    assert.notEqual(call.opening, call.followUp);
    assert.ok(getCallFeedback(call, 'continue').explanation);
    assert.ok(getCallFeedback(call, 'verify').explanation);
  }
});

test('feedback distinguishes a risky request from a routine callback', () => {
  const bank = callScenarios[0];
  const shop = callScenarios.at(-1);
  assert.equal(getCallFeedback(bank, 'continue').recommended, false);
  assert.equal(getCallFeedback(bank, 'verify').recommended, true);
  assert.equal(getCallFeedback(shop, 'continue').recommended, true);
  assert.equal(getCallFeedback(shop, 'verify').recommended, false);
});
