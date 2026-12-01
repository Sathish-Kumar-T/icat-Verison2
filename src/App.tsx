import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { DisciplineKey, StudentWorkItem } from './data/siteData';
import * as NavbarModule from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { TrustStats } from './components/TrustStats/TrustStats';
import { Programmes } from './components/Programmes/Programmes';
import { CareerOutcomes } from './components/CareerOutcomes/CareerOutcomes';
import { AlumniStories } from './components/AlumniStories/AlumniStories';
import { StudentWorks } from './components/StudentWorks/StudentWorks';
import { Campuses } from './components/Campuses/Campuses';
import { AdmissionsCTA } from './components/AdmissionsCTA/AdmissionsCTA';
import { Footer } from './components/Footer/Footer';
import { WorkLightbox } from './components/Modals/WorkLightbox';
import { ApplyModal } from './components/Modals/ApplyModal';

gsap.registerPlugin(ScrollTrigger);

// Automatically supports both named (export const Navbar) and default (export default Navbar) exports
const navbarExports = NavbarModule as unknown as {
  Navbar?: React.ComponentType<{ onOpenApply?: () => void }>;
  default?: React.ComponentType<{ onOpenApply?: () => void }>;
};
const Navbar = navbarExports.Navbar ?? navbarExports.default;

export function App() {
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineKey>('all');
  const [selectedWork, setSelectedWork] = useState<StudentWorkItem | null>(null);
  const [applyOpen, setApplyOpen] = useState(false);

  // Global Lenis smooth scroll + gentle .reveal-up entrance animations
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true
          }
        });
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ctx.revert();
      window.removeEventListener('load', onLoad);
    };
  }, []);

  const handleJumpToDiscipline = (cat: DisciplineKey) => {
    setActiveDiscipline(cat);
    const el = document.getElementById('programmes');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-icat-ink">
      {Navbar && <Navbar onOpenApply={() => setApplyOpen(true)} />}

      <main>
        <Hero onOpenApply={() => setApplyOpen(true)} />
        <TrustStats />
        <Programmes
          activeDiscipline={activeDiscipline}
          onChangeDiscipline={setActiveDiscipline}
        />
        <CareerOutcomes />
        <AlumniStories />
        <StudentWorks onSelectWork={setSelectedWork} />
        <Campuses />
        <AdmissionsCTA onOpenApply={() => setApplyOpen(true)} />
      </main>

      <Footer
        onJumpToDiscipline={handleJumpToDiscipline}
        onOpenApply={() => setApplyOpen(true)}
      />

      <WorkLightbox work={selectedWork} onClose={() => setSelectedWork(null)} />
      <ApplyModal isOpen={applyOpen} onClose={() => setApplyOpen(false)} />
    </div>
  );
}

export default App;
