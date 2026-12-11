import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILL_SECTIONS } from '../../data/skills';
import { ARCHIVE_EASE } from '../../motion/archiveMotion';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';
import {
  AnimatedEngravedDivider,
  AnimatedFiligreeCorner,
  KineticHeading,
} from '../../motion/MotionPrimitives';
import { SkillSigil } from '../../components/Illustrations/OrnamentalSvg';
import { TechIcon } from '../../components/Illustrations/TechIcons';
import './SpellbookChapter.css';

interface SpellbookChapterProps {
  reducedMotion: boolean;
  onSelectSound?: () => void;
}

export const SpellbookChapter: React.FC<SpellbookChapterProps> = ({
  reducedMotion,
  onSelectSound,
}) => {
  const [selectedSchool, setSelectedSchool] = useState<string>('all');
  const [focusedSkill, setFocusedSkill] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const visibleSections =
    selectedSchool === 'all'
      ? SKILL_SECTIONS
      : SKILL_SECTIONS.filter((section) => section.id === selectedSchool);

  useEffect(() => {
    if (reducedMotion || !gridRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const folios = gridRef.current?.querySelectorAll('.spell-folio');
      folios?.forEach((folio) => {
        const runes = folio.querySelectorAll('.spell-sigil-tile');
        gsap.fromTo(
          runes,
          { opacity: 0, x: -10, scale: 0.96 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.38,
            stagger: 0.045,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: folio,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });
    }, gridRef);

    return () => ctx.revert();
  }, [reducedMotion, selectedSchool]);

  return (
    <div className="spellbook-chapter">
      <header className="chapter-banner">
        <p className="manuscript-caption">Chapter II</p>
        <KineticHeading
          text="The Spellbook"
          className="chapter-banner__title manuscript-display"
          reducedMotion={reducedMotion}
        />
        <p className="chapter-banner__subtitle">“Knowledge and Technical Skills”</p>
        <AnimatedEngravedDivider width="min(340px, 85%)" reducedMotion={reducedMotion} />
      </header>

      <p className="spellbook-preface">
        Inscribed below are the languages, computer science foundations, AI disciplines, frameworks, and developer tools verified across projects and academic work—select any sigil to illuminate its provenance.
      </p>

      {/* Category Selection */}
      <div className="spellbook-filters" role="tablist" aria-label="Filter technical disciplines">
        <button
          type="button"
          role="tab"
          aria-selected={selectedSchool === 'all'}
          className={`spellbook-filter-btn ${selectedSchool === 'all' ? 'is-active' : ''}`}
          onClick={() => {
            onSelectSound?.();
            setSelectedSchool('all');
          }}
        >
          All Disciplines
        </button>
        {SKILL_SECTIONS.map((section) => (
          <button
            key={section.id}
            type="button"
            role="tab"
            aria-selected={selectedSchool === section.id}
            className={`spellbook-filter-btn ${selectedSchool === section.id ? 'is-active' : ''}`}
            onClick={() => {
              onSelectSound?.();
              setSelectedSchool(section.id);
            }}
          >
            {section.title}
          </button>
        ))}
      </div>

      {/* Illuminated Sections Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          ref={gridRef}
          key={selectedSchool}
          className={`spellbook-grid ${selectedSchool !== 'all' ? 'is-single' : ''}`}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: ARCHIVE_EASE }}
        >
          {visibleSections.map((section) => (
            <section
              key={section.id}
              aria-labelledby={`spell-${section.id}`}
              className={`spell-folio spell-folio--${section.id}`}
            >
              <AnimatedFiligreeCorner
                position="top-left"
                className="spell-folio__corner spell-folio__corner--tl"
                reducedMotion={reducedMotion}
              />
              <AnimatedFiligreeCorner
                position="bottom-right"
                className="spell-folio__corner spell-folio__corner--br"
                reducedMotion={reducedMotion}
              />

              <div className="spell-folio__head">
                <div className="spell-folio__sigil-wrap">
                  <SkillSigil sigil={section.sigil} className="spell-folio__sigil" />
                </div>
                <div>
                  <p className="spell-folio__arcane">{section.arcaneTitle}</p>
                  <h2 id={`spell-${section.id}`} className="spell-folio__title manuscript-heading">
                    {section.title}
                  </h2>
                </div>
              </div>

              <p className="spell-folio__desc">{section.description}</p>

              <ul className="spell-runes-grid">
                {section.items.map((item) => {
                  const isFocused = focusedSkill === item.name;
                  return (
                    <li key={item.name}>
                      <button
                        type="button"
                        className={`spell-sigil-tile ${isFocused ? 'is-focused' : ''}`}
                        onClick={() => {
                          onSelectSound?.();
                          setFocusedSkill(isFocused ? null : item.name);
                        }}
                        aria-expanded={isFocused}
                        title={item.note}
                      >
                        <span className="spell-sigil-tile__icon">
                          <TechIcon name={item.name} size={21} />
                        </span>
                        <span className="spell-sigil-tile__text">
                          <span className="spell-sigil-tile__name">{item.name}</span>
                          {item.note && (
                            <span className="spell-sigil-tile__note">{item.note}</span>
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </motion.div>
      </AnimatePresence>

      <p className="spellbook-colophon">
        Colophon: Additional project-specific libraries (Dart, IndexedDB/Dexie, Pandas, NumPy, SciPy, Statsmodels, Scikit-learn, ReportLab, Google Drive API) are inscribed inside Chapter III alongside the worlds that use them.
      </p>
    </div>
  );
};
