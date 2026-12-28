import { useState } from 'react';
import { WEDDING_DETAILS } from '../utils/wedding';
import {
  ArchSectionBackdrop,
  SectionFloralBottom,
  SectionFloralTop,
} from './ArchSectionBackdrop';
import { OrnamentalDivider } from './FloralOrnaments';
import { useRevealOnScroll } from './useRevealOnScroll';

export function InvitationFolio() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [bismillahFailed, setBismillahFailed] = useState(false);

  return (
    <section
      id="invitation"
      ref={ref}
      aria-label="Formal Wedding Invitation"
      className={`reveal-section ${isVisible ? 'is-visible' : ''} relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden bg-[#FAF3E3] px-6 pt-32 pb-36 text-center sm:px-14 sm:pt-44 sm:pb-44`}
    >
      <ArchSectionBackdrop tone="light" />
      <SectionFloralTop />
      <SectionFloralBottom />

      <article className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center">
        {/* Bismillah calligraphy from PDF page 1 */}
        <div className="flex flex-col items-center">
          {bismillahFailed ? (
            <p className="font-serif text-xl text-[#241E17]" lang="ar" dir="rtl">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
          ) : (
            <img
              src={WEDDING_DETAILS.assets.bismillah}
              alt="Bismillahir Rahmanir Rahim"
              referrerPolicy="no-referrer"
              onError={() => setBismillahFailed(true)}
              className="ink-tint h-12 w-auto object-contain sm:h-15"
            />
          )}
          <div className="mt-3.5 space-y-0.5 font-sans text-[10px] tracking-[0.2em] uppercase text-[#5A5042] sm:text-[11px] sm:tracking-[0.22em]">
            <p>{WEDDING_DETAILS.bismillahEn[0]}</p>
            <p>{WEDDING_DETAILS.bismillahEn[1]}</p>
          </div>
        </div>

        <div className="my-7 h-px w-14 bg-[#C8B188]" aria-hidden="true" />

        {/* Hosts (Groom's Parents) */}
        <div className="space-y-1.5">
          <h2 className="font-serif text-[1.5rem] font-semibold tracking-[0.015em] text-[#241E17] [text-wrap:balance] sm:text-3xl lg:text-[2.2rem]">
            Mr.&nbsp;Aboobacker &amp; Mrs.&nbsp;Rukhiya
          </h2>
          <p className="font-serif text-[15px] text-[#5A5042] [text-wrap:balance] sm:text-lg lg:text-xl">
            {WEDDING_DETAILS.hostsAddress}
          </p>
        </div>

        {/* Cordial invitation prose */}
        <div className="mt-7 space-y-1.5 font-serif text-[17px] leading-relaxed text-[#2F2820] [text-wrap:balance] sm:mt-8 sm:text-xl lg:text-[1.42rem]">
          <p>{WEDDING_DETAILS.invitationLead}</p>
          <p className="italic text-[#6B5028]">{WEDDING_DETAILS.invitationRelation}</p>
        </div>

        {/* Couple names in flowing romantic script — single clean line even at 390px */}
        <div className="my-8 flex w-full flex-col items-center sm:my-10">
          <p className="font-script text-[clamp(2.25rem,9vw,5rem)] leading-[1.16] whitespace-nowrap text-[#241E17]">
            {WEDDING_DETAILS.groomFullName}
          </p>

          <div className="my-2.5 flex w-full max-w-[240px] items-center gap-4 sm:my-3.5">
            <span className="h-px flex-1 bg-[#B59C72]" aria-hidden="true" />
            <span className="font-serif text-xl italic text-[#7D5E2F] sm:text-2xl">&amp;</span>
            <span className="h-px flex-1 bg-[#B59C72]" aria-hidden="true" />
          </div>

          <p className="font-script text-[clamp(2.1rem,8.2vw,5rem)] leading-[1.16] whitespace-nowrap text-[#241E17]">
            {WEDDING_DETAILS.brideFullName}
          </p>
        </div>

        {/* Bride's parents & residence */}
        <div className="space-y-1 font-serif text-[15px] leading-relaxed text-[#5A5042] [text-wrap:balance] sm:text-lg lg:text-xl">
          <p className="font-medium text-[#2F2820]">{WEDDING_DETAILS.brideParents}</p>
          <p>{WEDDING_DETAILS.brideAddress}</p>
        </div>

        <OrnamentalDivider className="mt-9 sm:mt-10" />
      </article>
    </section>
  );
}
