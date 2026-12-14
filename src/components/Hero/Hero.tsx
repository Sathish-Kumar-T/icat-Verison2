import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import './Hero.css';

interface HeroProps {
  onOpenApply: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenApply }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="icat-hero-section relative min-h-[92vh] lg:min-h-[96vh] flex items-end justify-center overflow-hidden bg-icat-midnight pb-14 sm:pb-20"
    >
      {/* Full-Bleed Studio Showreel Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          className="block w-full h-full object-cover object-center pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/assets/hero/hero-studio.mp4" type="video/mp4" />
        </video>
        <div className="icat-hero-scrim" aria-hidden="true" />
      </div>

      {/* Bottom Center-Aligned Editorial Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <div className="hero-stagger mb-4">
          <span className="icat-hero-rect-eyebrow">ADMISSIONS OPEN</span>
        </div>

        <h1 className="hero-stagger icat-hero-h1 mx-auto max-w-3xl mb-4">
          Where design, animation and game careers begin
        </h1>

        <p className="hero-stagger icat-hero-sub text-white/90 mx-auto max-w-2xl mb-8">
          A studio-first education in animation, VFX, games, design and media. Taught by
          practitioners, assessed on portfolio, and running across three campuses since 2004.
        </p>

        <div className="hero-stagger flex flex-wrap items-center justify-center gap-3.5">
          <button type="button" onClick={onOpenApply} className="icat-btn icat-btn--lg">
            <span className="icat-btn-track">
              <span className="icat-btn-label icat-btn-label--main">
                <span>Apply Now</span>
                <ArrowUpRight className="icat-btn-arrow" aria-hidden="true" />
              </span>
              <span className="icat-btn-label icat-btn-label--clone" aria-hidden="true">
                <span>Apply Now</span>
                <ArrowUpRight className="icat-btn-arrow" />
              </span>
            </span>
          </button>

          <a href="#programmes" className="icat-btn icat-btn--glass icat-btn--lg">
            <span className="icat-btn-track">
              <span className="icat-btn-label icat-btn-label--main">
                <span>Explore programmes</span>
                <ArrowUpRight className="icat-btn-arrow" aria-hidden="true" />
              </span>
              <span className="icat-btn-label icat-btn-label--clone" aria-hidden="true">
                <span>Explore programmes</span>
                <ArrowUpRight className="icat-btn-arrow" />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
