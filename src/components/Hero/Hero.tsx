import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onOpenApply: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenApply }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      const isDesktop = window.innerWidth >= 768;

      if (videoRef.current && isDesktop) {
        gsap.to(videoRef.current, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: isDesktop ? -48 : -24,
          opacity: 0.8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-icat-midnight pt-24 pb-28"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          className="hero-parallax-video block w-full h-[116%] -top-[8%] relative scale-105 object-cover object-center opacity-95 pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/assets/hero/hero-studio.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-slate-950/30 to-icat-midnight/10" />
        <div className="pointer-events-none absolute -top-24 -right-24 w-[32rem] h-[32rem] rounded-full bg-icat-violet/10 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-10 -left-24 w-[28rem] h-[28rem] rounded-full bg-icat-accent/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div ref={contentRef} className="hero-parallax-content max-w-3xl">
          <div className="hero-stagger inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs sm:text-sm font-medium text-white/95 mb-7">
            <span className="w-2 h-2 rounded-full bg-icat-red animate-pulse" />
            <span>Admissions 2026–27 &bull; Chennai &bull; Bengaluru &bull; Hyderabad</span>
          </div>

          <h1 className="hero-stagger font-display font-extrabold text-4xl sm:text-6xl lg:text-[4.5rem] text-white leading-[1.04] tracking-[-0.03em] mb-6">
            Design the Future of{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#93C5FD] via-white to-[#C4B5FD]">
              Media &amp; Games.
            </span>
          </h1>

          <p className="hero-stagger text-base sm:text-xl text-white/80 font-normal leading-relaxed max-w-2xl mb-10">
            India&apos;s premier college for Animation, Games, Design, and Digital Media.
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-4">
            <a
              href="#programmes"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-white text-icat-dark hover:bg-icat-sky font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5 shadow-xl shadow-black/20"
            >
              <span>Explore Programmes</span>
              <ArrowDownRight className="w-4 h-4 text-icat-blue" />
            </a>
            <button
              type="button"
              onClick={onOpenApply}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-icat-red hover:bg-[#d11928] text-white font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5 shadow-xl shadow-icat-red/30 cursor-pointer"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Curved SVG Bottom Transition into TrustStats (#EEF4FF) */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none z-10">
        <svg viewBox="0 0 1440 90" fill="none" className="w-full h-12 sm:h-16 lg:h-20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40C360 95 1080 0 1440 52V90H0V40Z" fill="#EEF4FF" />
        </svg>
      </div>
    </section>
  );
};
