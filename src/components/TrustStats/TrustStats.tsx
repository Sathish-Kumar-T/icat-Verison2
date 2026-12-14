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

interface MidSparkleSpec {
  side: 'left' | 'right';
  startY: number;
  midOffsetX: number;
  peakY: number;
  dropY: number;
  rot: number;
  scale: number;
  delay: number;
}

// 72 Sparkle Emoji (✨) pops coming from both sides toward the middle & dropping immediately
const MID_SPARKLES: MidSparkleSpec[] = Array.from({ length: 72 }, (_, i) => {
  const side = i % 2 === 0 ? 'left' : 'right';
  const row = i % 9;
  const col = Math.floor(i / 9);
  return {
    side,
    startY: -75 + row * 18,
    midOffsetX: -195 + col * 56 + ((row % 3) - 1) * 22,
    peakY: -115 + (row % 4) * 22,
    dropY: 165 + (row % 3) * 24,
    rot: (side === 'left' ? 1 : -1) * (16 + (i % 5) * 6),
    scale: 0.85 + (i % 4) * 0.14,
    delay: (i % 12) * 0.032,
  };
});

export const TrustStats: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const decadeCounterRef = useRef<HTMLSpanElement | null>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const popRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const hasCountedRef = useRef(false);

  const runCounters = (force = false) => {
    if (hasCountedRef.current && !force) return;
    hasCountedRef.current = true;

    if (decadeCounterRef.current) {
      const decadeObj = { val: 0 };
      decadeCounterRef.current.textContent = '0';
      gsap.to(decadeObj, {
        val: 22,
        duration: 1.5,
        ease: 'power2.out',
        onUpdate: () => {
          if (decadeCounterRef.current) {
            decadeCounterRef.current.textContent = String(Math.round(decadeObj.val));
          }
        },
        onComplete: () => {
          if (decadeCounterRef.current) decadeCounterRef.current.textContent = '22';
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
        duration: 1.5,
        delay: 0.06 + idx * 0.07,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = formatStatNumber(counter.val);
        },
        onComplete: () => {
          el.textContent = formatStatNumber(stat.target);
        },
      });
    });
  };

  const triggerMiddleSparkleDrop = () => {
    const section = sectionRef.current;
    const validPops = popRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!section || !validPops.length) return;

    const halfWidth = section.clientWidth * 0.5;
    const spreadFactor = window.innerWidth < 640 ? 0.45 : 1;

    validPops.forEach((el, idx) => {
      const cfg = MID_SPARKLES[idx % MID_SPARKLES.length];
      const startX = cfg.side === 'left' ? -halfWidth - 10 : halfWidth + 10;
      const midX = cfg.midOffsetX * spreadFactor;

      gsap.killTweensOf(el);
      gsap.set(el, {
        x: startX,
        y: cfg.startY,
        scale: 0.2,
        rotation: 0,
        opacity: 0,
      });

      // Pop into the middle and IMMEDIATELY drop down quickly
      const tl = gsap.timeline({ delay: cfg.delay });
      tl.to(el, {
        x: midX,
        y: cfg.peakY,
        scale: cfg.scale,
        rotation: cfg.rot,
        opacity: 1,
        duration: 0.34,
        ease: 'power2.out',
      }).to(el, {
        x: midX + (cfg.side === 'left' ? 18 : -18),
        y: cfg.dropY,
        scale: cfg.scale * 0.65,
        rotation: cfg.rot * 1.4,
        opacity: 0,
        duration: 0.52,
        ease: 'power2.in',
      });
    });
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      if (decadeCounterRef.current) decadeCounterRef.current.textContent = '22';
      TRUST_STATS.forEach((stat, idx) => {
        const el = numberRefs.current[idx];
        if (el) el.textContent = formatStatNumber(stat.target);
      });
      return;
    }

    const ctx = gsap.context(() => {
      const chars = section.querySelectorAll<HTMLElement>('.icat-aimo-char');
      if (chars.length > 0) {
        gsap.from(chars, {
          yPercent: 100,
          opacity: 0,
          duration: 0.55,
          stagger: 0.015,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            once: true,
          },
        });
      }

      const validCells = cellRefs.current.filter(Boolean);
      if (validCells.length > 0) {
        gsap.from(validCells, {
          y: 16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            once: true,
          },
        });
      }

      ScrollTrigger.create({
        trigger: section,
        start: 'top 90%',
        onEnter: () => {
          runCounters(true);
          triggerMiddleSparkleDrop();
        },
        onEnterBack: () => {
          runCounters(true);
          triggerMiddleSparkleDrop();
        },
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
      {/* Center-Anchored Sparkle Emoji (✨) Burst Stage (Pops from both sides to middle & drops immediately) */}
      <div className="icat-sparkle-center-stage" aria-hidden="true">
        {MID_SPARKLES.map((_, idx) => (
          <span
            key={idx}
            ref={(el) => {
              popRefs.current[idx] = el;
            }}
            className="icat-sparkle-pop"
          >
            ✨
          </span>
        ))}
      </div>

      {/* Top Feather Mask so Programmes' #07122B curve merges cleanly */}
      <div className="icat-aimo-edge-mask--top" aria-hidden="true" />

      <div className="icat-aimo-container">
        <div className="icat-aimo-header">
          <div className="icat-aimo-header-row">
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

            <div className="icat-decade-counter-badge" aria-label="22+ Years of Creative Legacy">
              <strong className="tabular-nums">
                <span ref={decadeCounterRef}>0</span>+
              </strong>
              <span>Years of Creative Legacy</span>
            </div>
          </div>
        </div>

        <div className="icat-aimo-grid">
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
