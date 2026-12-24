import assert from 'node:assert/strict';
import test from 'node:test';
import { closestFeatureIndex } from '../../src/components/business-finance-invoices/scrollActivation';

test('scroll activation follows the feature nearest the reading line in either direction', () => {
  const rows = [{ top: 100, bottom: 260 }, { top: 260, bottom: 420 }, { top: 420, bottom: 580 }, { top: 580, bottom: 740 }];
  assert.deepEqual([180, 340, 500, 660, 500, 340, 180].map(line => closestFeatureIndex(rows, line)), [0, 1, 2, 3, 2, 1, 0]);
});

test('scroll activation handles boundaries without an invalid index', () => {
  const rows = [{ top: 100, bottom: 260 }, { top: 260, bottom: 420 }];
  assert.equal(closestFeatureIndex(rows, -100), 0);
  assert.equal(closestFeatureIndex(rows, 1000), 1);
});
