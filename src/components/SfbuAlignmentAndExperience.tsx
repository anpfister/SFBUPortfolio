import { useState } from 'react';
import { FileText } from 'lucide-react';
import {
  ADJUNCT_TEACHING,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PUBLICATIONS,
  SFBU_ALIGNMENT,
} from '../data/portfolioData';
import type { DocumentTabId } from '../data/portfolioData';

interface SfbuAlignmentAndExperienceProps {
  onOpenDocuments: (tab: DocumentTabId) => void;
}

type CredentialTab = 'experience' | 'education' | 'publications';

export default function SfbuAlignmentAndExperience({
  onOpenDocuments,
}: SfbuAlignmentAndExperienceProps) {
  const [credentialTab, setCredentialTab] = useState<CredentialTab>('experience');

  return (
    <>
      {/* Section 03: Tailored SFBU Alignment */}
      <section id="sfbu-alignment" className="py-16 lg:py-24 border-t border-neutral-200 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1E3F66] mb-2">
                03. San Francisco Bay University Alignment
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl tracking-tight text-[#111827] font-medium mb-3">
                Transferable Experience for SFBU’s Mission
              </h2>
              <p className="text-[15px] leading-relaxed text-[#4B5563]">
                While I have not previously worked with SFBU’s Pro+ model, my decade of higher
                education work in Canvas and DesignPlus template standardization, adult-learning
                course mapping, practical AI workshops, and WCAG 2.1 AA accessibility translates
                directly to supporting SFBU’s faculty and learners.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenDocuments('cover-letter')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1E3F66] bg-[#EEF3F8] hover:bg-[#dfe9f3] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Read Full SFBU Cover Letter</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SFBU_ALIGNMENT.map((item, idx) => (
              <article
                key={item.pillar}
                className="p-6 lg:p-7 rounded-2xl bg-white border border-neutral-200 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="font-mono tabular-nums text-xs text-[#1E3F66] mb-2">
                    0{idx + 1} · Transferable Strength
                  </p>
                  <h3 className="font-serif text-xl font-medium text-[#111827] mb-2">
                    {item.pillar}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed mb-4">{item.sfbuContext}</p>
                </div>

                <div className="pt-4 border-t border-neutral-200/80">
                  <p className="text-xs font-semibold text-[#111827] mb-1">Proven Track Record</p>
                  <p className="text-sm leading-relaxed text-[#4B5563]">{item.evidence}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 04: Career Experience, Teaching, Education & Scholarship */}
      <section id="experience" className="py-16 lg:py-24 border-t border-neutral-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1E3F66] mb-2">
                04. Background &amp; Credentials
              </p>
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
                  { id: 'publications', label: '2026 Scholarship & QM' },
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

          {/* Tab Panel 1: Instructional Design Leadership Experience */}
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

          {/* Tab Panel 2: Education & Adjunct Teaching */}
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

          {/* Tab Panel 3: 2026 Presentations, Publications & Certifications */}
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
                    onClick={() => onOpenDocuments('resume')}
                    className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#1E3F66] hover:bg-[#152E4D] rounded-lg transition-colors cursor-pointer"
                  >
                    Open Full 5-Page Resume (PDF)
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
