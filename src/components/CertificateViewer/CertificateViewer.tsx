import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileDown,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CertificateRecord } from '../../types/portfolio';
import { FiligreeCorner } from '../Illustrations/OrnamentalSvg';
import './CertificateViewer.css';

interface CertificateViewerProps {
  certificate: CertificateRecord | null;
  certificates: CertificateRecord[];
  onSelectCertificate: (cert: CertificateRecord) => void;
  onClose: () => void;
}

export const CertificateViewer: React.FC<CertificateViewerProps> = ({
  certificate,
  certificates,
  onSelectCertificate,
  onClose,
}) => {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [certificate?.id]);

  useEffect(() => {
    if (!certificate) return;
    const currentIndex = certificates.findIndex((c) => c.id === certificate.id);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && certificates.length > 1) {
        const next = certificates[(currentIndex + 1) % certificates.length];
        if (next) onSelectCertificate(next);
      } else if (e.key === 'ArrowLeft' && certificates.length > 1) {
        const prev = certificates[(currentIndex - 1 + certificates.length) % certificates.length];
        if (prev) onSelectCertificate(prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, certificates, onSelectCertificate, onClose]);

  if (!certificate) return null;

  const currentIndex = certificates.findIndex((c) => c.id === certificate.id);
  const prevCert =
    certificates.length > 1
      ? certificates[(currentIndex - 1 + certificates.length) % certificates.length]
      : null;
  const nextCert =
    certificates.length > 1
      ? certificates[(currentIndex + 1) % certificates.length]
      : null;

  return (
    <div
      className="cert-lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-viewer-title"
      onClick={onClose}
    >
      <div className="cert-lightbox__panel parchment-surface" onClick={(e) => e.stopPropagation()}>
        <FiligreeCorner position="top-left" className="cert-lightbox__corner cert-lightbox__corner--tl" />
        <FiligreeCorner position="top-right" className="cert-lightbox__corner cert-lightbox__corner--tr" />
        <FiligreeCorner position="bottom-left" className="cert-lightbox__corner cert-lightbox__corner--bl" />
        <FiligreeCorner position="bottom-right" className="cert-lightbox__corner cert-lightbox__corner--br" />

        <header className="cert-lightbox__header">
          <div>
            <p className="cert-lightbox__kicker">
              {certificate.categoryLabel} · {certificate.date}
            </p>
            <h2 id="cert-viewer-title" className="cert-lightbox__title manuscript-display">
              {certificate.title}
            </h2>
            <p className="cert-lightbox__issuer">{certificate.issuer}</p>
          </div>

          <div className="cert-lightbox__tools">
            <button
              type="button"
              className="cert-tool-btn"
              onClick={() => setZoomed((z) => !z)}
              aria-pressed={zoomed}
            >
              {zoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
              <span>{zoomed ? 'Fit Frame' : 'Magnify'}</span>
            </button>
            <button
              type="button"
              className="cert-close-btn"
              onClick={onClose}
              aria-label="Close certificate viewer"
            >
              <X size={20} />
            </button>
          </div>
        </header>

        <div className="cert-lightbox__body">
          <div className={`cert-lightbox__stage ${zoomed ? 'is-zoomed' : ''}`}>
            <img
              src={certificate.imageSrc}
              alt={`${certificate.title} issued by ${certificate.issuer}`}
              className="cert-lightbox__img"
            />
          </div>

          <aside className="cert-lightbox__details">
            {certificate.badge && (
              <span className="cert-lightbox__badge">{certificate.badge}</span>
            )}
            <p className="cert-lightbox__desc">{certificate.description}</p>

            <h3 className="cert-lightbox__subhead manuscript-heading">
              Verified Record Details
            </h3>
            <ul className="cert-lightbox__facts">
              {certificate.verifiedDetails.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>

            <div className="cert-lightbox__links">
              {certificate.pdfHref && (
                <a
                  href={certificate.pdfHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-action-btn"
                >
                  <FileDown size={15} aria-hidden="true" />
                  <span>Open Original PDF</span>
                </a>
              )}
              {certificate.verificationUrl && (
                <a
                  href={certificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-action-btn cert-action-btn--secondary"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  <span>Verify Credential</span>
                </a>
              )}
            </div>
          </aside>
        </div>

        {certificates.length > 1 && (
          <footer className="cert-lightbox__footer">
            <button
              type="button"
              className="cert-nav-btn"
              onClick={() => prevCert && onSelectCertificate(prevCert)}
            >
              <ChevronLeft size={16} aria-hidden="true" />
              <span>Previous Record</span>
            </button>
            <span className="cert-lightbox__counter">
              Record {currentIndex + 1} of {certificates.length}
            </span>
            <button
              type="button"
              className="cert-nav-btn"
              onClick={() => nextCert && onSelectCertificate(nextCert)}
            >
              <span>Next Record</span>
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </footer>
        )}
      </div>
    </div>
  );
};
