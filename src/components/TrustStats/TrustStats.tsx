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
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const suffixRefs = useRef<(HTMLSpanElement | null)[]>([]);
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
      // 1. Per-character kinetic heading reveal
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
          y: 20,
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
      className="icat-aimo-stats"
      aria-label="ICAT milestones and achievements"
    >
      {/* Subtle Drifting Aurora Mesh Orbs */}
      <div className="icat-aimo-aurora icat-aimo-aurora--teal" aria-hidden="true" />
      <div className="icat-aimo-aurora icat-aimo-aurora--royal" aria-hidden="true" />
      <div className="icat-aimo-aurora icat-aimo-aurora--amber" aria-hidden="true" />

      {/* Minimal, Low-Opacity Vector Lines & Solid Graphical Accents (No Dotted Lines) */}
      <svg
        className="icat-aimo-graphics"
        viewBox="0 0 1440 360"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          {/* Line 1: Soft Cyan -> Royal Sweeping Curve */}
          <linearGradient id="icatLineCyan" x1="0%" y1="15%" x2="95%" y2="85%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#3478F6" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#3478F6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="icatPulseCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#7DD3FC" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#3478F6" stopOpacity="0" />
          </linearGradient>

          {/* Line 2: Soft Indigo -> Warm Gold Secondary Arc */}
          <linearGradient id="icatLineIndigo" x1="0%" y1="85%" x2="100%" y2="15%">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0.12" />
            <stop offset="60%" stopColor="#6366F1" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="icatPulseIndigo" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Wave 1: Primary Sweeping Curve + Gentle Travelling Pulse */}
        <path
          d="M-60 78 C 240 124, 420 308, 890 296 C 1160 289, 1320 228, 1500 248"
          stroke="url(#icatLineCyan)"
          strokeWidth="1.25"
        />
        <path
          className="icat-aimo-pulse icat-aimo-pulse--1"
          d="M-60 78 C 240 124, 420 308, 890 296 C 1160 289, 1320 228, 1500 248"
          stroke="url(#icatPulseCyan)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* Wave 2: Secondary Counter-Arc + Gentle Travelling Pulse */}
        <path
          d="M-40 314 C 310 290, 560 124, 980 116 C 1200 112, 1340 158, 1490 96"
          stroke="url(#icatLineIndigo)"
          strokeWidth="1.15"
        />
        <path
          className="icat-aimo-pulse icat-aimo-pulse--2"
          d="M-40 314 C 310 290, 560 124, 980 116 C 1200 112, 1340 158, 1490 96"
          stroke="url(#icatPulseIndigo)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Subtle Solid Graphical Accents (Low Opacity, Positioned Away From Text) */}
        <g className="icat-aimo-ornaments" opacity="0.45">
          {/* Left Open-Space Solid Concentric Rings */}
          <g transform="translate(195, 224)">
            <circle
              r="54"
              stroke="#38BDF8"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
            <circle
              r="32"
              stroke="#818CF8"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <circle r="2.5" fill="#7DD3FC" fillOpacity="0.55" />
            <circle
              r="9"
              stroke="#38BDF8"
              strokeOpacity="0.22"
              strokeWidth="1"
              className="icat-aimo-ping"
            />
          </g>

          {/* Right Outer Solid Ring Accent */}
          <g transform="translate(1310, 114)">
            <circle
              r="38"
              stroke="#FBBF24"
              strokeOpacity="0.13"
              strokeWidth="1"
            />
            <circle r="2.5" fill="#FDE68A" fillOpacity="0.5" />
          </g>

          {/* Soft Glowing Curve Nodes */}
          <circle
            cx="428"
            cy="218"
            r="2.5"
            fill="#7DD3FC"
            className="icat-aimo-twinkle icat-aimo-twinkle--1"
          />
          <circle
            cx="980"
            cy="116"
            r="2.5"
            fill="#C4B5FD"
            className="icat-aimo-twinkle icat-aimo-twinkle--2"
          />

          {/* Subtle 4-Point Studio Sparkles */}
          <path
            d="M296 116 L298 122 L304 124 L298 126 L296 132 L294 126 L288 124 L294 122 Z"
            fill="#7DD3FC"
            className="icat-aimo-twinkle icat-aimo-twinkle--2"
          />
          <path
            d="M1236 276 L1237.5 280.5 L1242 282 L1237.5 283.5 L1236 288 L1234.5 283.5 L1230 282 L1234.5 280.5 Z"
            fill="#FDE68A"
            className="icat-aimo-twinkle icat-aimo-twinkle--1"
          />
        </g>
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
        <div className="icat-aimo-grid">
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
