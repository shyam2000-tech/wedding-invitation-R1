import { useEffect, useRef, useState } from 'react';
import {
  ENVELOPE_TIMELINE,
  type EnvelopePhase,
  getEnvelopeStatusLabel,
  isPhaseAtLeast,
  shouldBypassEnvelope,
} from '../utils/envelope';
import { WEDDING_DETAILS } from '../utils/wedding';
import { WaxSeal } from './WaxSeal';

interface EnvelopeIntroProps {
  onOpenStart?: () => void;
  onOpened?: () => void;
}

const AMBIENT_PETALS = [
  { id: 1, left: '14%', size: 8, delay: '0.3s', duration: '11.5s', driftX: '34px', rotate: '140deg', tint: '#FFF9EE' },
  { id: 2, left: '29%', size: 6.5, delay: '3.1s', duration: '13.5s', driftX: '-24px', rotate: '-115deg', tint: '#F6E0C3' },
  { id: 3, left: '54%', size: 7, delay: '1.6s', duration: '12.5s', driftX: '28px', rotate: '125deg', tint: '#FFFDF7' },
  { id: 4, left: '72%', size: 8, delay: '0.9s', duration: '13s', driftX: '-32px', rotate: '155deg', tint: '#F5DFC2' },
  { id: 5, left: '86%', size: 6, delay: '4.4s', duration: '11s', driftX: '-22px', rotate: '-130deg', tint: '#FFF8EC' },
];

const AMBIENT_MOTES = [
  { id: 1, top: '26%', left: '34%', size: 4, delay: '0s', duration: '5.5s' },
  { id: 2, top: '34%', left: '66%', size: 3.5, delay: '1.4s', duration: '6.2s' },
  { id: 3, top: '46%', left: '24%', size: 3, delay: '2.2s', duration: '5.8s' },
  { id: 4, top: '58%', left: '76%', size: 4, delay: '0.8s', duration: '6.5s' },
  { id: 5, top: '68%', left: '38%', size: 3, delay: '3.0s', duration: '5.2s' },
  { id: 6, top: '72%', left: '62%', size: 3.5, delay: '1.9s', duration: '6.0s' },
];

const BURST_PETALS = [
  { id: 1, bx: '-150px', by: '-110px', rot: '-210deg', size: 9, delay: '0ms', tint: '#FFF8EC' },
  { id: 2, bx: '148px', by: '-102px', rot: '195deg', size: 8.5, delay: '40ms', tint: '#F6DEC0' },
  { id: 3, bx: '-190px', by: '20px', rot: '-165deg', size: 7.5, delay: '70ms', tint: '#FFFDF7' },
  { id: 4, bx: '186px', by: '32px', rot: '180deg', size: 8, delay: '50ms', tint: '#F4DAC0' },
  { id: 5, bx: '-115px', by: '130px', rot: '-240deg', size: 7, delay: '110ms', tint: '#FFF6E8' },
  { id: 6, bx: '122px', by: '126px', rot: '220deg', size: 7.5, delay: '90ms', tint: '#F6E2C9' },
  { id: 7, bx: '-42px', by: '-165px', rot: '-140deg', size: 6.5, delay: '20ms', tint: '#FFFDF7' },
  { id: 8, bx: '48px', by: '-158px', rot: '155deg', size: 7, delay: '60ms', tint: '#F5DDC1' },
];

export function EnvelopeIntro({ onOpenStart, onOpened }: EnvelopeIntroProps) {
  const [phase, setPhase] = useState<EnvelopePhase>(() => {
    if (typeof window === 'undefined') {
      return 'closed';
    }
    const { skipImmediately } = shouldBypassEnvelope(window.location.search, false);
    return skipImmediately ? 'opened' : 'closed';
  });
  const [doorsFailed, setDoorsFailed] = useState(false);
  const timersRef = useRef<number[]>([]);
  const hasTriggeredRef = useRef(false);

  // Lock page scrolling until the sanctuary doors finish opening
  useEffect(() => {
    if (phase === 'opened') {
      return;
    }

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevOverscroll = document.body.style.overscrollBehavior;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.overscrollBehavior = prevOverscroll;
    };
  }, [phase]);

  // Clear pending timers on unmount
  useEffect(() => {
    return () => {
      for (const timerId of timersRef.current) {
        window.clearTimeout(timerId);
      }
      timersRef.current = [];
    };
  }, []);

  // Notify parent when opened
  useEffect(() => {
    if (phase === 'opened' && onOpened) {
      onOpened();
    }
  }, [phase, onOpened]);

  function handleOpen() {
    if (hasTriggeredRef.current || phase !== 'closed') {
      return;
    }
    hasTriggeredRef.current = true;
    onOpenStart?.();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { fastFadeMs } = shouldBypassEnvelope('', prefersReduced);

    if (fastFadeMs > 0) {
      setPhase('expand');
      const id = window.setTimeout(() => setPhase('opened'), fastFadeMs);
      timersRef.current.push(id);
      return;
    }

    for (const step of ENVELOPE_TIMELINE) {
      const id = window.setTimeout(() => {
        setPhase(step.phase);
      }, step.delayMs);
      timersRef.current.push(id);
    }
  }

  if (phase === 'opened') {
    return null;
  }

  const sealReleased = isPhaseAtLeast(phase, 'seal-release');
  const doorsOpen = isPhaseAtLeast(phase, 'flap-open');
  const lightBlooming = isPhaseAtLeast(phase, 'card-rise');
  const expanding = isPhaseAtLeast(phase, 'expand');
  const statusLabel = getEnvelopeStatusLabel(phase);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation"
      data-testid="envelope-intro"
      data-phase={phase}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-opacity duration-[980ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        expanding ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Desktop full-bleed luminous courtyard atmosphere matching HeroCover */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#F5ECDC] transition-opacity duration-[1100ms] ease-out ${
          doorsOpen ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {!doorsFailed && (
          <img
            src={WEDDING_DETAILS.assets.sanctuaryDoors}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setDoorsFailed(true)}
            className="hidden h-full w-full scale-115 object-cover object-center opacity-55 blur-2xl saturate-[0.9] brightness-[1.06] sm:block"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF3E3]/65 via-[#F6ECDC]/40 to-[#EFE3CE]/65 sm:from-[#FAF3E3]/55 sm:via-[#F6ECDC]/30 sm:to-[#EFE3CE]/55" />
      </div>

      {/* Golden morning sunlight bloom pouring from behind the parted doors */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-all duration-[1100ms] ease-out ${
          expanding
            ? 'opacity-0'
            : lightBlooming
              ? 'opacity-75'
              : doorsOpen
                ? 'opacity-95'
                : sealReleased
                  ? 'opacity-45'
                  : 'opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_75%_at_50%_50%,rgba(255,250,236,0.92)_0%,rgba(252,240,214,0.48)_45%,rgba(250,242,226,0)_78%)]" />
        <div
          className={`absolute inset-y-0 left-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#FFFDF7] to-transparent transition-all duration-[900ms] ease-out ${
            doorsOpen ? 'w-[70vw] opacity-55 blur-xl' : sealReleased ? 'w-3 opacity-85 blur-[2px]' : 'w-0 opacity-0'
          }`}
        />
      </div>

      {/* Centered 9:16 3D Sanctuary Double-Door Stage (exact silhouette of HeroCover!) */}
      <div className="sanctuary-stage relative z-10 h-full w-full overflow-hidden sm:h-svh sm:min-h-[680px] sm:w-auto sm:aspect-[9/16] sm:overflow-visible">
        <button
          type="button"
          onClick={handleOpen}
          disabled={phase !== 'closed'}
          aria-label="Tap to open wedding invitation"
          className={`group relative block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#856838] ${
            phase === 'closed' ? 'cursor-pointer' : 'cursor-default'
          }`}
        >
          {/* Soft horizontal edge feather on desktop so closed doors dissolve into courtyard glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none relative block h-full w-full sm:[mask-image:linear-gradient(to_right,transparent_0%,black_3%,black_97%,transparent_100%)]"
          >
            {/* LEFT 3D CARVED FLORAL DOOR WING */}
            <span
              className={`sanctuary-door-wing sanctuary-door-left absolute inset-y-0 left-0 block w-1/2 overflow-hidden bg-[#F6EFE2] ${
                doorsOpen
                  ? 'is-open shadow-[18px_0_48px_rgba(45,32,16,0.22)]'
                  : 'shadow-[inset_-1px_0_0_rgba(130,104,64,0.22)]'
              }`}
            >
              {!doorsFailed && (
                <img
                  src={WEDDING_DETAILS.assets.sanctuaryDoors}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-y-0 left-0 h-full w-[200%] max-w-none object-cover object-center"
                />
              )}
              {/* Subtle warm inner seam shadow along vertical center edge */}
              <span className="pointer-events-none absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-[#6B5028]/18 to-transparent" />
            </span>

            {/* RIGHT 3D CARVED FLORAL DOOR WING */}
            <span
              className={`sanctuary-door-wing sanctuary-door-right absolute inset-y-0 right-0 block w-1/2 overflow-hidden bg-[#F3EADD] ${
                doorsOpen
                  ? 'is-open shadow-[-18px_0_48px_rgba(45,32,16,0.22)]'
                  : 'shadow-[inset_1px_0_0_rgba(130,104,64,0.22)]'
              }`}
            >
              {!doorsFailed && (
                <img
                  src={WEDDING_DETAILS.assets.sanctuaryDoors}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-y-0 right-0 h-full w-[200%] max-w-none object-cover object-center"
                />
              )}
              {/* Subtle warm inner seam shadow along vertical center edge */}
              <span className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#6B5028]/18 to-transparent" />
            </span>
          </span>

          {/* Soft golden hairline shimmer down the center seam right before doors part */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-[12%] left-1/2 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#FFF4D4] to-transparent transition-all duration-500 ${
              doorsOpen
                ? 'opacity-0'
                : sealReleased
                  ? 'opacity-100 shadow-[0_0_16px_4px_rgba(255,242,204,0.9)]'
                  : 'opacity-45'
            }`}
          />

          {/* Breathing sunlit rays, dust motes & falling petals matching HeroCover */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700 select-none ${
              doorsOpen ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <span className="sunbeam-ray absolute -top-24 left-[8%] h-[115%] w-[26%] origin-top -rotate-[28deg] bg-gradient-to-b from-[#FFFDF7]/50 via-[#FCEFD6]/18 to-transparent blur-2xl" />
            <span
              className="sunbeam-ray absolute -top-20 left-[34%] h-[108%] w-[18%] origin-top -rotate-[28deg] bg-gradient-to-b from-[#FFFDF7]/34 via-[#FCEFD6]/12 to-transparent blur-2xl"
              style={{ animationDelay: '2.2s' }}
            />

            {AMBIENT_MOTES.map((m) => (
              <span
                key={m.id}
                className="mote-twinkle absolute rounded-full bg-[#FFFDF4] shadow-[0_0_8px_2px_rgba(255,246,214,0.8)]"
                style={{
                  top: m.top,
                  left: m.left,
                  width: `${m.size}px`,
                  height: `${m.size}px`,
                  animationDelay: m.delay,
                  animationDuration: m.duration,
                }}
              />
            ))}

            {AMBIENT_PETALS.map((p) => (
              <span
                key={p.id}
                className="petal-fall absolute -top-6 rounded-[65%_35%_70%_30%/60%_40%_60%_40%] opacity-0 shadow-[0_1px_3px_rgba(92,70,40,0.12)]"
                style={{
                  left: p.left,
                  width: `${p.size}px`,
                  height: `${p.size * 0.72}px`,
                  backgroundColor: p.tint,
                  ['--drift-x' as string]: p.driftX,
                  ['--petal-rot' as string]: p.rotate,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                }}
              />
            ))}
          </span>

          {/* Joyful outward petal burst triggered as the seal breaks & doors swing open */}
          {sealReleased && !expanding && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[50%] left-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
            >
              {BURST_PETALS.map((p) => (
                <span
                  key={p.id}
                  className="petal-burst absolute rounded-[65%_35%_70%_30%/60%_40%_60%_40%] opacity-0 shadow-[0_2px_6px_rgba(92,70,40,0.16)]"
                  style={{
                    width: `${p.size}px`,
                    height: `${p.size * 0.74}px`,
                    backgroundColor: p.tint,
                    animationDelay: p.delay,
                    ['--bx' as string]: p.bx,
                    ['--by' as string]: p.by,
                    ['--brot' as string]: p.rot,
                  }}
                />
              ))}
            </span>
          )}

          {/* Center antique champagne-gold botanical medallion seal (NO names / NO dates) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[50%] left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
          >
            {/* Expanding golden halo ring when closed */}
            {phase === 'closed' && (
              <span className="animate-seal-halo absolute top-1/2 left-1/2 block h-[clamp(96px,25vw,122px)] w-[clamp(96px,25vw,122px)] rounded-full border border-[#DFC186]/80" />
            )}

            <span
              className={`block h-[clamp(74px,19vw,96px)] w-[clamp(74px,19vw,96px)] transition-all duration-[720ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                sealReleased
                  ? 'scale-[1.45] rotate-[28deg] opacity-0 blur-[2px]'
                  : 'animate-seal-glow group-hover:scale-[1.07] group-active:scale-[0.95]'
              }`}
            >
              <WaxSeal />
            </span>
          </span>

          {/* Whisper-quiet prompt cleanly below the medallion (zero names, zero dates) */}
          <span
            className={`pointer-events-none absolute top-[62%] left-1/2 z-20 flex -translate-x-1/2 flex-col items-center whitespace-nowrap transition-all duration-500 ${
              sealReleased ? 'translate-y-3 opacity-0' : 'opacity-100'
            }`}
          >
            <span
              aria-live="polite"
              className={`rounded-full border border-[#B89B6E]/55 bg-[#FBF3E4]/70 px-4 py-1.5 font-sans text-[9.5px] font-medium tracking-[0.21em] uppercase text-[#5C4422] shadow-[0_6px_16px_-8px_rgba(92,68,34,0.24)] backdrop-blur-[2px] sm:text-[10px] ${
                phase === 'closed' ? 'animate-prompt-pulse' : 'opacity-85'
              }`}
            >
              {statusLabel}
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
