import { ArrowRight, Maximize2 } from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';
import type { CaseStudy } from '../data/portfolioData';

interface WorkIndexSectionProps {
  activeCaseStudyId: CaseStudy['id'];
  onJumpToCaseStudy: (id: CaseStudy['id']) => void;
  onOpenLightbox: (study: CaseStudy) => void;
}

export default function WorkIndexSection({
  activeCaseStudyId,
  onJumpToCaseStudy,
  onOpenLightbox,
}: WorkIndexSectionProps) {
  return (
    <section
      id="work"
      className="scroll-mt-16 py-20 lg:py-28 border-t-2 border-[#1E3F66]/20 bg-[#EFF4F9]"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Chapter Header */}
        <div className="flex items-center gap-4 mb-10">
          <span className="font-mono tabular-nums text-xs font-semibold tracking-wider text-white bg-[#1E3F66] px-2.5 py-1 rounded-md shrink-0">
            01
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3F66] shrink-0">
            Work
          </span>
          <div className="h-px bg-[#1E3F66]/20 flex-1" aria-hidden="true" />
          <span className="hidden sm:inline text-xs font-mono text-[#4B5563] shrink-0">
            3 Selected Projects
          </span>
        </div>

        <div className="max-w-2xl mb-10">
          <h2 className="font-serif text-3xl lg:text-4xl tracking-tight text-[#111827] font-medium mb-3">
            Featured Instructional Design Projects
          </h2>
          <p className="text-[15px] leading-relaxed text-[#4B5563]">
            Three end-to-end artifacts from{' '}
            <span className="font-medium text-[#111827]">Course Mapping 101</span> covering course
            page architecture, backward-design mapping, and andragogical assessment. Select any
            project to jump straight into its structured case study and interactive evidence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study) => {
            const isSelected = study.id === activeCaseStudyId;
            return (
              <article
                key={study.id}
                className={`bg-white border rounded-2xl overflow-hidden flex flex-col shadow-xs transition-colors duration-150 ${
                  isSelected ? 'border-[#1E3F66]/65' : 'border-[#1E3F66]/15 hover:border-[#1E3F66]/35'
                }`}
              >
                {/* Scannable High-Res Thumbnail */}
                <div className="relative bg-neutral-100 border-b border-neutral-200 overflow-hidden group">
                  <button
                    type="button"
                    onClick={() => onJumpToCaseStudy(study.id)}
                    className="block w-full text-left cursor-pointer"
                    aria-label={`Jump to Case Study ${study.index}: ${study.title}`}
                  >
                    <img
                      src={study.imagePath}
                      alt={study.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-56 object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenLightbox(study)}
                    aria-label={`Preview ${study.shortTitle} fullscreen`}
                    className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#111827]/80 text-white text-[11px] font-medium backdrop-blur-xs hover:bg-[#111827] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3" aria-hidden="true" />
                    <span>Zoom</span>
                  </button>
                </div>

                {/* Card Body: Clean Unboxed Metadata + Plain-Language Summary */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs text-[#4B5563] mb-2">
                      <span className="font-mono tabular-nums font-medium text-[#1E3F66]">
                        {study.index}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-neutral-300">·</span>
                      <span>{study.deliverableType}</span>
                    </p>

                    <h3 className="font-serif text-xl font-medium text-[#111827] leading-snug mb-2.5">
                      {study.shortTitle}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#4B5563] mb-4">
                      {study.executiveSummary}
                    </p>

                    <p className="text-xs text-[#4B5563] leading-relaxed">
                      {study.methodologySummary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-200/80 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onJumpToCaseStudy(study.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3F66] hover:text-[#152E4D] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Read Case Study {study.index}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-[11px] font-mono text-[#4B5563] truncate">
                      {study.annotations.length} callouts
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
