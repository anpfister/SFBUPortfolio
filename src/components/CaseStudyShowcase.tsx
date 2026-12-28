import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Maximize2,
  RotateCcw,
} from 'lucide-react';
import {
  ASSESSMENT_PILLARS,
  CASE_STUDIES,
  COURSE_LEARNING_OUTCOMES,
  KNOWLEDGE_CHECK_DEMO,
  THREE_MODULE_COURSE_MAP,
} from '../data/portfolioData';
import type { CaseStudy } from '../data/portfolioData';

interface CaseStudyShowcaseProps {
  activeCaseStudyId: CaseStudy['id'];
  onSelectCaseStudy: (id: CaseStudy['id']) => void;
  onOpenLightbox: (study: CaseStudy) => void;
  onNavigateHome: () => void;
  onNavigateAbout: () => void;
}

type ModuleFilter = 'all' | 'module-1' | 'module-2' | 'module-3';

export default function CaseStudyShowcase({
  activeCaseStudyId,
  onSelectCaseStudy,
  onOpenLightbox,
  onNavigateHome,
  onNavigateAbout,
}: CaseStudyShowcaseProps) {
  const activeStudy = CASE_STUDIES.find((s) => s.id === activeCaseStudyId) ?? CASE_STUDIES[0];

  const [showPins, setShowPins] = useState(true);
  const [selectedAnnotationId, setSelectedAnnotationId] = useState<string>(
    activeStudy.annotations[0].id
  );
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>('all');

  // Interactive Knowledge Check state (Case Study 03)
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  useEffect(() => {
    setSelectedAnnotationId(activeStudy.annotations[0].id);
  }, [activeStudy.id]);

  const filteredModules =
    moduleFilter === 'all'
      ? THREE_MODULE_COURSE_MAP
      : THREE_MODULE_COURSE_MAP.filter((m) => m.id === moduleFilter);

  const currentQuestion = KNOWLEDGE_CHECK_DEMO[questionIdx];
  const currentSelectedId = selectedOptions[currentQuestion.id];
  const currentSelectedOption = currentQuestion.options.find((opt) => opt.id === currentSelectedId);

  const answeredCount = Object.keys(selectedOptions).length;
  const alignedCount = KNOWLEDGE_CHECK_DEMO.filter((q) => {
    const picked = selectedOptions[q.id];
    return q.options.find((o) => o.id === picked)?.isCorrect;
  }).length;

  const handleSelectOption = (questionId: string, optionId: string) => {
    setSelectedOptions((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleResetDemo = () => {
    setSelectedOptions({});
    setQuestionIdx(0);
  };

  const currentStudyIndex = CASE_STUDIES.findIndex((s) => s.id === activeStudy.id);
  const nextStudy = CASE_STUDIES[(currentStudyIndex + 1) % CASE_STUDIES.length];

  return (
    <section id="case-studies" className="py-14 lg:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Quiet Page Breadcrumb */}
        <div className="mb-8">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] hover:text-[#1E3F66] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Section Chapter Header */}
        <div className="flex items-center gap-4 mb-10">
          <span className="font-mono tabular-nums text-xs font-semibold tracking-wider text-white bg-[#1E3F66] px-2.5 py-1 rounded-md shrink-0">
            02
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3F66] shrink-0">
            Case Studies
          </span>
          <div className="h-px bg-neutral-200 flex-1" aria-hidden="true" />
          <span className="hidden sm:inline text-xs font-mono text-[#4B5563] shrink-0">
            Interactive Evidence &amp; Rationale
          </span>
        </div>

        {/* Section Heading + Quick-Jump Case Study Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-neutral-200">
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl lg:text-4xl tracking-tight text-[#111827] font-medium">
              Design Process, Rationale &amp; Evidence
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Case study selector"
            className="flex flex-wrap items-center gap-2 shrink-0"
          >
            {CASE_STUDIES.map((study) => {
              const isSelected = study.id === activeStudy.id;
              return (
                <button
                  key={study.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCaseStudy(study.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E3F66] text-white'
                      : 'bg-[#F8FAFC] text-[#4B5563] border border-neutral-200 hover:text-[#111827] hover:border-neutral-300'
                  }`}
                >
                  {study.index}. {study.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Study Header & Executive Summary (30-Second Scan) */}
        <div className="mb-10">
          <p className="text-xs text-[#4B5563] mb-2">
            <span className="font-mono tabular-nums font-medium text-[#1E3F66]">
              Case Study {activeStudy.index}
            </span>
            <span aria-hidden="true" className="mx-2 text-neutral-300">·</span>
            <span>{activeStudy.sector}</span>
            <span aria-hidden="true" className="mx-2 text-neutral-300">·</span>
            <span>{activeStudy.role}</span>
          </p>

          <h3 className="font-serif text-2xl lg:text-3xl font-medium text-[#111827] leading-snug mb-3">
            {activeStudy.title}
          </h3>

          <p className="text-base leading-relaxed text-[#4B5563] max-w-3xl">
            {activeStudy.executiveSummary}
          </p>
        </div>

        {/* Structured Case Study Overview Grid (Fields 1-5: Need, Audience, Frameworks, Tools) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-neutral-200">
            <p className="text-xs font-semibold text-[#1E3F66] mb-2">The Problem / Learning Need</p>
            <p className="text-sm leading-relaxed text-[#111827]">{activeStudy.problemNeed}</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-neutral-200">
            <p className="text-xs font-semibold text-[#1E3F66] mb-2">
              Target Audience &amp; Constraints
            </p>
            <p className="text-sm leading-relaxed text-[#111827]">{activeStudy.targetAudience}</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-neutral-200">
            <p className="text-xs font-semibold text-[#1E3F66] mb-3">
              Frameworks &amp; Strategies Applied
            </p>
            <ul className="space-y-2 text-sm text-[#111827] leading-relaxed">
              {activeStudy.frameworks.map((fw) => (
                <li key={fw} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="text-[#1E3F66] font-mono text-xs mt-1">
                    /
                  </span>
                  <span>{fw}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-neutral-200">
            <p className="text-xs font-semibold text-[#1E3F66] mb-3">Tools &amp; Technologies</p>
            <ul className="space-y-2 text-sm text-[#111827] leading-relaxed">
              {activeStudy.tools.map((tool) => (
                <li key={tool} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="text-[#1E3F66] font-mono text-xs mt-1">
                    /
                  </span>
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Field 6: Design Process & Rationale Walkthrough */}
        <div className="mb-12 pb-12 border-b border-neutral-200">
          <p className="text-xs font-semibold text-[#1E3F66] mb-4">Design Process &amp; Rationale</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeStudy.processSteps.map((ps) => (
              <div key={ps.step} className="space-y-2">
                <p className="font-mono tabular-nums text-xs font-medium text-[#1E3F66]">
                  Step {ps.step}
                </p>
                <h4 className="font-serif text-lg font-medium text-[#111827] leading-snug">
                  {ps.heading}
                </h4>
                <p className="text-sm leading-relaxed text-[#4B5563]">{ps.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Field 7: Deliverables & Interactive Evidence */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#1E3F66] mb-1">
                Deliverables &amp; Interactive Evidence
              </p>
              <p className="text-sm text-[#4B5563] max-w-2xl">{activeStudy.deliverablesSummary}</p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => setShowPins((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] hover:text-[#111827] py-1.5 whitespace-nowrap shrink-0 cursor-pointer"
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
                onClick={() => onOpenLightbox(activeStudy)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3F66] hover:text-[#152E4D] py-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Fullscreen</span>
              </button>
            </div>
          </div>

          {/* Annotated Artifact Viewport + Clickable Rationale Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-200 flex items-center justify-between gap-4 text-xs text-[#4B5563] bg-[#F8FAFC]">
                  <span className="truncate">{activeStudy.imageCaption}</span>
                  <span className="font-mono tabular-nums text-[11px] shrink-0">
                    {activeStudy.annotations.length} Callouts
                  </span>
                </div>

                <div className="relative bg-white">
                  {imgErrors[activeStudy.id] ? (
                    <div className="aspect-[4/3] flex flex-col items-center justify-center p-8 text-center bg-neutral-100">
                      <p className="font-serif text-lg text-[#111827] mb-1">{activeStudy.title}</p>
                      <p className="text-xs text-[#4B5563]">{activeStudy.deliverableType}</p>
                    </div>
                  ) : (
                    <img
                      src={activeStudy.imagePath}
                      alt={activeStudy.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [activeStudy.id]: true }))
                      }
                      className="w-full h-auto block select-none"
                    />
                  )}

                  {showPins &&
                    !imgErrors[activeStudy.id] &&
                    activeStudy.annotations.map((pin) => {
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
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              {activeStudy.annotations.map((note) => {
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
                        : 'bg-[#F8FAFC] border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`font-mono tabular-nums text-xs font-medium w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected
                            ? 'bg-[#1E3F66] text-white'
                            : 'bg-white border border-neutral-300 text-[#111827]'
                        }`}
                      >
                        {note.number}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                          <span className="text-sm font-semibold text-[#111827]">{note.title}</span>
                          <span className="font-mono text-[11px] text-[#1E3F66]">
                            {note.principle}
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

          {/* Supplemental Interactive Evidence for Case Study 02: Three-Module Alignment Blueprint */}
          {activeStudy.id === 'course-map-architecture' && (
            <div className="mt-10 bg-white border border-neutral-200 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-neutral-200 bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-serif text-lg font-medium text-[#111827]">
                    Interactive Three-Module Alignment Blueprint
                  </h4>
                  <p className="text-xs text-[#4B5563] mt-0.5">
                    2 Course Learning Outcomes · 9 Module Learning Objectives · Filter by module to
                    inspect alignment
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Filter course blueprint by module"
                  className="flex flex-wrap items-center gap-1 p-1 bg-white border border-neutral-200 rounded-lg shrink-0"
                >
                  {(
                    [
                      { id: 'all', label: 'All Modules' },
                      { id: 'module-1', label: 'Module 1' },
                      { id: 'module-2', label: 'Module 2' },
                      { id: 'module-3', label: 'Module 3' },
                    ] as { id: ModuleFilter; label: string }[]
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setModuleFilter(item.id)}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        moduleFilter === item.id
                          ? 'bg-[#EEF3F8] text-[#1E3F66]'
                          : 'text-[#4B5563] hover:text-[#111827]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {COURSE_LEARNING_OUTCOMES.map((clo) => (
                    <div
                      key={clo.code}
                      className="p-4 rounded-xl bg-[#F8FAFC] border border-neutral-200"
                    >
                      <p className="font-mono text-xs font-medium text-[#1E3F66] mb-1">
                        {clo.code}
                      </p>
                      <p className="text-sm text-[#111827] leading-relaxed">{clo.statement}</p>
                    </div>
                  ))}
                </div>

                <div className="overflow-x-auto -mx-6 px-6 lg:mx-0 lg:px-0">
                  <table className="w-full text-left border-collapse min-w-[820px]">
                    <thead>
                      <tr className="border-b border-neutral-200 text-xs font-semibold text-[#4B5563]">
                        <th scope="col" className="py-3 pr-4 w-44">Module</th>
                        <th scope="col" className="py-3 px-4 w-72">
                          Module Learning Objectives (MLOs)
                        </th>
                        <th scope="col" className="py-3 px-4 w-60">Assessments &amp; Mastery Gates</th>
                        <th scope="col" className="py-3 px-4">Instructional Materials</th>
                        <th scope="col" className="py-3 pl-4 w-56">Learning Activities</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 text-xs">
                      {filteredModules.map((mod) => (
                        <tr key={mod.id} className="align-top hover:bg-[#F8FAFC]/80 transition-colors">
                          <td className="py-5 pr-4">
                            <p className="font-mono tabular-nums text-xs font-medium text-[#1E3F66]">
                              {mod.moduleLabel}
                            </p>
                            <p className="font-serif text-base font-medium text-[#111827] mt-0.5 leading-snug">
                              {mod.moduleTitle}
                            </p>
                            <p className="font-mono text-[11px] text-[#4B5563] mt-2">
                              {mod.focusLabel}
                            </p>
                          </td>
                          <td className="py-5 px-4">
                            <ul className="space-y-2.5">
                              {mod.mlos.map((mlo) => (
                                <li
                                  key={`${mod.id}-${mlo.code}`}
                                  className="leading-relaxed text-[#111827]"
                                >
                                  <span className="font-mono tabular-nums text-[11px] font-medium text-[#1E3F66] mr-1.5">
                                    {mlo.code}
                                  </span>
                                  <span>{mlo.text}</span>
                                  <span className="text-[#4B5563] ml-1">({mlo.clo})</span>
                                </li>
                              ))}
                            </ul>
                          </td>
                          <td className="py-5 px-4">
                            <ul className="space-y-2 text-[#111827] leading-relaxed">
                              {mod.assessments.map((a) => (
                                <li key={a}>{a}</li>
                              ))}
                            </ul>
                          </td>
                          <td className="py-5 px-4">
                            <ul className="space-y-1.5 text-[#4B5563] leading-relaxed">
                              {mod.materials.map((mat) => (
                                <li key={mat}>{mat}</li>
                              ))}
                            </ul>
                          </td>
                          <td className="py-5 pl-4">
                            <ul className="space-y-2 text-[#4B5563] leading-relaxed">
                              {mod.activities.map((act) => (
                                <li key={act}>{act}</li>
                              ))}
                            </ul>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Supplemental Interactive Evidence for Case Study 03: Assessment Flow + Live Knowledge Check */}
          {activeStudy.id === 'assessment-design' && (
            <div className="mt-10 space-y-8">
              {/* 4-Stage Assessment Progression */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {ASSESSMENT_PILLARS.map((pillar) => (
                  <div
                    key={pillar.step}
                    className="bg-[#F8FAFC] border border-neutral-200 rounded-xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-3">
                        <span className="font-mono tabular-nums text-xs font-medium text-[#1E3F66]">
                          {pillar.step}
                        </span>
                        <span className="font-mono text-[11px] text-[#4B5563]">
                          {pillar.principle}
                        </span>
                      </div>
                      <h4 className="font-serif text-lg font-medium text-[#111827] mb-1">
                        {pillar.stage}
                      </h4>
                      <p className="text-xs font-semibold text-[#4B5563] mb-2.5">
                        {pillar.artifact}
                      </p>
                      <p className="text-xs leading-relaxed text-[#4B5563]">{pillar.purpose}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Formative Knowledge Check */}
              <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-neutral-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h4 className="font-serif text-lg font-medium text-[#111827]">
                      Live Interactive Assessment Sample: Knowledge Check
                    </h4>
                    <p className="text-xs text-[#4B5563] mt-0.5">
                      0 Points · Unlimited Attempts · Immediate elaborated coaching feedback
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-[#4B5563]">
                    <span className="font-mono tabular-nums">
                      {answeredCount} of {KNOWLEDGE_CHECK_DEMO.length} explored
                    </span>
                    {answeredCount > 0 && (
                      <button
                        type="button"
                        onClick={handleResetDemo}
                        className="inline-flex items-center gap-1 text-[#1E3F66] font-medium hover:underline cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Reset Check</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-4 space-y-4">
                    <p className="text-xs leading-relaxed text-[#4B5563]">
                      Built directly from the embedded Quick Checks and applied course examples in
                      Course Mapping 101. Select any answer to experience how distractor feedback
                      coaches adult learners toward alignment.
                    </p>

                    <div className="space-y-2">
                      {KNOWLEDGE_CHECK_DEMO.map((q, idx) => {
                        const pickedId = selectedOptions[q.id];
                        const pickedOpt = q.options.find((o) => o.id === pickedId);
                        const isCurrent = idx === questionIdx;
                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => setQuestionIdx(idx)}
                            className={`w-full text-left px-3.5 py-3 rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                              isCurrent
                                ? 'bg-[#EEF3F8] border-[#1E3F66]/45 text-[#111827]'
                                : 'bg-[#F8FAFC] border-neutral-200 text-[#4B5563] hover:border-neutral-300'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-[#111827]">
                                Question 0{idx + 1} · {q.bloomLevel}
                              </p>
                              <p className="font-mono text-[11px] text-[#4B5563] truncate mt-0.5">
                                {q.mloRef}
                              </p>
                            </div>
                            <span className="text-[11px] font-medium shrink-0">
                              {!pickedOpt
                                ? 'Unanswered'
                                : pickedOpt.isCorrect
                                  ? 'Aligned'
                                  : 'Reviewing'}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {answeredCount === KNOWLEDGE_CHECK_DEMO.length && (
                      <div className="p-4 rounded-xl bg-[#EEF3F8] border border-[#1E3F66]/30 text-xs leading-relaxed text-[#111827]">
                        <p className="font-semibold mb-1">
                          Formative Summary: {alignedCount} of {KNOWLEDGE_CHECK_DEMO.length} aligned
                        </p>
                        <p className="text-[#4B5563]">
                          In Canvas, learners may retry practice checks freely before completing the
                          20-question Final Assessment (85% badge threshold).
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-8 bg-[#F8FAFC] border border-neutral-200 rounded-xl p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B5563] pb-4 mb-5 border-b border-neutral-200">
                      <span className="font-mono tabular-nums font-medium text-[#1E3F66]">
                        Question 0{questionIdx + 1} of 0{KNOWLEDGE_CHECK_DEMO.length} ·{' '}
                        {currentQuestion.mloRef}
                      </span>
                      <span>{currentQuestion.sourceLabel}</span>
                    </div>

                    <div className="mb-5 p-4 rounded-lg bg-white border border-neutral-200">
                      <p className="text-xs font-semibold text-[#4B5563] mb-1">Context</p>
                      <p className="text-sm leading-relaxed text-[#111827]">
                        {currentQuestion.scenario}
                      </p>
                    </div>

                    <p className="text-base font-semibold text-[#111827] leading-snug mb-4">
                      {currentQuestion.prompt}
                    </p>

                    <fieldset className="space-y-2.5">
                      <legend className="sr-only">{currentQuestion.prompt}</legend>
                      {currentQuestion.options.map((opt) => {
                        const isPicked = currentSelectedId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleSelectOption(currentQuestion.id, opt.id)}
                            aria-pressed={isPicked}
                            className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 flex items-start gap-3 cursor-pointer ${
                              isPicked
                                ? opt.isCorrect
                                  ? 'bg-[#EEF3F8] border-[#1E3F66] text-[#111827]'
                                  : 'bg-amber-50/90 border-amber-700/40 text-[#111827]'
                                : 'bg-white border-neutral-200 hover:border-neutral-300 text-[#111827]'
                            }`}
                          >
                            <span
                              className={`font-mono text-xs font-semibold uppercase w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                                isPicked
                                  ? opt.isCorrect
                                    ? 'bg-[#1E3F66] text-white'
                                    : 'bg-[#92400E] text-white'
                                  : 'bg-[#F8FAFC] border border-neutral-300 text-[#4B5563]'
                              }`}
                            >
                              {opt.id}
                            </span>
                            <span className="text-sm leading-relaxed">{opt.label}</span>
                          </button>
                        );
                      })}
                    </fieldset>

                    {currentSelectedOption && (
                      <div
                        aria-live="polite"
                        className={`mt-5 p-4 rounded-xl border text-sm leading-relaxed ${
                          currentSelectedOption.isCorrect
                            ? 'bg-[#EEF3F8] border-[#1E3F66]/40 text-[#111827]'
                            : 'bg-amber-50/80 border-amber-700/35 text-[#111827]'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-semibold text-xs mb-1.5">
                          {currentSelectedOption.isCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-[#1E3F66]" aria-hidden="true" />
                              <span className="text-[#1E3F66]">Aligned Rationale</span>
                            </>
                          ) : (
                            <>
                              <HelpCircle className="w-4 h-4 text-[#92400E]" aria-hidden="true" />
                              <span className="text-[#92400E]">Formative Coaching Feedback</span>
                            </>
                          )}
                        </div>
                        <p className="text-sm text-[#111827]">{currentSelectedOption.feedback}</p>
                        <p className="mt-2.5 text-xs font-mono text-[#4B5563]">
                          {currentQuestion.reviewTip}
                        </p>
                      </div>
                    )}

                    <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setQuestionIdx((i) => Math.max(0, i - 1))}
                        disabled={questionIdx === 0}
                        className="px-3.5 py-2 text-xs font-medium rounded-lg border border-neutral-200 bg-white text-[#111827] hover:border-neutral-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Previous Item
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setQuestionIdx((i) =>
                            i < KNOWLEDGE_CHECK_DEMO.length - 1 ? i + 1 : 0
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#1E3F66] text-white hover:bg-[#152E4D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>
                          {questionIdx < KNOWLEDGE_CHECK_DEMO.length - 1
                            ? 'Next Question'
                            : 'Return to Question 1'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Field 8: Evaluation & Outcomes + Next Case Study Action */}
        <div className="pt-10 border-t border-neutral-200">
          <p className="text-xs font-semibold text-[#1E3F66] mb-4">Evaluation &amp; Outcomes</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {activeStudy.evaluationOutcomes.map((ev) => (
              <div
                key={ev.metricOrMethod}
                className="p-5 rounded-xl bg-[#F8FAFC] border border-neutral-200"
              >
                <p className="text-sm font-semibold text-[#111827] mb-1.5">{ev.metricOrMethod}</p>
                <p className="text-xs leading-relaxed text-[#4B5563]">{ev.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-neutral-200">
            <button
              type="button"
              onClick={onNavigateAbout}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] hover:text-[#1E3F66] transition-colors cursor-pointer"
            >
              <span>Next Page: About &amp; Experience</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectCaseStudy(nextStudy.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1E3F66] bg-[#EEF3F8] hover:bg-[#dfe9f3] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                Next Case Study: {nextStudy.index}. {nextStudy.shortTitle}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
