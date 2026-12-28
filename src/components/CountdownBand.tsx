import { useEffect, useState } from 'react';
import { WEDDING_DETAILS, getCountdownBreakdown } from '../utils/wedding';
import { ArchSectionBackdrop } from './ArchSectionBackdrop';
import { useRevealOnScroll } from './useRevealOnScroll';

const EVENT_START_MS = Date.parse(WEDDING_DETAILS.eventStartIso);
const EVENT_END_MS = Date.parse(WEDDING_DETAILS.eventEndIso);

export function CountdownBand() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const countdown = getCountdownBreakdown(nowMs, EVENT_START_MS, EVENT_END_MS);

  const units = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds },
  ];

  return (
    <section
      id="countdown"
      ref={ref}
      aria-label="Wedding Countdown"
      className={`reveal-section ${isVisible ? 'is-visible' : ''} relative w-full overflow-hidden bg-[#FAF3E3] px-5 py-16 sm:px-8 sm:py-20`}
    >
      <ArchSectionBackdrop tone="warm" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {countdown.phase === 'upcoming' ? (
          <p className="font-serif text-xl italic tracking-[0.02em] text-[#6B5028] sm:text-2xl">
            Insha’Allah, Our Journey Begins
          </p>
        ) : (
          <p className="font-sans text-[11px] tracking-[0.26em] uppercase text-[#6B5028] sm:text-xs">
            {countdown.phase === 'live'
              ? 'The Celebration Has Begun'
              : 'Celebrated With Gratitude'}
          </p>
        )}

        {countdown.phase === 'upcoming' ? (
          <div
            data-testid="countdown-timer"
            aria-live="off"
            className="mx-auto mt-10 grid max-w-2xl grid-cols-4 items-center"
          >
            {units.map((unit, index) => (
              <div
                key={unit.label}
                className={`flex flex-col items-center justify-center px-1 sm:px-3 ${
                  index > 0 ? 'border-l border-[#D4C4A6]/80' : ''
                }`}
              >
                <span className="font-serif text-[2.1rem] leading-none font-medium tracking-[0.01em] text-[#241E17] tabular-nums sm:text-5xl md:text-6xl">
                  {unit.value}
                </span>
                <span className="mt-2 font-sans text-[9.5px] tracking-[0.14em] uppercase whitespace-nowrap text-[#5A5042] sm:mt-2.5 sm:text-[11px] sm:tracking-[0.22em]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-6 font-serif text-3xl italic text-[#241E17] sm:text-4xl">
            {countdown.phase === 'live'
              ? 'We look forward to welcoming you today at Groom’s Residence.'
              : 'Thank you for sharing in our joy and prayers.'}
          </p>
        )}

        <p className="mt-10 font-serif text-base text-[#5A5042] sm:text-lg">
          {WEDDING_DETAILS.dayOfWeek}, {WEDDING_DETAILS.dateLong}{' '}
          <span aria-hidden="true" className="mx-2 text-[#B59C72]">
            ·
          </span>{' '}
          4:00 PM {WEDDING_DETAILS.timeZoneLabel}
        </p>
      </div>
    </section>
  );
}
