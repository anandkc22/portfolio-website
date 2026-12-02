import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TICKER_BASE_SCALE,
  TICKER_MAX_SCALE,
  computeTickerTimeScale,
  extractHashTargetId,
  getAnchorScrollOffset,
} from './gsapHelpers.ts';

test('computeTickerTimeScale returns base scale at rest and caps at max scale', () => {
  assert.equal(computeTickerTimeScale(0), TICKER_BASE_SCALE);
  assert.equal(computeTickerTimeScale(Number.NaN), TICKER_BASE_SCALE);
  assert.equal(computeTickerTimeScale(650), 2);
  assert.equal(computeTickerTimeScale(-1300), 3);
  assert.equal(computeTickerTimeScale(9000), TICKER_MAX_SCALE);
});

test('getAnchorScrollOffset accounts for sticky navbar except on #top', () => {
  assert.equal(getAnchorScrollOffset('#top', 80), 0);
  assert.equal(getAnchorScrollOffset('#projects', 80), 80);
  assert.equal(getAnchorScrollOffset('#skills', 64.4), 64);
  assert.equal(getAnchorScrollOffset('#contact', -10), 0);
});

test('extractHashTargetId parses valid in-page hashes safely', () => {
  assert.equal(extractHashTargetId('#projects'), 'projects');
  assert.equal(extractHashTargetId('#top'), 'top');
  assert.equal(extractHashTargetId('#'), null);
  assert.equal(extractHashTargetId('/Anand-KC-Resume.pdf'), null);
});
