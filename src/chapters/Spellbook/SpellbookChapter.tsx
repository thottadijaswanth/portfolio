import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_SECTIONS } from '../../data/skills';
import { EngravedDivider, FiligreeCorner, SkillSigil } from '../../components/Illustrations/OrnamentalSvg';
import './SpellbookChapter.css';

interface SpellbookChapterProps {
  reducedMotion: boolean;
}

export const SpellbookChapter: React.FC<SpellbookChapterProps> = ({ reducedMotion }) => {
  const [selectedSchool, setSelectedSchool] = useState<string>('all');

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
        <EngravedDivider width="min(340px, 85%)" />
      </header>

      <p className="spellbook-preface">
        Inscribed below are the languages, computer science foundations, AI disciplines, and engineering instruments verified across coursework and built systems—presented plainly without arbitrary ratings.
      </p>

      {/* School / Category Filter */}
      <div className="spellbook-filters" role="tablist" aria-label="Filter technical disciplines">
        <button
          type="button"
          role="tab"
          aria-selected={selectedSchool === 'all'}
          className={`spellbook-filter-btn ${selectedSchool === 'all' ? 'is-active' : ''}`}
          onClick={() => setSelectedSchool('all')}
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
            onClick={() => setSelectedSchool(section.id)}
          >
            {section.title}
          </button>
        ))}
      </div>

      {/* Illuminated Sections Grid */}
      <div className="spellbook-grid">
        {visibleSections.map((section, idx) => (
          <motion.section
            key={section.id}
            aria-labelledby={`spell-${section.id}`}
            className={`spell-folio spell-folio--${section.id}`}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
          >
            <FiligreeCorner position="top-left" className="spell-folio__corner spell-folio__corner--tl" />
            <FiligreeCorner position="bottom-right" className="spell-folio__corner spell-folio__corner--br" />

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

            <ul className="spell-runes">
              {section.items.map((item) => (
                <li key={item.name} className="spell-rune">
                  <span className="spell-rune__name">{item.name}</span>
                  {item.note && <span className="spell-rune__note">{item.note}</span>}
                </li>
              ))}
            </ul>
          </motion.section>
        ))}
      </div>

      <p className="spellbook-colophon">
        Colophon: Additional project-specific technologies (including FastAPI, TypeScript, Flutter, Dart, Monaco Editor, IndexedDB/Dexie, Pandas, NumPy, SciPy, Statsmodels, Scikit-learn, and ReportLab) are documented inside Chapter III alongside the systems that employ them.
      </p>
    </div>
  );
};
