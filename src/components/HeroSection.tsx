import { ArrowDownRight, Maximize2 } from 'lucide-react';
import { CANDIDATE, COURSE_WORK_SAMPLES, IMPACT_METRICS } from '../data/portfolioData';
import type { CourseWorkSample, DocumentTabId } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenDocuments: (tab: DocumentTabId) => void;
  onOpenLightbox: (sample: CourseWorkSample) => void;
}

export default function HeroSection({ onOpenDocuments, onOpenLightbox }: HeroSectionProps) {
  const featuredSample = COURSE_WORK_SAMPLES[2]; // Module 1 Overview

  return (
    <section id="top" className="pt-12 pb-16 lg:pt-20 lg:pb-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#1E3F66] tracking-wide mb-5">
                {CANDIDATE.title} · {CANDIDATE.credentials} · Prepared for {CANDIDATE.targetInstitution}
              </p>

              <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-[#111827] font-medium mb-6">
                Intentional course architecture and aligned assessment at scale.
              </h1>

              <p className="text-[16px] leading-[1.65] text-[#4B5563] max-w-[58ch] mb-8">
                Over a decade leading higher education course design, Canvas and DesignPlus template
                standardization, Quality Matters review management, WCAG 2.1 AA accessibility workflows,
                and institution-wide generative AI training. Grounded in andragogy and backward design
                to support adult learners and partner closely with faculty.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href="#course-design"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1E3F66] hover:bg-[#152E4D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Inspect Work Samples</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onOpenDocuments('cover-letter')}
                className="inline-flex items-center py-2.5 text-sm font-medium text-[#111827] hover:text-[#1E3F66] underline underline-offset-4 decoration-neutral-300 hover:decoration-[#1E3F66] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Read SFBU Cover Letter
              </button>
            </div>
          </div>

          {/* Right Column: Featured Real Canvas/DesignPlus Work Sample */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="group relative flex-1 flex flex-col bg-white border border-neutral-200 rounded-2xl overflow-hidden transition-colors duration-150 hover:border-neutral-300">
              <div className="px-4 py-3 border-b border-neutral-200 flex items-center justify-between gap-4 bg-[#F8FAFC]">
                <div className="text-xs text-[#4B5563] truncate">
                  <span className="font-medium text-[#111827]">Featured Artifact</span>
                  <span aria-hidden="true" className="mx-2 text-neutral-300">·</span>
                  <span>Course Mapping 101: Module 1 Overview</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(featuredSample)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3F66] hover:text-[#152E4D] whitespace-nowrap shrink-0 cursor-pointer"
                  aria-label="Inspect Module 1 Overview full screen"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Full View</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenLightbox(featuredSample)}
                className="relative flex-1 overflow-hidden bg-neutral-100 text-left cursor-pointer focus-visible:outline-offset-[-3px]"
                aria-label="Open Module 1 Overview Canvas screenshot in fullscreen viewer"
              >
                <img
                  src={featuredSample.imagePath}
                  alt={featuredSample.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full max-h-[430px] lg:max-h-none object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/25 to-transparent flex items-end p-4">
                  <p className="text-xs text-white/95 font-medium">
                    Canvas LMS · DesignPlus Tabs · Measurable CLO-MLO Alignment · Knowles’ Andragogical Pacing
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip Below Hero Split */}
        <div className="mt-14 lg:mt-20 pt-10 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <p className="font-mono tabular-nums text-3xl lg:text-4xl font-medium tracking-tight text-[#111827]">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-[#111827]">{metric.label}</p>
              <p className="text-xs leading-relaxed text-[#4B5563]">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
