import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Maximize2,
} from 'lucide-react';
import {
  CERTIFICATES,
  MAJOR_MILESTONES,
  ADDITIONAL_RECORDED_ACHIEVEMENTS,
  type CertificateCategory,
} from '../../data/certificates';

const PRIMARY_CATEGORIES: ('All' | Exclude<CertificateCategory, 'Early Creative'>)[] = [
  'All',
  'National Hackathon',
  'Internship & Training',
  'Technical & Quizzes',
  'School Exhibition',
];

interface CertificateGalleryProps {
  externalCertId: string | null;
  onClearExternalCert: () => void;
}

export const CertificateGallery: React.FC<CertificateGalleryProps> = ({
  externalCertId,
  onClearExternalCert,
}) => {
  const [category, setCategory] = useState<
    'All' | Exclude<CertificateCategory, 'Early Creative'>
  >('All');
  const [showEarlyCreative, setShowEarlyCreative] = useState(false);
  const [activeCertId, setActiveCertId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (externalCertId) {
      setActiveCertId(externalCertId);
      setZoom(1);
    }
  }, [externalCertId]);

  const primaryCerts = CERTIFICATES.filter((c) => !c.isEarlyCreative);
  const earlyCerts = CERTIFICATES.filter((c) => c.isEarlyCreative);

  const visiblePrimary =
    category === 'All' ? primaryCerts : primaryCerts.filter((c) => c.category === category);

  const activeCertIndex = CERTIFICATES.findIndex((c) => c.id === activeCertId);
  const activeCert = activeCertIndex >= 0 ? CERTIFICATES[activeCertIndex] : null;

  const closeViewer = () => {
    setActiveCertId(null);
    setZoom(1);
    onClearExternalCert();
  };

  const navigateViewer = (dir: 1 | -1) => {
    if (activeCertIndex < 0) return;
    const nextIdx = (activeCertIndex + dir + CERTIFICATES.length) % CERTIFICATES.length;
    setActiveCertId(CERTIFICATES[nextIdx].id);
    setZoom(1);
  };

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeViewer();
      else if (e.key === 'ArrowRight') navigateViewer(1);
      else if (e.key === 'ArrowLeft') navigateViewer(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCertIndex]);

  return (
    <section
      id="achievements"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[var(--accent)]">08. Achievements &amp; Certifications</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            Milestones, not just certificates.
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            National hackathon recognition, hands-on engineering internships, university coursework, and verified certificates (with personal registration numbers and family details redacted for privacy).
          </p>
        </div>

        {/* Major Milestones Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {MAJOR_MILESTONES.map((m, idx) => (
            <div
              key={m.title}
              className={`rounded-xl border p-5 ${
                idx === 0
                  ? 'border-[var(--accent)]/60 bg-[var(--bg-surface)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
              }`}
            >
              <div className="font-mono text-[11px] text-[var(--accent)]">{m.label}</div>
              <h3 className="mt-2 font-display text-base font-bold text-[var(--text-primary)]">
                {m.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">{m.detail}</p>
            </div>
          ))}
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-12 flex flex-wrap items-center gap-2">
          {PRIMARY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[var(--accent)] text-[#050807] font-semibold'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Actual Supplied Certificate Thumbnail Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePrimary.map((cert) => (
            <article
              key={cert.id}
              onClick={() => {
                setActiveCertId(cert.id);
                setZoom(1);
              }}
              className={`group flex flex-col overflow-hidden rounded-xl border bg-[var(--bg-surface)] transition-colors cursor-pointer ${
                cert.highlight
                  ? 'border-[var(--accent)]/45 hover:border-[var(--accent)]'
                  : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[var(--bg-primary)]">
                <img
                  src={cert.imagePath}
                  alt={cert.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100 flex items-end justify-end p-3">
                  <span className="inline-flex items-center gap-1 rounded bg-black/75 px-2.5 py-1 font-mono text-[10px] text-[#39F58A]">
                    <Maximize2 className="h-3 w-3" />
                    <span>Inspect Fullscreen</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="text-[var(--accent)]">{cert.category}</span> · {cert.date}
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{cert.issuer}</p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {cert.summary}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Verified Learning & Competition Records */}
        <div className="mt-12 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <div className="font-mono text-xs text-[var(--accent)]">
            Additional Documented Courses &amp; Recognitions
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ADDITIONAL_RECORDED_ACHIEVEMENTS.map((rec) => (
              <div
                key={rec.title}
                className="border-t border-[var(--border-subtle)] pt-3"
              >
                <div className="font-mono text-[10px] text-[var(--text-muted)]">{rec.type}</div>
                <div className="mt-1 text-sm font-medium text-[var(--text-primary)]">{rec.title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Optional Collapsible Early Creative Section: "Creativity before code." */}
        <div className="mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <button
            type="button"
            onClick={() => setShowEarlyCreative((v) => !v)}
            aria-expanded={showEarlyCreative}
            className="flex w-full items-center justify-between text-left cursor-pointer"
          >
            <div>
              <div className="font-mono text-[11px] text-[var(--text-muted)]">
                Personal Roots · School Years (2014 – 2017)
              </div>
              <h3 className="mt-1 font-display text-lg font-bold text-[var(--text-primary)]">
                Creativity before code.
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)]">
              <span>{showEarlyCreative ? 'Hide' : `View ${earlyCerts.length} early activities`}</span>
              {showEarlyCreative ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </span>
          </button>

          {showEarlyCreative && (
            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {earlyCerts.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => {
                    setActiveCertId(cert.id);
                    setZoom(1);
                  }}
                  className="group overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-left transition-colors hover:border-[var(--accent)] cursor-pointer"
                >
                  <div className="aspect-[16/11] overflow-hidden">
                    <img
                      src={cert.imagePath}
                      alt={cert.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-3.5">
                    <div className="font-mono text-[10px] text-[var(--text-muted)]">{cert.date}</div>
                    <div className="mt-1 text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                      {cert.title}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Certificate Lightbox Viewer with Zoom & Keyboard Controls */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeViewer}
            className="fixed inset-0 z-[90] flex flex-col bg-black/92 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`Certificate viewer: ${activeCert.title}`}
          >
            {/* Lightbox Top Controls */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3 text-white"
            >
              <div>
                <div className="font-mono text-[11px] text-[#39F58A]">
                  {activeCert.category} · {activeCert.date}
                </div>
                <div className="font-display text-base sm:text-lg font-bold">
                  {activeCert.title}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
                  aria-label="Zoom out"
                  className="rounded border border-white/20 p-2 hover:border-[#39F58A] hover:text-[#39F58A] cursor-pointer"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="min-w-[44px] text-center font-mono text-xs tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
                  aria-label="Zoom in"
                  className="rounded border border-white/20 p-2 hover:border-[#39F58A] hover:text-[#39F58A] cursor-pointer"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  className="rounded border border-white/20 p-2 hover:border-[#39F58A] hover:text-[#39F58A] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={closeViewer}
                  aria-label="Close certificate viewer"
                  className="ml-2 rounded border border-white/20 p-2 hover:border-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Lightbox Image Viewport */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto flex flex-1 w-full max-w-6xl items-center justify-center overflow-auto py-4"
            >
              <button
                type="button"
                onClick={() => navigateViewer(-1)}
                aria-label="Previous certificate"
                className="fixed left-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 p-2.5 text-white hover:border-[#39F58A] hover:text-[#39F58A] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={activeCert.imagePath}
                alt={activeCert.title}
                referrerPolicy="no-referrer"
                style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
                className="max-h-[74vh] w-auto rounded border border-white/15 object-contain transition-transform duration-200"
              />

              <button
                type="button"
                onClick={() => navigateViewer(1)}
                aria-label="Next certificate"
                className="fixed right-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 p-2.5 text-white hover:border-[#39F58A] hover:text-[#39F58A] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-xs text-white/75"
            >
              <span>
                {activeCert.issuer} — {activeCert.summary}
              </span>
              {activeCert.privacyNote && (
                <span className="font-mono text-[10px] text-[#39F58A]">
                  {activeCert.privacyNote}
                </span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
