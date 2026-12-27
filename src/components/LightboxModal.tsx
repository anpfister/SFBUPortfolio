import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';
import type { CaseStudy } from '../data/portfolioData';

interface LightboxModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onSelectStudy: (study: CaseStudy) => void;
}

export default function LightboxModal({ study, onClose, onSelectStudy }: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  const currentIdx = study ? CASE_STUDIES.findIndex((s) => s.id === study.id) : -1;

  useEffect(() => {
    setZoomed(false);
  }, [study?.id]);

  useEffect(() => {
    if (!study) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (currentIdx + 1) % CASE_STUDIES.length;
        onSelectStudy(CASE_STUDIES[nextIdx]);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = (currentIdx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
        onSelectStudy(CASE_STUDIES[prevIdx]);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, currentIdx, onClose, onSelectStudy]);

  if (!study) return null;

  const goPrev = () => {
    const prevIdx = (currentIdx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
    onSelectStudy(CASE_STUDIES[prevIdx]);
  };

  const goNext = () => {
    const nextIdx = (currentIdx + 1) % CASE_STUDIES.length;
    onSelectStudy(CASE_STUDIES[nextIdx]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen artifact preview: ${study.title}`}
      className="fixed inset-0 z-50 bg-[#111827]/92 backdrop-blur-sm flex flex-col"
    >
      {/* Top Lightbox Bar */}
      <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4 text-white">
        <div className="min-w-0">
          <p className="text-xs text-white/70 truncate">
            {study.index} of 0{CASE_STUDIES.length} · {study.deliverableType} · {study.sector}
          </p>
          <h3 className="font-serif text-lg font-medium truncate">{study.title}</h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {zoomed ? (
              <>
                <ZoomOut className="w-4 h-4" aria-hidden="true" />
                <span>Fit Screen</span>
              </>
            ) : (
              <>
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
                <span>Zoom 140%</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous work sample"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next work sample"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen viewer"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white text-[#111827] hover:bg-neutral-200 transition-colors cursor-pointer ml-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Scrollable High-Resolution Image Viewport */}
      <div
        className="flex-1 overflow-auto p-6 lg:p-10 flex items-start justify-center"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          className={`bg-white rounded-xl overflow-hidden shadow-2xl transition-all duration-200 ${
            zoomed ? 'w-[140%] max-w-none' : 'max-w-[1040px] w-full'
          }`}
        >
          <img
            src={study.imagePath}
            alt={study.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-auto block"
          />
        </div>
      </div>

      {/* Bottom Caption Bar */}
      <div className="px-6 py-3 border-t border-white/10 text-xs text-white/75 flex flex-wrap items-center justify-between gap-2">
        <p className="max-w-3xl">{study.executiveSummary}</p>
        <p className="font-mono text-[11px] text-white/60">
          Use Arrow keys to navigate · Esc to close
        </p>
      </div>
    </div>
  );
}
