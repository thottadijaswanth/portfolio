import React from 'react';
import { Award, GraduationCap, MapPin, ScrollText } from 'lucide-react';
import authorPortrait from '../../assets/images/jaswanth-author.webp';
import { AUTHOR_PROFILE } from '../../data/author';
import { EDUCATION_TIMELINE, EXPERIENCE_RECORDS } from '../../data/education';
import { EngravedDivider } from '../../components/Illustrations/OrnamentalSvg';
import './AuthorChapter.css';

interface AuthorChapterProps {
  onOpenCertificate?: (certificateId: string) => void;
}

export const AuthorChapter: React.FC<AuthorChapterProps> = ({ onOpenCertificate }) => {
  return (
    <div className="author-chapter">
      <header className="chapter-banner">
        <p className="manuscript-caption">Chapter I</p>
        <h1 className="chapter-banner__title manuscript-display">The Author</h1>
        <p className="chapter-banner__subtitle">“The Person Behind the Creation”</p>
        <EngravedDivider width="min(340px, 85%)" />
      </header>

      {/* Portrait & Identity Spread */}
      <div className="author-spread">
        <figure className="author-portrait-plate">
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
        </figure>

        <div className="author-bio">
          <p className="author-bio__identity">{AUTHOR_PROFILE.identity}</p>
          <h2 className="author-bio__name manuscript-display">{AUTHOR_PROFILE.name}</h2>

          <blockquote className="author-bio__mindset">
            “{AUTHOR_PROFILE.mindset}”
          </blockquote>

          <p className="author-bio__intro">{AUTHOR_PROFILE.introduction}</p>

          <div className="author-interests">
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
          </div>
        </div>
      </div>

      <EngravedDivider className="author-section-divider" width="100%" />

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
            {EDUCATION_TIMELINE.map((edu) => (
              <li key={edu.id} className="timeline-item">
                <span className="timeline-item__node" aria-hidden="true" />
                <div className="timeline-item__card">
                  <div className="timeline-item__meta">
                    <span className="timeline-item__period">{edu.period}</span>
                    <span className="timeline-item__score">{edu.score}</span>
                  </div>
                  <h3 className="timeline-item__title">{edu.degree}</h3>
                  <p className="timeline-item__org">{edu.institution}</p>
                  <p className="timeline-item__loc">{edu.location}</p>
                </div>
              </li>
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
            {EXPERIENCE_RECORDS.map((exp) => (
              <article key={exp.id} className="experience-card">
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
