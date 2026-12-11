import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, MapPin, ScrollText } from 'lucide-react';
import authorPortrait from '../../assets/images/jaswanth-author.webp';
import { AUTHOR_PROFILE } from '../../data/author';
import { EDUCATION_TIMELINE, EXPERIENCE_RECORDS } from '../../data/education';
import { ARCHIVE_EASE, INK_REVEAL_ITEM, STAGGER_CONTAINER } from '../../motion/archiveMotion';
import {
  AnimatedEngravedDivider,
  InkReveal,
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
  return (
    <div className="author-chapter">
      <header className="chapter-banner">
        <p className="manuscript-caption">Chapter I</p>
        <h1 className="chapter-banner__title manuscript-display">The Author</h1>
        <p className="chapter-banner__subtitle">“The Person Behind the Creation”</p>
        <AnimatedEngravedDivider width="min(340px, 85%)" reducedMotion={reducedMotion} />
      </header>

      {/* Portrait & Identity Spread */}
      <div className="author-spread">
        <ParchmentPlate reducedMotion={reducedMotion} maxTilt={3.5}>
          <motion.figure
            className="author-portrait-plate"
            initial={reducedMotion ? false : { opacity: 0, clipPath: 'inset(0 0 18% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            transition={{ duration: 0.78, ease: ARCHIVE_EASE }}
          >
            <div className="author-portrait-plate__frame">
              <img
                src={authorPortrait}
                alt="Engraved parchment portrait of Thottadi Jaswanth wearing a high-collar coat with an astrolabe halo and gothic spires"
                className="author-portrait-plate__img"
                width={1000}
                height={1094}
              />
            </div>
            <figcaption className="author-portrait-plate__caption">
              <span>Plate I · {AUTHOR_PROFILE.name}</span>
              <span className="author-portrait-plate__loc">
                <MapPin size={12} aria-hidden="true" />
                {AUTHOR_PROFILE.location}
              </span>
            </figcaption>
          </motion.figure>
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

          <motion.p className="author-bio__intro" variants={INK_REVEAL_ITEM}>
            {AUTHOR_PROFILE.introduction}
          </motion.p>

          <motion.div className="author-interests" variants={INK_REVEAL_ITEM}>
            <h3 className="author-interests__heading manuscript-heading">
              Domains of Craft
            </h3>
            <ul className="author-interests__list">
              {AUTHOR_PROFILE.interests.map((interest) => (
                <li key={interest} className="author-interest-pill">
                  {interest}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      <AnimatedEngravedDivider className="author-section-divider" width="100%" reducedMotion={reducedMotion} />

      {/* Education & Experience Columns */}
      <div className="author-chronicles">
        {/* Education Timeline */}
        <section aria-labelledby="education-heading" className="chronicle-column">
          <div className="chronicle-column__head">
            <GraduationCap size={20} aria-hidden="true" />
            <h2 id="education-heading" className="manuscript-heading">
              Academic Lineage
            </h2>
          </div>

          <ol className="timeline-list">
            {EDUCATION_TIMELINE.map((edu, idx) => (
              <InkReveal key={edu.id} delay={idx * 0.08} reducedMotion={reducedMotion}>
                <li className="timeline-item">
                  <span className="timeline-item__node" aria-hidden="true" />
                  <div className="timeline-item__card manuscript-hover-gold">
                    <div className="timeline-item__meta">
                      <span className="timeline-item__period">{edu.period}</span>
                      <span className="timeline-item__score">{edu.score}</span>
                    </div>
                    <h3 className="timeline-item__title">{edu.degree}</h3>
                    <p className="timeline-item__org">{edu.institution}</p>
                    <p className="timeline-item__loc">{edu.location}</p>
                  </div>
                </li>
              </InkReveal>
            ))}
          </ol>
        </section>

        {/* Training & Internship Chronicle */}
        <section aria-labelledby="training-heading" className="chronicle-column">
          <div className="chronicle-column__head">
            <ScrollText size={20} aria-hidden="true" />
            <h2 id="training-heading" className="manuscript-heading">
              Training &amp; Internships
            </h2>
          </div>

          <div className="experience-list">
            {EXPERIENCE_RECORDS.map((exp, idx) => (
              <InkReveal key={exp.id} delay={idx * 0.1} reducedMotion={reducedMotion}>
                <article className="experience-card manuscript-hover-gold">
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
              </InkReveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
