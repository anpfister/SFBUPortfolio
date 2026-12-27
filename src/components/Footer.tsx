import { useState } from 'react';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { CANDIDATE } from '../data/portfolioData';

interface FooterProps {
  onOpenResume: () => void;
}

export default function Footer({ onOpenResume }: FooterProps) {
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
    <footer
      id="contact"
      className="scroll-mt-16 border-t-2 border-[#0F233A] bg-[#162F4D] text-white"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-20 lg:py-24">
        {/* Section Chapter Header */}
        <div className="flex items-center gap-4 mb-10">
          <span className="font-mono tabular-nums text-xs font-semibold tracking-wider text-[#162F4D] bg-white px-2.5 py-1 rounded-md shrink-0">
            05
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/95 shrink-0">
            Contact
          </span>
          <div className="h-px bg-white/20 flex-1" aria-hidden="true" />
          <span className="hidden sm:inline text-xs font-mono text-white/75 shrink-0">
            Remote Collaboration &amp; Resume
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-12 border-b border-white/15">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl lg:text-4xl tracking-tight text-white font-medium mb-4">
              Let’s discuss how I can support your learners, faculty, and online programs.
            </h2>
            <p className="text-sm leading-relaxed text-[#CBD5E1] max-w-xl">
              Available for remote instructional design collaboration across higher education and
              adult learning teams. Professional references available upon request alongside my
              resume.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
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
                    <span className="text-white">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-white/80" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#CBD5E1]">
              <span>{CANDIDATE.phone}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <a
                href={CANDIDATE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4"
              >
                {CANDIDATE.linkedinLabel}
              </a>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>{CANDIDATE.location}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="text-xs font-semibold text-white hover:underline cursor-pointer"
              >
                Preview Resume
              </button>
              <a
                href={CANDIDATE.resumePdfDownloadUrl}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#CBD5E1] hover:text-white"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Copyright & Accessibility Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#CBD5E1]">
          <p>{CANDIDATE.fullName} · Instructional Design Portfolio</p>
          <p>Designed with WCAG 2.1 AA contrast, keyboard navigation, and semantic structure.</p>
        </div>
      </div>
    </footer>
  );
}
