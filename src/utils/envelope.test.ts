import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ENVELOPE_TIMELINE,
  ENVELOPE_TOTAL_DURATION_MS,
  getEnvelopeStatusLabel,
  isPhaseAtLeast,
  shouldBypassEnvelope,
} from './envelope';

test('envelope timeline runs sequentially in 3–4 seconds', () => {
  assert.ok(ENVELOPE_TOTAL_DURATION_MS >= 3000);
  assert.ok(ENVELOPE_TOTAL_DURATION_MS <= 4000);

  for (let i = 1; i < ENVELOPE_TIMELINE.length; i += 1) {
    assert.ok(
      ENVELOPE_TIMELINE[i].delayMs > ENVELOPE_TIMELINE[i - 1].delayMs,
      `Phase ${ENVELOPE_TIMELINE[i].phase} must follow previous phase`,
    );
  }
  assert.equal(ENVELOPE_TIMELINE[0].phase, 'seal-release');
  assert.equal(ENVELOPE_TIMELINE[ENVELOPE_TIMELINE.length - 1].phase, 'opened');
});

test('isPhaseAtLeast orders every stage monotonically', () => {
  assert.equal(isPhaseAtLeast('closed', 'closed'), true);
  assert.equal(isPhaseAtLeast('closed', 'seal-release'), false);
  assert.equal(isPhaseAtLeast('flap-open', 'seal-release'), true);
  assert.equal(isPhaseAtLeast('card-rise', 'flap-open'), true);
  assert.equal(isPhaseAtLeast('card-rise', 'expand'), false);
  assert.equal(isPhaseAtLeast('opened', 'expand'), true);
});

test('autostart query skips envelope and reduced motion uses quick fade', () => {
  assert.deepEqual(shouldBypassEnvelope('?autostart=1', false), {
    skipImmediately: true,
    fastFadeMs: 0,
  });
  assert.deepEqual(shouldBypassEnvelope('', true), {
    skipImmediately: false,
    fastFadeMs: 420,
  });
  assert.deepEqual(shouldBypassEnvelope('', false), {
    skipImmediately: false,
    fastFadeMs: 0,
  });
});

test('status label matches the requested prompt copy when closed', () => {
  assert.equal(getEnvelopeStatusLabel('closed'), 'Tap to Open Invitation');
  assert.equal(getEnvelopeStatusLabel('opened'), '');
});
