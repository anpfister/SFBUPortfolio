import { useState } from 'react';
import { ArrowLeft, ArrowRight, FileText } from 'lucide-react';
import {
  ADJUNCT_TEACHING,
  CERTIFICATIONS,
  CORE_CAPABILITIES,
  EDUCATION,
  EXPERIENCE,
  PHILOSOPHY_PILLARS,
  PUBLICATIONS,
} from '../data/portfolioData';

interface AboutAndExperienceSectionProps {
  onOpenResume: () => void;
  onNavigateHome: () => void;
  onNavigateContact: () => void;
}

type CredentialTab = 'experience' | 'education' | 'publications';

export default function AboutAndExperienceSection({
  onOpenResume,
  onNavigateHome,
  onNavigateContact,
}: AboutAndExperienceSectionProps) {
  const [credentialTab, setCredentialTab] = useState<CredentialTab>('experience');

  return (
    <>
      {/* Section 03A: About & Design Philosophy */}
      <section id="about" className="py-14 lg:py-20 bg-[#F3F2EE]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          {/* Quiet Page Breadcrumb + In-Page Jump Links */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] hover:text-[#1E3F66] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </button>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#4B5563]">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="hover:text-[#1E3F66] underline underline-offset-4 decoration-neutral-300 hover:decoration-[#1E3F66] cursor-pointer"
              >
                Jump to Core Capabilities
              </button>
              <span aria-hidden="true" className="text-neutral-400">·</span>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="hover:text-[#1E3F66] underline underline-offset-4 decoration-neutral-300 hover:decoration-[#1E3F66] cursor-pointer"
              >
                Jump to Experience &amp; Scholarship
              </button>
            </div>
          </div>

          {/* Section Chapter Header */}
          <div className="flex items-center gap-4 mb-10">
            <span className="font-mono tabular-nums text-xs font-semibold tracking-wider text-white bg-[#1E3F66] px-2.5 py-1 rounded-md shrink-0">
              03
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3F66] shrink-0">
              About &amp; Experience
            </span>
            <div className="h-px bg-neutral-300 flex-1" aria-hidden="true" />
            <span className="hidden sm:inline text-xs font-mono text-[#4B5563] shrink-0">
              Philosophy, Capabilities &amp; Credentials
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 mb-14 border-b border-neutral-300/80">
            <div className="lg:col-span-5">
              <h1 className="font-serif text-3xl lg:text-4xl tracking-tight text-[#111827] font-medium mb-4">
                How I Approach Learning Problems
              </h1>
              <p className="text-[15px] leading-relaxed text-[#4B5563]">
                My background combines an M.Ed. in Educational Technology (Adult Learning &amp;
                Training), a Juris Doctor, and active college teaching since 2019. That perspective
                shapes how I translate complex subject matter into structured, accessible learning
                systems that respect both faculty expertise and adult learners’ time.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="p-5 rounded-xl bg-white border border-neutral-200/90 shadow-xs space-y-2"
                >
                  <p className="font-mono tabular-nums text-xs font-medium text-[#1E3F66]">
                    {pillar.index}
                  </p>
                  <h3 className="font-serif text-lg font-medium text-[#111827] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#4B5563]">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Capabilities: Building Courses in an AI-Enabled Environment */}
          <div id="capabilities" className="scroll-mt-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#1E3F66] mb-1.5">
                  Core Capabilities
                </p>
                <h3 className="font-serif text-2xl lg:text-3xl tracking-tight text-[#111827] font-medium mb-2">
                  Building Courses in an AI-Enabled Environment
                </h3>
                <p className="text-sm leading-relaxed text-[#4B5563]">
                  With over a decade of instructional design experience across Canvas and DesignPlus
                  standardization, adult-learning course mapping, practical generative AI workflows,
                  and WCAG 2.1 AA accessibility, I partner with academic teams to build scalable,
                  learner-centered online and hybrid programs.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1E3F66] bg-[#EEF3F8] hover:bg-[#dfe9f3] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>View Full Resume</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CORE_CAPABILITIES.map((item, idx) => (
                <article
                  key={item.pillar}
                  className="p-6 rounded-2xl bg-white border border-neutral-200 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="font-mono tabular-nums text-xs text-[#1E3F66] mb-1.5">
                      0{idx + 1} · Core Capability
                    </p>
                    <h4 className="font-serif text-xl font-medium text-[#111827] mb-2">
                      {item.pillar}
                    </h4>
                    <p className="text-sm text-[#4B5563] leading-relaxed">{item.focusArea}</p>
                  </div>

                  <div className="pt-4 border-t border-neutral-200/80">
                    <p className="text-xs font-semibold text-[#111827] mb-1">Proven Track Record</p>
                    <p className="text-sm leading-relaxed text-[#4B5563]">{item.evidence}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 03B: Experience, Education & Scholarship */}
      <section
        id="experience"
        className="scroll-mt-16 py-16 lg:py-24 border-t-2 border-[#1E3F66]/20 bg-white"
      >
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          {/* Section Chapter Header */}
          <div className="flex items-center gap-4 mb-10">
            <span className="font-mono tabular-nums text-xs font-semibold tracking-wider text-[#1E3F66] bg-[#EEF3F8] border border-[#1E3F66]/20 px-2.5 py-1 rounded-md shrink-0">
              03B
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3F66] shrink-0">
              Experience &amp; Credentials
            </span>
            <div className="h-px bg-neutral-200 flex-1" aria-hidden="true" />
            <span className="hidden sm:inline text-xs font-mono text-[#4B5563] shrink-0">
              Leadership, Teaching &amp; 2026 Scholarship
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl lg:text-4xl tracking-tight text-[#111827] font-medium">
                Higher Education Leadership &amp; Scholarship
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Professional background sections"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F8FAFC] border border-neutral-200 rounded-lg self-start lg:self-auto"
            >
              {(
                [
                  { id: 'experience', label: 'ID Experience' },
                  { id: 'education', label: 'Education & Teaching' },
                  { id: 'publications', label: '2026 Scholarship & Credentials' },
                ] as { id: CredentialTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={credentialTab === tab.id}
                  onClick={() => setCredentialTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    credentialTab === tab.id
                      ? 'bg-[#1E3F66] text-white'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {credentialTab === 'experience' && (
            <div className="space-y-6">
              {EXPERIENCE.map((item) => (
                <article
                  key={`${item.role}-${item.period}`}
                  className="bg-[#F8FAFC] border border-neutral-200 rounded-2xl p-6 lg:p-8"
                >
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-5 mb-5 border-b border-neutral-200">
                    <div>
                      <h3 className="font-serif text-xl lg:text-2xl font-medium text-[#111827]">
                        {item.role}
                      </h3>
                      <p className="text-sm text-[#4B5563] mt-1">
                        <span className="font-medium text-[#111827]">{item.organization}</span>
                        <span aria-hidden="true" className="mx-2 text-neutral-300">·</span>
                        <span>{item.location}</span>
                      </p>
                    </div>
                    <p className="font-mono tabular-nums text-xs text-[#1E3F66] font-medium shrink-0">
                      {item.period}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {item.highlights.map((hl) => (
                      <div key={hl.lead}>
                        <p className="text-sm font-semibold text-[#111827] mb-1">{hl.lead}</p>
                        <p className="text-sm leading-relaxed text-[#4B5563]">{hl.detail}</p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {credentialTab === 'education' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 bg-[#F8FAFC] border border-neutral-200 rounded-2xl p-6 lg:p-8">
                <h3 className="font-serif text-xl font-medium text-[#111827] pb-4 mb-5 border-b border-neutral-200">
                  Academic Degrees &amp; Graduate Certificates
                </h3>
                <div className="divide-y divide-neutral-200">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#111827]">{edu.degree}</p>
                        <p className="text-xs text-[#4B5563] mt-0.5">
                          {edu.institution}
                          <span aria-hidden="true" className="mx-2 text-neutral-300">·</span>
                          <span>{edu.emphasis}</span>
                        </p>
                      </div>
                      <span className="font-mono tabular-nums text-xs text-[#1E3F66] shrink-0">
                        {edu.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#F8FAFC] border border-neutral-200 rounded-2xl p-6 lg:p-8">
                <h3 className="font-serif text-xl font-medium text-[#111827] pb-4 mb-5 border-b border-neutral-200">
                  Adjunct Faculty Teaching
                </h3>
                <p className="text-xs leading-relaxed text-[#4B5563] mb-5">
                  Active teaching across undergraduate writing, educational technology, and graduate
                  online instruction keeps my design decisions grounded in faculty and adult learner
                  realities.
                </p>
                <div className="divide-y divide-neutral-200">
                  {ADJUNCT_TEACHING.map((teach) => (
                    <div
                      key={`${teach.institution}-${teach.role}`}
                      className="py-4 first:pt-0 last:pb-0"
                    >
                      <p className="text-sm font-semibold text-[#111827]">{teach.institution}</p>
                      <p className="text-xs text-[#4B5563] mt-0.5 leading-relaxed">{teach.role}</p>
                      <p className="font-mono tabular-nums text-[11px] text-[#1E3F66] mt-1">
                        {teach.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {credentialTab === 'publications' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 bg-[#F8FAFC] border border-neutral-200 rounded-2xl p-6 lg:p-8">
                <h3 className="font-serif text-xl font-medium text-[#111827] pb-4 mb-5 border-b border-neutral-200">
                  Selected Presentations &amp; Publications (2026)
                </h3>
                <ol className="divide-y divide-neutral-200">
                  {PUBLICATIONS.map((pub, idx) => (
                    <li key={pub.citation} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                      <span className="font-mono tabular-nums text-xs text-[#1E3F66] pt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <div>
                        <p className="text-sm text-[#111827] leading-relaxed">{pub.citation}</p>
                        <p className="text-xs text-[#4B5563] mt-1">{pub.venue}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="lg:col-span-5 bg-[#F8FAFC] border border-neutral-200 rounded-2xl p-6 lg:p-8 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#111827] pb-4 mb-5 border-b border-neutral-200">
                    Certifications &amp; Specialized Training
                  </h3>
                  <ul className="space-y-3.5 text-sm text-[#111827] leading-relaxed">
                    {CERTIFICATIONS.map((cert) => (
                      <li
                        key={cert}
                        className="pb-3.5 border-b border-neutral-200/70 last:border-0 last:pb-0"
                      >
                        {cert}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-neutral-200">
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#1E3F66] hover:bg-[#152E4D] rounded-lg transition-colors cursor-pointer"
                  >
                    Preview &amp; Download Resume (PDF)
                  </button>
                </div>
              </div>
            </div>
          )}
          <div className="mt-12 pt-8 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] hover:text-[#1E3F66] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return to Home</span>
            </button>

            <button
              type="button"
              onClick={onNavigateContact}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1E3F66] bg-[#EEF3F8] hover:bg-[#dfe9f3] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Next Page: Contact &amp; Resume</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
