import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Eye,
  ScrollText,
} from 'lucide-react';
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

function padTwo(n: number): string {
  return String(Math.max(0, n)).padStart(2, '0');
}

export const MilestonesChapter: React.FC<MilestonesChapterProps> = ({
  onInspectCertificate,
  reducedMotion = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.min(1040, Math.max(280, window.innerWidth - 72)) : 960,
  );

  const timelineRef = useRef<HTMLOListElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  // Pointer drag state kept in refs to avoid React re-renders during drag
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    deltaX: 0,
    lockedAxis: null as 'x' | 'y' | null,
    rafId: 0,
  });
  const suppressClickRef = useRef(false);

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === 'all') return CERTIFICATE_RECORDS;
    return CERTIFICATE_RECORDS.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  const totalCerts = filteredCertificates.length;
  const safeIndex = totalCerts > 0 ? Math.min(activeIndex, totalCerts - 1) : 0;

  // Measure carousel viewport cleanly on resize
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const measure = () => {
      const w = el.clientWidth;
      if (w > 0) setViewportWidth(w);
    };
    measure();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(measure);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Compute responsive track layout geometry
  const layout = useMemo(() => {
    const isDesktop = viewportWidth >= 820;
    const isTablet = viewportWidth >= 520 && viewportWidth < 820;
    const gap = viewportWidth >= 520 ? 18 : 14;
    const peekPad = isDesktop ? 24 : isTablet ? 18 : 0;

    let cardWidth: number;
    if (isDesktop) {
      cardWidth = Math.floor((viewportWidth - gap * 2 - peekPad * 2) / 3);
    } else if (isTablet) {
      cardWidth = Math.floor((viewportWidth - gap - peekPad * 2) / 2);
    } else {
      cardWidth = Math.max(220, Math.floor(viewportWidth * 0.84));
    }

    const step = cardWidth + gap;
    const totalWidth = totalCerts > 0 ? totalCerts * cardWidth + (totalCerts - 1) * gap : 0;

    let trackX = 0;
    if (totalCerts > 0) {
      if (totalWidth <= viewportWidth) {
        trackX = Math.round((viewportWidth - totalWidth) / 2);
      } else if (isDesktop || isTablet) {
        const minX = viewportWidth - totalWidth - peekPad;
        const maxX = peekPad;
        const stepX = peekPad - safeIndex * step;
        trackX = Math.round(Math.max(minX, Math.min(maxX, stepX)));
      } else {
        const edgePad = Math.round((viewportWidth - cardWidth) / 2);
        const minX = viewportWidth - totalWidth - edgePad;
        const maxX = edgePad;
        const idealCenter = viewportWidth / 2 - (safeIndex * step + cardWidth / 2);
        trackX = Math.round(Math.max(minX, Math.min(maxX, idealCenter)));
      }
    }

    return { cardWidth, gap, trackX };
  }, [viewportWidth, totalCerts, safeIndex]);

  // Apply transform cleanly whenever layout or active index changes
  useEffect(() => {
    if (!trackRef.current || dragRef.current.active) return;
    trackRef.current.style.transform = `translate3d(${layout.trackX}px, 0, 0)`;
  }, [layout.trackX, selectedCategory]);

  // Cleanup any pending rAF on unmount
  useEffect(() => {
    const drag = dragRef.current;
    return () => {
      if (drag.rafId) window.cancelAnimationFrame(drag.rafId);
    };
  }, []);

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

  const handleSelectCategory = (catId: string) => {
    setSelectedCategory(catId);
    setActiveIndex(0);
  };

  const stepCarousel = useCallback(
    (delta: 1 | -1) => {
      if (totalCerts <= 1) return;
      setActiveIndex((prev) => Math.max(0, Math.min(totalCerts - 1, prev + delta)));
    },
    [totalCerts],
  );

  const handleCarouselKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    // Ignore when any modal dialog (e.g. CertificateViewer) is open
    if (document.querySelector('[role="dialog"]')) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      e.stopPropagation();
      stepCarousel(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      e.stopPropagation();
      stepCarousel(-1);
    }
  };

  const dragHandlersRef = useRef<{
    move: (ev: PointerEvent) => void;
    finish: (ev: PointerEvent) => void;
  }>({
    move: () => {},
    finish: () => {},
  });

  const handleWindowMove = useCallback((ev: PointerEvent) => {
    dragHandlersRef.current.move(ev);
  }, []);

  const handleWindowFinish = useCallback((ev: PointerEvent) => {
    dragHandlersRef.current.finish(ev);
  }, []);

  useEffect(() => {
    dragHandlersRef.current.move = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d.active || e.pointerId !== d.pointerId) return;

      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;

      if (!d.lockedAxis) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        d.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
        if (d.lockedAxis === 'y') {
          d.active = false;
          window.removeEventListener('pointermove', handleWindowMove);
          window.removeEventListener('pointerup', handleWindowFinish);
          window.removeEventListener('pointercancel', handleWindowFinish);
          return;
        }
        trackRef.current?.classList.add('is-dragging');
      }

      if (d.lockedAxis === 'x') {
        d.deltaX = dx;
        if (Math.abs(dx) > 8) suppressClickRef.current = true;
        if (!d.rafId) {
          d.rafId = window.requestAnimationFrame(() => {
            d.rafId = 0;
            if (trackRef.current && d.active) {
              trackRef.current.style.transform = `translate3d(${Math.round(layout.trackX + d.deltaX)}px, 0, 0)`;
            }
          });
        }
      }
    };

    dragHandlersRef.current.finish = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d.active || e.pointerId !== d.pointerId) return;
      if (d.rafId) {
        window.cancelAnimationFrame(d.rafId);
        d.rafId = 0;
      }

      const dx = d.deltaX;
      d.active = false;
      d.lockedAxis = null;
      d.deltaX = 0;
      trackRef.current?.classList.remove('is-dragging');

      window.removeEventListener('pointermove', handleWindowMove);
      window.removeEventListener('pointerup', handleWindowFinish);
      window.removeEventListener('pointercancel', handleWindowFinish);

      const threshold = Math.min(64, layout.cardWidth * 0.2);
      if (dx <= -threshold && safeIndex < totalCerts - 1) {
        setActiveIndex((prev) => Math.min(totalCerts - 1, prev + 1));
      } else if (dx >= threshold && safeIndex > 0) {
        setActiveIndex((prev) => Math.max(0, prev - 1));
      } else if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${layout.trackX}px, 0, 0)`;
      }

      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);
    };
  }, [handleWindowFinish, handleWindowMove, layout.cardWidth, layout.trackX, safeIndex, totalCerts]);

  useEffect(() => {
    return () => {
      window.removeEventListener('pointermove', handleWindowMove);
      window.removeEventListener('pointerup', handleWindowFinish);
      window.removeEventListener('pointercancel', handleWindowFinish);
    };
  }, [handleWindowFinish, handleWindowMove]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (totalCerts <= 1 || (e.button !== 0 && e.pointerType === 'mouse')) return;
    const d = dragRef.current;
    d.active = true;
    d.pointerId = e.pointerId;
    d.startX = e.clientX;
    d.startY = e.clientY;
    d.deltaX = 0;
    d.lockedAxis = null;
    suppressClickRef.current = false;

    window.addEventListener('pointermove', handleWindowMove, { passive: true });
    window.addEventListener('pointerup', handleWindowFinish);
    window.addEventListener('pointercancel', handleWindowFinish);
  };

  const handleCardInspect = (cert: CertificateRecord, idx: number) => {
    if (suppressClickRef.current) return;
    setActiveIndex(idx);
    onInspectCertificate(cert, filteredCertificates);
  };

  const progressPct = totalCerts > 1 ? ((safeIndex + 1) / totalCerts) * 100 : 100;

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

      {/* Horizontal Sliding Certificate Vault Carousel */}
      <section aria-labelledby="vault-heading" className="certificate-vault">
        <div className="certificate-vault__head">
          <div className="milestones-section-head">
            <Award size={19} aria-hidden="true" />
            <h2 id="vault-heading" className="manuscript-heading">
              Vault of Archived Records ({totalCerts})
            </h2>
          </div>
          <p className="certificate-vault__hint">
            Drag, swipe, or use the antique arrows to glide across records — click any frame to inspect full-screen.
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
              onClick={() => handleSelectCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {totalCerts === 0 ? (
          <div className="cert-carousel-empty">
            <p>No archived certificates match this category.</p>
          </div>
        ) : (
          <div
            className="cert-carousel-shell"
            role="region"
            aria-roledescription="carousel"
            aria-label="Archived Certificates Carousel"
            tabIndex={0}
            onKeyDown={handleCarouselKeyDown}
          >
            {/* Carousel Stage Viewport (permanently mounted so ResizeObserver never detaches) */}
            <div
              ref={viewportRef}
              className="cert-carousel-viewport"
              onPointerDown={handlePointerDown}
              onDragStart={(e) => e.preventDefault()}
            >
              <motion.div
                key={selectedCategory}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: ARCHIVE_EASE }}
              >
                  <div
                    ref={trackRef}
                    className="cert-carousel-track"
                    style={{
                      gap: `${layout.gap}px`,
                      transform: `translate3d(${layout.trackX}px, 0, 0)`,
                    }}
                  >
                    {filteredCertificates.map((cert, idx) => {
                      const isFocused = idx === safeIndex;
                      const dist = Math.abs(idx - safeIndex);
                      return (
                        <div
                          key={cert.id}
                          className={`cert-carousel-slide ${isFocused ? 'is-focused' : ''} ${
                            dist >= 2 ? 'is-distant' : ''
                          }`}
                          style={{
                            width: `${layout.cardWidth}px`,
                            flexBasis: `${layout.cardWidth}px`,
                          }}
                        >
                          <ParchmentPlate
                            reducedMotion={reducedMotion}
                            maxTilt={isFocused ? 3.2 : 1.6}
                          >
                            <article
                              className={`cert-frame-card manuscript-hover-gold ${
                                isFocused ? 'is-active-frame' : ''
                              }`}
                            >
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
                                onClick={() => handleCardInspect(cert, idx)}
                                aria-label={`Inspect certificate: ${cert.title}`}
                              >
                                <img
                                  src={cert.imageSrc}
                                  alt={cert.title}
                                  loading="lazy"
                                  decoding="async"
                                  draggable={false}
                                  className="cert-frame-card__img"
                                />
                                <span className="cert-frame-card__hover">
                                  <Eye size={14} aria-hidden="true" />
                                  <span>Inspect Record</span>
                                </span>
                              </button>

                              <div className="cert-frame-card__body">
                                <div className="cert-frame-card__meta">
                                  <span className="cert-frame-card__cat">{cert.categoryLabel}</span>
                                  {cert.badge && (
                                    <span className="cert-frame-card__badge">{cert.badge}</span>
                                  )}
                                </div>
                                <h3 className="cert-frame-card__title">{cert.title}</h3>
                                <p className="cert-frame-card__issuer">{cert.issuer}</p>
                                <p className="cert-frame-card__date">{cert.date}</p>
                              </div>
                            </article>
                          </ParchmentPlate>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
            </div>

            {/* Navigation Controls, Position Counter & Slim Progress Rail */}
            <div className="cert-carousel-controls">
              <button
                type="button"
                className="cert-carousel-arrow"
                onClick={() => stepCarousel(-1)}
                disabled={safeIndex <= 0}
                aria-label="Previous certificate"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>

              <div className="cert-carousel-status">
                <div className="cert-carousel-counter" aria-live="polite">
                  <span className="cert-carousel-counter__cur">{padTwo(safeIndex + 1)}</span>
                  <span className="cert-carousel-counter__sep">/</span>
                  <span className="cert-carousel-counter__tot">{padTwo(totalCerts)}</span>
                </div>

                <div className="cert-carousel-progress" aria-hidden="true">
                  <div
                    className="cert-carousel-progress__fill"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                {totalCerts > 1 && (
                  <div className="cert-carousel-dots" role="group" aria-label="Jump to record">
                    {filteredCertificates.map((cert, idx) => (
                      <button
                        key={cert.id}
                        type="button"
                        className={`cert-carousel-dot ${idx === safeIndex ? 'is-active' : ''}`}
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Focus record ${idx + 1}: ${cert.title}`}
                        aria-pressed={idx === safeIndex}
                      />
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                className="cert-carousel-arrow"
                onClick={() => stepCarousel(1)}
                disabled={safeIndex >= totalCerts - 1}
                aria-label="Next certificate"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
