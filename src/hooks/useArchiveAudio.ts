import { useCallback, useEffect, useRef, useState } from 'react';
import { soundEngine } from '../audio/soundEngine';

export type NarrationState = 'idle' | 'speaking' | 'paused';

export function useArchiveAudio() {
  // Sound & voice narration are opt-in (OFF by default)
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [volume, setVolumeState] = useState(0.55);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [narrationState, setNarrationState] = useState<NarrationState>('idle');
  const [activeNarrationText, setActiveNarrationText] = useState<string | null>(null);
  const speechIdRef = useRef(0);

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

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

  const stopNarration = useCallback(() => {
    speechIdRef.current += 1;
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setNarrationState('idle');
    setActiveNarrationText(null);
  }, [speechSupported]);

  const setVoiceMuted = useCallback(
    (muted: boolean) => {
      setVoiceEnabled(!muted);
      if (muted) {
        stopNarration();
      }
    },
    [stopNarration],
  );

  const speakPassage = useCallback(
    (text: string): Promise<'ended' | 'cancelled'> => {
      if (!speechSupported) {
        return Promise.resolve('cancelled');
      }
      setVoiceEnabled(true);
      const token = ++speechIdRef.current;

      window.speechSynthesis.cancel();

      return new Promise((resolve) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.92;
        utterance.pitch = 0.92;
        utterance.volume = Math.min(1, volume + 0.25);

        const voices = window.speechSynthesis.getVoices();
        const preferred =
          voices.find(
            (v) => /en/i.test(v.lang) && /(natural|daniel|george|oliver|google uk)/i.test(v.name),
          ) || voices.find((v) => /en/i.test(v.lang));
        if (preferred) {
          utterance.voice = preferred;
        }

        const finish = (result: 'ended' | 'cancelled') => {
          if (speechIdRef.current === token) {
            setNarrationState('idle');
            setActiveNarrationText(null);
          }
          resolve(result);
        };

        utterance.onstart = () => {
          if (speechIdRef.current === token) {
            setNarrationState('speaking');
            setActiveNarrationText(text);
          }
        };
        utterance.onend = () => finish('ended');
        utterance.onerror = () => finish('cancelled');

        window.speechSynthesis.speak(utterance);
      });
    },
    [speechSupported, volume],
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
    volume,
    setVolume,
    voiceEnabled,
    setVoiceMuted,
    narrationState,
    activeNarrationText,
    speechSupported,
    speakPassage,
    pauseOrResumeNarration,
    stopNarration,
    playArchiveDoors: () => soundEngine.playArchiveDoors(),
    playBookOpen: () => soundEngine.playBookOpen(),
    playBookClose: () => soundEngine.playBookClose(),
    playPageTurn: () => soundEngine.playPageTurn(),
    playPortalChime: () => soundEngine.playPortalChime(),
    playSelectTick: () => soundEngine.playSelectTick(),
  };
}
