import type { RefObject } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { WEDDING_DETAILS } from '../utils/wedding';

interface BackgroundMusicProps {
  audioRef: RefObject<HTMLAudioElement | null>;
  isPlaying: boolean;
  onToggle: () => void;
}

/**
 * Unobtrusive archival-style floating audio controller for the wedding song.
 * Playback begins automatically when the guest opens the sanctuary doors and
 * can be paused or resumed at any time.
 */
export function BackgroundMusic({
  audioRef,
  isPlaying,
  onToggle,
}: BackgroundMusicProps) {
  return (
    <>
      <audio
        ref={audioRef}
        src={WEDDING_DETAILS.assets.weddingSong}
        loop
        preload="auto"
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? 'Pause wedding song' : 'Play wedding song'}
        aria-pressed={isPlaying}
        className="fixed right-4 bottom-4 z-40 flex cursor-pointer items-center gap-2.5 rounded-full border border-[#B59C72]/60 bg-[#FAF8F3]/90 px-3.5 py-2 text-[#241E17] shadow-[0_8px_24px_rgba(36,30,23,0.12)] backdrop-blur-md transition-all duration-300 hover:border-[#856838] hover:bg-[#FAF8F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#856838] sm:right-7 sm:bottom-7 sm:px-4 sm:py-2.5"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#856838]/12 text-[#6E552C]">
          {isPlaying ? (
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </span>

        <span className="font-sans text-[11px] font-medium tracking-[0.14em] uppercase text-[#5A5042]">
          {isPlaying ? 'Sound On' : 'Sound Off'}
        </span>

        <span
          aria-hidden="true"
          className="flex h-3 items-end gap-[2.5px]"
        >
          <span
            className={`w-[2px] rounded-full bg-[#856838] transition-all duration-300 ${
              isPlaying ? 'music-bar-1 h-3' : 'h-1 opacity-45'
            }`}
          />
          <span
            className={`w-[2px] rounded-full bg-[#856838] transition-all duration-300 ${
              isPlaying ? 'music-bar-2 h-2.5' : 'h-1.5 opacity-45'
            }`}
          />
          <span
            className={`w-[2px] rounded-full bg-[#856838] transition-all duration-300 ${
              isPlaying ? 'music-bar-3 h-3' : 'h-1 opacity-45'
            }`}
          />
        </span>
      </button>
    </>
  );
}
