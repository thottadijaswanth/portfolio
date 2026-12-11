import { useCallback, useEffect, useState } from 'react';
import { soundEngine } from '../audio/soundEngine';

export type NarrationState = 'idle' | 'speaking' | 'paused';

export function useArchiveAudio() {
  // Sound & narration are strictly OFF by default
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [narrationEnabled, setNarrationEnabled] = useState(false);
  const [narrationState, setNarrationState] = useState<NarrationState>('idle');
  const [activeNarrationText, setActiveNarrationText] = useState<string | null>(null);

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const stopNarration = useCallback(() => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setNarrationState('idle');
    setActiveNarrationText(null);
  }, [speechSupported]);

  const toggleNarrationEnabled = useCallback(() => {
    setNarrationEnabled((prev) => {
      const next = !prev;
      if (!next) {
        stopNarration();
      }
      return next;
    });
  }, [stopNarration]);

  const speakPassage = useCallback(
    (text: string) => {
      if (!speechSupported) return;
      if (!narrationEnabled) {
        setNarrationEnabled(true);
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.94;
      utterance.pitch = 0.92;
      utterance.volume = 0.85;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en/i.test(v.lang) && /(natural|daniel|george|oliver|google uk)/i.test(v.name)) ||
        voices.find((v) => /en/i.test(v.lang));
      if (preferred) {
        utterance.voice = preferred;
      }

      utterance.onstart = () => {
        setNarrationState('speaking');
        setActiveNarrationText(text);
      };
      utterance.onend = () => {
        setNarrationState('idle');
        setActiveNarrationText(null);
      };
      utterance.onerror = () => {
        setNarrationState('idle');
        setActiveNarrationText(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    [narrationEnabled, speechSupported],
  );

  const pauseOrResumeNarration = useCallback(() => {
    if (!speechSupported) return;
    if (narrationState === 'speaking') {
      window.speechSynthesis.pause();
      setNarrationState('paused');
    } else if (narrationState === 'paused') {
      window.speechSynthesis.resume();
      setNarrationState('speaking');
    }
  }, [narrationState, speechSupported]);

  useEffect(() => {
    return () => {
      soundEngine.setEnabled(false);
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechSupported]);

  return {
    soundEnabled,
    toggleSound,
    narrationEnabled,
    toggleNarrationEnabled,
    narrationState,
    activeNarrationText,
    speechSupported,
    speakPassage,
    pauseOrResumeNarration,
    stopNarration,
    playPageTurn: () => soundEngine.playPageTurn(),
    playBookOpen: () => soundEngine.playBookOpen(),
    playPortalChime: () => soundEngine.playPortalChime(),
  };
}
