import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Star } from 'lucide-react';
import './Hero.css';

interface HeroProps {
  onOpenApply: () => void;
}

function GoogleGMark() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Straight vertical stagger reveal
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      const targets = [22, 800, 3];
      targets.forEach((target, idx) => {
        const el = statRefs.current[idx];
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.4,
          delay: 0.25 + idx * 0.08,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = String(Math.round(counter.val));
          },
          onComplete: () => {
            el.textContent = String(target);
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="icat-hero-section relative min-h-[86vh] flex items-center overflow-hidden bg-icat-midnight pt-20 pb-14 sm:pb-20"
    >
      {/* Hardware-Accelerated Background Studio Showreel */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          className="block w-full h-full object-cover object-center opacity-90 pointer-events-none"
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

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 text-center">
        {/* Top Google Review Social Proof Pill (from Developios & ComradeWeb references) */}
        <div className="hero-stagger flex flex-col items-center gap-2.5 mb-7">
          <div className="icat-google-review-pill">
            <GoogleGMark />
            <span className="icat-gr-score">4.9</span>
            <span className="icat-gr-stars" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
              ))}
            </span>
            <span className="icat-gr-divider">/</span>
            <span className="icat-gr-count">420+ Google Reviews</span>
          </div>

          <span className="icat-eyebrow text-[#DBEAFE]">
            Admissions 2027–28 &bull; Chennai &bull; Bengaluru &bull; Hyderabad
          </span>
        </div>

        {/* Centered Display Headline in Instrument Sans (64px / 70px / -2.05px) */}
        <h1 className="hero-stagger icat-hero-title text-white mx-auto max-w-4xl mb-6">
          Design the Future of{' '}
          <span className="italic font-normal text-[#93C5FD]">Media &amp; Games.</span>
        </h1>

        {/* Centered 15px Instrument Sans Sub-heading */}
        <p className="hero-stagger icat-hero-sub text-white/85 mx-auto max-w-2xl mb-9">
          India&apos;s premier college for Animation, Games, Design, and Digital Media.
          Studio-first degrees taught by practitioners across Chennai, Bengaluru &amp; Hyderabad.
        </p>

        {/* Dual Developios-Style Pill CTA Buttons (#1D4ED8 + Push-Up Swap) */}
        <div className="hero-stagger flex flex-wrap items-center justify-center gap-3.5 mb-12">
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

          <a href="#programmes" className="icat-btn icat-btn--light icat-btn--lg">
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

        {/* Clean Bottom Hero Proof Strip */}
        <div className="hero-stagger icat-hero-proof-strip mx-auto max-w-2xl">
          <div className="icat-hero-proof-item">
            <strong className="tabular-nums">
              <span ref={(el) => { statRefs.current[0] = el; }}>22</span>+
            </strong>
            <span>Years of Excellence</span>
          </div>
          <div className="icat-hero-proof-sep" aria-hidden="true" />
          <div className="icat-hero-proof-item">
            <strong className="tabular-nums">
              <span ref={(el) => { statRefs.current[1] = el; }}>800</span>+
            </strong>
            <span>Studio Partners</span>
          </div>
          <div className="icat-hero-proof-sep" aria-hidden="true" />
          <div className="icat-hero-proof-item">
            <strong className="tabular-nums">
              <span ref={(el) => { statRefs.current[2] = el; }}>3</span>
            </strong>
            <span>Metro Campuses</span>
          </div>
        </div>
      </div>
    </section>
  );
};
