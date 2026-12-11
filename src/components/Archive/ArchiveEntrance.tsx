import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Briefcase, Pause, Play, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { ARCHIVIST_INTRO_LINES, AUTHOR_PROFILE } from '../../data/author';
import { AnimatedEngravedDivider, AnimatedFiligreeCorner } from '../../motion/MotionPrimitives';
import { AstrolabeSeal } from '../Illustrations/OrnamentalSvg';
import './ArchiveEntrance.css';

interface ArchiveEntranceProps {
  onCompleteEntrance: () => void;
  onSkipIntro: () => void;
  onQuickProfessionalView: () => void;
  onDoorsOpenSound: () => void;
  onBookOpenSound: () => void;
  speakPassage: (text: string) => Promise<'ended' | 'cancelled'>;
  stopNarration: () => void;
  voiceEnabled: boolean;
  onSetVoiceMuted: (muted: boolean) => void;
  speechSupported: boolean;
  reducedMotion: boolean;
}

interface CueConfig {
  id: 'approach' | 'doors-enter' | 'book-focus' | 'book-open';
  label: string;
  dialogue: string;
  minReadMs: number;
  postPauseMs: number;
}

const ENTRANCE_CUES: CueConfig[] = [
  {
    id: 'approach',
    label: 'Approaching the Archive Threshold',
    dialogue: ARCHIVIST_INTRO_LINES[0], // "Oh. A visitor."
    minReadMs: 2400,
    postPauseMs: 550,
  },
  {
    id: 'doors-enter',
    label: 'Entering the Sanctum',
    dialogue: ARCHIVIST_INTRO_LINES[1], // "It's been a while since someone wandered this far into the archive."
    minReadMs: 3600,
    postPauseMs: 650,
  },
  {
    id: 'book-focus',
    label: 'The Unwritten Story Awakens',
    dialogue: ARCHIVIST_INTRO_LINES[2], // "Looking for something in particular? Or simply curious?"
    minReadMs: 3000,
    postPauseMs: 650,
  },
  {
    id: 'book-open',
    label: 'Opening the Chronicle',
    dialogue: ARCHIVIST_INTRO_LINES[3], // "Before you rests an unwritten volume—chronicling the craft, creations, and journey of Thottadi Jaswanth."
    minReadMs: 4200,
    postPauseMs: 900,
  },
];

export const ArchiveEntrance: React.FC<ArchiveEntranceProps> = ({
  onCompleteEntrance,
  onSkipIntro,
  onQuickProfessionalView,
  onDoorsOpenSound,
  onBookOpenSound,
  speakPassage,
  stopNarration,
  voiceEnabled,
  onSetVoiceMuted,
  speechSupported,
  reducedMotion,
}) => {
  const [cueIndex, setCueIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const doorsRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const interiorRef = useRef<HTMLDivElement | null>(null);
  const tomeRef = useRef<HTMLDivElement | null>(null);
  const coverRef = useRef<HTMLDivElement | null>(null);
  const inscriptionRef = useRef<HTMLDivElement | null>(null);

  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const isPausedRef = useRef(isPaused);
  const voiceEnabledRef = useRef(voiceEnabled);
  const cancelledRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    voiceEnabledRef.current = voiceEnabled;
  }, [voiceEnabled]);

  /**
   * Pausable wait helper: never drifts or advances while paused.
   */
  const waitPausable = useCallback((ms: number): Promise<void> => {
    return new Promise((resolve) => {
      let remaining = ms;
      let last = performance.now();

      const tick = (now: number) => {
        if (cancelledRef.current) {
          resolve();
          return;
        }
        const delta = now - last;
        last = now;
        if (!isPausedRef.current) {
          remaining -= delta;
        }
        if (remaining <= 0) {
          resolve();
          return;
        }
        window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    });
  }, []);

  /**
   * Wait for paused state to clear before progressing to next cue.
   */
  const waitUntilUnpaused = useCallback((): Promise<void> => {
    if (!isPausedRef.current) return Promise.resolve();
    return new Promise((resolve) => {
      const check = () => {
        if (cancelledRef.current || !isPausedRef.current) {
          resolve();
          return;
        }
        window.requestAnimationFrame(check);
      };
      window.requestAnimationFrame(check);
    });
  }, []);

  // Coordinate GSAP visual animation + narration dwell/TTS completion sequentially
  useEffect(() => {
    if (reducedMotion) {
      // Calm/reduced motion shows the opened tome calmly without rapid sequencing
      setCueIndex(3);
      return;
    }

    cancelledRef.current = false;

    const ctx = gsap.context(() => {
      const runSequence = async () => {
        // CUE 0: Approach the doors
        setCueIndex(0);
        const tl0 = gsap.timeline();
        activeTlRef.current = tl0;
        tl0.fromTo(
          doorsRef.current,
          { scale: 0.94, opacity: 0.4 },
          { scale: 1.06, opacity: 1, duration: 2.1, ease: 'power2.out' },
        );

        const speech0 = voiceEnabledRef.current
          ? speakPassage(ENTRANCE_CUES[0].dialogue)
          : Promise.resolve('ended' as const);

        await Promise.all([
          waitPausable(ENTRANCE_CUES[0].minReadMs),
          speech0,
        ]);
        if (cancelledRef.current) return;
        await waitPausable(ENTRANCE_CUES[0].postPauseMs);
        await waitUntilUnpaused();
        if (cancelledRef.current) return;

        // CUE 1: Doors open slowly & camera glides inside into interior sanctum
        setCueIndex(1);
        onDoorsOpenSound();
        const tl1 = gsap.timeline();
        activeTlRef.current = tl1;
        tl1
          .to(leftDoorRef.current, { rotateY: -82, duration: 1.6, ease: 'power2.inOut' }, 0)
          .to(rightDoorRef.current, { rotateY: 82, duration: 1.6, ease: 'power2.inOut' }, 0)
          .to(doorsRef.current, { scale: 1.38, opacity: 0.14, duration: 2.2, ease: 'power2.inOut' }, 0.7)
          .fromTo(
            interiorRef.current,
            { opacity: 0, scale: 0.94 },
            { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' },
            0.9,
          );

        const speech1 = voiceEnabledRef.current
          ? speakPassage(ENTRANCE_CUES[1].dialogue)
          : Promise.resolve('ended' as const);

        await Promise.all([
          waitPausable(ENTRANCE_CUES[1].minReadMs),
          speech1,
        ]);
        if (cancelledRef.current) return;
        await waitPausable(ENTRANCE_CUES[1].postPauseMs);
        await waitUntilUnpaused();
        if (cancelledRef.current) return;

        // CUE 2: Mysterious book rises into focal center
        setCueIndex(2);
        const tl2 = gsap.timeline();
        activeTlRef.current = tl2;
        tl2.fromTo(
          tomeRef.current,
          { opacity: 0, y: 30, scale: 0.88 },
          { opacity: 1, y: 0, scale: 1, duration: 1.45, ease: 'power3.out' },
        );

        const speech2 = voiceEnabledRef.current
          ? speakPassage(ENTRANCE_CUES[2].dialogue)
          : Promise.resolve('ended' as const);

        await Promise.all([
          waitPausable(ENTRANCE_CUES[2].minReadMs),
          speech2,
        ]);
        if (cancelledRef.current) return;
        await waitPausable(ENTRANCE_CUES[2].postPauseMs);
        await waitUntilUnpaused();
        if (cancelledRef.current) return;

        // CUE 3: Book opens slowly, title & inscription appear, Archivist introduces the volume
        setCueIndex(3);
        onBookOpenSound();
        const tl3 = gsap.timeline();
        activeTlRef.current = tl3;
        tl3
          .to(coverRef.current, { rotateY: -146, duration: 1.7, ease: 'power2.inOut' }, 0)
          .fromTo(
            inscriptionRef.current?.querySelectorAll('.kinetic-word') || [],
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power2.out' },
            0.75,
          );

        const speech3 = voiceEnabledRef.current
          ? speakPassage(ENTRANCE_CUES[3].dialogue)
          : Promise.resolve('ended' as const);

        await Promise.all([
          waitPausable(ENTRANCE_CUES[3].minReadMs),
          speech3,
        ]);
        if (cancelledRef.current) return;
        await waitPausable(ENTRANCE_CUES[3].postPauseMs);
        await waitUntilUnpaused();
        if (cancelledRef.current) return;

        onCompleteEntrance();
      };

      void runSequence();
    }, stageRef);

    return () => {
      cancelledRef.current = true;
      ctx.revert();
      stopNarration();
    };
  }, [
    onBookOpenSound,
    onCompleteEntrance,
    onDoorsOpenSound,
    reducedMotion,
    speakPassage,
    stopNarration,
    waitPausable,
    waitUntilUnpaused,
  ]);

  const handleTogglePause = () => {
    setIsPaused((prev) => {
      const next = !prev;
      if (next) {
        activeTlRef.current?.pause();
        if (speechSupported && window.speechSynthesis.speaking) {
          window.speechSynthesis.pause();
        }
      } else {
        activeTlRef.current?.resume();
        if (speechSupported && window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      }
      return next;
    });
  };

  const handleToggleVoice = () => {
    const nextMuted = voiceEnabled;
    onSetVoiceMuted(nextMuted);
    if (!nextMuted) {
      // Unmuted: immediately speak the current dialogue segment
      void speakPassage(ENTRANCE_CUES[cueIndex].dialogue);
    }
  };

  const handleSkip = () => {
    cancelledRef.current = true;
    activeTlRef.current?.kill();
    stopNarration();
    onSkipIntro();
  };

  const currentCue = ENTRANCE_CUES[cueIndex] || ENTRANCE_CUES[0];
  const titleWords = AUTHOR_PROFILE.bookTitle.split(' ');
  const inscriptionWords = `“${AUTHOR_PROFILE.coverInscription}”`.split(' ');

  return (
    <div ref={stageRef} className={`archive-entrance archive-entrance--cue-${cueIndex}`}>
      {/* Unobtrusive Top Utility Controls */}
      <div className="archive-entrance__top-actions">
        <button
          type="button"
          className="archive-ghost-btn"
          onClick={() => {
            cancelledRef.current = true;
            stopNarration();
            onQuickProfessionalView();
          }}
        >
          <Briefcase size={14} aria-hidden="true" />
          <span>Professional View</span>
        </button>
        <button
          type="button"
          className="archive-ghost-btn archive-ghost-btn--skip"
          onClick={handleSkip}
        >
          <SkipForward size={14} aria-hidden="true" />
          <span>Skip Intro</span>
        </button>
      </div>

      {/* Archivist Subtitles & Synchronized Narration Controls */}
      <div className="entrance-archivist-banner" role="region" aria-label="Archivist narration">
        <div className="entrance-archivist-banner__top">
          <span className="entrance-archivist-banner__speaker">The Archivist</span>
          <div className="entrance-narration-controls">
            {!reducedMotion && (
              <button
                type="button"
                className="entrance-ctrl-btn"
                onClick={handleTogglePause}
                aria-pressed={isPaused}
              >
                {isPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
                <span>{isPaused ? 'Resume' : 'Pause'}</span>
              </button>
            )}
            {speechSupported && (
              <button
                type="button"
                className={`entrance-ctrl-btn ${voiceEnabled ? 'is-unmuted' : ''}`}
                onClick={handleToggleVoice}
                aria-pressed={voiceEnabled}
              >
                {voiceEnabled ? <Volume2 size={13} aria-hidden="true" /> : <VolumeX size={13} aria-hidden="true" />}
                <span>{voiceEnabled ? 'Mute Voice' : 'Unmute Voice'}</span>
              </button>
            )}
          </div>
        </div>

        <p key={currentCue.id} className="entrance-archivist-banner__line">
          “{currentCue.dialogue}”
        </p>

        {/* Cue Progress Indicator */}
        <div className="entrance-cue-progress" aria-hidden="true">
          {ENTRANCE_CUES.map((cue, idx) => (
            <span
              key={cue.id}
              className={`entrance-cue-pip ${idx === cueIndex ? 'is-active' : idx < cueIndex ? 'is-done' : ''}`}
            />
          ))}
        </div>
      </div>

      {/* Choreographed Sanctum Doors, Interior Reveal & Opening Tome */}
      <div className="cinematic-stage">
        <div ref={doorsRef} className="archive-sanctum-doors" aria-hidden="true">
          <div className="sanctum-arch-frame">
            <div ref={leftDoorRef} className="sanctum-door sanctum-door--left">
              <div className="sanctum-door__panel" />
              <div className="sanctum-door__ring" />
            </div>
            <div ref={rightDoorRef} className="sanctum-door sanctum-door--right">
              <div className="sanctum-door__panel" />
              <div className="sanctum-door__ring" />
            </div>
          </div>
        </div>

        {/* Interior Archive Aura revealed when doors part */}
        <div
          ref={interiorRef}
          className={`archive-interior-aura ${reducedMotion ? 'is-visible' : ''}`}
          aria-hidden="true"
        />

        {/* Central Mysterious Tome */}
        <div
          ref={tomeRef}
          className={`tome-focal ${cueIndex >= 2 || reducedMotion ? 'is-visible' : ''}`}
        >
          <button
            type="button"
            className="tome-interactive-trigger"
            onClick={handleSkip}
            aria-label={`Enter ${AUTHOR_PROFILE.bookTitle}`}
          >
            <div className="tome-3d-shell">
              {/* Revealed Inner Parchment Leaf beneath Cover */}
              <div ref={inscriptionRef} className="tome-inner-leaf parchment-surface">
                <AnimatedFiligreeCorner
                  position="top-left"
                  className="tome-leaf-corner tome-leaf-corner--tl"
                  reducedMotion={reducedMotion}
                />
                <AnimatedFiligreeCorner
                  position="bottom-right"
                  className="tome-leaf-corner tome-leaf-corner--br"
                  reducedMotion={reducedMotion}
                />
                <p className="tome-inner-leaf__kicker">{AUTHOR_PROFILE.archiveTitle}</p>
                <h1 className="tome-inner-leaf__title manuscript-display">
                  {titleWords.map((word, idx) => (
                    <span key={idx} className="kinetic-word">
                      {word}{' '}
                    </span>
                  ))}
                </h1>
                <AnimatedEngravedDivider width="190px" reducedMotion={reducedMotion} />
                <p className="tome-inner-leaf__inscription">
                  {inscriptionWords.map((word, idx) => (
                    <span key={idx} className="kinetic-word">
                      {word}{' '}
                    </span>
                  ))}
                </p>
                <p className="tome-inner-leaf__author">{AUTHOR_PROFILE.name}</p>
                <span className="tome-inner-leaf__cta">Enter the Chronicle →</span>
              </div>

              {/* Front Leather Cover (opens slowly in GSAP) */}
              <div
                ref={coverRef}
                className={`tome-front-cover ${reducedMotion ? 'is-calm-open' : ''}`}
              >
                <div className="tome-spine" />
                <AnimatedFiligreeCorner
                  position="top-left"
                  className="closed-tome__corner closed-tome__corner--tl"
                  reducedMotion={reducedMotion}
                />
                <AnimatedFiligreeCorner
                  position="top-right"
                  className="closed-tome__corner closed-tome__corner--tr"
                  reducedMotion={reducedMotion}
                />
                <AnimatedFiligreeCorner
                  position="bottom-left"
                  className="closed-tome__corner closed-tome__corner--bl"
                  reducedMotion={reducedMotion}
                />
                <AnimatedFiligreeCorner
                  position="bottom-right"
                  className="closed-tome__corner closed-tome__corner--br"
                  reducedMotion={reducedMotion}
                />

                <p className="closed-tome__kicker">{AUTHOR_PROFILE.archiveTitle}</p>
                <AstrolabeSeal className="closed-tome__seal" />
                <span className="closed-tome__title manuscript-display">
                  {AUTHOR_PROFILE.bookTitle}
                </span>
                <AnimatedEngravedDivider
                  className="closed-tome__divider"
                  width="200px"
                  reducedMotion={reducedMotion}
                />
                <p className="closed-tome__inscription">
                  “{AUTHOR_PROFILE.coverInscription}”
                </p>
                <p className="closed-tome__author">{AUTHOR_PROFILE.name}</p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Stage Status & Direct Enter Option */}
      <div className="entrance-bottom-bar">
        <p className="entrance-sequence-caption">
          {isPaused ? 'Paused — Resume whenever you are ready' : currentCue.label}
        </p>
      </div>
    </div>
  );
};
