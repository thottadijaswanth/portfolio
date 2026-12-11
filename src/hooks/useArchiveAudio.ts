import { useCallback, useEffect, useState } from 'react';
import { soundEngine } from '../audio/soundEngine';

export function useArchiveAudio() {
  // Ambient sound and SFX are opt-in (OFF by default)
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [volume, setVolumeState] = useState(0.55);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const setVolume = useCallback((next: number) => {
    const clamped = Math.min(1, Math.max(0, next));
    setVolumeState(clamped);
    soundEngine.setVolume(clamped);
  }, []);

  useEffect(() => {
    return () => {
      soundEngine.setEnabled(false);
    };
  }, []);

  return {
    soundEnabled,
    toggleSound,
    volume,
    setVolume,
    playArchiveDoors: () => soundEngine.playArchiveDoors(),
    playBookOpen: () => soundEngine.playBookOpen(),
    playBookClose: () => soundEngine.playBookClose(),
    playPageTurn: () => soundEngine.playPageTurn(),
    playPortalChime: () => soundEngine.playPortalChime(),
    playSelectTick: () => soundEngine.playSelectTick(),
  };
}
