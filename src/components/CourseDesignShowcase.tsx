import { useState } from 'react';
import { Eye, EyeOff, LayoutGrid, Maximize2, PanelLeft } from 'lucide-react';
import { COURSE_WORK_SAMPLES } from '../data/portfolioData';
import type { CourseWorkSample } from '../data/portfolioData';

interface CourseDesignShowcaseProps {
  onOpenLightbox: (sample: CourseWorkSample) => void;
}

export default function CourseDesignShowcase({ onOpenLightbox }: CourseDesignShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showPins, setShowPins] = useState(true);
  const [selectedAnnotationId, setSelectedAnnotationId] = useState<string>(
    COURSE_WORK_SAMPLES[0].annotations[0].id
  );
  const [viewMode, setViewMode] = useState<'inspector' | 'gallery'>('inspector');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const activeSample = COURSE_WORK_SAMPLES[activeIndex];

  const handleSelectSample = (index: number) => {
    setActiveIndex(index);
    setSelectedAnnotationId(COURSE_WORK_SAMPLES[index].annotations[0].id);
  };

  return (
    <section id="course-design" className="py-16 lg:py-24 border-t border-neutral-200 bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Heading + View Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1E3F66] mb-2">01. Course Page Design</p>
            <h2 className="font-serif text-3xl lg:text-4xl tracking-tight text-[#111827] font-medium mb-3">
              Canvas &amp; DesignPlus Work Samples
            </h2>
            <p className="text-[15px] leading-relaxed text-[#4B5563]">
              Live instructional artifacts from{' '}
              <span className="font-medium text-[#111827]">Course Mapping 101</span>, a self-paced
              faculty workshop built in Canvas LMS with DesignPlus to support 16-week to 8-week course
              conversion. Inspect each page with interactive backward-design, andragogy, and WCAG 2.1 AA
              callouts.
            </p>
          </div>

          {/* Interactive View Switcher */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Showcase display mode"
              className="inline-flex items-center p-1 bg-white border border-neutral-200 rounded-lg"
            >
              <button
                type="button"
                onClick={() => setViewMode('inspector')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'inspector'
                    ? 'bg-[#EEF3F8] text-[#1E3F66]'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                <PanelLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Annotated Inspector</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'gallery'
                    ? 'bg-[#EEF3F8] text-[#1E3F66]'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>All 3 Samples</span>
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'inspector' ? (
          <div>
            {/* Artifact Switcher Tabs + Pin Visibility Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-neutral-200">
              <div
                role="tablist"
                aria-label="Course design artifacts"
                className="flex flex-wrap items-center gap-2"
              >
                {COURSE_WORK_SAMPLES.map((sample, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={sample.id}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`panel-${sample.id}`}
                      id={`tab-${sample.id}`}
                      type="button"
                      onClick={() => handleSelectSample(idx)}
                      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#1E3F66] text-white'
                          : 'bg-white text-[#4B5563] border border-neutral-200 hover:text-[#111827] hover:border-neutral-300'
                      }`}
                    >
                      {sample.index}. {sample.shortTitle}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowPins((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] hover:text-[#111827] py-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {showPins ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Hide Callout Pins</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Show Callout Pins</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onOpenLightbox(activeSample)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3F66] hover:text-[#152E4D] py-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Fullscreen</span>
                </button>
              </div>
            </div>

            {/* Inspector Split: Screenshot Canvas + Design Rationale Breakdown */}
            <div
              id={`panel-${activeSample.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeSample.id}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              {/* Annotated Artifact Viewport */}
              <div className="lg:col-span-7">
                <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-neutral-200 flex items-center justify-between gap-4 text-xs text-[#4B5563] bg-white">
                    <span className="truncate">
                      {activeSample.platform}
                      <span aria-hidden="true" className="mx-2 text-neutral-300">·</span>
                      {activeSample.focusArea}
                    </span>
                    <span className="font-mono tabular-nums text-[11px] shrink-0 text-[#4B5563]">
                      {activeSample.annotations.length} Design Callouts
                    </span>
                  </div>

                  <div className="relative bg-white">
                    {imgErrors[activeSample.id] ? (
                      <div className="aspect-[4/3] flex flex-col items-center justify-center p-8 text-center bg-neutral-100">
                        <p className="font-serif text-lg text-[#111827] mb-1">{activeSample.title}</p>
                        <p className="text-xs text-[#4B5563]">{activeSample.platform}</p>
                      </div>
                    ) : (
                      <img
                        src={activeSample.imagePath}
                        alt={activeSample.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [activeSample.id]: true }))
                        }
                        className="w-full h-auto block select-none"
                      />
                    )}

                    {/* Interactive Numbered Design Pins */}
                    {showPins &&
                      !imgErrors[activeSample.id] &&
                      activeSample.annotations.map((pin) => {
                        const isSelected = pin.id === selectedAnnotationId;
                        return (
                          <button
                            key={pin.id}
                            type="button"
                            onClick={() => setSelectedAnnotationId(pin.id)}
                            aria-label={`Inspect design note ${pin.number}: ${pin.title}`}
                            aria-pressed={isSelected}
                            style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full font-mono tabular-nums text-xs font-semibold flex items-center justify-center transition-transform duration-150 cursor-pointer shadow-md border-2 ${
                              isSelected
                                ? 'bg-[#1E3F66] text-white border-white scale-115 z-20 ring-4 ring-[#1E3F66]/25'
                                : 'bg-white text-[#1E3F66] border-[#1E3F66] hover:scale-110 z-10'
                            }`}
                          >
                            {pin.number}
                          </button>
                        );
                      })}
                  </div>
                </div>

                <p className="mt-3 text-xs text-[#4B5563] leading-relaxed">
                  Select any numbered marker on the Canvas screenshot or click an annotation on the right
                  to inspect the andragogical and accessibility rationale. Institutional contact details
                  in the source screenshot are redacted for privacy.
                </p>
              </div>

              {/* Structured Design Rationale Panel */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs text-[#4B5563] mb-1.5">{activeSample.courseContext}</p>
                  <h3 className="font-serif text-2xl text-[#111827] font-medium leading-snug mb-3">
                    {activeSample.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4B5563] mb-3">{activeSample.summary}</p>
                  <p className="text-sm leading-relaxed text-[#111827]">
                    <span className="font-semibold">Programmatic Impact: </span>
                    {activeSample.outcomesImpact}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-200 space-y-2.5">
                  <p className="text-xs font-semibold text-[#111827] mb-3">
                    Design Decisions &amp; Quality Standards
                  </p>

                  {activeSample.annotations.map((note) => {
                    const isSelected = note.id === selectedAnnotationId;
                    return (
                      <button
                        key={note.id}
                        type="button"
                        onClick={() => {
                          setSelectedAnnotationId(note.id);
                          setShowPins(true);
                        }}
                        className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-[#EEF3F8] border-[#1E3F66]/45'
                            : 'bg-white border-neutral-200 hover:border-neutral-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`font-mono tabular-nums text-xs font-medium w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              isSelected
                                ? 'bg-[#1E3F66] text-white'
                                : 'bg-[#F8FAFC] border border-neutral-300 text-[#111827]'
                            }`}
                          >
                            {note.number}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                              <span className="text-sm font-semibold text-[#111827]">{note.title}</span>
                              <span className="font-mono text-[11px] text-[#1E3F66]">
                                {note.standard}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                              {note.rationale}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Dynamic Bento Grid of All 3 Real Artifacts */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {COURSE_WORK_SAMPLES.map((sample, idx) => {
              const spanClass = idx === 2 ? 'lg:col-span-12' : 'lg:col-span-6';
              return (
                <article
                  key={sample.id}
                  className={`${spanClass} bg-white border border-neutral-200 rounded-2xl overflow-hidden flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(sample)}
                    className="group relative overflow-hidden bg-white border-b border-neutral-200 text-left cursor-pointer"
                    aria-label={`Inspect ${sample.title} full screen`}
                  >
                    <img
                      src={sample.imagePath}
                      alt={sample.imageAlt}
                      referrerPolicy="no-referrer"
                      className={`w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015] ${
                        idx === 2 ? 'max-h-[480px]' : 'h-[340px]'
                      }`}
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111827]/80 text-white text-xs font-medium backdrop-blur-xs">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Zoom</span>
                    </span>
                  </button>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#4B5563] mb-1.5">
                        {sample.index} · {sample.platform} · {sample.focusArea}
                      </p>
                      <h3 className="font-serif text-xl text-[#111827] font-medium mb-2">
                        {sample.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#4B5563]">{sample.summary}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-neutral-200/80">
                      <button
                        type="button"
                        onClick={() => {
                          handleSelectSample(idx);
                          setViewMode('inspector');
                        }}
                        className="text-xs font-semibold text-[#1E3F66] hover:text-[#152E4D] underline underline-offset-4 cursor-pointer"
                      >
                        Inspect {sample.annotations.length} Annotated Callouts
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(sample)}
                        className="text-xs font-medium text-[#4B5563] hover:text-[#111827] cursor-pointer"
                      >
                        Open Fullscreen
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
