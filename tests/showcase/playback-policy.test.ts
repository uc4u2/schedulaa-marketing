import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isKeyboardFocus, shouldSuspendPlayback } from '../../src/components/marketing/showcase/playbackPolicy';

test('mouse-selected workflow does not suspend autoplay', () => {
  const mouseTarget = { matches: (selector: string) => { assert.equal(selector, ':focus-visible'); return false; } };
  assert.equal(shouldSuspendPlayback({paused:false, keyboardFocused:isKeyboardFocus(mouseTarget), touching:false, hidden:false, visible:true, reduced:false}), false);
});
test('keyboard focus and explicit or environmental pauses still suspend autoplay', () => {
  const base = {paused:false, keyboardFocused:false, touching:false, hidden:false, visible:true, reduced:false};
  for (const change of [{paused:true}, {keyboardFocused:true}, {touching:true}, {hidden:true}, {visible:false}, {reduced:true}]) {
    assert.equal(shouldSuspendPlayback({...base, ...change}), true);
  }
  assert.equal(isKeyboardFocus({matches: () => true}), true);
});
