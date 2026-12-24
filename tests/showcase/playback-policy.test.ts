import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isKeyboardFocus, shouldSuspendPlayback, wrapIndex } from '../../src/components/marketing/showcase/playbackPolicy';

test('mouse-selected workflow does not suspend autoplay', () => {
  const mouseTarget = { matches: (selector: string) => { assert.equal(selector, ':focus-visible'); return false; } };
  assert.equal(shouldSuspendPlayback({paused:false, keyboardFocused:isKeyboardFocus(mouseTarget), touching:false, hidden:false, visible:true, reduced:false}), false);
});
test('journey navigation wraps in both directions', () => {
  assert.equal(wrapIndex(4, 4), 0);
  assert.equal(wrapIndex(-1, 4), 3);
  assert.equal(wrapIndex(9, 4), 1);
});
test('keyboard focus and explicit or environmental pauses still suspend autoplay', () => {
  const base = {paused:false, keyboardFocused:false, touching:false, hidden:false, visible:true, reduced:false};
  for (const change of [{paused:true}, {keyboardFocused:true}, {touching:true}, {hidden:true}, {visible:false}, {reduced:true}]) {
    assert.equal(shouldSuspendPlayback({...base, ...change}), true);
  }
  assert.equal(isKeyboardFocus({matches: () => true}), true);
});
