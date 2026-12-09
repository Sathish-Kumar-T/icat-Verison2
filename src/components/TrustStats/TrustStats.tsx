import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TRUST_STATS } from '../../data/siteData';
import './TrustStats.css';

gsap.registerPlugin(ScrollTrigger);

function formatStatNumber(value: number): string {
  return Math.round(value).toLocaleString();
}

export const TrustStats: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      TRUST_STATS.forEach((stat, idx) => {
        const el = numberRefs.current[idx];
        if (el) el.textContent = formatStatNumber(stat.target);
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Simple, unified fade-up entrance
      if (innerRef.current) {
        gsap.from(innerRef.current, {
          y: 16,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            once: true,
          },
        });
      }

      // Smooth GSAP count-up when entering viewport
      TRUST_STATS.forEach((stat, idx) => {
        const el = numberRefs.current[idx];
        if (!el) return;

        const counter = { val: 0 };
        el.textContent = '0';

        gsap.to(counter, {
          val: stat.target,
          duration: 1.45,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = formatStatNumber(counter.val);
          },
          onComplete: () => {
            el.textContent = formatStatNumber(stat.target);
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="trust-stats"
      ref={sectionRef}
      className="icat-aimo-stats"
      aria-label="ICAT milestones and achievements"
    >
      {/* Internal Atmospheric Wash (fades cleanly to #0B1C3D at top & bottom edges) */}
      <div className="icat-aimo-ambient" aria-hidden="true" />
      <svg
        className="icat-aimo-wave"
        viewBox="0 0 1440 320"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="icatAimoWaveStroke" x1="0%" y1="20%" x2="90%" y2="85%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#3478F6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#3478F6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 72 C 250 110, 410 278, 880 268 C 1150 262, 1320 205, 1500 225"
          stroke="url(#icatAimoWaveStroke)"
          strokeWidth="1.5"
        />
      </svg>

      <div ref={innerRef} className="icat-aimo-container">
        <div className="icat-aimo-header">
          <h2>
            Two Decades of
            <br />
            Creative Excellence
          </h2>
        </div>

        <div className="icat-aimo-grid">
          {/* Top-Left Spacer aligned beneath the 2-line heading */}
          <div className="icat-aimo-spacer" aria-hidden="true" />

          {TRUST_STATS.map((stat, idx) => {
            const isLastOdd =
              idx === TRUST_STATS.length - 1 && TRUST_STATS.length % 2 === 1;

            return (
              <div
                key={stat.label}
                className={`icat-aimo-cell icat-aimo-cell--${idx}${isLastOdd ? ' is-last-odd' : ''}`}
              >
                <p className="icat-aimo-label">{stat.label}</p>
                <div className="icat-aimo-number">
                  <span
                    ref={(el) => {
                      numberRefs.current[idx] = el;
                    }}
                  >
                    0
                  </span>
                  {stat.suffix && (
                    <span className="icat-aimo-suffix">{stat.suffix}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
