export type EnvelopePhase =
  | 'closed'
  | 'seal-release'
  | 'flap-open'
  | 'card-rise'
  | 'expand'
  | 'opened';

export interface EnvelopeTimingStep {
  phase: Exclude<EnvelopePhase, 'closed'>;
  delayMs: number;
}

/**
 * Total opening choreography (~3.45s):
 * - 0ms: Wax seal lifts, tilts, and softly detaches
 * - 480ms: Envelope top flap unfolds upward in 3D space (reveals lined interior)
 * - 1280ms: Inner invitation card glides smoothly upward from the pocket
 * - 2300ms: Card expands cinematically and reveals the full website
 * - 3450ms: Intro overlay unmounts and scrolling is unlocked
 */
export const ENVELOPE_TIMELINE: readonly EnvelopeTimingStep[] = [
  { phase: 'seal-release', delayMs: 0 },
  { phase: 'flap-open', delayMs: 480 },
  { phase: 'card-rise', delayMs: 1280 },
  { phase: 'expand', delayMs: 2300 },
  { phase: 'opened', delayMs: 3450 },
];

export const ENVELOPE_TOTAL_DURATION_MS =
  ENVELOPE_TIMELINE[ENVELOPE_TIMELINE.length - 1].delayMs;

const PHASE_ORDER: readonly EnvelopePhase[] = [
  'closed',
  'seal-release',
  'flap-open',
  'card-rise',
  'expand',
  'opened',
];

export function isPhaseAtLeast(
  current: EnvelopePhase,
  target: EnvelopePhase,
): boolean {
  return PHASE_ORDER.indexOf(current) >= PHASE_ORDER.indexOf(target);
}

export function shouldBypassEnvelope(
  search: string = '',
  prefersReducedMotion: boolean = false,
): { skipImmediately: boolean; fastFadeMs: number } {
  const params = new URLSearchParams(search);
  if (params.get('autostart') === '1') {
    return { skipImmediately: true, fastFadeMs: 0 };
  }
  if (prefersReducedMotion) {
    return { skipImmediately: false, fastFadeMs: 420 };
  }
  return { skipImmediately: false, fastFadeMs: 0 };
}

export function getEnvelopeStatusLabel(phase: EnvelopePhase): string {
  switch (phase) {
    case 'closed':
      return 'Tap to Open Invitation';
    case 'seal-release':
      return 'Breaking the seal…';
    case 'flap-open':
      return 'Opening your invitation…';
    case 'card-rise':
    case 'expand':
      return 'With joy and gratitude…';
    case 'opened':
      return '';
  }
}
