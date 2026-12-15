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

interface FountainPopSpec {
  side: 'left' | 'right';
  emoji: '🎉' | '✨';
  arcX: number;
  peakY: number;
  endY: number;
  rot: number;
  scale: number;
  delay: number;
}

// 56 Pop Emojis matching Screen Recording 6.23.48 PM (dual corner fountains arcing to center & showering down)
const FOUNTAIN_POPS: FountainPopSpec[] = Array.from({ length: 56 }, (_, i) => {
  const side = i % 2 === 0 ? 'left' : 'right';
  const idx = Math.floor(i / 2);
  const lane = idx % 7;
  const wave = Math.floor(idx / 7);
  return {
    side,
    emoji: idx % 3 === 0 ? '🎉' : '✨',
    arcX: 110 + lane * 68 + wave * 24,
    peakY: -(170 + (lane % 4) * 42 + wave * 18),
    endY: 160 + (lane % 3) * 35,
    rot: (side === 'left' ? 1 : -1) * (25 + (idx % 5) * 18),
    scale: 0.9 + (idx % 4) * 0.16,
    delay: wave * 0.14 + lane * 0.03,
  };
});

export const TrustStats: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const decadeCounterRef = useRef<HTMLSpanElement | null>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const popRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const runCounters = () => {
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
        duration: 1.55,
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

  const triggerFountainBurst = () => {
    const validPops = popRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!validPops.length) return;

    const isMobile = window.innerWidth < 640;
    const xMult = isMobile ? 0.44 : 1;
    const yMult = isMobile ? 0.65 : 1;

    validPops.forEach((el, idx) => {
      const cfg = FOUNTAIN_POPS[idx % FOUNTAIN_POPS.length];
      const dir = cfg.side === 'left' ? 1 : -1;
      const apexX = dir * cfg.arcX * xMult;
      const endX = dir * (cfg.arcX + 95) * xMult;
      const peakY = cfg.peakY * yMult;
      const endY = cfg.endY * yMult;

      gsap.killTweensOf(el);
      gsap.set(el, {
        x: 0,
        y: 0,
        scale: 0.25,
        rotation: 0,
        opacity: 0,
      });

      const tl = gsap.timeline({ delay: cfg.delay });
      tl.to(el, {
        x: apexX,
        y: peakY,
        scale: cfg.scale,
        rotation: cfg.rot * 0.55,
        opacity: 1,
        duration: 0.48,
        ease: 'power2.out',
      }).to(el, {
        x: endX,
        y: endY,
        scale: cfg.scale * 0.72,
        rotation: cfg.rot,
        opacity: 0,
        duration: 0.78,
        ease: 'power1.in',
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
        start: 'top 86%',
        onEnter: () => {
          runCounters();
          triggerFountainBurst();
        },
        onEnterBack: () => {
          runCounters();
          triggerFountainBurst();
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
      <div className="icat-fountain-corner icat-fountain-corner--left" aria-hidden="true">
        {FOUNTAIN_POPS.filter((p) => p.side === 'left').map((p, idx) => (
          <span
            key={`fl-${idx}`}
            ref={(el) => {
              popRefs.current[idx * 2] = el;
            }}
            className="icat-sparkle-pop"
          >
            {p.emoji}
          </span>
        ))}
      </div>

      <div className="icat-fountain-corner icat-fountain-corner--right" aria-hidden="true">
        {FOUNTAIN_POPS.filter((p) => p.side === 'right').map((p, idx) => (
          <span
            key={`fr-${idx}`}
            ref={(el) => {
              popRefs.current[idx * 2 + 1] = el;
            }}
            className="icat-sparkle-pop"
          >
            {p.emoji}
          </span>
        ))}
      </div>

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
