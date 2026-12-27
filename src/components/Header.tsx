import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CANDIDATE } from '../data/portfolioData';
import type { DocumentTabId } from '../data/portfolioData';

interface HeaderProps {
  onOpenDocuments: (tab: DocumentTabId) => void;
}

const NAV_LINKS = [
  { label: 'Course Design', href: '#course-design' },
  { label: 'Assessment', href: '#assessment-design' },
  { label: 'SFBU Fit', href: '#sfbu-alignment' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Header({ onOpenDocuments }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#1E3F66] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-tight text-[#111827] whitespace-nowrap shrink-0 hover:text-[#1E3F66] transition-colors duration-150"
          >
            {CANDIDATE.name}
          </a>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 hover:text-[#111827] underline-offset-4 hover:underline decoration-[#1E3F66]/50 transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenDocuments('resume')}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1E3F66] hover:bg-[#152E4D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Resume
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#111827] rounded-lg hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-neutral-200 bg-white px-6 py-4 space-y-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 text-base font-medium text-[#111827] hover:text-[#1E3F66] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-neutral-200 mt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDocuments('resume');
                }}
                className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#1E3F66] hover:bg-[#152E4D] rounded-lg transition-colors cursor-pointer"
              >
                View Resume &amp; Cover Letter
              </button>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
