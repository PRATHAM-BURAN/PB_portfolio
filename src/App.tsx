import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ResumeModal } from './components/modals/ResumeModal';
import { AboutSection } from './components/sections/AboutSection';
import { CertificatesSection } from './components/sections/CertificatesSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { NotFoundView } from './components/sections/NotFoundView';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { CustomCursor } from './components/ui/CustomCursor';
import { Preloader } from './components/ui/Preloader';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isHomeRoute = pathname === '/' || pathname === '/index.html';

  useEffect(() => {
    if (reducedMotion || !isHomeRoute) return;
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion, isHomeRoute]);

  return (
    <div className="min-h-screen bg-beige-warm text-charcoal">
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      {isHomeRoute ? (
        <main id="main-content">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <CertificatesSection />
          <ContactSection />
        </main>
      ) : (
        <NotFoundView />
      )}

      <Footer />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
