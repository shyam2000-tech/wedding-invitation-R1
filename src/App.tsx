import { useCallback, useEffect, useRef, useState } from 'react';
import { HeroCover } from './components/HeroCover';
import { CountdownBand } from './components/CountdownBand';
import { InvitationFolio } from './components/InvitationFolio';
import { EventDetailsSection } from './components/EventDetailsSection';
import { ComplimentsFooter } from './components/ComplimentsFooter';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { BackgroundMusic } from './components/BackgroundMusic';

export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    audio.volume = 0.25;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    // Attempt immediate playback on the opening animation page
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, []);

  const handleOpenStart = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    if (audio.paused) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      audio.pause();
    }
  }, []);

  return (
    <div className="paper-grain min-h-screen overflow-x-clip text-[#1F1D1A]">
      <EnvelopeIntro onOpenStart={handleOpenStart} />
      <BackgroundMusic
        audioRef={audioRef}
        isPlaying={isPlaying}
        onToggle={handleToggleMusic}
      />
      <main>
        <HeroCover />
        <CountdownBand />
        <InvitationFolio />
        <EventDetailsSection />
      </main>
      <ComplimentsFooter />
    </div>
  );
}
