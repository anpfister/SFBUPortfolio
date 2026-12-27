import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { COURSE_WORK_SAMPLES } from '../data/portfolioData';
import type { CourseWorkSample } from '../data/portfolioData';

interface LightboxModalProps {
  sample: CourseWorkSample | null;
  onClose: () => void;
  onSelectSample: (sample: CourseWorkSample) => void;
}

export default function LightboxModal({ sample, onClose, onSelectSample }: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  const currentIdx = sample ? COURSE_WORK_SAMPLES.findIndex((s) => s.id === sample.id) : -1;

  useEffect(() => {
    setZoomed(false);
  }, [sample?.id]);

  useEffect(() => {
    if (!sample) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (currentIdx + 1) % COURSE_WORK_SAMPLES.length;
        onSelectSample(COURSE_WORK_SAMPLES[nextIdx]);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx =
          (currentIdx - 1 + COURSE_WORK_SAMPLES.length) % COURSE_WORK_SAMPLES.length;
        onSelectSample(COURSE_WORK_SAMPLES[prevIdx]);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [sample, currentIdx, onClose, onSelectSample]);

  if (!sample) return null;

  const goPrev = () => {
    const prevIdx = (currentIdx - 1 + COURSE_WORK_SAMPLES.length) % COURSE_WORK_SAMPLES.length;
    onSelectSample(COURSE_WORK_SAMPLES[prevIdx]);
  };

  const goNext = () => {
    const nextIdx = (currentIdx + 1) % COURSE_WORK_SAMPLES.length;
    onSelectSample(COURSE_WORK_SAMPLES[nextIdx]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen artifact preview: ${sample.title}`}
      className="fixed inset-0 z-50 bg-[#14181F]/92 backdrop-blur-sm flex flex-col"
    >
      {/* Top Lightbox Bar */}
      <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4 text-white">
        <div className="min-w-0">
          <p className="text-xs text-white/70 truncate">
            {sample.index} of 0{COURSE_WORK_SAMPLES.length} · {sample.platform} · {sample.focusArea}
          </p>
          <h3 className="font-serif text-lg font-medium truncate">{sample.title}</h3>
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
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white text-[#14181F] hover:bg-neutral-200 transition-colors cursor-pointer ml-1"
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
            src={sample.imagePath}
            alt={sample.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-auto block"
          />
        </div>
      </div>

      {/* Bottom Caption Bar */}
      <div className="px-6 py-3 border-t border-white/10 text-xs text-white/75 flex flex-wrap items-center justify-between gap-2">
        <p className="max-w-3xl">{sample.summary}</p>
        <p className="font-mono text-[11px] text-white/60">Use Arrow keys to navigate · Esc to close</p>
      </div>
    </div>
  );
}
