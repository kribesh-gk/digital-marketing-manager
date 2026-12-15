import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { type CaseStudy } from './data/portfolioData';

export default function App() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState<string | undefined>(undefined);

  const scrollToContact = (subject?: string) => {
    if (subject) {
      setPrefilledSubject(subject);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <Navbar onContactClick={() => scrollToContact()} />

      <main>
        <HeroSection onContactClick={() => scrollToContact()} />
        <ProjectShowcase onSelectCaseStudy={(study) => setActiveCaseStudy(study)} />
        <CapabilitiesSection />
        <ExperienceTimeline />
        <ContactSection prefilledSubject={prefilledSubject} />
      </main>

      <Footer />

      <CaseStudyModal
        study={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onInquire={(subject) => scrollToContact(subject)}
      />
    </div>
  );
}
