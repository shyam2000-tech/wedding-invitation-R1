import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { WEDDING_DETAILS } from '../utils/wedding';
import { AmbientMotionLayer } from './AmbientMotionLayer';
import { OrnamentalDivider } from './FloralOrnaments';

const WIDE_MEDIA_QUERY = '(min-width: 768px) and (min-aspect-ratio: 11/10)';

/**
 * Full-screen sunlit floral archway hero:
 * Portrait 9:16 archway on mobile/portrait, full-bleed 16:9 lakeside colonnade
 * on laptop/desktop, keeping the swans unobstructed below the couple's monogram.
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
      {/* Full-bleed Living Archway Canvas: portrait 9:16 on mobile, widescreen 16:9 colonnade on laptop */}
      <div className="arch-scene-frame relative flex min-h-svh w-full items-center justify-center">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {!sceneFailed ? (
            <picture className="block h-full w-full">
              <source
                media={WIDE_MEDIA_QUERY}
                srcSet={WEDDING_DETAILS.assets.archSceneWide}
              />
              <img
                src={WEDDING_DETAILS.assets.archScene}
                alt="Ornate ivory archway adorned with roses, vines, and two swans gliding on misty water"
                referrerPolicy="no-referrer"
                onError={() => setSceneFailed(true)}
                className="arch-ken-burns h-full w-full object-cover object-[50%_76%] md:object-center"
              />
            </picture>
          ) : (
            <div
              aria-hidden="true"
              className="h-full w-full bg-gradient-to-b from-[#FCF5E7] via-[#F2E5CE] to-[#D8D1C0]"
            />
          )}

          {/* Delicate luminous sky veil ensuring crisp dark-ink readability inside the arch */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_52%_42%_at_50%_38%,rgba(255,250,240,0.62)_0%,rgba(255,248,236,0.22)_60%,rgba(255,248,236,0)_100%)]"
          />

          {/* Live ambient motion: sunbeams, gliding birds, drifting petals, water ripples */}
          <AmbientMotionLayer />
        </div>

        {/* Couple typography poised gracefully in the upper sunlit archway opening (swans remain clear below!) */}
        <div className="relative z-10 flex min-h-svh w-full flex-col items-center justify-start px-6 pt-[19svh] pb-[28svh] text-center md:pt-[clamp(4.75rem,17svh,10rem)] md:pb-[26svh]">
          <p className="animate-fade-rise delay-100 font-sans text-[10px] tracking-[0.28em] uppercase text-[#6B5028] md:text-[10.5px] md:tracking-[0.28em]">
            {WEDDING_DETAILS.occasion}
          </p>

          {/* Arabic calligraphy monogram extracted from page 2 of the PDF */}
          <div className="animate-monogram delay-200 my-4 flex h-24 items-center justify-center md:my-3.5 md:h-[clamp(4.8rem,12svh,7rem)]">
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

          <h1 className="animate-fade-rise delay-350 font-serif text-[clamp(1.55rem,5vw,2.05rem)] font-medium tracking-[0.12em] uppercase whitespace-nowrap text-[#241E17] drop-shadow-[0_1px_10px_rgba(255,250,240,0.85)] md:text-[clamp(1.45rem,2.1vw,1.95rem)] md:tracking-[0.12em]">
            {WEDDING_DETAILS.groomShortName}{' '}
            <span className="font-normal text-[#7D5E2F]">&amp;</span>{' '}
            {WEDDING_DETAILS.brideShortName}
          </h1>

          <div className="animate-fade-rise delay-500 mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 font-serif text-sm font-medium tracking-[0.12em] text-[#4C4235] tabular-nums drop-shadow-[0_1px_8px_rgba(255,250,240,0.9)] md:text-[15px] md:tracking-[0.12em]">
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
