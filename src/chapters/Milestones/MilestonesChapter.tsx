import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Code2, ExternalLink, Eye, ScrollText } from 'lucide-react';
import { AUTHOR_PROFILE } from '../../data/author';
import { CERTIFICATE_CATEGORIES, CERTIFICATE_RECORDS } from '../../data/certificates';
import { ARCHIVE_EASE } from '../../motion/archiveMotion';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';
import {
  AnimatedEngravedDivider,
  AnimatedFiligreeCorner,
  KineticHeading,
  ParchmentPlate,
} from '../../motion/MotionPrimitives';
import { CertificateRecord } from '../../types/portfolio';
import './MilestonesChapter.css';

interface MilestonesChapterProps {
  onInspectCertificate: (cert: CertificateRecord, visibleList: CertificateRecord[]) => void;
  reducedMotion?: boolean;
}

const KEY_MILESTONES = [
  {
    date: 'October 2026',
    title: 'Talent AP Mega Hackathon — 2nd Prize (₹1,50,000)',
    detail: 'Secured Second Prize and a ₹1,50,000 cash prize at ANITS, Visakhapatnam.',
    major: true,
    certId: 'mega-hackathon',
  },
  {
    date: 'Jul–Oct 2026',
    title: 'NPTEL Introduction to IoT — Elite Topper (Top 2%, 94%)',
    detail: '12-week IIT Kharagpur course; consolidated score 94% among 82,864 registered candidates.',
    major: true,
    certId: 'nptel-iot',
  },
  {
    date: 'September 2026',
    title: 'Smart India Hackathon (INNOVEX-26) — Top Performer',
    detail: 'Shortlisted in the college-level internal selection round (Team Sanctum · PS SIH26117).',
    major: true,
    certId: 'sih-hackathon',
  },
  {
    date: 'May–July 2026',
    title: 'IBM ICE & Q2D PEARL Program — AI & ML Internship',
    detail: 'Completed UG Level 1 internship in Artificial Intelligence & Machine Learning.',
    major: false,
    certId: 'ibm-internship',
  },
  {
    date: 'Nov 2024 – May 2025',
    title: 'HMI Engineering Services — Industrial Training',
    detail: 'Six-month training on "Secure Deduplication of Encrypted Data in Cloud".',
    major: false,
    certId: 'hmi-training',
  },
  {
    date: '2023 – 2024',
    title: 'Diploma Academic Merit — Three First-Place Honors',
    detail: 'First place in 1st Year, 2nd Year (3rd Semester), and 3rd Year at Government Polytechnic, Anakapalli.',
    major: false,
    certId: 'merit-3-academics',
  },
];

export const MilestonesChapter: React.FC<MilestonesChapterProps> = ({
  onInspectCertificate,
  reducedMotion = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const timelineRef = useRef<HTMLOListElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === 'all') return CERTIFICATE_RECORDS;
    return CERTIFICATE_RECORDS.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  // Progressive timeline line draw + staggered milestone choreography
  useEffect(() => {
    if (reducedMotion || !timelineRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const rail = timelineRef.current?.querySelector('.milestones-timeline-rail');
      const markers = timelineRef.current?.querySelectorAll('.milestones-timeline__marker');
      const entries = timelineRef.current?.querySelectorAll('.milestones-timeline__item');

      if (rail) {
        gsap.fromTo(
          rail,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            duration: 1.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 84%',
              once: true,
            },
          },
        );
      }

      if (markers && markers.length > 0) {
        gsap.fromTo(
          markers,
          { scale: 0 },
          {
            scale: 1,
            duration: 0.36,
            stagger: 0.11,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 84%',
              once: true,
            },
          },
        );
      }

      if (entries && entries.length > 0) {
        gsap.fromTo(
          entries,
          { opacity: 0, x: -12 },
          {
            opacity: 1,
            x: 0,
            duration: 0.48,
            stagger: 0.11,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 84%',
              once: true,
            },
          },
        );
      }
    }, timelineRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Certificate materialization into parchment frames
  useEffect(() => {
    if (reducedMotion || !gridRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.cert-frame-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 18, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.42,
            stagger: 0.045,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 86%',
              once: true,
            },
          },
        );
      }
    }, gridRef);

    return () => ctx.revert();
  }, [reducedMotion, selectedCategory]);

  return (
    <div className="milestones-chapter">
      <header className="chapter-banner">
        <p className="manuscript-caption">Chapter IV</p>
        <KineticHeading
          text="The Milestones"
          className="chapter-banner__title manuscript-display"
          reducedMotion={reducedMotion}
        />
        <p className="chapter-banner__subtitle">“Recognition Along the Journey”</p>
        <AnimatedEngravedDivider width="min(340px, 85%)" reducedMotion={reducedMotion} />
      </header>

      {/* Chronological Ledger + Coding Profiles */}
      <div className="milestones-top-grid">
        <section aria-labelledby="ledger-heading" className="milestones-ledger">
          <div className="milestones-section-head">
            <ScrollText size={18} aria-hidden="true" />
            <h2 id="ledger-heading" className="manuscript-heading">
              Chronicle of Recognition
            </h2>
          </div>
          <ol ref={timelineRef} className="milestones-timeline">
            <span className="milestones-timeline-rail" aria-hidden="true" />
            {KEY_MILESTONES.map((item) => {
              const linkedCert = CERTIFICATE_RECORDS.find((c) => c.id === item.certId);
              return (
                <li
                  key={item.title}
                  className={`milestones-timeline__item ${item.major ? 'is-major-honor' : ''}`}
                >
                  <span className="milestones-timeline__marker" aria-hidden="true" />
                  <span className="milestones-timeline__date">{item.date}</span>
                  <strong className="milestones-timeline__title">{item.title}</strong>
                  <p className="milestones-timeline__detail">{item.detail}</p>
                  {linkedCert && (
                    <button
                      type="button"
                      className="milestones-timeline__inspect"
                      onClick={() => onInspectCertificate(linkedCert, CERTIFICATE_RECORDS)}
                    >
                      <Eye size={12} aria-hidden="true" /> Inspect Record
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
        </section>

        <aside aria-labelledby="coding-profiles-heading" className="coding-sanctum">
          <div className="milestones-section-head">
            <Code2 size={18} aria-hidden="true" />
            <h2 id="coding-profiles-heading" className="manuscript-heading">
              Algorithmic Guilds
            </h2>
          </div>
          <p className="coding-sanctum__note">
            Direct verified links to competitive programming and problem-solving profiles:
          </p>

          <div className="coding-profiles-list">
            <a
              href={AUTHOR_PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="coding-profile-card manuscript-hover-gold"
            >
              <div>
                <span className="coding-profile-card__name">LeetCode</span>
                <span className="coding-profile-card__handle">Profile · vdOziJsqrH</span>
              </div>
              <ExternalLink size={16} aria-hidden="true" />
            </a>

            <a
              href={AUTHOR_PROFILE.links.geeksforgeeks}
              target="_blank"
              rel="noopener noreferrer"
              className="coding-profile-card manuscript-hover-gold"
            >
              <div>
                <span className="coding-profile-card__name">GeeksforGeeks</span>
                <span className="coding-profile-card__handle">Profile · sleepyshirrr7</span>
              </div>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>

      <AnimatedEngravedDivider width="100%" reducedMotion={reducedMotion} />

      {/* Archived Certificate Vault */}
      <section aria-labelledby="vault-heading" className="certificate-vault">
        <div className="certificate-vault__head">
          <div className="milestones-section-head">
            <Award size={19} aria-hidden="true" />
            <h2 id="vault-heading" className="manuscript-heading">
              Vault of Archived Records ({filteredCertificates.length})
            </h2>
          </div>
          <p className="certificate-vault__hint">
            Select any framed document to inspect it full-screen.
          </p>
        </div>

        <div className="certificate-filters" role="tablist" aria-label="Filter certificates by category">
          {CERTIFICATE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              className={`cert-filter-btn ${selectedCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            ref={gridRef}
            key={selectedCategory}
            className="certificate-grid"
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: ARCHIVE_EASE }}
          >
            {filteredCertificates.map((cert) => (
              <ParchmentPlate key={cert.id} reducedMotion={reducedMotion} maxTilt={3.2}>
                <article className="cert-frame-card manuscript-hover-gold">
                  <AnimatedFiligreeCorner
                    position="top-left"
                    className="cert-frame-card__corner cert-frame-card__corner--tl"
                    reducedMotion={reducedMotion}
                  />
                  <AnimatedFiligreeCorner
                    position="bottom-right"
                    className="cert-frame-card__corner cert-frame-card__corner--br"
                    reducedMotion={reducedMotion}
                  />

                  <button
                    type="button"
                    className="cert-frame-card__preview"
                    onClick={() => onInspectCertificate(cert, filteredCertificates)}
                    aria-label={`Inspect certificate: ${cert.title}`}
                  >
                    <img
                      src={cert.imageSrc}
                      alt={cert.title}
                      loading="lazy"
                      className="cert-frame-card__img"
                    />
                    <span className="cert-frame-card__hover">
                      <Eye size={15} aria-hidden="true" />
                      <span>Inspect Record</span>
                    </span>
                  </button>

                  <div className="cert-frame-card__body">
                    <div className="cert-frame-card__meta">
                      <span className="cert-frame-card__cat">{cert.categoryLabel}</span>
                      {cert.badge && <span className="cert-frame-card__badge">{cert.badge}</span>}
                    </div>
                    <h3 className="cert-frame-card__title">{cert.title}</h3>
                    <p className="cert-frame-card__issuer">{cert.issuer}</p>
                    <p className="cert-frame-card__date">{cert.date}</p>
                  </div>
                </article>
              </ParchmentPlate>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
};
