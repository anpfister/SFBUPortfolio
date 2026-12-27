import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { CANDIDATE } from '../data/portfolioData';
import type { DocumentTabId } from '../data/portfolioData';

interface DocumentModalProps {
  openTab: DocumentTabId | null;
  onChangeTab: (tab: DocumentTabId) => void;
  onClose: () => void;
}

const DOC_CONFIG: Record<
  DocumentTabId,
  { label: string; title: string; url: string; filename: string }
> = {
  resume: {
    label: 'Resume (5 Pages)',
    title: 'An Pfister Resume PDF',
    url: CANDIDATE.resumePdf,
    filename: 'An_Pfister_Resume_SFBU_Instructional_Design.pdf',
  },
  'cover-letter': {
    label: 'SFBU Cover Letter',
    title: 'An Pfister Cover Letter for SFBU PDF',
    url: CANDIDATE.coverLetterPdf,
    filename: 'An_Pfister_Cover_Letter_SFBU_Instructional_Designer.pdf',
  },
};

export default function DocumentModal({ openTab, onChangeTab, onClose }: DocumentModalProps) {
  useEffect(() => {
    if (!openTab) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [openTab, onClose]);

  if (!openTab) return null;

  const activeDoc = DOC_CONFIG[openTab];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Document viewer: ${activeDoc.title}`}
      className="fixed inset-0 z-50 bg-[#111827]/80 backdrop-blur-xs flex items-center justify-center p-4 lg:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-neutral-200 rounded-2xl w-full max-w-[1040px] h-[88vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-neutral-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Portfolio documents"
            className="flex flex-wrap items-center gap-2"
          >
            {(Object.keys(DOC_CONFIG) as DocumentTabId[]).map((tabKey) => {
              const isSelected = openTab === tabKey;
              return (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeTab(tabKey)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E3F66] text-white'
                      : 'bg-white border border-neutral-200 text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  {DOC_CONFIG[tabKey].label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={activeDoc.url}
              download={activeDoc.filename}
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
            key={activeDoc.url}
            src={activeDoc.url}
            title={activeDoc.title}
            className="w-full h-full border-0"
          />
        </div>

        {/* Accessibility / Fallback Footer */}
        <div className="px-5 py-3 border-t border-neutral-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B5563]">
          <span>
            {CANDIDATE.fullName} · {CANDIDATE.email} · {CANDIDATE.phone}
          </span>
          <a
            href={activeDoc.url}
            download={activeDoc.filename}
            className="font-medium text-[#1E3F66] hover:underline"
          >
            Having trouble previewing inline? Download PDF directly
          </a>
        </div>
      </div>
    </div>
  );
}
