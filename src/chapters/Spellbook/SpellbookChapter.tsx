import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Layers, Sparkles } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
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
}

export const SpellbookChapter: React.FC<SpellbookChapterProps> = ({
  reducedMotion,
}) => {
  const [selectedSchool, setSelectedSchool] = useState<string>(SKILL_SECTIONS[0].id);
  const [pageDir, setPageDir] = useState<1 | -1>(1);
  const [focusedSkill, setFocusedSkill] = useState<string | null>(
    SKILL_SECTIONS[0].items[0].name,
  );
  const spreadRef = useRef<HTMLDivElement | null>(null);

  const isAllMode = selectedSchool === 'all';
  const currentIdx = SKILL_SECTIONS.findIndex((s) => s.id === selectedSchool);
  const activeSection = SKILL_SECTIONS[currentIdx >= 0 ? currentIdx : 0];

  const handleSwitchSchool = (nextId: string) => {
    if (nextId !== 'all' && selectedSchool !== 'all') {
      const nextIdx = SKILL_SECTIONS.findIndex((s) => s.id === nextId);
      setPageDir(nextIdx >= currentIdx ? 1 : -1);
    } else {
      setPageDir(1);
    }
    setSelectedSchool(nextId);
    if (nextId !== 'all') {
      const sec = SKILL_SECTIONS.find((s) => s.id === nextId);
      if (sec && sec.items[0]) setFocusedSkill(sec.items[0].name);
    }
  };

  useEffect(() => {
    if (reducedMotion || !spreadRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const runes = spreadRef.current?.querySelectorAll('.spell-sigil-tile');
      if (runes && runes.length > 0) {
        gsap.fromTo(
          runes,
          { opacity: 0, y: 10, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.36,
            stagger: 0.045,
            ease: 'power2.out',
          },
        );
      }

      const sigilStrokes = spreadRef.current?.querySelectorAll('.spell-folio__sigil path, .spell-folio__sigil circle');
      if (sigilStrokes && sigilStrokes.length > 0) {
        sigilStrokes.forEach((node) => {
          if (node instanceof SVGGeometryElement) {
            const len = node.getTotalLength();
            gsap.fromTo(
              node,
              { strokeDasharray: len, strokeDashoffset: len },
              { strokeDashoffset: 0, duration: 0.72, ease: 'power2.out' },
            );
          }
        });
      }
    }, spreadRef);

    return () => ctx.revert();
  }, [reducedMotion, selectedSchool]);

  const activeSkillItem = activeSection.items.find((i) => i.name === focusedSkill) || activeSection.items[0];

  const matchingWorlds = useMemo(() => {
    if (!activeSkillItem) return [];
    const target = activeSkillItem.name.toLowerCase();
    const aliasMap: Record<string, string[]> = {
      nlp: ['natural language processing'],
      'natural language processing': ['nlp'],
      'database management systems': ['database integration', 'indexeddb'],
      sql: ['database integration'],
    };
    const aliases = aliasMap[target] || [];
    return PROJECTS.filter((proj) => {
      const combined = [...proj.stack, ...(proj.languages || [])].map((t) => t.toLowerCase());
      return combined.includes(target) || aliases.some((a) => combined.includes(a));
    });
  }, [activeSkillItem]);

  const siblingRunes = useMemo(
    () => activeSection.items.filter((i) => i.name !== activeSkillItem?.name).slice(0, 4),
    [activeSection.items, activeSkillItem?.name],
  );

  const turnVariants = reducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        initial: (dir: number) => ({
          opacity: 0,
          rotateY: dir > 0 ? 32 : -32,
          x: dir > 0 ? 36 : -36,
          transformOrigin: dir > 0 ? 'left center' : 'right center',
        }),
        animate: {
          opacity: 1,
          rotateY: 0,
          x: 0,
          transformOrigin: 'center center',
        },
        exit: (dir: number) => ({
          opacity: 0,
          rotateY: dir > 0 ? -32 : 32,
          x: dir > 0 ? -36 : 36,
          transformOrigin: dir > 0 ? 'left center' : 'right center',
        }),
      };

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
        Turn the leaves of this physical spellbook to inspect each discipline, or open the full index—select any illuminated sigil to inspect its verified provenance.
      </p>

      {/* Discipline Tabs */}
      <div className="spellbook-filters" role="tablist" aria-label="Spellbook sections">
        {SKILL_SECTIONS.map((section) => (
          <button
            key={section.id}
            type="button"
            role="tab"
            aria-selected={selectedSchool === section.id}
            className={`spellbook-filter-btn ${selectedSchool === section.id ? 'is-active' : ''}`}
            onClick={() => handleSwitchSchool(section.id)}
          >
            {section.title}
          </button>
        ))}
        <button
          type="button"
          role="tab"
          aria-selected={isAllMode}
          className={`spellbook-filter-btn ${isAllMode ? 'is-active' : ''}`}
          onClick={() => handleSwitchSchool('all')}
        >
          Full Index
        </button>
      </div>

      {/* Physical 3D Double-Page Spellbook Spread OR Full Index */}
      <div ref={spreadRef} className="spellbook-stage">
        <AnimatePresence mode="wait" custom={pageDir}>
          {!isAllMode ? (
            <motion.div
              key={activeSection.id}
              custom={pageDir}
              variants={turnVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: reducedMotion ? 0.14 : 0.48, ease: ARCHIVE_EASE }}
              className={`spellbook-tome-spread spell-folio--${activeSection.id}`}
            >
              {/* Left Illuminated Leaf: Section Arcana, Sigil & Selected Skill Inspection */}
              <div className="spellbook-leaf spellbook-leaf--left">
                <AnimatedFiligreeCorner
                  position="top-left"
                  className="spell-folio__corner spell-folio__corner--tl"
                  reducedMotion={reducedMotion}
                />
                <AnimatedFiligreeCorner
                  position="bottom-left"
                  className="spell-folio__corner spell-folio__corner--bl"
                  reducedMotion={reducedMotion}
                />

                <div className="spell-folio__head">
                  <div className="spell-folio__sigil-wrap">
                    <SkillSigil sigil={activeSection.sigil} className="spell-folio__sigil" />
                  </div>
                  <div>
                    <p className="spell-folio__arcane">{activeSection.arcaneTitle}</p>
                    <h2 className="spell-folio__title manuscript-heading">
                      {activeSection.title}
                    </h2>
                  </div>
                </div>

                <p className="spell-folio__desc">{activeSection.description}</p>

                {/* Illuminated Active Rune Plate */}
                {activeSkillItem && (
                  <motion.div
                    key={activeSkillItem.name}
                    className="spell-illuminated-focus"
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: ARCHIVE_EASE }}
                  >
                    <div className="spell-illuminated-focus__top">
                      <span className="spell-illuminated-focus__emblem">
                        <TechIcon name={activeSkillItem.name} size={28} />
                      </span>
                      <div>
                        <span className="spell-illuminated-focus__kicker">
                          <Sparkles size={12} aria-hidden="true" /> Inscribed Sigil
                        </span>
                        <h3 className="spell-illuminated-focus__name">
                          {activeSkillItem.name}
                        </h3>
                      </div>
                    </div>
                    {activeSkillItem.note && (
                      <p className="spell-illuminated-focus__note">{activeSkillItem.note}</p>
                    )}

                    {matchingWorlds.length > 0 && (
                      <div className="spell-illuminated-meta">
                        <span className="spell-illuminated-meta__label">
                          <Layers size={11} aria-hidden="true" /> Applied in Worlds:
                        </span>
                        <div className="spell-illuminated-meta__pills">
                          {matchingWorlds.map((w) => (
                            <span key={w.id} className="spell-world-badge">
                              {w.roman}. {w.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {siblingRunes.length > 0 && (
                      <div className="spell-illuminated-meta">
                        <span className="spell-illuminated-meta__label">Related in Discipline:</span>
                        <div className="spell-illuminated-meta__pills">
                          {siblingRunes.map((rel) => (
                            <button
                              key={rel.name}
                              type="button"
                              className="spell-related-chip"
                              onClick={() => setFocusedSkill(rel.name)}
                            >
                              {rel.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </div>

              {/* Center Book Spine Gutter */}
              <div className="spellbook-spine-gutter" aria-hidden="true" />

              {/* Right Leaf: Interactive Inscribed Runes */}
              <div className="spellbook-leaf spellbook-leaf--right">
                <AnimatedFiligreeCorner
                  position="top-right"
                  className="spell-folio__corner spell-folio__corner--tr"
                  reducedMotion={reducedMotion}
                />
                <AnimatedFiligreeCorner
                  position="bottom-right"
                  className="spell-folio__corner spell-folio__corner--br"
                  reducedMotion={reducedMotion}
                />

                <p className="spell-folio__arcane">Inscribed Entries ({activeSection.items.length})</p>
                <ul className="spell-runes-grid">
                  {activeSection.items.map((item) => {
                    const isFocused = activeSkillItem?.name === item.name;
                    return (
                      <li key={item.name}>
                        <button
                          type="button"
                          className={`spell-sigil-tile ${isFocused ? 'is-focused' : ''}`}
                          onMouseEnter={() => setFocusedSkill(item.name)}
                          onClick={() => setFocusedSkill(item.name)}
                          aria-pressed={isFocused}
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

                <div className="spellbook-leaf-nav">
                  <button
                    type="button"
                    className="spellbook-turn-btn"
                    onClick={() =>
                      handleSwitchSchool(
                        SKILL_SECTIONS[(currentIdx - 1 + SKILL_SECTIONS.length) % SKILL_SECTIONS.length].id,
                      )
                    }
                  >
                    <ChevronLeft size={15} /> Previous Leaf
                  </button>
                  <span className="spellbook-leaf-counter">
                    Spread {currentIdx + 1} / {SKILL_SECTIONS.length}
                  </span>
                  <button
                    type="button"
                    className="spellbook-turn-btn"
                    onClick={() =>
                      handleSwitchSchool(
                        SKILL_SECTIONS[(currentIdx + 1) % SKILL_SECTIONS.length].id,
                      )
                    }
                  >
                    Next Leaf <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="all-disciplines"
              className="spellbook-grid"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: ARCHIVE_EASE }}
            >
              {SKILL_SECTIONS.map((section) => (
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

                  <ul className="spell-runes-grid">
                    {section.items.map((item) => (
                      <li key={item.name}>
                        <button
                          type="button"
                          className={`spell-sigil-tile ${focusedSkill === item.name ? 'is-focused' : ''}`}
                          onClick={() => setFocusedSkill(item.name)}
                        >
                          <span className="spell-sigil-tile__icon">
                            <TechIcon name={item.name} size={20} />
                          </span>
                          <span className="spell-sigil-tile__text">
                            <span className="spell-sigil-tile__name">{item.name}</span>
                            {item.note && (
                              <span className="spell-sigil-tile__note">{item.note}</span>
                            )}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="spellbook-colophon">
        Colophon: Additional project-specific libraries (Dart, IndexedDB/Dexie, Pandas, NumPy, SciPy, Statsmodels, Scikit-learn, ReportLab, Google Drive API) are inscribed inside Chapter III alongside the worlds that use them.
      </p>
    </div>
  );
};
