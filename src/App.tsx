import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CourseDesignShowcase from './components/CourseDesignShowcase';
import AssessmentDesignSection from './components/AssessmentDesignSection';
import SfbuAlignmentAndExperience from './components/SfbuAlignmentAndExperience';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';
import DocumentModal from './components/DocumentModal';
import ScrollNavigator from './components/ScrollNavigator';
import type { CourseWorkSample, DocumentTabId } from './data/portfolioData';

export default function App() {
  const [lightboxSample, setLightboxSample] = useState<CourseWorkSample | null>(null);
  const [documentTab, setDocumentTab] = useState<DocumentTabId | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <Header onOpenDocuments={(tab) => setDocumentTab(tab)} />

      <main id="main-content" className="flex-1">
        <HeroSection
          onOpenDocuments={(tab) => setDocumentTab(tab)}
          onOpenLightbox={(sample) => setLightboxSample(sample)}
        />

        <CourseDesignShowcase onOpenLightbox={(sample) => setLightboxSample(sample)} />

        <AssessmentDesignSection />

        <SfbuAlignmentAndExperience onOpenDocuments={(tab) => setDocumentTab(tab)} />
      </main>

      <Footer onOpenDocuments={(tab) => setDocumentTab(tab)} />

      <ScrollNavigator />

      <LightboxModal
        sample={lightboxSample}
        onClose={() => setLightboxSample(null)}
        onSelectSample={(sample) => setLightboxSample(sample)}
      />

      <DocumentModal
        openTab={documentTab}
        onChangeTab={(tab) => setDocumentTab(tab)}
        onClose={() => setDocumentTab(null)}
      />
    </div>
  );
}
