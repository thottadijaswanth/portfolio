import React from 'react';
import {
  Award,
  BookOpen,
  Download,
  ExternalLink,
  Eye,
  FileDown,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import authorPortrait from '../../assets/images/jaswanth-author.webp';
import { AUTHOR_PROFILE } from '../../data/author';
import { CERTIFICATE_RECORDS } from '../../data/certificates';
import { EDUCATION_TIMELINE, EXPERIENCE_RECORDS } from '../../data/education';
import { PROJECTS } from '../../data/projects';
import { SKILL_SECTIONS } from '../../data/skills';
import { CertificateRecord } from '../../types/portfolio';
import {
  EngravedDivider,
  FiligreeCorner,
  GitHubGlyph,
  LinkedInGlyph,
} from '../Illustrations/OrnamentalSvg';
import './ProfessionalView.css';

interface ProfessionalViewProps {
  onReturnToBook: () => void;
  onInspectProjectInBook: (projectId: string) => void;
  onInspectCertificate: (cert: CertificateRecord, list: CertificateRecord[]) => void;
}

export const ProfessionalView: React.FC<ProfessionalViewProps> = ({
  onReturnToBook,
  onInspectProjectInBook,
  onInspectCertificate,
}) => {
  return (
    <div className="pro-view-shell">
      <header className="pro-topbar">
        <span className="pro-topbar__brand">
          Quick Professional View · {AUTHOR_PROFILE.name}
        </span>
        <div className="pro-topbar__actions">
          <a
            href={AUTHOR_PROFILE.links.resumePdf}
            download="Thottadi_Jaswanth_Resume.pdf"
            className="pro-btn pro-btn--gold"
          >
            <FileDown size={15} aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
          <button type="button" className="pro-btn" onClick={onReturnToBook}>
            <BookOpen size={15} aria-hidden="true" />
            <span>Interactive Book</span>
          </button>
        </div>
      </header>

      <main className="pro-document parchment-surface">
        <FiligreeCorner position="top-left" className="pro-corner pro-corner--tl" />
        <FiligreeCorner position="top-right" className="pro-corner pro-corner--tr" />
        <FiligreeCorner position="bottom-left" className="pro-corner pro-corner--bl" />
        <FiligreeCorner position="bottom-right" className="pro-corner pro-corner--br" />

        {/* Header Summary */}
        <section className="pro-hero">
          <img
            src={authorPortrait}
            alt="Portrait of Thottadi Jaswanth"
            className="pro-hero__portrait"
            width={140}
            height={153}
          />
          <div className="pro-hero__info">
            <p className="pro-hero__kicker">{AUTHOR_PROFILE.identity}</p>
            <h1 className="pro-hero__name manuscript-display">{AUTHOR_PROFILE.name}</h1>
            <p className="pro-hero__bio">{AUTHOR_PROFILE.introduction}</p>
            <div className="pro-hero__contact-strip">
              <span>
                <MapPin size={14} aria-hidden="true" /> {AUTHOR_PROFILE.location}
              </span>
              <a href={`mailto:${AUTHOR_PROFILE.email}`}>
                <Mail size={14} aria-hidden="true" /> {AUTHOR_PROFILE.email}
              </a>
              <a href={`tel:+91${AUTHOR_PROFILE.phone}`}>
                <Phone size={14} aria-hidden="true" /> {AUTHOR_PROFILE.phoneFormatted}
              </a>
            </div>
            <div className="pro-hero__links">
              <a href={AUTHOR_PROFILE.links.github} target="_blank" rel="noopener noreferrer">
                <GitHubGlyph size={14} /> GitHub
              </a>
              <a href={AUTHOR_PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInGlyph size={14} /> LinkedIn
              </a>
              <a href={AUTHOR_PROFILE.links.leetcode} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={14} /> LeetCode
              </a>
              <a href={AUTHOR_PROFILE.links.geeksforgeeks} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={14} /> GeeksforGeeks
              </a>
            </div>
          </div>
        </section>

        <EngravedDivider width="100%" />

        {/* Quick Section Jump Bar */}
        <nav className="pro-jump-nav" aria-label="Dossier sections">
          {[
            { id: 'pro-lineage', label: 'Education & Experience' },
            { id: 'pro-skills', label: 'Technical Skills' },
            { id: 'pro-projects', label: 'Projects' },
            { id: 'pro-certs', label: 'Achievements & Certificates' },
          ].map((sec) => (
            <button
              key={sec.id}
              type="button"
              className="pro-jump-btn"
              onClick={() =>
                document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            >
              {sec.label}
            </button>
          ))}
        </nav>

        {/* Education & Experience */}
        <div id="pro-lineage" className="pro-two-col">
          <section className="pro-section">
            <h2 className="pro-section__title manuscript-heading">Education</h2>
            <ul className="pro-list">
              {EDUCATION_TIMELINE.map((edu) => (
                <li key={edu.id} className="pro-entry">
                  <div className="pro-entry__head">
                    <strong>{edu.degree}</strong>
                    <span>{edu.period}</span>
                  </div>
                  <p className="pro-entry__sub">
                    {edu.institution} · <strong>{edu.score}</strong>
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="pro-section">
            <h2 className="pro-section__title manuscript-heading">
              Internships &amp; Training
            </h2>
            <ul className="pro-list">
              {EXPERIENCE_RECORDS.map((exp) => (
                <li key={exp.id} className="pro-entry">
                  <div className="pro-entry__head">
                    <strong>{exp.title}</strong>
                    <span>{exp.period}</span>
                  </div>
                  <p className="pro-entry__sub">{exp.organization}</p>
                  <p className="pro-entry__desc">{exp.verifiedSummary}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Technical Skills */}
        <section id="pro-skills" className="pro-section">
          <h2 className="pro-section__title manuscript-heading">Technical Skills</h2>
          <div className="pro-skills-grid">
            {SKILL_SECTIONS.map((sec) => (
              <div key={sec.id} className="pro-skill-box">
                <h3>{sec.title}</h3>
                <p>{sec.items.map((i) => i.name).join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Projects */}
        <section id="pro-projects" className="pro-section">
          <h2 className="pro-section__title manuscript-heading">Featured Projects</h2>
          <div className="pro-projects-list">
            {PROJECTS.map((proj) => (
              <article key={proj.id} className="pro-project-row">
                <div className="pro-project-row__main">
                  <div className="pro-project-row__head">
                    <h3>{proj.name}</h3>
                    <span>{proj.category}</span>
                    {proj.status && (
                      <em className="pro-project-status">{proj.status}</em>
                    )}
                  </div>
                  <p className="pro-project-row__desc">{proj.overview}</p>
                  <p className="pro-project-row__stack">
                    Stack: {proj.stack.join(', ')}
                    {proj.languages ? ` · Languages: ${proj.languages.join(', ')}` : ''}
                  </p>
                </div>
                <div className="pro-project-row__actions">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pro-mini-btn pro-mini-btn--primary"
                    >
                      <ExternalLink size={13} />
                      <span>{proj.liveLabel || 'Live Demo'}</span>
                    </a>
                  )}
                  {proj.apkUrl && (
                    <a
                      href={proj.apkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pro-mini-btn pro-mini-btn--primary"
                    >
                      <Download size={13} />
                      <span>{proj.apkLabel || 'Download APK'}</span>
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pro-mini-btn"
                    >
                      <GitHubGlyph size={13} />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    className="pro-mini-btn"
                    onClick={() => onInspectProjectInBook(proj.id)}
                  >
                    <Eye size={13} />
                    <span>View Portal &amp; Screens</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Verified Achievements & Certificates */}
        <section id="pro-certs" className="pro-section">
          <h2 className="pro-section__title manuscript-heading">
            Verified Achievements, Certifications &amp; Academic Honors
          </h2>
          <div className="pro-certs-grid">
            {CERTIFICATE_RECORDS.map((cert) => (
              <button
                key={cert.id}
                type="button"
                className="pro-cert-chip"
                onClick={() => onInspectCertificate(cert, CERTIFICATE_RECORDS)}
              >
                <Award size={15} aria-hidden="true" />
                <div>
                  <strong>{cert.title}</strong>
                  <span>
                    {cert.issuer} · {cert.date}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <footer className="pro-footer">
          <button type="button" className="pro-return-btn" onClick={onReturnToBook}>
            <BookOpen size={16} aria-hidden="true" />
            <span>Return to The Unwritten Story (Interactive Experience)</span>
          </button>
        </footer>
      </main>
    </div>
  );
};
