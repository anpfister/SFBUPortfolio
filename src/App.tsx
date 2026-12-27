import { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import WorkIndexSection from './components/WorkIndexSection';
import CaseStudyShowcase from './components/CaseStudyShowcase';
import AboutAndExperienceSection from './components/AboutAndExperienceSection';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';
import DocumentModal from './components/DocumentModal';
import ScrollNavigator from './components/ScrollNavigator';
import { CASE_STUDIES } from './data/portfolioData';
import type { CaseStudy } from './data/portfolioData';

export default function App() {
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<CaseStudy['id']>('course-page-design');
  const [lightboxStudy, setLightboxStudy] = useState<CaseStudy | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Support direct hash links to individual case studies (e.g. #course-page-design)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      const matched = CASE_STUDIES.find((s) => s.id === hash);
      if (matched) {
        setActiveCaseStudyId(matched.id);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleJumpToCaseStudy = (id: CaseStudy['id']) => {
    setActiveCaseStudyId(id);
    window.history.replaceState(null, '', `#${id}`);
    document.getElementById('case-studies')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectCaseStudy = (id: CaseStudy['id']) => {
    setActiveCaseStudyId(id);
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <div className={isResumeOpen ? 'print:hidden flex flex-col flex-1' : 'flex flex-col flex-1'}>
        <Header onOpenResume={() => setIsResumeOpen(true)} />

        <main id="main-content" className="flex-1">
          <HeroSection
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenLightbox={(study) => setLightboxStudy(study)}
          />

          <WorkIndexSection
            activeCaseStudyId={activeCaseStudyId}
            onJumpToCaseStudy={handleJumpToCaseStudy}
            onOpenLightbox={(study) => setLightboxStudy(study)}
          />

          <CaseStudyShowcase
            activeCaseStudyId={activeCaseStudyId}
            onSelectCaseStudy={handleSelectCaseStudy}
            onOpenLightbox={(study) => setLightboxStudy(study)}
          />

          <AboutAndExperienceSection onOpenResume={() => setIsResumeOpen(true)} />
        </main>

        <Footer onOpenResume={() => setIsResumeOpen(true)} />

        <ScrollNavigator />
      </div>

      <LightboxModal
        study={lightboxStudy}
        onClose={() => setLightboxStudy(null)}
        onSelectStudy={(study) => setLightboxStudy(study)}
      />

      <DocumentModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
