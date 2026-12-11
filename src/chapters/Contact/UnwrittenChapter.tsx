import React, { useState } from 'react';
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
import { AnimatedEngravedDivider, KineticHeading } from '../../motion/MotionPrimitives';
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

      <motion.div className="unwritten-closing-plate" variants={INK_REVEAL_ITEM}>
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
      </motion.div>

      {/* Primary Contact & Resume Actions */}
      <motion.div className="contact-ledger" variants={INK_REVEAL_ITEM}>
        <section aria-labelledby="direct-dispatch-heading" className="contact-card">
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

        <section aria-labelledby="guilds-links-heading" className="contact-card">
          <h2 id="guilds-links-heading" className="contact-card__title manuscript-heading">
            Chronicles &amp; Profiles
          </h2>

          <ul className="profile-links-grid">
            <li>
              <a
                href={AUTHOR_PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-link-tile manuscript-hover-gold"
              >
                <GitHubGlyph size={19} />
                <div>
                  <strong>GitHub</strong>
                  <span>thottadijaswanth</span>
                </div>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </li>

            <li>
              <a
                href={AUTHOR_PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-link-tile manuscript-hover-gold"
              >
                <LinkedInGlyph size={19} />
                <div>
                  <strong>LinkedIn</strong>
                  <span>jaswanth-thottadi</span>
                </div>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </li>

            <li>
              <a
                href={AUTHOR_PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-link-tile manuscript-hover-gold"
              >
                <Code2 size={19} aria-hidden="true" />
                <div>
                  <strong>LeetCode</strong>
                  <span>vdOziJsqrH</span>
                </div>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </li>

            <li>
              <a
                href={AUTHOR_PROFILE.links.geeksforgeeks}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-link-tile manuscript-hover-gold"
              >
                <Code2 size={19} aria-hidden="true" />
                <div>
                  <strong>GeeksforGeeks</strong>
                  <span>sleepyshirrr7</span>
                </div>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </section>
      </motion.div>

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
