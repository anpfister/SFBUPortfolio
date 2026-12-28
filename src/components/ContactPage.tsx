import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { CANDIDATE } from '../data/portfolioData';

interface ContactPageProps {
  onOpenResume: () => void;
  onNavigateHome: () => void;
  onNavigateCaseStudies: () => void;
}

export default function ContactPage({
  onOpenResume,
  onNavigateHome,
  onNavigateCaseStudies,
}: ContactPageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CANDIDATE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact-top" className="py-14 lg:py-20 bg-white flex-1">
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
            04
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3F66] shrink-0">
            Contact
          </span>
          <div className="h-px bg-neutral-200 flex-1" aria-hidden="true" />
          <span className="hidden sm:inline text-xs font-mono text-[#4B5563] shrink-0">
            Remote Collaboration &amp; Resume
          </span>
        </div>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Direct Contact Card (Deep Slate-Navy) */}
          <div className="lg:col-span-7 bg-[#162F4D] text-white rounded-2xl p-8 lg:p-12 flex flex-col justify-between gap-10">
            <div>
              <h1 className="font-serif text-3xl lg:text-4xl tracking-tight text-white font-medium leading-[1.15] mb-5">
                Let’s discuss how I can support your learners, faculty, and online programs.
              </h1>
              <p className="text-[15px] leading-relaxed text-[#CBD5E1] max-w-[54ch]">
                Available for remote instructional design collaboration across higher education and
                adult learning teams. Whether you are launching new online courses, standardizing
                Canvas and DesignPlus templates, or building courses in an AI-enabled environment, I
                would welcome a conversation.
              </p>
            </div>

            <div className="space-y-6">
              {/* Primary Email + Copy */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CANDIDATE.email}?subject=Instructional%20Designer%20Inquiry`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#162F4D] bg-white hover:bg-[#EEF3F8] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{CANDIDATE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-white bg-white/10 border border-white/25 hover:bg-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  aria-label="Copy email address to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-white" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-white/80" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Direct Details */}
              <dl className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-wider text-white/65 mb-1 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Phone</span>
                  </dt>
                  <dd className="text-white font-medium">{CANDIDATE.phone}</dd>
                </div>

                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-wider text-white/65 mb-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Work Preference</span>
                  </dt>
                  <dd className="text-white font-medium">{CANDIDATE.location}</dd>
                </div>

                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-wider text-white/65 mb-1 flex items-center gap-1.5">
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </dt>
                  <dd>
                    <a
                      href={CANDIDATE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white font-medium underline underline-offset-4 hover:text-[#CBD5E1] transition-colors"
                    >
                      {CANDIDATE.linkedinLabel}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Resume & Availability Panel */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-7 lg:p-8 rounded-2xl bg-[#EFF4F9] border border-[#1E3F66]/15 flex-1 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3F66] mb-2">
                  Resume &amp; Credentials
                </p>
                <h2 className="font-serif text-2xl font-medium text-[#111827] mb-2.5">
                  Preview or Download Resume
                </h2>
                <p className="text-sm leading-relaxed text-[#4B5563]">
                  Review my full higher education instructional design resume directly inside this
                  site, or download an up-to-date PDF copy in one click. Professional references are
                  available upon request.
                </p>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-[#1E3F66] hover:bg-[#152E4D] rounded-lg transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Preview Resume</span>
                </button>

                <a
                  href={CANDIDATE.resumePdfDownloadUrl}
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#111827] bg-white border border-neutral-200 hover:border-[#1E3F66]/40 hover:text-[#1E3F66] rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>

            <div className="p-6 lg:p-7 rounded-2xl bg-[#F3F2EE] border border-neutral-200/90 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3F66]">
                Availability &amp; Focus
              </p>
              <p className="text-sm leading-relaxed text-[#4B5563]">
                Available exclusively for <span className="font-semibold text-[#111827]">remote</span>{' '}
                instructional design roles and collaborations. Experienced in partnering with
                faculty, SMEs, and academic leaders across distributed teams.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onNavigateCaseStudies}
                  className="text-xs font-semibold text-[#1E3F66] hover:underline cursor-pointer"
                >
                  Explore Interactive Case Studies →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
