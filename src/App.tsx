import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ProjectItem } from './data/portfolio';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { ProjectModal } from './components/ProjectModal';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [ready, setReady] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [initialPlate, setInitialPlate] = useState(0);
  const [externalCertId, setExternalCertId] = useState<string | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  const handleSelectProject = useCallback((project: ProjectItem, plate = 0) => {
    setInitialPlate(plate);
    setSelectedProject(project);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleOpenCertificate = useCallback((certId: string) => {
    setExternalCertId(certId);
  }, []);

  const handleClearExternalCert = useCallback(() => {
    setExternalCertId(null);
  }, []);

  // Register subtle GSAP hairline scroll-rule sweeps across sections
  useEffect(() => {
    if (!ready) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal-line').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: '0% 50%' },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [ready]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07080A] text-[#F4F1EA]">
        {/* Lightweight subtle editorial film grain */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Custom magnetic cursor (fine-pointer desktop only) */}
        <CustomCursor />

        {/* Fast editorial intro curtain */}
        <Preloader onComplete={handlePreloaderComplete} />

        {/* Sticky hairline navigation + scroll progress */}
        <Navbar />

        {/* Main Content */}
        <main>
          <Hero ready={ready} />
          <About />
          <Skills />
          <Projects onSelectProject={handleSelectProject} />
          <Achievements onOpenCertificate={handleOpenCertificate} />
          <Education />
          <Certifications
            externalSelectedId={externalCertId}
            onClearExternal={handleClearExternalCert}
          />
        </main>

        <Contact />

        {/* Full-screen Project Case Study Drawer/Modal */}
        <ProjectModal
          project={selectedProject}
          initialPlateIndex={initialPlate}
          onClose={handleCloseProject}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
