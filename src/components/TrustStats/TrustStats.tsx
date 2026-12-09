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
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);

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
      const validCells = cellRefs.current.filter(Boolean);
      if (validCells.length > 0) {
        gsap.from(validCells, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            once: true,
          },
        });
      }

      TRUST_STATS.forEach((stat, idx) => {
        const el = numberRefs.current[idx];
        if (!el) return;

        const counter = { val: 0 };
        el.textContent = '0';

        gsap.to(counter, {
          val: stat.target,
          duration: 1.7,
          delay: idx * 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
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
      aria-label="ICAT key milestones"
    >
      {/* Ambient Atmospheric Glows & Flowing Light Wave (Aimo Home-03 Inspired) */}
      <div className="icat-aimo-glow icat-aimo-glow--left" aria-hidden="true" />
      <div className="icat-aimo-glow icat-aimo-glow--right" aria-hidden="true" />
      <svg
        className="icat-aimo-wave"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="icatAimoWaveStroke" x1="0%" y1="20%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#3478F6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#3478F6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 95 C 240 130, 390 365, 860 355 C 1140 348, 1320 270, 1500 295"
          stroke="url(#icatAimoWaveStroke)"
          strokeWidth="1.75"
        />
      </svg>

      <div className="icat-aimo-container">
        <div className="icat-aimo-grid">
          {/* Desktop Top-Left Breathing Spacer (creates the asymmetric 2-top / 3-bottom architectural layout) */}
          <div className="icat-aimo-spacer" aria-hidden="true" />

          {TRUST_STATS.map((stat, idx) => {
            const isLastOdd =
              idx === TRUST_STATS.length - 1 && TRUST_STATS.length % 2 === 1;

            return (
              <div
                key={stat.label}
                ref={(el) => {
                  cellRefs.current[idx] = el;
                }}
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
