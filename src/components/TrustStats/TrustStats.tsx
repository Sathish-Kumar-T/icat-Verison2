import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TRUST_STATS } from '../../data/siteData';
import './TrustStats.css';

gsap.registerPlugin(ScrollTrigger);

function formatStatNumber(value: number): string {
  return Math.round(value).toLocaleString();
}

const HEADING_LINES = ['Two Decades of', 'Creative Excellence'];

export const TrustStats: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const suffixRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Interactive cursor-tracking spotlight across the architectural grid
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    section.style.setProperty('--aimo-mx', `${x}px`);
    section.style.setProperty('--aimo-my', `${y}px`);
  };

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
      // 1. Aimo-style per-character kinetic heading reveal
      const chars = section.querySelectorAll<HTMLElement>('.icat-aimo-char');
      if (chars.length > 0) {
        gsap.from(chars, {
          yPercent: 115,
          rotateX: -55,
          opacity: 0,
          duration: 0.75,
          stagger: 0.022,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      }

      // 2. Staggered architectural cell entrance
      const validCells = cellRefs.current.filter(Boolean);
      if (validCells.length > 0) {
        gsap.from(validCells, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });
      }

      // 3. Smooth GSAP count-up + suffix pop on viewport entry
      TRUST_STATS.forEach((stat, idx) => {
        const el = numberRefs.current[idx];
        const suffixEl = suffixRefs.current[idx];
        if (!el) return;

        const counter = { val: 0 };
        el.textContent = '0';

        if (suffixEl) {
          gsap.set(suffixEl, { scale: 0.6, opacity: 0.4 });
        }

        gsap.to(counter, {
          val: stat.target,
          duration: 1.75,
          delay: 0.1 + idx * 0.08,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = formatStatNumber(counter.val);
          },
          onComplete: () => {
            el.textContent = formatStatNumber(stat.target);
            if (suffixEl) {
              gsap.to(suffixEl, {
                scale: 1,
                opacity: 1,
                duration: 0.45,
                ease: 'back.out(2.2)',
                clearProps: 'transform,opacity',
              });
            }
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
      onMouseMove={handleMouseMove}
      className="icat-aimo-stats"
      aria-label="ICAT milestones and achievements"
    >
      {/* Living Drifting Aurora Mesh Orbs (Internal Only — Fades to #0B1C3D at Top & Bottom) */}
      <div className="icat-aimo-aurora icat-aimo-aurora--teal" aria-hidden="true" />
      <div className="icat-aimo-aurora icat-aimo-aurora--royal" aria-hidden="true" />
      <div className="icat-aimo-aurora icat-aimo-aurora--amber" aria-hidden="true" />

      {/* Cursor-Tracking Interactive Spotlight */}
      <div className="icat-aimo-cursor-glow" aria-hidden="true" />

      {/* Animated Flowing SVG Energy Wave */}
      <svg
        className="icat-aimo-wave"
        viewBox="0 0 1440 340"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="icatAimoBaseWave" x1="0%" y1="15%" x2="95%" y2="85%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#3478F6" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#3478F6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="icatAimoPulseWave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#7DD3FC" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#3478F6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 72 C 250 112, 410 288, 880 278 C 1150 272, 1320 212, 1500 232"
          stroke="url(#icatAimoBaseWave)"
          strokeWidth="1.5"
        />
        <path
          className="icat-aimo-wave-pulse"
          d="M-60 72 C 250 112, 410 288, 880 278 C 1150 272, 1320 212, 1500 232"
          stroke="url(#icatAimoPulseWave)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      {/* Top & Bottom Edge Feather Masks so Programmes & CareerOutcomes merge seamlessly */}
      <div className="icat-aimo-edge-mask icat-aimo-edge-mask--top" aria-hidden="true" />
      <div className="icat-aimo-edge-mask icat-aimo-edge-mask--bottom" aria-hidden="true" />

      <div className="icat-aimo-container">
        {/* Per-Character Split Heading */}
        <div className="icat-aimo-header">
          <h2 aria-label="Two Decades of Creative Excellence">
            {HEADING_LINES.map((line, lineIdx) => (
              <span key={line} className="icat-aimo-line" aria-hidden="true">
                {line.split('').map((ch, charIdx) => (
                  <span
                    key={`${lineIdx}-${charIdx}`}
                    className="icat-aimo-char"
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))}
              </span>
            ))}
          </h2>
        </div>

        {/* Asymmetric Architectural Hairline Grid */}
        <div ref={gridRef} className="icat-aimo-grid">
          {/* Desktop Top-Left Spacer aligned under the heading */}
          <div className="icat-aimo-spacer" aria-hidden="true">
            <span className="icat-aimo-crosshair is-bottom-right">+</span>
          </div>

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
                <span className="icat-aimo-cell-beam" aria-hidden="true" />
                {idx === 0 && (
                  <span className="icat-aimo-crosshair is-bottom-right" aria-hidden="true">
                    +
                  </span>
                )}

                <div className="icat-aimo-cell-top">
                  <p className="icat-aimo-label">{stat.label}</p>
                  <span className="icat-aimo-index" aria-hidden="true">
                    0{idx + 1}
                  </span>
                </div>

                <div className="icat-aimo-number">
                  <span
                    ref={(el) => {
                      numberRefs.current[idx] = el;
                    }}
                    className="icat-aimo-digits"
                  >
                    0
                  </span>
                  {stat.suffix && (
                    <span
                      ref={(el) => {
                        suffixRefs.current[idx] = el;
                      }}
                      className="icat-aimo-suffix"
                    >
                      {stat.suffix}
                    </span>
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
