import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';
import { WingedArrow } from '../Icons/WingedArrow';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onOpenApply: () => void;
}

function GoogleGIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export const Hero: React.FC<HeroProps> = ({ onOpenApply }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const copyWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      if (mediaWrapRef.current) {
        gsap.fromTo(
          mediaWrapRef.current,
          { yPercent: 0, scale: 1.06 },
          {
            yPercent: 18,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }

      if (copyWrapRef.current) {
        gsap.to(copyWrapRef.current, {
          y: -46,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="icat-hero-banner sticky top-0 z-0 flex items-end overflow-hidden bg-[#060E21]"
    >
      {/* Full-Bleed Cinematic Showreel with Somerstone Parallax Depth */}
      <div
        ref={mediaWrapRef}
        className="absolute inset-0 z-0 overflow-hidden will-change-transform"
      >
        <video
          className="block w-full h-full object-cover object-center opacity-100 pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/assets/hero/hero-studio.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Cinematic Vignette Scrim */}
      <div className="icat-hero-cinematic-scrim" aria-hidden="true" />

      {/* BurkhardProjekte-Inspired Bottom-Left Architectural Editorial Placement */}
      <div
        ref={copyWrapRef}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 lg:pb-20 pt-44 will-change-transform"
      >
        <div className="max-w-3xl text-left">
          <span className="hero-stagger icat-hero-eyebrow">
            Admissions Open 2027
          </span>

          <h1 className="hero-stagger icat-hero-h1">
            Shaping India&apos;s Next Generation of Creative Professionals.
          </h1>

          {/* Cinema-Style Discipline & Google Rating Meta Strip */}
          <div className="hero-stagger flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm font-medium text-white/90 mb-4">
            <span>Animation</span>
            <span className="text-white/40">|</span>
            <span>VFX</span>
            <span className="text-white/40">|</span>
            <span>Games</span>
            <span className="text-white/40">|</span>
            <span>Design</span>
            <span className="text-white/40">|</span>
            <span className="inline-flex items-center gap-1.5 text-white font-semibold">
              <GoogleGIcon />
              <Star className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
              <span>4.7 Rated on Google</span>
            </span>
          </div>

          <p className="hero-stagger icat-hero-body max-w-2xl">
            Studio-first degrees across Chennai, Bengaluru &amp; Hyderabad — taught by
            practitioners and assessed on portfolio since 2004.
          </p>

          {/* Left-Aligned Action Buttons with Custom Developios Winged Diagonal Arrow */}
          <div className="hero-stagger flex flex-wrap items-center gap-3.5 mt-7">
            <button type="button" onClick={onOpenApply} className="icat-btn">
              <span className="icat-btn-track">
                <span className="icat-btn-label icat-btn-label--main">
                  <span>Apply Now</span>
                  <WingedArrow />
                </span>
                <span className="icat-btn-label icat-btn-label--clone" aria-hidden="true">
                  <span>Apply Now</span>
                  <WingedArrow />
                </span>
              </span>
            </button>

            <a href="#programmes" className="icat-btn icat-btn--light">
              <span className="icat-btn-track">
                <span className="icat-btn-label icat-btn-label--main">
                  <span>Explore Programmes</span>
                  <WingedArrow />
                </span>
                <span className="icat-btn-label icat-btn-label--clone" aria-hidden="true">
                  <span>Explore Programmes</span>
                  <WingedArrow />
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
