import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { WEDDING_DETAILS } from '../utils/wedding';
import { AmbientMotionLayer } from './AmbientMotionLayer';
import { OrnamentalDivider } from './FloralOrnaments';

/**
 * Full-screen sunlit floral archway hero inspired by the Pinterest reference:
 * Ornate carved ivory stone archway, sage vines, blush roses, two swans on misty
 * water, and live gentle motion layered softly beneath the couple's monogram.
 */
export function HeroCover() {
  const [monogramFailed, setMonogramFailed] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);

  return (
    <section
      id="top"
      aria-label="Wedding Cover"
      className="relative flex min-h-svh w-full flex-col items-center justify-start overflow-hidden bg-[#EFE4CF]"
    >
      {/* Full-screen ambient sunlit background glow matching the archway edges */}
      {!sceneFailed && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={WEDDING_DETAILS.assets.archScene}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full scale-115 object-cover object-center opacity-55 blur-3xl saturate-[0.85] brightness-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FCF5E7]/65 via-[#F6EBD8]/52 to-[#F2E7D3]/68" />
        </div>
      )}

      {/* Living Archway Canvas: edge-to-edge on mobile, full 9:16 portrait crowned archway seamlessly feathered on desktop */}
      <div className="arch-scene-frame relative flex min-h-svh w-full items-center justify-center sm:aspect-[9/16] sm:h-svh sm:min-h-[680px] sm:w-auto sm:max-w-full">
        {/* Masked scene media so carved pillars melt softly into the sunlit backdrop on desktop */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden sm:[mask-image:linear-gradient(to_right,transparent_0%,black_9%,black_91%,transparent_100%)]">
          {!sceneFailed ? (
            <img
              src={WEDDING_DETAILS.assets.archScene}
              alt="Ornate ivory archway adorned with roses, vines, and two swans gliding on misty water"
              referrerPolicy="no-referrer"
              onError={() => setSceneFailed(true)}
              className="arch-ken-burns h-full w-full object-cover object-[50%_76%] sm:object-center"
            />
          ) : (
            <div
              aria-hidden="true"
              className="h-full w-full bg-gradient-to-b from-[#FCF5E7] via-[#F2E5CE] to-[#D8D1C0]"
            />
          )}

          {/* Delicate luminous sky veil ensuring crisp dark-ink readability inside the arch */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_56%_42%_at_50%_38%,rgba(255,250,240,0.62)_0%,rgba(255,248,236,0.22)_60%,rgba(255,248,236,0)_100%)]"
          />

          {/* Live ambient motion: sunbeams, gliding birds, drifting petals, water ripples */}
          <AmbientMotionLayer />
        </div>

        {/* Couple typography poised gracefully in the upper sunlit archway opening (swans remain clear below!) */}
        <div className="relative z-10 flex min-h-svh w-full flex-col items-center justify-start px-6 pt-[19vh] pb-[28vh] text-center sm:h-full sm:min-h-0 sm:px-14 sm:pt-[25%] sm:pb-[30%]">
          <p className="animate-fade-rise delay-100 font-sans text-[10px] tracking-[0.28em] uppercase text-[#6B5028] sm:text-[10px] sm:tracking-[0.26em]">
            {WEDDING_DETAILS.occasion}
          </p>

          {/* Arabic calligraphy monogram extracted from page 2 of the PDF */}
          <div className="animate-monogram delay-200 my-4 flex h-24 items-center justify-center sm:my-3.5 sm:h-[clamp(4.6rem,11svh,6.5rem)]">
            {monogramFailed ? (
              <span className="font-script text-6xl text-[#2A231B]">A &amp; R</span>
            ) : (
              <img
                src={WEDDING_DETAILS.assets.arabicMonogram}
                alt="Arabic calligraphy monogram for Ashfaque and Rida"
                referrerPolicy="no-referrer"
                onError={() => setMonogramFailed(true)}
                className="ink-tint h-full w-auto object-contain"
              />
            )}
          </div>

          <h1 className="animate-fade-rise delay-350 font-serif text-[clamp(1.55rem,5vw,2.05rem)] font-medium tracking-[0.12em] uppercase whitespace-nowrap text-[#241E17] drop-shadow-[0_1px_10px_rgba(255,250,240,0.85)] sm:text-[clamp(1.25rem,1.95vw,1.65rem)] sm:tracking-[0.1em]">
            {WEDDING_DETAILS.groomShortName}{' '}
            <span className="font-normal text-[#7D5E2F]">&amp;</span>{' '}
            {WEDDING_DETAILS.brideShortName}
          </h1>

          <div className="animate-fade-rise delay-500 mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 font-serif text-sm font-medium tracking-[0.12em] text-[#4C4235] tabular-nums drop-shadow-[0_1px_8px_rgba(255,250,240,0.9)] sm:text-[14px] sm:tracking-[0.12em]">
            <span>{WEDDING_DETAILS.dateNumeric}</span>{' '}
            <span aria-hidden="true" className="text-[#9E8150]">
              ·
            </span>{' '}
            <span className="tracking-[0.04em]">{WEDDING_DETAILS.hijriDate}</span>
          </div>

          <div className="animate-fade-rise delay-650 mt-3.5 w-full max-w-[175px]">
            <OrnamentalDivider />
          </div>

          <a
            href="#countdown"
            className="animate-fade-rise delay-800 group mt-3 inline-flex min-h-[44px] flex-col items-center gap-1 px-4 py-1.5 font-sans text-[10px] font-medium tracking-[0.22em] uppercase text-[#5C492C] transition-colors hover:text-[#241E17] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7D5E2F]"
          >
            <span>Scroll Down</span>
            <ChevronDown
              className="animate-scroll-cue h-4 w-4 text-[#7D5E2F]"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Soft seamless mist transition blending the swan pond into the sunlit cream countdown band below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-16 bg-gradient-to-t from-[#F8F1E4] via-[#F8F1E4]/55 to-transparent sm:h-20"
      />
    </section>
  );
}
