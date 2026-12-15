import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { StudentWorkItem } from './data/siteData';
import { HomeProgrammeTab } from './data/programDetails';
import { LogoPreloader } from './components/LogoPreloader/LogoPreloader';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { Programmes } from './components/Programmes/Programmes';
import { TrustStats } from './components/TrustStats/TrustStats';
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
import { FloatingActionFab } from './components/FloatingActionFab/FloatingActionFab';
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

  // Lightweight, buttery-smooth Lenis scroll + Straight Vertical Delay Reveals
  useEffect(() => {
    if (programRoute) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.11,
      wheelMultiplier: 0.95,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1. Straight vertical section heading reveal
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.58,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 2. Straight vertical delay reveal for multi-card grids (no angled tilt)
      gsap.utils.toArray<HTMLElement>('.homyz-tilt-grid').forEach((grid) => {
        const cards = grid.querySelectorAll<HTMLElement>('.homyz-tilt-card');
        if (!cards.length) return;
        gsap.from(cards, {
          y: 24,
          opacity: 0,
          duration: 0.55,
          stagger: 0.075,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 87%',
            once: true,
          },
        });
      });

      // 3. Straight vertical reveal for campus & media panels
      gsap.utils.toArray<HTMLElement>('.homyz-arch-frame').forEach((frame) => {
        gsap.from(frame, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: frame,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 4. Straight delay reveal for sequential rows & quote cards
      gsap.utils.toArray<HTMLElement>('.homyz-slide-list').forEach((list) => {
        const rows = list.querySelectorAll<HTMLElement>('.homyz-slide-row');
        if (!rows.length) return;
        gsap.from(rows, {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: list,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 5. Straight vertical reveal for conversion banners
      gsap.utils.toArray<HTMLElement>('.homyz-banner-reveal').forEach((banner) => {
        gsap.from(banner, {
          y: 24,
          opacity: 0,
          duration: 0.62,
          ease: 'power2.out',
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
      gsap.ticker.remove(onTick);
      lenisRef.current = null;
      lenis.destroy();
      ctx.revert();
      window.removeEventListener('load', onLoad);
    };
  }, [Boolean(programRoute)]);

  const handleScrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 0.9 });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (programRoute) {
    return (
      <>
        <LogoPreloader />
        <ProgramDetailPage
          slug={programRoute.slug}
          campusSlug={programRoute.campusSlug}
          initialLevel={programRoute.level}
          initialDegree={programRoute.degree}
          onOpenApply={() => setApplyOpen(true)}
        />
        <FloatingActionFab
          onOpenApply={() => setApplyOpen(true)}
          onScrollToTop={handleScrollToTop}
        />
        <ApplyModal isOpen={applyOpen} onClose={() => setApplyOpen(false)} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white text-icat-ink">
      <LogoPreloader />
      <Navbar onOpenApply={() => setApplyOpen(true)} />

      <main className="relative">
        {/* Sticky Bottom-Layer Cinematic Hero (Somerstone Parallax Curtain Base) */}
        <Hero onOpenApply={() => setApplyOpen(true)} />

        {/* Rising Foreground Content Layer that glides smoothly over the Hero */}
        <div className="relative z-10 bg-white shadow-[0_-24px_60px_rgba(6,14,33,0.35)]">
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
        </div>
      </main>

      <Footer onOpenApply={() => setApplyOpen(true)} />

      <FloatingActionFab
        onOpenApply={() => setApplyOpen(true)}
        onScrollToTop={handleScrollToTop}
      />
      <WorkLightbox work={selectedWork} onClose={() => setSelectedWork(null)} />
      <ApplyModal isOpen={applyOpen} onClose={() => setApplyOpen(false)} />
    </div>
  );
}

export default App;
