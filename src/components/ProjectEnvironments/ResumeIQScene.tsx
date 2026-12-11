import React, { useEffect, useRef } from 'react';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';

interface SceneProps {
  reducedMotion: boolean;
  replayToken: number;
}

export const ResumeIQScene: React.FC<SceneProps> = ({ reducedMotion, replayToken }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.riq-resume-sheet',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.14, ease: 'power3.out' },
      );

      gsap.fromTo(
        '.riq-scan-beam',
        { y: 8 },
        { y: 180, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut' },
      );

      gsap.fromTo(
        '.riq-group-box',
        { x: 18, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.45, stagger: 0.16, ease: 'power2.out', delay: 0.35 },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion, replayToken]);

  return (
    <div ref={rootRef} className="riq-scene" aria-label="ResumeIQ scanning and ranking animation">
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
          <strong>NLP &amp; Skill Extraction</strong>
          <span>Python · FastAPI · Machine Learning · React</span>
        </div>
        <div className="riq-group-box">
          <strong>Sorted Candidate Groups</strong>
          <span>Matched &amp; ranked against job requisitions</span>
        </div>
      </div>
    </div>
  );
};
