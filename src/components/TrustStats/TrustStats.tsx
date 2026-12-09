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
      {/* Living Drifting Aurora Mesh Orbs */}
      <div className="icat-aimo-aurora icat-aimo-aurora--teal" aria-hidden="true" />
      <div className="icat-aimo-aurora icat-aimo-aurora--royal" aria-hidden="true" />
      <div className="icat-aimo-aurora icat-aimo-aurora--violet" aria-hidden="true" />
      <div className="icat-aimo-aurora icat-aimo-aurora--amber" aria-hidden="true" />

      {/* Multi-Layered Kinetic Vector Lines & Graphical Elements */}
      <svg
        className="icat-aimo-graphics"
        viewBox="0 0 1440 360"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          {/* Line 1: Cyan -> Royal Blue */}
          <linearGradient id="icatLineCyan" x1="0%" y1="15%" x2="95%" y2="85%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#3478F6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#3478F6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="icatPulseCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#7DD3FC" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#3478F6" stopOpacity="0" />
          </linearGradient>

          {/* Line 2: Indigo -> Violet Counter-Curve */}
          <linearGradient id="icatLineIndigo" x1="0%" y1="85%" x2="100%" y2="15%">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0.26" />
            <stop offset="50%" stopColor="#6366F1" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#3B38A0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="icatPulseIndigo" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>

          {/* Line 3: Teal -> Sky Upper Ribbon */}
          <linearGradient id="icatLineTeal" x1="0%" y1="0%" x2="80%" y2="60%">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.32" />
            <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="icatPulseTeal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0" />
            <stop offset="50%" stopColor="#99F6E4" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
          </linearGradient>

          {/* Line 4: Warm Amber -> Coral Accent Filament */}
          <linearGradient id="icatLineAmber" x1="15%" y1="90%" x2="98%" y2="40%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
            <stop offset="52%" stopColor="#FBBF24" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#FB7185" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="icatPulseAmber" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
            <stop offset="50%" stopColor="#FDE68A" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </linearGradient>

          {/* Line 5: Ice-Blue Horizon Trajectory */}
          <linearGradient id="icatLineIce" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.06" />
            <stop offset="45%" stopColor="#93C5FD" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#3478F6" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Subtle Architectural Micro-Grid Accent */}
        <g className="icat-aimo-micro-grid" opacity="0.22">
          <line x1="180" y1="0" x2="180" y2="360" stroke="#93C5FD" strokeWidth="0.6" strokeDasharray="3 7" />
          <line x1="1260" y1="0" x2="1260" y2="360" stroke="#93C5FD" strokeWidth="0.6" strokeDasharray="3 7" />
          <line x1="0" y1="298" x2="1440" y2="298" stroke="#93C5FD" strokeWidth="0.6" strokeDasharray="2 8" />
        </g>

        {/* Wave 1: Primary Cyan-Sky Sweeping Ribbon + Travelling Pulse */}
        <path
          d="M-60 72 C 250 116, 410 302, 880 292 C 1150 286, 1320 222, 1500 244"
          stroke="url(#icatLineCyan)"
          strokeWidth="1.5"
        />
        <path
          className="icat-aimo-pulse icat-aimo-pulse--1"
          d="M-60 72 C 250 116, 410 302, 880 292 C 1150 286, 1320 222, 1500 244"
          stroke="url(#icatPulseCyan)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Wave 2: Royal-Indigo Ascending Counter-Arc + Travelling Pulse */}
        <path
          d="M-40 318 C 320 295, 540 120, 960 112 C 1190 108, 1340 156, 1490 92"
          stroke="url(#icatLineIndigo)"
          strokeWidth="1.4"
        />
        <path
          className="icat-aimo-pulse icat-aimo-pulse--2"
          d="M-40 318 C 320 295, 540 120, 960 112 C 1190 108, 1340 156, 1490 92"
          stroke="url(#icatPulseIndigo)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Wave 3: Teal-Emerald Upper Wave + Travelling Pulse */}
        <path
          d="M-50 28 C 210 42, 340 176, 680 164 C 940 154, 1140 54, 1480 42"
          stroke="url(#icatLineTeal)"
          strokeWidth="1.3"
        />
        <path
          className="icat-aimo-pulse icat-aimo-pulse--3"
          d="M-50 28 C 210 42, 340 176, 680 164 C 940 154, 1140 54, 1480 42"
          stroke="url(#icatPulseTeal)"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Wave 4: Warm Amber-Gold Lower Filament + Travelling Spark */}
        <path
          d="M160 348 C 480 330, 740 232, 1080 246 C 1260 254, 1370 298, 1490 276"
          stroke="url(#icatLineAmber)"
          strokeWidth="1.35"
        />
        <path
          className="icat-aimo-pulse icat-aimo-pulse--4"
          d="M160 348 C 480 330, 740 232, 1080 246 C 1260 254, 1370 298, 1490 276"
          stroke="url(#icatPulseAmber)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Wave 5: Ice-Blue Horizon Trajectory */}
        <path
          className="icat-aimo-dash-flow"
          d="M-40 198 C 360 165, 690 235, 1060 184 C 1250 158, 1380 172, 1490 164"
          stroke="url(#icatLineIce)"
          strokeWidth="1.15"
          strokeDasharray="6 10"
        />

        {/* Graphical Elements: Orbital Rings, Glowing Nodes & Sparkle Geometry */}
        <g className="icat-aimo-ornaments">
          {/* Left Atmospheric Orbital Reticle */}
          <g className="icat-aimo-orbit-group" transform="translate(215, 226)">
            <circle
              r="64"
              stroke="#38BDF8"
              strokeOpacity="0.22"
              strokeWidth="1"
              strokeDasharray="4 6"
              className="icat-aimo-spin-slow"
            />
            <circle
              r="42"
              stroke="#818CF8"
              strokeOpacity="0.28"
              strokeWidth="1"
              strokeDasharray="14 8"
              className="icat-aimo-spin-reverse"
            />
            <circle r="4" fill="#38BDF8" fillOpacity="0.85" />
            <circle r="11" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1" className="icat-aimo-ping" />
          </g>

          {/* Right Accent Orbital Node */}
          <g transform="translate(1285, 118)">
            <circle
              r="46"
              stroke="#FBBF24"
              strokeOpacity="0.2"
              strokeWidth="1"
              strokeDasharray="3 7"
              className="icat-aimo-spin-slow"
            />
            <circle r="3.5" fill="#FDE68A" fillOpacity="0.85" />
          </g>

          {/* Glowing Intersection Dots along Curves */}
          <circle cx="428" cy="212" r="3.5" fill="#7DD3FC" className="icat-aimo-twinkle icat-aimo-twinkle--1" />
          <circle cx="880" cy="292" r="3.5" fill="#38BDF8" className="icat-aimo-twinkle icat-aimo-twinkle--2" />
          <circle cx="960" cy="112" r="3.5" fill="#C4B5FD" className="icat-aimo-twinkle icat-aimo-twinkle--3" />
          <circle cx="1080" cy="246" r="3.5" fill="#FDE68A" className="icat-aimo-twinkle icat-aimo-twinkle--1" />

          {/* Crisp 4-Point Studio Sparkles (✦) */}
          <path
            d="M312 114 L314.5 121.5 L322 124 L314.5 126.5 L312 134 L309.5 126.5 L302 124 L309.5 121.5 Z"
            fill="#7DD3FC"
            className="icat-aimo-twinkle icat-aimo-twinkle--2"
          />
          <path
            d="M1196 274 L1198 280 L1204 282 L1198 284 L1196 290 L1194 284 L1188 282 L1194 280 Z"
            fill="#FDE68A"
            className="icat-aimo-twinkle icat-aimo-twinkle--3"
          />

          {/* Floating Diamond Geometry Nodes (◇) */}
          <polygon
            points="126,154 132,160 126,166 120,160"
            stroke="#2DD4BF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            fill="none"
            className="icat-aimo-float"
          />
          <polygon
            points="1346,214 1352,220 1346,226 1340,220"
            stroke="#818CF8"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            fill="none"
            className="icat-aimo-float"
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
