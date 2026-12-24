import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VIDEO_ASSET_RELATIVE_PATH,
  buildVideoUrl,
  clampSeekTime,
  clampVolume,
  computeProgressPercent,
  formatTime,
  resolveEffectiveVolume,
} from './player';

test('formatTime formats valid and invalid seconds into MM:SS', () => {
  assert.equal(formatTime(0), '00:00');
  assert.equal(formatTime(5.8), '00:05');
  assert.equal(formatTime(65), '01:05');
  assert.equal(formatTime(600), '10:00');
  assert.equal(formatTime(-4), '00:00');
  assert.equal(formatTime(Number.NaN), '00:00');
  assert.equal(formatTime(Number.POSITIVE_INFINITY), '00:00');
});

test('clampVolume keeps values within [0, 1]', () => {
  assert.equal(clampVolume(0.5), 0.5);
  assert.equal(clampVolume(-0.2), 0);
  assert.equal(clampVolume(1.8), 1);
  assert.equal(clampVolume(Number.NaN), 1);
});

test('computeProgressPercent computes bounded percentage safely', () => {
  assert.equal(computeProgressPercent(2.5, 5), 50);
  assert.equal(computeProgressPercent(0, 0), 0);
  assert.equal(computeProgressPercent(10, 5), 100);
  assert.equal(computeProgressPercent(-1, 5), 0);
  assert.equal(computeProgressPercent(2, Number.NaN), 0);
});

test('resolveEffectiveVolume returns 0 when muted', () => {
  assert.equal(resolveEffectiveVolume(0.8, true), 0);
  assert.equal(resolveEffectiveVolume(0.8, false), 0.8);
});

test('clampSeekTime clamps seek targets within video duration', () => {
  assert.equal(clampSeekTime(3, 5), 3);
  assert.equal(clampSeekTime(-2, 5), 0);
  assert.equal(clampSeekTime(9, 5), 5);
  assert.equal(clampSeekTime(2, 0), 0);
});

test('buildVideoUrl normalizes base paths for root and GitHub Pages builds', () => {
  assert.equal(buildVideoUrl('/'), `/${VIDEO_ASSET_RELATIVE_PATH}`);
  assert.equal(buildVideoUrl('./'), `./${VIDEO_ASSET_RELATIVE_PATH}`);
  assert.equal(buildVideoUrl('/rolton_arg_nahui'), `/rolton_arg_nahui/${VIDEO_ASSET_RELATIVE_PATH}`);
});
