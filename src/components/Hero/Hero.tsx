import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Star } from 'lucide-react';
import './Hero.css';

interface HeroProps {
  onOpenApply: () => void;
}

function GoogleGLogo() {
  return (
    <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
      className="icat-hero-banner relative flex items-center overflow-hidden bg-[#0B1C3D]"
    >
      {/* Full-Bleed Showreel Video Background */}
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
        <div className="icat-hero-left-scrim" aria-hidden="true" />
      </div>

      {/* Left-Aligned Editorial Content Block (Matches Reference Screenshot) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="max-w-xl text-left">
          <span className="hero-stagger icat-hero-red-badge">
            ADMISSIONS OPEN
          </span>

          <h1 className="hero-stagger icat-hero-h1">
            Shape your creative future.
          </h1>

          <p className="hero-stagger icat-hero-lead">
            Learn. Create. Become industry-ready.
          </p>

          <p className="hero-stagger icat-hero-body">
            Develop practical creative skills through expert mentorship, industry projects and
            professional studio experiences.
          </p>

          {/* Dual Left-Aligned Action Buttons */}
          <div className="hero-stagger flex flex-wrap items-center gap-3.5 mt-7">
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

          {/* Authentic Google Rating Badge for ICAT */}
          <div className="hero-stagger icat-hero-google-rating" aria-label="ICAT Google Rating 4.8 out of 5">
            <GoogleGLogo />
            <div className="icat-hgr-details">
              <div className="icat-hgr-stars" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
                ))}
              </div>
              <span className="icat-hgr-text">
                4.8 Rated on Google &bull; 420+ Reviews
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
