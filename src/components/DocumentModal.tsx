import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { CANDIDATE } from '../data/portfolioData';

interface DocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_DOC = {
  label: 'Resume (5 Pages)',
  title: 'An Pfister Instructional Design Resume PDF',
  url: CANDIDATE.resumePdf,
  filename: 'An_Pfister_Instructional_Design_Resume.pdf',
};

export default function DocumentModal({ isOpen, onClose }: DocumentModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Document viewer: ${RESUME_DOC.title}`}
      className="fixed inset-0 z-50 bg-[#111827]/80 backdrop-blur-xs flex items-center justify-center p-4 lg:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-neutral-200 rounded-2xl w-full max-w-[1040px] h-[88vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-neutral-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#111827]">{CANDIDATE.fullName}</p>
            <p className="text-xs text-[#4B5563]">{RESUME_DOC.label}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={RESUME_DOC.url}
              download={RESUME_DOC.filename}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111827] bg-white border border-neutral-200 hover:border-neutral-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close document viewer"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#111827] hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 bg-neutral-100 relative">
          <iframe
            src={RESUME_DOC.url}
            title={RESUME_DOC.title}
            className="w-full h-full border-0"
          />
        </div>

        {/* Accessibility / Fallback Footer */}
        <div className="px-5 py-3 border-t border-neutral-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B5563]">
          <span>
            {CANDIDATE.fullName} · {CANDIDATE.email} · {CANDIDATE.phone}
          </span>
          <a
            href={RESUME_DOC.url}
            download={RESUME_DOC.filename}
            className="font-medium text-[#1E3F66] hover:underline"
          >
            Having trouble previewing inline? Download PDF directly
          </a>
        </div>
      </div>
    </div>
  );
}
