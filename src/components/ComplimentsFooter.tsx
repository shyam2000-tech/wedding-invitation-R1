import { WEDDING_DETAILS } from '../utils/wedding';
import {
  ArchSectionBackdrop,
  SectionFloralBottom,
  SectionFloralTop,
} from './ArchSectionBackdrop';
import { BotanicalSprigHorizontal } from './FloralOrnaments';
import { useRevealOnScroll } from './useRevealOnScroll';

export function ComplimentsFooter() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <footer
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} relative overflow-hidden bg-[#FAF3E3] px-5 pt-28 pb-32 text-center sm:px-8 sm:pt-32 sm:pb-36`}
    >
      <ArchSectionBackdrop tone="light" />
      <SectionFloralTop compact />
      <SectionFloralBottom compact />

      <div className="relative z-10 mx-auto max-w-2xl">
        <BotanicalSprigHorizontal />

        <p className="mt-6 font-serif text-xl italic text-[#241E17] sm:text-2xl">
          {WEDDING_DETAILS.compliments}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-sans text-[10.5px] tracking-[0.22em] uppercase text-[#6B5B47]">
          <span>
            {WEDDING_DETAILS.groomShortName} &amp; {WEDDING_DETAILS.brideShortName}
          </span>
          <span aria-hidden="true" className="text-[#B59C72]">
            ·
          </span>
          <span>{WEDDING_DETAILS.dateLong}</span>
          <span aria-hidden="true" className="text-[#B59C72]">
            ·
          </span>
          <span>Chelannur</span>
        </div>
      </div>
    </footer>
  );
}
