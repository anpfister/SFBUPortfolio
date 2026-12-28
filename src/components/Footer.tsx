import { ArrowRight, Download, Mail } from 'lucide-react';
import { CANDIDATE } from '../data/portfolioData';
import type { PageId } from '../data/portfolioData';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenResume: () => void;
}

const FOOTER_NAV: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'about', label: 'About & Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer({ activePage, onNavigate, onOpenResume }: FooterProps) {
  const isContactPage = activePage === 'contact';

  if (isContactPage) {
    return (
      <footer className="border-t border-neutral-200 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#4B5563]">
          <p>{CANDIDATE.fullName} · Instructional Design Portfolio</p>
          <p>Designed with WCAG 2.1 AA contrast, keyboard navigation, and semantic structure.</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t-2 border-[#0F233A] bg-[#162F4D] text-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-12 lg:py-14">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div className="max-w-xl">
            <p className="font-serif text-2xl font-medium text-white mb-2">
              Available for remote instructional design collaboration.
            </p>
            <p className="text-xs leading-relaxed text-[#CBD5E1]">
              {CANDIDATE.fullName} · {CANDIDATE.location} · {CANDIDATE.phone}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${CANDIDATE.email}?subject=Instructional%20Designer%20Inquiry`}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#162F4D] bg-white hover:bg-[#EEF3F8] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{CANDIDATE.email}</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-white bg-white/10 border border-white/25 hover:bg-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Contact Page</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#CBD5E1]">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FOOTER_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`transition-colors cursor-pointer ${
                  activePage === item.id ? 'text-white font-semibold' : 'hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <span aria-hidden="true" className="text-white/30">·</span>
            <button
              type="button"
              onClick={onOpenResume}
              className="hover:text-white cursor-pointer"
            >
              Preview Resume
            </button>
            <a
              href={CANDIDATE.resumePdfDownloadUrl}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </nav>

          <p className="text-[#CBD5E1]/90">
            WCAG 2.1 AA · Semantic HTML · Keyboard Accessible
          </p>
        </div>
      </div>
    </footer>
  );
}
