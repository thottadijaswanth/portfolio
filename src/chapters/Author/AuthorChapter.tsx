import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, MapPin, ScrollText } from 'lucide-react';
import authorPortrait from '../../assets/images/jaswanth-author.webp';
import { AUTHOR_PROFILE } from '../../data/author';
import { EDUCATION_TIMELINE, EXPERIENCE_RECORDS } from '../../data/education';
import { INK_REVEAL_ITEM, STAGGER_CONTAINER } from '../../motion/archiveMotion';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';
import {
  AnimatedEngravedDivider,
  AnimatedFiligreeCorner,
  KineticHeading,
  ParchmentPlate,
} from '../../motion/MotionPrimitives';
import './AuthorChapter.css';

interface AuthorChapterProps {
  onOpenCertificate?: (certificateId: string) => void;
  reducedMotion?: boolean;
}

export const AuthorChapter: React.FC<AuthorChapterProps> = ({
  onOpenCertificate,
  reducedMotion = false,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const portraitPlateRef = useRef<HTMLElement | null>(null);
  const chroniclesRef = useRef<HTMLDivElement | null>(null);
  const [selectedEduId, setSelectedEduId] = useState<string>(EDUCATION_TIMELINE[0].id);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      // 1. Ink-drawing reveal on portrait frame + concentric compass halo
      if (portraitPlateRef.current) {
        const inkPaths = portraitPlateRef.current.querySelectorAll('.portrait-ink-stroke');
        inkPaths.forEach((el) => {
          if (el instanceof SVGGeometryElement) {
            const len = el.getTotalLength();
            gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
          }
        });

        const portraitTl = gsap.timeline({ delay: 0.08 });
        portraitTl
          .to(inkPaths, {
            strokeDashoffset: 0,
            duration: 1.05,
            stagger: 0.12,
            ease: 'power2.out',
          })
          .fromTo(
            '.author-portrait-plate__img',
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.04, opacity: 0.45 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              opacity: 1,
              duration: 1.05,
              ease: 'power3.out',
            },
            0.22,
          )
          .to(
            '.portrait-ink-overlay',
            { opacity: 0.28, duration: 0.8, ease: 'power2.out' },
            0.9,
          );
      }

      // 2. Scroll-triggered illustrated timeline spine & nodes
      if (chroniclesRef.current) {
        const timelineSpine = chroniclesRef.current.querySelector('.timeline-spine-line');
        const nodes = chroniclesRef.current.querySelectorAll('.timeline-item__node');
        const items = chroniclesRef.current.querySelectorAll('.chronicle-reveal-card');

        if (timelineSpine) {
          gsap.fromTo(
            timelineSpine,
            { scaleY: 0, transformOrigin: 'top center' },
            {
              scaleY: 1,
              duration: 0.95,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: chroniclesRef.current,
                start: 'top 84%',
                once: true,
              },
            },
          );
        }

        if (nodes.length > 0) {
          gsap.fromTo(
            nodes,
            { scale: 0 },
            {
              scale: 1,
              duration: 0.4,
              stagger: 0.14,
              ease: 'back.out(1.7)',
              scrollTrigger: {
                trigger: chroniclesRef.current,
                start: 'top 82%',
                once: true,
              },
            },
          );
        }

        if (items.length > 0) {
          gsap.fromTo(
            items,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.52,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: chroniclesRef.current,
                start: 'top 82%',
                once: true,
              },
            },
          );
        }
      }
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="author-chapter">
      <header className="chapter-banner">
        <p className="manuscript-caption">Chapter I</p>
        <KineticHeading
          text="The Author"
          className="chapter-banner__title manuscript-display"
          reducedMotion={reducedMotion}
        />
        <p className="chapter-banner__subtitle">“The Person Behind the Creation”</p>
        <AnimatedEngravedDivider width="min(340px, 85%)" reducedMotion={reducedMotion} />
      </header>

      {/* Portrait & Identity Spread */}
      <div className="author-spread">
        <ParchmentPlate reducedMotion={reducedMotion} maxTilt={4}>
          <figure ref={portraitPlateRef} className="author-portrait-plate">
            <AnimatedFiligreeCorner
              position="top-left"
              className="author-plate-corner author-plate-corner--tl"
              reducedMotion={reducedMotion}
            />
            <AnimatedFiligreeCorner
              position="top-right"
              className="author-plate-corner author-plate-corner--tr"
              reducedMotion={reducedMotion}
            />
            <AnimatedFiligreeCorner
              position="bottom-left"
              className="author-plate-corner author-plate-corner--bl"
              reducedMotion={reducedMotion}
            />
            <AnimatedFiligreeCorner
              position="bottom-right"
              className="author-plate-corner author-plate-corner--br"
              reducedMotion={reducedMotion}
            />

            <div className="author-portrait-plate__frame">
              <div className="author-portrait-halo" aria-hidden="true" />
              <img
                src={authorPortrait}
                alt="Engraved parchment portrait of Thottadi Jaswanth wearing a high-collar coat with an astrolabe halo and gothic spires"
                className="author-portrait-plate__img"
                width={1000}
                height={1094}
                fetchPriority="high"
                decoding="async"
              />

              {/* Animated Ink-Drawing Astrolabe Sketch Overlay */}
              {!reducedMotion && (
                <svg
                  className="portrait-ink-overlay"
                  viewBox="0 0 300 328"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="150"
                    cy="126"
                    r="102"
                    stroke="#3c2919"
                    strokeWidth="1.2"
                    className="portrait-ink-stroke"
                  />
                  <circle
                    cx="150"
                    cy="126"
                    r="86"
                    stroke="#9d6f28"
                    strokeWidth="0.9"
                    className="portrait-ink-stroke"
                  />
                  <rect
                    x="10"
                    y="10"
                    width="280"
                    height="308"
                    stroke="#3c2919"
                    strokeWidth="1.1"
                    className="portrait-ink-stroke"
                  />
                </svg>
              )}
            </div>

            <figcaption className="author-portrait-plate__caption">
              <span>Plate I · {AUTHOR_PROFILE.name}</span>
              <span className="author-portrait-plate__loc">
                <MapPin size={12} aria-hidden="true" />
                {AUTHOR_PROFILE.location}
              </span>
            </figcaption>
          </figure>
        </ParchmentPlate>

        <motion.div
          className="author-bio"
          variants={reducedMotion ? undefined : STAGGER_CONTAINER}
          initial={reducedMotion ? false : 'hidden'}
          animate="visible"
        >
          <motion.p className="author-bio__identity" variants={INK_REVEAL_ITEM}>
            {AUTHOR_PROFILE.identity}
          </motion.p>
          <motion.h2 className="author-bio__name manuscript-display" variants={INK_REVEAL_ITEM}>
            {AUTHOR_PROFILE.name}
          </motion.h2>

          <motion.blockquote className="author-bio__mindset" variants={INK_REVEAL_ITEM}>
            “{AUTHOR_PROFILE.mindset}”
          </motion.blockquote>

          <motion.p className="author-bio__intro manuscript-dropcap" variants={INK_REVEAL_ITEM}>
            {AUTHOR_PROFILE.introduction}
          </motion.p>

          <motion.div className="author-interests" variants={INK_REVEAL_ITEM}>
            <h3 className="author-interests__heading manuscript-heading">
              Domains of Craft
            </h3>
            <ul className="author-interests__list">
              {AUTHOR_PROFILE.interests.map((interest) => (
                <li key={interest} className="author-interest-pill manuscript-hover-gold">
                  {interest}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      <AnimatedEngravedDivider className="author-section-divider" width="100%" reducedMotion={reducedMotion} />

      {/* Education & Experience Columns */}
      <div ref={chroniclesRef} className="author-chronicles">
        <section aria-labelledby="education-heading" className="chronicle-column">
          <div className="chronicle-column__head">
            <GraduationCap size={20} aria-hidden="true" />
            <h2 id="education-heading" className="manuscript-heading">
              Academic Lineage
            </h2>
          </div>

          <ol className="timeline-list">
            <span className="timeline-spine-line" aria-hidden="true" />
            {EDUCATION_TIMELINE.map((edu) => {
              const isSelected = selectedEduId === edu.id;
              return (
                <li
                  key={edu.id}
                  className={`timeline-item chronicle-reveal-card ${isSelected ? 'is-selected' : ''}`}
                >
                  <span className="timeline-item__node" aria-hidden="true" />
                  <button
                    type="button"
                    className="timeline-item__card manuscript-hover-gold"
                    onClick={() => setSelectedEduId(edu.id)}
                    aria-pressed={isSelected}
                  >
                    <div className="timeline-item__meta">
                      <span className="timeline-item__period">{edu.period}</span>
                      <span className="timeline-item__score">{edu.score}</span>
                    </div>
                    <h3 className="timeline-item__title">{edu.degree}</h3>
                    <p className="timeline-item__org">{edu.institution}</p>
                    <p className="timeline-item__loc">{edu.location}</p>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="training-heading" className="chronicle-column">
          <div className="chronicle-column__head">
            <ScrollText size={20} aria-hidden="true" />
            <h2 id="training-heading" className="manuscript-heading">
              Training &amp; Internships
            </h2>
          </div>

          <div className="experience-list">
            {EXPERIENCE_RECORDS.map((exp) => (
              <article
                key={exp.id}
                className="experience-card chronicle-reveal-card manuscript-hover-gold"
              >
                <div className="experience-card__top">
                  <span className="experience-card__kind">
                    {exp.kind === 'internship' ? 'Verified Internship' : 'Industrial Training'}
                  </span>
                  <span className="experience-card__period">{exp.period}</span>
                </div>
                <h3 className="experience-card__title">{exp.title}</h3>
                <p className="experience-card__org">{exp.organization}</p>
                {exp.program && <p className="experience-card__program">{exp.program}</p>}
                <p className="experience-card__summary">{exp.verifiedSummary}</p>
                {exp.certificateId && onOpenCertificate && (
                  <button
                    type="button"
                    className="experience-card__cert-btn"
                    onClick={() => onOpenCertificate(exp.certificateId!)}
                  >
                    <Award size={14} aria-hidden="true" />
                    <span>Inspect Verified Certificate</span>
                  </button>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
