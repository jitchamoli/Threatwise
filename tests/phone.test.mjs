import assert from 'node:assert/strict';
import { test } from 'node:test';
import { phoneScenes, getPhoneScene } from '../src/phone/scenes.ts';

test('the story has five scenes with distinct choices and feedback for each', () => {
  assert.deepEqual(phoneScenes.map(({ id, bestChoice }) => [id, bestChoice]), [
    ['cafe', 'check-cafe'],
    ['lock', 'mark-lost'],
    ['message', 'verify'],
    ['accounts', 'contact-provider'],
    ['recovery', 'set-up-protection'],
  ]);

  for (const scene of phoneScenes) {
    assert.equal(scene.choices.length, 3);
    assert.equal(new Set(scene.choices.map(({ id }) => id)).size, 3);
    assert.ok(scene.choices.some(({ id }) => id === scene.bestChoice));
    assert.ok(scene.choices.every(({ outcome }) => outcome.trim()));
  }
});

test('erasing the phone changes the recovery scene without replacing earlier scenes', () => {
  assert.deepEqual(phoneScenes.flatMap(({ choices }) => choices.filter(choice => choice.erasesPhone).map(({ id }) => id)), ['erase']);
  const finalScene = phoneScenes.length - 1;
  assert.equal(getPhoneScene(finalScene, false), phoneScenes[finalScene]);
  const erasedRecovery = getPhoneScene(finalScene, true);
  assert.equal(erasedRecovery.id, 'recovery');
  assert.equal(erasedRecovery.bestChoice, 'restore-backup');
  assert.ok(erasedRecovery.choices.some(({ id }) => id === erasedRecovery.bestChoice));
  assert.equal(getPhoneScene(2, true), phoneScenes[2]);
});
