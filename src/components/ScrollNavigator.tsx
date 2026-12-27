import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronsUp } from 'lucide-react';

const SECTIONS = [
  { id: 'top', label: 'Overview' },
  { id: 'course-design', label: 'Course Design' },
  { id: 'assessment-design', label: 'Assessment' },
  { id: 'sfbu-alignment', label: 'SFBU Fit' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function ScrollNavigator() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      let current = 0;

      for (let i = 0; i < SECTIONS.length; i++) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            current = i;
          }
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        current = SECTIONS.length - 1;
      }

      setActiveIndex(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (index: number) => {
    const clamped = Math.max(0, Math.min(SECTIONS.length - 1, index));
    const target = document.getElementById(SECTIONS[clamped].id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const canGoUp = activeIndex > 0;
  const canGoDown = activeIndex < SECTIONS.length - 1;

  return (
    <aside
      aria-label="Page section scroll navigation"
      className="fixed right-4 bottom-5 lg:right-6 lg:bottom-8 z-30 flex flex-col items-end gap-2"
    >
      {/* Desktop Section Rail + Up/Down Controls */}
      <div className="bg-white/95 backdrop-blur-sm border border-neutral-200 rounded-xl shadow-sm p-1.5 flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={() => scrollToSection(activeIndex - 1)}
          disabled={!canGoUp}
          aria-label={
            canGoUp
              ? `Scroll up to ${SECTIONS[activeIndex - 1].label}`
              : 'At top of page'
          }
          title={canGoUp ? `Previous: ${SECTIONS[activeIndex - 1].label}` : 'Top of page'}
          className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#111827] hover:bg-[#EEF3F8] hover:text-[#1E3F66] disabled:opacity-35 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Compact Section Jump Links (Desktop) */}
        <div className="hidden lg:flex flex-col items-stretch w-full py-1 border-y border-neutral-200/80 gap-0.5">
          {SECTIONS.map((sec, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(idx)}
                aria-current={isActive ? 'location' : undefined}
                className={`px-2.5 py-1.5 text-[11px] font-medium rounded-md text-left whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1E3F66] text-white'
                    : 'text-[#4B5563] hover:bg-[#F8FAFC] hover:text-[#111827]'
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollToSection(activeIndex + 1)}
          disabled={!canGoDown}
          aria-label={
            canGoDown
              ? `Scroll down to ${SECTIONS[activeIndex + 1].label}`
              : 'At bottom of page'
          }
          title={canGoDown ? `Next: ${SECTIONS[activeIndex + 1].label}` : 'Bottom of page'}
          className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#111827] hover:bg-[#EEF3F8] hover:text-[#1E3F66] disabled:opacity-35 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ArrowDown className="w-4 h-4" aria-hidden="true" />
        </button>

        {activeIndex > 1 && (
          <button
            type="button"
            onClick={() => scrollToSection(0)}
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
