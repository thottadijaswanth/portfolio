import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILL_SECTIONS } from '../../data/skills';
import { ARCHIVE_EASE } from '../../motion/archiveMotion';
import {
  AnimatedEngravedDivider,
  AnimatedFiligreeCorner,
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

  const visibleSections =
    selectedSchool === 'all'
      ? SKILL_SECTIONS
      : SKILL_SECTIONS.filter((section) => section.id === selectedSchool);

  return (
    <div className="spellbook-chapter">
      <header className="chapter-banner">
        <p className="manuscript-caption">Chapter II</p>
        <h1 className="chapter-banner__title manuscript-display">The Spellbook</h1>
        <p className="chapter-banner__subtitle">“Knowledge and Technical Skills”</p>
        <AnimatedEngravedDivider width="min(340px, 85%)" reducedMotion={reducedMotion} />
      </header>

      <p className="spellbook-preface">
        Inscribed below are the languages, computer science foundations, AI disciplines, frameworks, and developer tools verified across projects and academic work—hover or select any sigil to inspect its provenance.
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
          key={selectedSchool}
          className={`spellbook-grid ${selectedSchool !== 'all' ? 'is-single' : ''}`}
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: ARCHIVE_EASE }}
        >
          {visibleSections.map((section, idx) => (
            <motion.section
              key={section.id}
              aria-labelledby={`spell-${section.id}`}
              className={`spell-folio spell-folio--${section.id}`}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: idx * 0.06, ease: ARCHIVE_EASE }}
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
                {section.items.map((item, itemIdx) => {
                  const isFocused = focusedSkill === item.name;
                  return (
                    <motion.li
                      key={item.name}
                      initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.28,
                        delay: idx * 0.05 + itemIdx * 0.035,
                        ease: ARCHIVE_EASE,
                      }}
                    >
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
                    </motion.li>
                  );
                })}
              </ul>
            </motion.section>
          ))}
        </motion.div>
      </AnimatePresence>

      <p className="spellbook-colophon">
        Colophon: Additional project-specific libraries (Dart, Monaco Editor, IndexedDB/Dexie, Pandas, NumPy, SciPy, Statsmodels, Scikit-learn, ReportLab, Google Drive API) are inscribed inside Chapter III alongside the worlds that use them.
      </p>
    </div>
  );
};
