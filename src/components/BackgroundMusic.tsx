import type { RefObject } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { WEDDING_DETAILS } from '../utils/wedding';

interface BackgroundMusicProps {
  audioRef: RefObject<HTMLAudioElement | null>;
  isPlaying: boolean;
  onToggle: () => void;
}

/**
 * Compact, unobtrusive floating sound icon toggle for the wedding song.
 * Visible on both the opening sanctuary doors and the main invitation.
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
        autoPlay
        loop
        preload="auto"
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? 'Mute wedding song' : 'Play wedding song'}
        aria-pressed={isPlaying}
        className="fixed right-4 bottom-4 z-[60] flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#B59C72]/60 bg-[#FAF8F3]/88 text-[#6E552C] shadow-[0_4px_16px_rgba(36,30,23,0.12)] backdrop-blur-md transition-all duration-300 hover:border-[#856838] hover:bg-[#FAF8F3] hover:text-[#241E17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#856838] sm:right-6 sm:bottom-6"
      >
        {isPlaying ? (
          <Volume2 className="h-4 w-4" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4 opacity-75" aria-hidden="true" />
        )}
      </button>
    </>
  );
}
