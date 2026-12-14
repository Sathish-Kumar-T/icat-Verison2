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
        duration: 0.65,
        stagger: 0.09,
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
      className="icat-hero-banner relative flex items-end justify-center overflow-hidden bg-[#0B1C3D]"
    >
      {/* Full-Bleed Taller Showreel Video Background */}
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
        <div className="icat-hero-bottom-scrim" aria-hidden="true" />
      </div>

      {/* Bottom-Centered Simple Bold/SemiBold Content Block */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 pt-36 text-center">
        <span className="hero-stagger icat-hero-eyebrow">
          ADMISSIONS OPEN
        </span>

        <h1 className="hero-stagger icat-hero-h1">
          Shape your creative future.
        </h1>

        <p className="hero-stagger icat-hero-lead">
          Learn. Create. Become industry-ready.
        </p>

        <p className="hero-stagger icat-hero-body mx-auto max-w-2xl">
          Develop practical creative skills through expert mentorship, industry projects and
          professional studio experiences.
        </p>

        <div className="hero-stagger flex flex-wrap items-center justify-center gap-3.5 mt-8">
          <button type="button" onClick={onOpenApply} className="icat-btn">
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

          <a href="#programmes" className="icat-btn icat-btn--light">
            <span className="icat-btn-track">
              <span className="icat-btn-label icat-btn-label--main">
                <span>Explore Programmes</span>
                <ArrowUpRight className="icat-btn-arrow" aria-hidden="true" />
              </span>
              <span className="icat-btn-label icat-btn-label--clone" aria-hidden="true">
                <span>Explore Programmes</span>
                <ArrowUpRight className="icat-btn-arrow" />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
