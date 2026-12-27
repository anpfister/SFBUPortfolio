import { useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import {
  ASSESSMENT_PILLARS,
  COURSE_LEARNING_OUTCOMES,
  KNOWLEDGE_CHECK_DEMO,
  THREE_MODULE_COURSE_MAP,
} from '../data/portfolioData';

type ModuleFilter = 'all' | 'module-1' | 'module-2' | 'module-3';

export default function AssessmentDesignSection() {
  const [activeTab, setActiveTab] = useState<'course-map' | 'demo'>('course-map');
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>('all');

  // Interactive Knowledge Check state
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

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

  return (
    <section id="assessment-design" className="py-16 lg:py-24 border-t border-neutral-200 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#1E3F66] mb-2">
            02. Course Mapping &amp; Assessment Design
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl tracking-tight text-[#111827] font-medium mb-3">
            Backward-Design Course Map &amp; Assessment Architecture
          </h2>
          <p className="text-[15px] leading-relaxed text-[#4B5563]">
            Every assessment begins with measurable outcomes and aligned cognitive demand. In{' '}
            <span className="font-medium text-[#111827]">Course Mapping 101</span>, a diagnostic
            Pre-Course Survey, embedded Quick Checks, ungraded module Knowledge Checks, and an
            85%-threshold Final Assessment guide adult learners toward a verifiable digital badge.
          </p>
        </div>

        {/* 4-Stage Assessment Architecture Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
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
                  <span className="font-mono text-[11px] text-[#4B5563]">{pillar.principle}</span>
                </div>
                <h3 className="font-serif text-lg font-medium text-[#111827] mb-1">
                  {pillar.stage}
                </h3>
                <p className="text-xs font-semibold text-[#4B5563] mb-2.5">{pillar.artifact}</p>
                <p className="text-xs leading-relaxed text-[#4B5563]">{pillar.purpose}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Assessment Showcase Container */}
        <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
          {/* Sub-Tab Bar */}
          <div className="px-6 py-4 border-b border-neutral-200 bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Course mapping and assessment demonstrations"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'course-map'}
                onClick={() => setActiveTab('course-map')}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'course-map'
                    ? 'bg-[#1E3F66] text-white'
                    : 'bg-white text-[#4B5563] border border-neutral-200 hover:text-[#111827]'
                }`}
              >
                3-Module Course Map
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'demo'}
                onClick={() => setActiveTab('demo')}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'demo'
                    ? 'bg-[#1E3F66] text-white'
                    : 'bg-white text-[#4B5563] border border-neutral-200 hover:text-[#111827]'
                }`}
              >
                Interactive Knowledge Check
              </button>
            </div>

            {activeTab === 'course-map' ? (
              <div
                role="group"
                aria-label="Filter course map by module"
                className="flex flex-wrap items-center gap-1 p-1 bg-white border border-neutral-200 rounded-lg"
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
            ) : (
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
            )}
          </div>

          {/* Tab 1: Complete 3-Module Course Map (From Uploaded Course Map PDF) */}
          {activeTab === 'course-map' ? (
            <div className="p-6 lg:p-8">
              {/* Course Learning Outcomes Banner */}
              <div className="mb-8 pb-6 border-b border-neutral-200">
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#111827]">
                      Course Mapping 101: Complete Three-Module Alignment Blueprint
                    </h3>
                    <p className="text-xs text-[#4B5563] mt-1">
                      Author &amp; SME: An Pfister · Orientation Gate: Welcome! Start Here (Course
                      Overview, Template, Taxonomies, Course Map Coach Bot, Pre-Course Survey)
                    </p>
                  </div>
                  <span className="font-mono tabular-nums text-xs text-[#1E3F66] shrink-0">
                    2 CLOs · 9 MLOs · 3 Modules
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </div>

              {/* Three-Module Course Map Table */}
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
                              <li key={`${mod.id}-${mlo.code}`} className="leading-relaxed text-[#111827]">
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

              <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#4B5563] max-w-2xl leading-relaxed">
                  Every reading, reflection, practice check, and Final Assessment item traces back to
                  Course Learning Outcomes 1 and 2, giving faculty a live model of the backward design
                  process they are learning.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('demo')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3F66] hover:text-[#152E4D] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Try Interactive Knowledge Check</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            /* Tab 2: Live Interactive Formative Knowledge Check from Actual Course Content */
            <div className="p-6 lg:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Question Navigation & Philosophy */}
                <div className="lg:col-span-4 space-y-5">
                  <div>
                    <p className="text-xs text-[#4B5563] mb-1">
                      Formative Sample · 0 Points · Unlimited Attempts
                    </p>
                    <h3 className="font-serif text-xl font-medium text-[#111827] mb-2">
                      Course Mapping 101 Knowledge Check
                    </h3>
                    <p className="text-xs leading-relaxed text-[#4B5563]">
                      Built directly from the embedded Quick Checks and real-world course examples in
                      Course Mapping 101. Each option gives immediate coaching feedback and points
                      adult learners to the matching reading tab.
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-neutral-200">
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
                        Formative Summary: {alignedCount} of {KNOWLEDGE_CHECK_DEMO.length} aligned on
                        current selection
                      </p>
                      <p className="text-[#4B5563]">
                        In Canvas, learners can retry practice checks at any time before taking the
                        20-question Final Assessment (85% threshold for the Parchment digital badge).
                      </p>
                    </div>
                  )}
                </div>

                {/* Right Column: Active Question Card */}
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

                  {/* Immediate Elaborated Feedback Panel */}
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

                  {/* Footer Next / Prev Controls */}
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
          )}
        </div>
      </div>
    </section>
  );
}
