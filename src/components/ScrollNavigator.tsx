import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronsUp } from 'lucide-react';
import type { PageId } from '../data/portfolioData';

interface ScrollNavigatorProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const PAGES: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function ScrollNavigator({ activePage, onNavigate }: ScrollNavigatorProps) {
  const [scrollState, setScrollState] = useState({
    atTop: true,
    atBottom: false,
    showTopJump: false,
  });

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollState({
        atTop: y <= 24,
        atBottom: maxScroll <= 24 || y >= maxScroll - 24,
        showTopJump: y > 320,
      });
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [activePage]);

  const scrollByStep = (direction: -1 | 1) => {
    const step = Math.round(window.innerHeight * 0.72);
    window.scrollBy({ top: direction * step, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Page navigation and scroll controls"
      className="fixed right-4 bottom-5 lg:right-6 lg:bottom-8 z-30 flex flex-col items-end gap-2"
    >
      <div className="bg-white/95 backdrop-blur-sm border border-neutral-200 rounded-xl shadow-sm p-1.5 flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={() => scrollByStep(-1)}
          disabled={scrollState.atTop}
          aria-label="Scroll up"
          title="Scroll up"
          className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#111827] hover:bg-[#EEF3F8] hover:text-[#1E3F66] disabled:opacity-35 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Compact 4-Page Switcher (Desktop) */}
        <div className="hidden lg:flex flex-col items-stretch w-full py-1 border-y border-neutral-200/80 gap-0.5">
          {PAGES.map((page) => {
            const isActive = page.id === activePage;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => onNavigate(page.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-2.5 py-1.5 text-[11px] font-medium rounded-md text-left whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1E3F66] text-white'
                    : 'text-[#4B5563] hover:bg-[#F8FAFC] hover:text-[#111827]'
                }`}
              >
                {page.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollByStep(1)}
          disabled={scrollState.atBottom}
          aria-label="Scroll down"
          title="Scroll down"
          className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#111827] hover:bg-[#EEF3F8] hover:text-[#1E3F66] disabled:opacity-35 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ArrowDown className="w-4 h-4" aria-hidden="true" />
        </button>

        {scrollState.showTopJump && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top of page"
            title="Back to top"
            className="w-full pt-1 border-t border-neutral-200/80 h-9 inline-flex items-center justify-center rounded-lg text-[#4B5563] hover:bg-[#EEF3F8] hover:text-[#1E3F66] transition-colors cursor-pointer"
          >
            <ChevronsUp className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </aside>
  );
}
