import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { publicAsset } from '../utils/publicAsset';

export interface WeddingMusicControls {
  playing: boolean;
  muted: boolean;
  start: () => void;
  toggleMute: () => void;
}

export const useWeddingMusic = (): WeddingMusicControls => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(publicAsset('music/first-sight-background-score.mp3'));
      audio.loop = true;
      audio.volume = 0.3;
      audio.preload = 'auto';
      audio.addEventListener('ended', () => setPlaying(false));
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const start = useCallback(() => {
    const audio = getAudio();
    audio.muted = false;
    setMuted(false);
    void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [getAudio]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audio.paused) {
      start();
      return;
    }
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setMuted(nextMuted);
  }, [start]);

  useEffect(() => () => {
    audioRef.current?.pause();
  }, []);

  return { playing, muted, start, toggleMute };
};

interface MusicToggleProps {
  playing: boolean;
  muted: boolean;
  onToggle: () => void;
}

export const MusicToggle: React.FC<MusicToggleProps> = ({ playing, muted, onToggle }) => {
  const label = !playing ? 'Start background music' : muted ? 'Unmute background music' : 'Mute background music';

  return (
    <button
      type="button"
      onClick={onToggle}
      className="music-btn nav-control-button flex items-center justify-center"
      aria-label={label}
      aria-pressed={playing && !muted}
      title={label}
    >
      {playing && !muted ? <Volume2 size={18} strokeWidth={1.7} /> : <VolumeX size={18} strokeWidth={1.7} />}
    </button>
  );
};
