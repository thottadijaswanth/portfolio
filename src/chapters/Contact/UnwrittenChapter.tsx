import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileDown,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { AUTHOR_PROFILE } from '../../data/author';
import { ARCHIVE_EASE, INK_REVEAL_ITEM, STAGGER_CONTAINER } from '../../motion/archiveMotion';
import { ensureGsapPlugins, gsap } from '../../motion/gsapSetup';
import {
  AnimatedEngravedDivider,
  AnimatedFiligreeCorner,
  KineticHeading,
} from '../../motion/MotionPrimitives';
import {
  AstrolabeSeal,
  GitHubGlyph,
  LinkedInGlyph,
  WaxSealBadge,
} from '../../components/Illustrations/OrnamentalSvg';
import { ChapterId } from '../../types/portfolio';
import './UnwrittenChapter.css';

interface UnwrittenChapterProps {
  onJumpToChapter: (chapter: ChapterId) => void;
  onCloseBook: () => void;
  reducedMotion?: boolean;
}

export const UnwrittenChapter: React.FC<UnwrittenChapterProps> = ({
  onJumpToChapter,
  onCloseBook,
  reducedMotion = false,
}) => {
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      // Unfolding final book spread leaves
      gsap.fromTo(
        '.closing-folio-wing--left',
        { rotateY: 28, opacity: 0, transformOrigin: 'right center' },
        { rotateY: 0, opacity: 1, duration: 0.85, ease: 'power3.out' },
      );
      gsap.fromTo(
        '.closing-folio-wing--right',
        { rotateY: -28, opacity: 0, transformOrigin: 'left center' },
        { rotateY: 0, opacity: 1, duration: 0.85, ease: 'power3.out' },
      );
      gsap.fromTo(
        '.seal-medallion',
        { opacity: 0, scale: 0.86, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.45, stagger: 0.08, delay: 0.25, ease: 'power2.out' },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(AUTHOR_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${AUTHOR_PROFILE.email}`;
    }
  };

  return (
    <motion.div
      ref={rootRef}
      className="unwritten-chapter"
      variants={reducedMotion ? undefined : STAGGER_CONTAINER}
      initial={reducedMotion ? false : 'hidden'}
      animate="visible"
    >
      <header className="chapter-banner">
        <p className="manuscript-caption">Chapter V</p>
        <KineticHeading
          text="The Unwritten Chapter"
          className="chapter-banner__title manuscript-display"
          reducedMotion={reducedMotion}
        />
        <p className="chapter-banner__subtitle">“Let&apos;s Build Something Together”</p>
        <AnimatedEngravedDivider width="min(340px, 85%)" reducedMotion={reducedMotion} />
      </header>

      {/* Final Unfolding Open Tome Plate */}
      <div className="unwritten-closing-plate">
        <AnimatedFiligreeCorner
          position="top-left"
          className="unwritten-corner unwritten-corner--tl"
          reducedMotion={reducedMotion}
        />
        <AnimatedFiligreeCorner
          position="top-right"
          className="unwritten-corner unwritten-corner--tr"
          reducedMotion={reducedMotion}
        />
        <AnimatedFiligreeCorner
          position="bottom-left"
          className="unwritten-corner unwritten-corner--bl"
          reducedMotion={reducedMotion}
        />
        <AnimatedFiligreeCorner
          position="bottom-right"
          className="unwritten-corner unwritten-corner--br"
          reducedMotion={reducedMotion}
        />

        <div className="unwritten-seal-cluster">
          <AstrolabeSeal className={`unwritten-astrolabe ${reducedMotion ? '' : 'is-spinning'}`} />
          <motion.div
            className="unwritten-wax-wrap"
            initial={reducedMotion ? false : { scale: 0.78, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.15, ease: ARCHIVE_EASE }}
          >
            <WaxSealBadge label="TJ" className="unwritten-closing-plate__seal" />
          </motion.div>
        </div>

        <p className="unwritten-closing-plate__message">
          “{AUTHOR_PROFILE.closingMessage}”
        </p>
        <KineticHeading
          text={`“${AUTHOR_PROFILE.finalInscription}”`}
          as="p"
          className="unwritten-closing-plate__inscription"
          reducedMotion={reducedMotion}
          delay={0.25}
        />
      </div>

      {/* Unfolding Two-Wing Closing Spread: Manuscript Dispatch + Engraved Social Seals */}
      <div className="contact-ledger closing-folio-perspective">
        <section
          aria-labelledby="direct-dispatch-heading"
          className="contact-card closing-folio-wing closing-folio-wing--left"
        >
          <h2 id="direct-dispatch-heading" className="contact-card__title manuscript-heading">
            Direct Dispatch
          </h2>

          <div className="contact-items">
            <div className="contact-row contact-row--interactive">
              <Mail size={18} aria-hidden="true" className="contact-row__icon" />
              <div className="contact-row__body">
                <span className="contact-row__label">Electronic Mail</span>
                <a href={`mailto:${AUTHOR_PROFILE.email}`} className="contact-row__value">
                  {AUTHOR_PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                className="contact-copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="contact-row contact-row--interactive">
              <Phone size={18} aria-hidden="true" className="contact-row__icon" />
              <div className="contact-row__body">
                <span className="contact-row__label">Telephone</span>
                <a href={`tel:+91${AUTHOR_PROFILE.phone}`} className="contact-row__value">
                  {AUTHOR_PROFILE.phoneFormatted}
                </a>
              </div>
            </div>

            <div className="contact-row">
              <MapPin size={18} aria-hidden="true" className="contact-row__icon" />
              <div className="contact-row__body">
                <span className="contact-row__label">Location</span>
                <span className="contact-row__value">{AUTHOR_PROFILE.location}</span>
              </div>
            </div>
          </div>

          <div className="resume-cta-box">
            <a
              href={AUTHOR_PROFILE.links.resumePdf}
              download="Thottadi_Jaswanth_Resume.pdf"
              className="resume-download-btn"
            >
              <FileDown size={17} aria-hidden="true" />
              <span>Download Verified Resume (PDF)</span>
            </a>
          </div>
        </section>

        <section
          aria-labelledby="guilds-links-heading"
          className="contact-card closing-folio-wing closing-folio-wing--right"
        >
          <h2 id="guilds-links-heading" className="contact-card__title manuscript-heading">
            Engraved Seals &amp; Chronicles
          </h2>

          <ul className="seals-grid">
            <li>
              <a
                href={AUTHOR_PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="seal-medallion"
              >
                <span className="seal-medallion__ring" aria-hidden="true" />
                <span className="seal-medallion__emblem">
                  <GitHubGlyph size={22} />
                </span>
                <strong className="seal-medallion__name">GitHub</strong>
                <span className="seal-medallion__handle">
                  thottadijaswanth <ExternalLink size={11} aria-hidden="true" />
                </span>
              </a>
            </li>

            <li>
              <a
                href={AUTHOR_PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="seal-medallion"
              >
                <span className="seal-medallion__ring" aria-hidden="true" />
                <span className="seal-medallion__emblem">
                  <LinkedInGlyph size={22} />
                </span>
                <strong className="seal-medallion__name">LinkedIn</strong>
                <span className="seal-medallion__handle">
                  jaswanth-thottadi <ExternalLink size={11} aria-hidden="true" />
                </span>
              </a>
            </li>

            <li>
              <a
                href={AUTHOR_PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="seal-medallion"
              >
                <span className="seal-medallion__ring" aria-hidden="true" />
                <span className="seal-medallion__emblem">
                  <Code2 size={22} aria-hidden="true" />
                </span>
                <strong className="seal-medallion__name">LeetCode</strong>
                <span className="seal-medallion__handle">
                  vdOziJsqrH <ExternalLink size={11} aria-hidden="true" />
                </span>
              </a>
            </li>

            <li>
              <a
                href={AUTHOR_PROFILE.links.geeksforgeeks}
                target="_blank"
                rel="noopener noreferrer"
                className="seal-medallion"
              >
                <span className="seal-medallion__ring" aria-hidden="true" />
                <span className="seal-medallion__emblem">
                  <Code2 size={22} aria-hidden="true" />
                </span>
                <strong className="seal-medallion__name">GeeksforGeeks</strong>
                <span className="seal-medallion__handle">
                  sleepyshirrr7 <ExternalLink size={11} aria-hidden="true" />
                </span>
              </a>
            </li>
          </ul>
        </section>
      </div>

      <motion.div className="unwritten-return-bar" variants={INK_REVEAL_ITEM}>
        <button
          type="button"
          className="unwritten-return-btn"
          onClick={() => onJumpToChapter('author')}
        >
          Return to Chapter I — The Author
        </button>
        <button
          type="button"
          className="unwritten-return-btn"
          onClick={() => onJumpToChapter('worlds')}
        >
          Revisit the Project Portals
        </button>
        <button
          type="button"
          className="unwritten-return-btn unwritten-return-btn--close"
          onClick={onCloseBook}
        >
          <BookOpen size={15} aria-hidden="true" />
          <span>Close The Unwritten Story</span>
        </button>
      </motion.div>
    </motion.div>
  );
};
