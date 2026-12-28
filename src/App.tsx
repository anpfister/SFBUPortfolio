import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import WorkIndexSection from './components/WorkIndexSection';
import CaseStudyShowcase from './components/CaseStudyShowcase';
import AboutAndExperienceSection from './components/AboutAndExperienceSection';
import ContactPage from './components/ContactPage';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';
import DocumentModal from './components/DocumentModal';
import ScrollNavigator from './components/ScrollNavigator';
import { CASE_STUDIES } from './data/portfolioData';
import type { CaseStudy, PageId } from './data/portfolioData';

function parseHashRoute(hash: string): { page: PageId; studyId?: CaseStudy['id'] } {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean || clean === 'home' || clean === 'top' || clean === 'work') {
    return { page: 'home' };
  }
  if (clean === 'about' || clean === 'experience') {
    return { page: 'about' };
  }
  if (clean === 'contact') {
    return { page: 'contact' };
  }
  if (clean === 'case-studies') {
    return { page: 'case-studies' };
  }
  const studySlug = clean.startsWith('case-studies/')
    ? clean.slice('case-studies/'.length)
    : clean;
  const matchedStudy = CASE_STUDIES.find((s) => s.id === studySlug);
  if (matchedStudy) {
    return { page: 'case-studies', studyId: matchedStudy.id };
  }
  return { page: 'home' };
}

export default function App() {
  const initialRoute = parseHashRoute(window.location.hash);
  const [activePage, setActivePage] = useState<PageId>(initialRoute.page);
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<CaseStudy['id']>(
    initialRoute.studyId ?? 'course-page-design'
  );
  const [lightboxStudy, setLightboxStudy] = useState<CaseStudy | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Sync browser Back/Forward and external hash links
  useEffect(() => {
    const syncFromHash = () => {
      const route = parseHashRoute(window.location.hash);
      setActivePage(route.page);
      if (route.studyId) {
        setActiveCaseStudyId(route.studyId);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenCaseStudy = useCallback((id: CaseStudy['id']) => {
    setActiveCaseStudyId(id);
    setActivePage('case-studies');
    const nextHash = `#case-studies/${id}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectCaseStudy = useCallback((id: CaseStudy['id']) => {
    setActiveCaseStudyId(id);
    const nextHash = `#case-studies/${id}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <main id="main-content" className="flex-1 flex flex-col">
        {activePage === 'home' && (
          <>
            <HeroSection
              onOpenResume={() => setIsResumeOpen(true)}
              onOpenLightbox={(study) => setLightboxStudy(study)}
            />
            <WorkIndexSection
              activeCaseStudyId={activeCaseStudyId}
              onJumpToCaseStudy={handleOpenCaseStudy}
              onOpenLightbox={(study) => setLightboxStudy(study)}
              onViewAllCaseStudies={() => handleNavigate('case-studies')}
            />
          </>
        )}

        {activePage === 'case-studies' && (
          <CaseStudyShowcase
            activeCaseStudyId={activeCaseStudyId}
            onSelectCaseStudy={handleSelectCaseStudy}
            onOpenLightbox={(study) => setLightboxStudy(study)}
            onNavigateHome={() => handleNavigate('home')}
            onNavigateAbout={() => handleNavigate('about')}
          />
        )}

        {activePage === 'about' && (
          <AboutAndExperienceSection
            onOpenResume={() => setIsResumeOpen(true)}
            onNavigateHome={() => handleNavigate('home')}
            onNavigateContact={() => handleNavigate('contact')}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage
            onOpenResume={() => setIsResumeOpen(true)}
            onNavigateHome={() => handleNavigate('home')}
            onNavigateCaseStudies={() => handleNavigate('case-studies')}
          />
        )}
      </main>

      <Footer
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <ScrollNavigator activePage={activePage} onNavigate={handleNavigate} />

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
