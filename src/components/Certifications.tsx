import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  FileText,
  ShieldCheck,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  CERTIFICATES,
  type CertificateCategory,
  type CertificateItem,
} from '../data/portfolio';

const CATEGORIES: CertificateCategory[] = [
  'All',
  'Hackathons',
  'Internships',
  'Certifications',
  'Academic Merit',
  'Other',
];

const ease = [0.22, 1, 0.36, 1] as const;

interface CertificationsProps {
  externalSelectedId: string | null;
  onClearExternal: () => void;
}

export function Certifications({
  externalSelectedId,
  onClearExternal,
}: CertificationsProps) {
  const [filter, setFilter] = useState<CertificateCategory>('All');
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (externalSelectedId) {
      const found = CERTIFICATES.find((c) => c.id === externalSelectedId);
      if (found) setSelected(found);
      onClearExternal();
    }
  }, [externalSelectedId, onClearExternal]);

  const filtered =
    filter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === filter);

  const selectedIndex = selected
    ? filtered.findIndex((c) => c.id === selected.id)
    : -1;

  const closeModal = () => setSelected(null);

  const goPrev = () => {
    if (!selected || filtered.length === 0) return;
    const list = selectedIndex >= 0 ? filtered : CERTIFICATES;
    const idx = selectedIndex >= 0 ? selectedIndex : CERTIFICATES.findIndex((c) => c.id === selected.id);
    setSelected(list[(idx - 1 + list.length) % list.length]);
  };

  const goNext = () => {
    if (!selected || filtered.length === 0) return;
    const list = selectedIndex >= 0 ? filtered : CERTIFICATES;
    const idx = selectedIndex >= 0 ? selectedIndex : CERTIFICATES.findIndex((c) => c.id === selected.id);
    setSelected(list[(idx + 1) % list.length]);
  };

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  });

  return (
    <section
      id="certifications"
      className="relative border-b border-[#F4F1EA]/[0.08] bg-[#0A0C0F] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[#F4F1EA]/[0.08] pb-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#D4B483] uppercase">
              07 / Credentials &amp; Archive
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#F4F1EA] md:text-5xl">
              Verified{' '}
              <span className="font-serif font-normal italic text-[#D4B483]">
                certifications.
              </span>
            </h2>
          </div>

          <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#9A9890] uppercase">
            <Award className="h-3.5 w-3.5 text-[#D4B483]" />
            {CERTIFICATES.length} Authentic Records
          </span>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            const count =
              cat === 'All'
                ? CERTIFICATES.length
                : CERTIFICATES.filter((c) => c.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`inline-flex items-center gap-2 border px-4 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
                  active
                    ? 'border-[#D4B483] bg-[#D4B483] font-medium text-[#07080A]'
                    : 'border-[#F4F1EA]/12 bg-[#0D0F13] text-[#9A9890] hover:border-[#F4F1EA]/30 hover:text-[#F4F1EA]'
                }`}
              >
                {cat}
                <span className={active ? 'text-[#07080A]/70' : 'text-[#66645E]'}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Certificate Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((cert) => (
              <motion.article
                layout
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.38, ease }}
                onClick={() => setSelected(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(cert);
                  }
                }}
                data-cursor="VIEW"
                className="group flex flex-col border border-[#F4F1EA]/[0.09] bg-[#0D0F13] transition-colors duration-300 hover:border-[#D4B483]/50 hover:bg-[#11141A]"
              >
                {/* Certificate Image Thumbnail */}
                <div className="relative overflow-hidden border-b border-[#F4F1EA]/[0.08] bg-[#14171D] p-3">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE9E2]">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                        cert.isPortrait ? 'object-contain bg-[#F7F6F3]' : 'object-cover object-top'
                      }`}
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-[#07080A]/0 transition-colors duration-300 group-hover:bg-[#07080A]/35">
                      <span className="flex h-10 w-10 scale-90 items-center justify-center border border-[#F4F1EA]/60 bg-[#07080A]/75 text-[#F4F1EA] opacity-0 backdrop-blur transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                        <ZoomIn className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
                      <span className="text-[#D4B483]">{cert.badge}</span>
                      <span className="text-[#66645E]">{cert.date}</span>
                    </div>
                    <h3 className="mt-2.5 text-[1.02rem] font-medium leading-snug tracking-[-0.015em] text-[#F4F1EA] transition-colors group-hover:text-[#D4B483]">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-light text-[#9A9890]">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#F4F1EA]/[0.07] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#66645E] uppercase">
                    <span>{cert.category}</span>
                    <span className="text-[#9A9890] transition-colors group-hover:text-[#D4B483]">
                      Inspect →
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Size Certificate Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeModal}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#040507]/94 p-3 backdrop-blur-md md:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.3, ease }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-[#F4F1EA]/[0.16] bg-[#0B0D11]"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-[#F4F1EA]/[0.1] px-5 py-4 md:px-7">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#D4B483] uppercase">
                    {selected.category} · {selected.date}
                  </p>
                  <h3 className="truncate text-base font-medium text-[#F4F1EA] md:text-lg">
                    {selected.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous certificate"
                    className="flex h-9 w-9 items-center justify-center border border-[#F4F1EA]/16 text-[#F4F1EA] transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next certificate"
                    className="flex h-9 w-9 items-center justify-center border border-[#F4F1EA]/16 text-[#F4F1EA] transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close certificate preview"
                    className="flex h-9 w-9 items-center justify-center border border-[#F4F1EA]/16 text-[#F4F1EA] transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="grid grid-cols-1 overflow-y-auto lg:grid-cols-12">
                <div className="flex items-center justify-center bg-[#07080A] p-4 md:p-6 lg:col-span-8">
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="max-h-[70vh] w-auto max-w-full border border-[#F4F1EA]/[0.1] object-contain"
                  />
                </div>

                <div className="flex flex-col justify-between border-t border-[#F4F1EA]/[0.08] p-6 lg:col-span-4 lg:border-l lg:border-t-0">
                  <div>
                    <span className="inline-block border border-[#D4B483]/40 bg-[#D4B483]/10 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#D4B483] uppercase">
                      {selected.badge}
                    </span>

                    <p className="mt-4 text-sm font-medium text-[#F4F1EA]">
                      {selected.issuer}
                    </p>
                    <p className="mt-3 text-sm font-light leading-relaxed text-[#9A9890]">
                      {selected.description}
                    </p>

                    <dl className="mt-6 space-y-3 border-t border-[#F4F1EA]/[0.08] pt-5">
                      {selected.details.map((d) => (
                        <div key={d.label}>
                          <dt className="font-mono text-[10px] tracking-[0.14em] text-[#66645E] uppercase">
                            {d.label}
                          </dt>
                          <dd className="mt-0.5 text-xs font-light text-[#E6E3DC]">
                            {d.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {(selected.pdfUrl || selected.verifyUrl) && (
                    <div className="mt-6 flex flex-col gap-2.5 border-t border-[#F4F1EA]/[0.08] pt-5">
                      {selected.pdfUrl && (
                        <a
                          href={selected.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between bg-[#D4B483] px-4 py-3 font-mono text-[11px] font-medium tracking-[0.12em] text-[#07080A] uppercase transition-colors hover:bg-[#E5CFA8]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <FileText className="h-3.5 w-3.5" />
                            Open Original PDF
                          </span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                      {selected.verifyUrl && (
                        <a
                          href={selected.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between border border-[#F4F1EA]/20 px-4 py-3 font-mono text-[11px] tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            Verify Credential
                          </span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
