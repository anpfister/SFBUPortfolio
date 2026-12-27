import { useState } from 'react';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { CANDIDATE } from '../data/portfolioData';
import type { DocumentTabId } from '../data/portfolioData';

interface FooterProps {
  onOpenDocuments: (tab: DocumentTabId) => void;
}

export default function Footer({ onOpenDocuments }: FooterProps) {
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
    <footer id="contact" className="border-t border-neutral-200 bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-12 border-b border-neutral-200">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#1E3F66] mb-2">Contact &amp; Application Packet</p>
            <h2 className="font-serif text-3xl lg:text-4xl tracking-tight text-[#111827] font-medium mb-4">
              Let’s discuss how I can support San Francisco Bay University’s learners and faculty.
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] max-w-xl">
              Available for remote instructional design collaboration with SFBU’s faculty and
              academic teams.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CANDIDATE.email}?subject=SFBU%20Instructional%20Designer%20Interview`}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1E3F66] hover:bg-[#152E4D] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{CANDIDATE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#111827] bg-white border border-neutral-200 hover:border-neutral-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#1E3F66]" aria-hidden="true" />
                    <span className="text-[#1E3F66]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#4B5563]" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#4B5563]">
              <span>{CANDIDATE.phone}</span>
              <span aria-hidden="true">·</span>
              <a
                href={CANDIDATE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1E3F66] underline underline-offset-4"
              >
                {CANDIDATE.linkedinLabel}
              </a>
              <span aria-hidden="true">·</span>
              <span>{CANDIDATE.location}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
              <button
                type="button"
                onClick={() => onOpenDocuments('resume')}
                className="text-xs font-semibold text-[#1E3F66] hover:underline cursor-pointer"
              >
                Preview Resume
              </button>
              <button
                type="button"
                onClick={() => onOpenDocuments('cover-letter')}
                className="text-xs font-semibold text-[#1E3F66] hover:underline cursor-pointer"
              >
                Preview Cover Letter
              </button>
              <a
                href={CANDIDATE.resumePdf}
                download="An_Pfister_Resume_SFBU_Instructional_Design.pdf"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#4B5563] hover:text-[#111827]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Copyright & Accessibility Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#4B5563]">
          <p>{CANDIDATE.fullName} · Instructional Design Portfolio</p>
          <p>Designed with WCAG 2.1 AA contrast, keyboard navigation, and semantic structure.</p>
        </div>
      </div>
    </footer>
  );
}
