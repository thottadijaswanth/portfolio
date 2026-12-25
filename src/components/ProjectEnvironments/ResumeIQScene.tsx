import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';

interface SceneProps {
  reducedMotion: boolean;
  replayToken: number;
}

const STAGES = [
  {
    id: 'scan',
    label: 'Batch Scanning',
    box1Title: 'NLP & Skill Extraction',
    box1Text: 'Python · FastAPI · Machine Learning · React',
    box2Title: 'Bulk Resume Triage',
    box2Text: 'Batch PDF & DOCX parsing against job requisition',
  },
  {
    id: 'cache',
    label: 'Ranked Cache',
    box1Title: 'Normalized Skill Taxonomy',
    box1Text: 'Extracts role criteria, frameworks & core domains',
    box2Title: 'Database Candidate Store',
    box2Text: 'Persists screened profiles for fast filtering',
  },
] as const;

export const ResumeIQScene: React.FC<SceneProps> = ({ reducedMotion, replayToken }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [stageIdx, setStageIdx] = useState(0);
  const stage = STAGES[stageIdx];

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.riq-resume-sheet',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.48, stagger: 0.11, ease: 'power3.out' },
      );

      gsap.fromTo(
        '.riq-scan-beam',
        { y: 8 },
        { y: 180, duration: 1.55, repeat: -1, yoyo: true, ease: 'sine.inOut' },
      );

      gsap.fromTo(
        '.riq-group-box',
        { x: 14, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4, stagger: 0.14, ease: 'power2.out', delay: 0.18 },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [stageIdx, reducedMotion, replayToken]);

  return (
    <div ref={rootRef}>
      <div className="env-inline-tabs" role="tablist" aria-label="ResumeIQ screening stages">
        {STAGES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={idx === stageIdx}
            className={`env-inline-tab ${idx === stageIdx ? 'is-active' : ''}`}
            onClick={() => setStageIdx(idx)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="riq-scene" aria-label="ResumeIQ scanning and ranking animation">
        <div className="riq-scanner-bay">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="riq-resume-sheet">
              <div className="riq-sheet-line is-title" />
              <div className="riq-sheet-line" />
              <div className="riq-sheet-line" style={{ width: '82%' }} />
              <div className="riq-sheet-line" style={{ width: '64%' }} />
              <div className="riq-sheet-line" />
              <div className="riq-sheet-line" style={{ width: '76%' }} />
            </div>
          ))}
          {!reducedMotion && <div className="riq-scan-beam" aria-hidden="true" />}
        </div>

        <div className="riq-groups">
          <div className="riq-group-box">
            <strong>{stage.box1Title}</strong>
            <span>{stage.box1Text}</span>
          </div>
          <div className="riq-group-box">
            <strong>{stage.box2Title}</strong>
            <span>{stage.box2Text}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
