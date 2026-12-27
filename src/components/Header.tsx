import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CANDIDATE } from '../data/portfolioData';

interface HeaderProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'case-studies', label: 'Case Studies', href: '#case-studies' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Header({ onOpenResume }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let current = '';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && scrollPosition >= el.offsetTop) {
          current = link.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

          {/* Zone 2: 5 clean single-line navigation links with active section indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium h-full"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`whitespace-nowrap shrink-0 h-full inline-flex items-center border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'border-[#1E3F66] text-[#1E3F66] font-semibold'
                      : 'border-transparent text-[#4B5563] hover:text-[#111827] hover:border-neutral-300'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenResume}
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
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2.5 px-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EEF3F8] text-[#1E3F66] font-semibold'
                      : 'text-[#111827] hover:text-[#1E3F66]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3 border-t border-neutral-200 mt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#1E3F66] hover:bg-[#152E4D] rounded-lg transition-colors cursor-pointer"
              >
                View Resume
              </button>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
