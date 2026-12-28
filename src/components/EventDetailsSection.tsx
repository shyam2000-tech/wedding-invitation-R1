import { useState } from 'react';
import { Calendar, Check, Clock, Copy, ExternalLink, MapPin } from 'lucide-react';
import { WEDDING_DETAILS, buildCalendarIcs } from '../utils/wedding';
import {
  ArchSectionBackdrop,
  SectionFloralBottom,
  SectionFloralTop,
} from './ArchSectionBackdrop';
import { DiamondStar, OrnamentalDivider } from './FloralOrnaments';
import { useRevealOnScroll } from './useRevealOnScroll';

export function EventDetailsSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [copied, setCopied] = useState(false);
  const [calendarSaved, setCalendarSaved] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);

  async function handleCopyAddress() {
    try {
      await navigator.clipboard.writeText(WEDDING_DETAILS.venueFullCopyAddress);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = WEDDING_DETAILS.venueFullCopyAddress;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  }

  function handleDownloadCalendar() {
    const icsContent = buildCalendarIcs(WEDDING_DETAILS);
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ashfaque-rida-wedding-reception.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setCalendarSaved(true);
    window.setTimeout(() => setCalendarSaved(false), 2600);
  }

  return (
    <section
      id="details"
      ref={ref}
      aria-label="Event Details and Venue Directions"
      className={`reveal-section ${isVisible ? 'is-visible' : ''} relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#FAF3E3] px-4 pt-18 pb-20 sm:px-10 sm:pt-24 sm:pb-26`}
    >
      <ArchSectionBackdrop tone="warm" />
      <SectionFloralTop compact />
      <SectionFloralBottom compact />

      <div className="relative z-10 mx-auto w-full max-w-4xl">
        <div className="text-center">
          <p className="font-sans text-[9.5px] tracking-[0.26em] uppercase text-[#6B5028] sm:text-[10.5px]">
            When &amp; Where
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium tracking-[0.02em] text-[#241E17] sm:text-3xl">
            Event Details
          </h2>
          <div className="mx-auto mt-2 max-w-[130px]">
            <OrnamentalDivider />
          </div>
        </div>

        {/* Mobile: compact 2-col (Date | Time) over Venue+QR; Desktop: 3-col triptych */}
        <div className="mt-5 grid grid-cols-2 items-start gap-y-4 sm:mt-6 md:grid-cols-[1fr_auto_1.25fr_auto_1fr] md:items-center md:gap-0">
          {/* Date */}
          <div className="flex flex-col items-center border-r border-[#C8B188]/65 px-2 text-center md:order-1 md:border-r-0 md:px-5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4C2A2] bg-[#FFFBF3]/85 sm:h-9 sm:w-9">
              <Calendar
                className="h-3.5 w-3.5 stroke-[1.35] text-[#7D5E2F] sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </span>
            <p className="mt-2 font-sans text-[9px] tracking-[0.2em] uppercase text-[#6B5028] sm:mt-2.5 sm:text-[9.5px]">
              Date
            </p>
            <p className="mt-0.5 font-serif text-lg font-medium tracking-[0.03em] uppercase text-[#241E17] sm:mt-1 sm:text-[1.45rem]">
              {WEDDING_DETAILS.dayOfWeek}
            </p>
            <p className="font-serif text-lg font-medium text-[#241E17] tabular-nums sm:text-xl">
              {WEDDING_DETAILS.dateNumeric}
            </p>
            <p className="mt-0.5 font-serif text-xs italic text-[#5A5042] sm:text-sm">
              ({WEDDING_DETAILS.hijriDate})
            </p>
          </div>

          {/* Left vertical divider with diamond star (desktop) */}
          <div
            aria-hidden="true"
            className="hidden h-40 flex-col items-center justify-center md:order-2 md:flex"
          >
            <span className="w-px flex-1 bg-[#C8B188]/75" />
            <DiamondStar className="my-2 shrink-0" />
            <span className="w-px flex-1 bg-[#C8B188]/75" />
          </div>

          {/* Venue & Authentic QR Code (spans 2 cols below Date/Time on mobile, center on desktop) */}
          <div className="col-span-2 flex flex-col items-center border-t border-[#C8B188]/50 px-3 pt-4 text-center md:order-3 md:col-span-1 md:border-t-0 md:px-6 md:pt-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4C2A2] bg-[#FFFBF3]/85 sm:h-9 sm:w-9">
              <MapPin
                className="h-3.5 w-3.5 stroke-[1.35] text-[#7D5E2F] sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </span>
            <p className="mt-2 font-sans text-[9px] tracking-[0.2em] uppercase text-[#6B5028] sm:mt-2.5 sm:text-[9.5px]">
              Venue
            </p>
            <h3 className="mt-0.5 font-serif text-lg font-medium text-[#241E17] sm:mt-1 sm:text-[1.5rem]">
              {WEDDING_DETAILS.venueTitle}
            </h3>
            <p className="mt-0.5 max-w-xs font-serif text-xs leading-relaxed text-[#5A5042] sm:mt-1 sm:text-[15px]">
              {WEDDING_DETAILS.venueAddress}
            </p>

            {!qrFailed && (
              <div className="mt-3 flex flex-col items-center sm:mt-3.5">
                <a
                  href={WEDDING_DETAILS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Scan or tap QR code to open venue location in Google Maps"
                  className="block border border-[#C8B188] bg-[#FFFDF9] p-1 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D5E2F]"
                >
                  <span className="block border border-[#E5D7BF] bg-white p-1.5">
                    <img
                      src={WEDDING_DETAILS.assets.venueQr}
                      alt="QR code for Groom's Residence Google Maps location"
                      referrerPolicy="no-referrer"
                      onError={() => setQrFailed(true)}
                      className="h-20 w-20 object-contain [image-rendering:pixelated] sm:h-24 sm:w-24"
                    />
                  </span>
                </a>
                <span className="mt-1 font-sans text-[9px] tracking-[0.06em] text-[#6A5E4E] sm:mt-1.5 sm:text-[9.5px]">
                  Scan for Google Maps
                </span>
              </div>
            )}
          </div>

          {/* Right vertical divider with diamond star (desktop) */}
          <div
            aria-hidden="true"
            className="hidden h-40 flex-col items-center justify-center md:order-4 md:flex"
          >
            <span className="w-px flex-1 bg-[#C8B188]/75" />
            <DiamondStar className="my-2 shrink-0" />
            <span className="w-px flex-1 bg-[#C8B188]/75" />
          </div>

          {/* Time (sits beside Date on mobile, right column on desktop) */}
          <div className="col-start-2 row-start-1 flex flex-col items-center px-2 text-center md:order-5 md:col-start-auto md:row-start-auto md:px-5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4C2A2] bg-[#FFFBF3]/85 sm:h-9 sm:w-9">
              <Clock
                className="h-3.5 w-3.5 stroke-[1.35] text-[#7D5E2F] sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </span>
            <p className="mt-2 font-sans text-[9px] tracking-[0.2em] uppercase text-[#6B5028] sm:mt-2.5 sm:text-[9.5px]">
              Time
            </p>
            <p className="mt-0.5 font-serif text-lg font-medium tracking-[0.02em] text-[#241E17] tabular-nums sm:mt-1 sm:text-[1.45rem]">
              4:00 PM
            </p>
            <p className="font-sans text-[8.5px] tracking-[0.2em] uppercase text-[#7A6B56] sm:text-[9px]">
              to
            </p>
            <p className="font-serif text-lg font-medium tracking-[0.02em] text-[#241E17] tabular-nums sm:text-[1.45rem]">
              10:00 PM
            </p>
            <p className="mt-0.5 font-serif text-xs italic text-[#5A5042] sm:text-sm">
              {WEDDING_DETAILS.occasion} ({WEDDING_DETAILS.timeZoneLabel})
            </p>
          </div>
        </div>

        {/* Action Bar: Petite, delicate stationery buttons matching the sunlit archway palette */}
        <div className="mt-5 flex flex-col items-center justify-center gap-1.5 sm:mt-6 sm:flex-row sm:gap-2">
          <a
            href={WEDDING_DETAILS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-1.5 rounded-full border border-[#6E5228]/35 bg-gradient-to-b from-[#987948] via-[#846537] to-[#74562B] px-3 py-1 font-sans text-[8.5px] font-medium tracking-[0.14em] uppercase whitespace-nowrap text-[#FCF7ED] shadow-[0_3px_10px_-5px_rgba(115,85,42,0.4)] ring-1 ring-inset ring-[#F1E0BD]/35 transition-all duration-200 hover:-translate-y-px hover:from-[#A1814E] hover:to-[#7C5E30] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D5E2F]"
          >
            <MapPin className="h-2.5 w-2.5 stroke-[1.6] text-[#F4E4C4]" aria-hidden="true" />
            <span>Open in Google Maps</span>
            <ExternalLink className="h-2.5 w-2.5 stroke-[1.6] text-[#F4E4C4]/85 transition-transform duration-200 group-hover:translate-x-px" aria-hidden="true" />
          </a>

          <div className="flex items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={handleDownloadCalendar}
              className="inline-flex items-center justify-center gap-1 rounded-full border border-[#D4C19E] bg-[#FFFBF2]/85 px-2.5 py-1 font-sans text-[8px] font-medium tracking-[0.13em] uppercase whitespace-nowrap text-[#5C492C] shadow-[0_2px_6px_-4px_rgba(115,85,42,0.22)] transition-all duration-200 hover:-translate-y-px hover:border-[#8F7040] hover:bg-[#FFFDF8] hover:text-[#241E17] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D5E2F]"
            >
              {calendarSaved ? (
                <>
                  <Check className="h-2.5 w-2.5 stroke-[1.8] text-[#7D5E2F]" aria-hidden="true" />
                  <span>Saved</span>
                </>
              ) : (
                <>
                  <Calendar className="h-2.5 w-2.5 stroke-[1.6] text-[#856838]" aria-hidden="true" />
                  <span>Save Date</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center justify-center gap-1 rounded-full border border-[#D4C19E] bg-[#FFFBF2]/85 px-2.5 py-1 font-sans text-[8px] font-medium tracking-[0.13em] uppercase whitespace-nowrap text-[#5C492C] shadow-[0_2px_6px_-4px_rgba(115,85,42,0.22)] transition-all duration-200 hover:-translate-y-px hover:border-[#8F7040] hover:bg-[#FFFDF8] hover:text-[#241E17] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D5E2F]"
            >
              {copied ? (
                <>
                  <Check className="h-2.5 w-2.5 stroke-[1.8] text-[#7D5E2F]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-2.5 w-2.5 stroke-[1.6] text-[#856838]" aria-hidden="true" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
