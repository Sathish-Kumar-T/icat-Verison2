import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { StudentWorkItem } from './data/siteData';
import { HomeProgrammeTab } from './data/programDetails';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { TrustStats } from './components/TrustStats/TrustStats';
import { Programmes } from './components/Programmes/Programmes';
import { CareerOutcomes } from './components/CareerOutcomes/CareerOutcomes';
import { AlumniStories } from './components/AlumniStories/AlumniStories';
import { StudentWorks } from './components/StudentWorks/StudentWorks';
import { NewsEvents } from './components/NewsEvents/NewsEvents';
import VideoTestimonials from './components/VideoTestimonials/VideoTestimonials';
import { Campuses } from './components/Campuses/Campuses';
import { GraduationShowcase } from './components/GraduationShowcase/GraduationShowcase';
import { AdmissionsCTA } from './components/AdmissionsCTA/AdmissionsCTA';
import { Footer } from './components/Footer/Footer';
import { WorkLightbox } from './components/Modals/WorkLightbox';
import { ApplyModal } from './components/Modals/ApplyModal';
import { ScrollToTop } from './components/ScrollToTop/ScrollToTop';
import { ProgramDetailPage } from './pages/ProgramPages';

gsap.registerPlugin(ScrollTrigger);

interface ProgramRoute {
  slug: string;
  campusSlug?: string;
  level: string | null;
  degree: string | null;
}

function parseProgramHash(hash: string): ProgramRoute | null {
  if (!hash.startsWith('#/programs/')) return null;
  const [rawPath, rawQuery] = hash.slice('#/programs/'.length).split('?');
  const parts = rawPath.split('/').filter(Boolean);
  if (!parts[0]) return null;
  const params = new URLSearchParams(rawQuery || '');
  return {
    slug: parts[0],
    campusSlug: parts[1] || params.get('campus') || undefined,
    level: params.get('level'),
    degree: params.get('degree'),
  };
}

export function App() {
  const [hash, setHash] = useState<string>(() => window.location.hash);
  const [activeProgrammeTab, setActiveProgrammeTab] = useState<HomeProgrammeTab>('bachelor');
  const [selectedWork, setSelectedWork] = useState<StudentWorkItem | null>(null);
  const [applyOpen, setApplyOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const programRoute = parseProgramHash(hash);

  useEffect(() => {
    const onHashChange = () => {
      const nextHash = window.location.hash;
      setHash(nextHash);
      if (!nextHash.startsWith('#/programs/') && nextHash.startsWith('#') && nextHash.length > 1) {
        window.setTimeout(() => {
          const target = document.getElementById(nextHash.slice(1));
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Lenis smooth scroll + gentle .reveal-up entrance animations (Homepage)
  useEffect(() => {
    if (programRoute) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      // 1. Editorial Section Headings & Eyebrows (.reveal-up)
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.82,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 87%',
            once: true,
          },
        });
      });

      // 2. Homyz Tilt-and-Spring Card Cascades (.homyz-tilt-grid > .homyz-tilt-card)
      gsap.utils.toArray<HTMLElement>('.homyz-tilt-grid').forEach((grid) => {
        const cards = grid.querySelectorAll<HTMLElement>('.homyz-tilt-card');
        if (!cards.length) return;
        gsap.from(cards, {
          y: 44,
          rotation: -3.5,
          scale: 0.94,
          opacity: 0,
          duration: 0.78,
          stagger: 0.09,
          ease: 'back.out(1.35)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 3. Arched Architectural Media Frames (.homyz-arch-frame)
      gsap.utils.toArray<HTMLElement>('.homyz-arch-frame').forEach((arch) => {
        gsap.from(arch, {
          y: 44,
          scale: 0.94,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: arch,
            start: 'top 86%',
            once: true,
          },
        });

        const media = arch.querySelector<HTMLElement>('img, video');
        if (media && window.innerWidth >= 768) {
          gsap.fromTo(
            media,
            { yPercent: -5, scale: 1.08 },
            {
              yPercent: 5,
              scale: 1.08,
              ease: 'none',
              scrollTrigger: {
                trigger: arch,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        }
      });

      // 4. Horizontal Slide-In Accordion & Timeline Rows (.homyz-slide-list > .homyz-slide-row)
      gsap.utils.toArray<HTMLElement>('.homyz-slide-list').forEach((list) => {
        const rows = list.querySelectorAll<HTMLElement>('.homyz-slide-row');
        if (!rows.length) return;
        gsap.from(rows, {
          x: 28,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: list,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 5. Royal-Blue Conversion Banner Scale-Up (.homyz-banner-reveal)
      gsap.utils.toArray<HTMLElement>('.homyz-banner-reveal').forEach((banner) => {
        gsap.from(banner, {
          y: 34,
          scale: 0.95,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: banner,
            start: 'top 88%',
            once: true,
          },
        });
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      cancelAnimationFrame(rafId);
      lenisRef.current = null;
      lenis.destroy();
      ctx.revert();
      window.removeEventListener('load', onLoad);
    };
  }, [Boolean(programRoute)]);

  const handleScrollToTop = () => {
    const heroEl = document.getElementById('hero');
    if (lenisRef.current) {
      lenisRef.current.scrollTo(heroEl ?? 0, { duration: 1.1 });
      return;
    }
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (programRoute) {
    return (
      <>
        <ProgramDetailPage
          slug={programRoute.slug}
          campusSlug={programRoute.campusSlug}
          initialLevel={programRoute.level}
          initialDegree={programRoute.degree}
          onOpenApply={() => setApplyOpen(true)}
        />
        <ApplyModal isOpen={applyOpen} onClose={() => setApplyOpen(false)} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white text-icat-ink">
      <Navbar onOpenApply={() => setApplyOpen(true)} />

      <main>
        <Hero onOpenApply={() => setApplyOpen(true)} />
        <Programmes
          activeTab={activeProgrammeTab}
          onChangeTab={setActiveProgrammeTab}
        />
        <TrustStats />
        <CareerOutcomes />
        <AlumniStories />
        <StudentWorks onSelectWork={setSelectedWork} />
        <NewsEvents theme="light" />
        <VideoTestimonials />
        <Campuses />
        <GraduationShowcase />
        <AdmissionsCTA onOpenApply={() => setApplyOpen(true)} />
      </main>

      <Footer onOpenApply={() => setApplyOpen(true)} />

      <ScrollToTop onScrollToTop={handleScrollToTop} />
      <WorkLightbox work={selectedWork} onClose={() => setSelectedWork(null)} />
      <ApplyModal isOpen={applyOpen} onClose={() => setApplyOpen(false)} />
    </div>
  );
}

export default App;
