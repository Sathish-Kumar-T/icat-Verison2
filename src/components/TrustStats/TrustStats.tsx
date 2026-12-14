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

interface EdgeSparkleSpec {
  side: 'left' | 'right';
  startY: number;
  inwardX: number;
  peakY: number;
  dropY: number;
  rot: number;
  scale: number;
  delay: number;
}

// 48 Sparkle Emoji (✨) pops originating from the left & right edges, lingering, then dropping down
const EDGE_SPARKLES: EdgeSparkleSpec[] = [
  // 24 Left-Edge Sparkles
  { side: 'left', startY: -70, inwardX: 52,  peakY: -125, dropY: 165, rot: -24, scale: 1.15, delay: 0.00 },
  { side: 'left', startY: -50, inwardX: 118, peakY: -145, dropY: 185, rot: 20,  scale: 0.95, delay: 0.06 },
  { side: 'left', startY: -30, inwardX: 185, peakY: -115, dropY: 170, rot: -18, scale: 1.25, delay: 0.12 },
  { side: 'left', startY: -10, inwardX: 255, peakY: -155, dropY: 195, rot: 30,  scale: 1.05, delay: 0.04 },
  { side: 'left', startY: 10,  inwardX: 325, peakY: -130, dropY: 180, rot: -26, scale: 1.2,  delay: 0.16 },
  { side: 'left', startY: 25,  inwardX: 85,  peakY: -95,  dropY: 190, rot: 16,  scale: 0.9,  delay: 0.20 },
  { side: 'left', startY: 40,  inwardX: 150, peakY: -80,  dropY: 205, rot: -32, scale: 1.1,  delay: 0.10 },
  { side: 'left', startY: 55,  inwardX: 220, peakY: -105, dropY: 215, rot: 24,  scale: 1.3,  delay: 0.24 },
  { side: 'left', startY: -65, inwardX: 290, peakY: -165, dropY: 175, rot: -15, scale: 0.95, delay: 0.18 },
  { side: 'left', startY: -40, inwardX: 370, peakY: -140, dropY: 190, rot: 28,  scale: 1.15, delay: 0.28 },
  { side: 'left', startY: 0,   inwardX: 42,  peakY: -60,  dropY: 175, rot: -20, scale: 1.05, delay: 0.32 },
  { side: 'left', startY: 30,  inwardX: 112, peakY: -55,  dropY: 200, rot: 18,  scale: 1.2,  delay: 0.36 },
  { side: 'left', startY: -20, inwardX: 175, peakY: -135, dropY: 185, rot: -28, scale: 0.88, delay: 0.40 },
  { side: 'left', startY: 15,  inwardX: 245, peakY: -90,  dropY: 210, rot: 22,  scale: 1.12, delay: 0.44 },
  { side: 'left', startY: -55, inwardX: 135, peakY: -160, dropY: 165, rot: -16, scale: 1.24, delay: 0.48 },
  { side: 'left', startY: 45,  inwardX: 295, peakY: -75,  dropY: 220, rot: 26,  scale: 0.96, delay: 0.52 },
  { side: 'left', startY: -35, inwardX: 68,  peakY: -110, dropY: 180, rot: -30, scale: 1.18, delay: 0.56 },
  { side: 'left', startY: 20,  inwardX: 205, peakY: -120, dropY: 195, rot: 14,  scale: 1.02, delay: 0.60 },
  { side: 'left', startY: -15, inwardX: 345, peakY: -110, dropY: 185, rot: -22, scale: 1.15, delay: 0.64 },
  { side: 'left', startY: 50,  inwardX: 165, peakY: -65,  dropY: 215, rot: 25,  scale: 0.92, delay: 0.68 },
  { side: 'left', startY: -60, inwardX: 230, peakY: -150, dropY: 170, rot: -19, scale: 1.22, delay: 0.72 },
  { side: 'left', startY: 5,   inwardX: 98,  peakY: -85,  dropY: 190, rot: 29,  scale: 1.08, delay: 0.76 },
  { side: 'left', startY: -25, inwardX: 275, peakY: -130, dropY: 200, rot: -25, scale: 1.14, delay: 0.80 },
  { side: 'left', startY: 35,  inwardX: 190, peakY: -75,  dropY: 210, rot: 17,  scale: 0.98, delay: 0.84 },

  // 24 Right-Edge Sparkles
  { side: 'right', startY: -70, inwardX: 52,  peakY: -125, dropY: 165, rot: 24,  scale: 1.15, delay: 0.02 },
  { side: 'right', startY: -50, inwardX: 118, peakY: -145, dropY: 185, rot: -20, scale: 0.95, delay: 0.08 },
  { side: 'right', startY: -30, inwardX: 185, peakY: -115, dropY: 170, rot: 18,  scale: 1.25, delay: 0.14 },
  { side: 'right', startY: -10, inwardX: 255, peakY: -155, dropY: 195, rot: -30, scale: 1.05, delay: 0.05 },
  { side: 'right', startY: 10,  inwardX: 325, peakY: -130, dropY: 180, rot: 26,  scale: 1.2,  delay: 0.18 },
  { side: 'right', startY: 25,  inwardX: 85,  peakY: -95,  dropY: 190, rot: -16, scale: 0.9,  delay: 0.22 },
  { side: 'right', startY: 40,  inwardX: 150, peakY: -80,  dropY: 205, rot: 32,  scale: 1.1,  delay: 0.11 },
  { side: 'right', startY: 55,  inwardX: 220, peakY: -105, dropY: 215, rot: -24, scale: 1.3,  delay: 0.26 },
  { side: 'right', startY: -65, inwardX: 290, peakY: -165, dropY: 175, rot: 15,  scale: 0.95, delay: 0.19 },
  { side: 'right', startY: -40, inwardX: 370, peakY: -140, dropY: 190, rot: -28, scale: 1.15, delay: 0.30 },
  { side: 'right', startY: 0,   inwardX: 42,  peakY: -60,  dropY: 175, rot: 20,  scale: 1.05, delay: 0.34 },
  { side: 'right', startY: 30,  inwardX: 112, peakY: -55,  dropY: 200, rot: -18, scale: 1.2,  delay: 0.38 },
  { side: 'right', startY: -20, inwardX: 175, peakY: -135, dropY: 185, rot: 28,  scale: 0.88, delay: 0.42 },
  { side: 'right', startY: 15,  inwardX: 245, peakY: -90,  dropY: 210, rot: -22, scale: 1.12, delay: 0.46 },
  { side: 'right', startY: -55, inwardX: 135, peakY: -160, dropY: 165, rot: 16,  scale: 1.24, delay: 0.50 },
  { side: 'right', startY: 45,  inwardX: 295, peakY: -75,  dropY: 220, rot: -26, scale: 0.96, delay: 0.54 },
  { side: 'right', startY: -35, inwardX: 68,  peakY: -110, dropY: 180, rot: 30,  scale: 1.18, delay: 0.58 },
  { side: 'right', startY: 20,  inwardX: 205, peakY: -120, dropY: 195, rot: -14, scale: 1.02, delay: 0.62 },
  { side: 'right', startY: -15, inwardX: 345, peakY: -110, dropY: 185, rot: 22,  scale: 1.15, delay: 0.66 },
  { side: 'right', startY: 50,  inwardX: 165, peakY: -65,  dropY: 215, rot: -25, scale: 0.92, delay: 0.70 },
  { side: 'right', startY: -60, inwardX: 230, peakY: -150, dropY: 170, rot: 19,  scale: 1.22, delay: 0.74 },
  { side: 'right', startY: 5,   inwardX: 98,  peakY: -85,  dropY: 190, rot: -29, scale: 1.08, delay: 0.78 },
  { side: 'right', startY: -25, inwardX: 275, peakY: -130, dropY: 200, rot: 25,  scale: 1.14, delay: 0.82 },
  { side: 'right', startY: 35,  inwardX: 190, peakY: -75,  dropY: 210, rot: -17, scale: 0.98, delay: 0.86 },
];

export const TrustStats: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const decadeCounterRef = useRef<HTMLSpanElement | null>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const popRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const runCounters = () => {
    // Animate the Two Decades header counter (00 -> 22)
    if (decadeCounterRef.current) {
      const decadeObj = { val: 0 };
      decadeCounterRef.current.textContent = '00';
      gsap.to(decadeObj, {
        val: 22,
        duration: 1.65,
        ease: 'power2.out',
        onUpdate: () => {
          if (decadeCounterRef.current) {
            decadeCounterRef.current.textContent = String(Math.round(decadeObj.val)).padStart(2, '0');
          }
        },
        onComplete: () => {
          if (decadeCounterRef.current) decadeCounterRef.current.textContent = '22';
        },
      });
    }

    // Animate all 5 milestone numbers
    TRUST_STATS.forEach((stat, idx) => {
      const el = numberRefs.current[idx];
      if (!el) return;

      const counter = { val: 0 };
      el.textContent = '0';

      gsap.to(counter, {
        val: stat.target,
        duration: 1.65,
        delay: 0.08 + idx * 0.08,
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

  const triggerSideEdgeSparkles = () => {
    const validPops = popRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!validPops.length) return;

    const isMobile = window.innerWidth < 640;
    const xSpread = isMobile ? 0.42 : 1;

    validPops.forEach((el, idx) => {
      const cfg = EDGE_SPARKLES[idx % EDGE_SPARKLES.length];
      const dir = cfg.side === 'left' ? 1 : -1;
      const targetX = dir * cfg.inwardX * xSpread;

      gsap.killTweensOf(el);
      gsap.set(el, {
        x: dir * -12,
        y: cfg.startY,
        scale: 0,
        rotation: 0,
        opacity: 0,
      });

      const tl = gsap.timeline({ delay: cfg.delay });
      // 1. Pop inward & upward from left/right edge
      tl.to(el, {
        x: targetX,
        y: cfg.peakY,
        scale: cfg.scale,
        rotation: cfg.rot,
        opacity: 1,
        duration: 0.95,
        ease: 'power2.out',
      })
        // 2. Stay & hover gently in the air so user enjoys the sparkle burst
        .to(el, {
          x: targetX + dir * 14,
          y: cfg.peakY + 12,
          rotation: cfg.rot * 1.15,
          duration: 1.45,
          ease: 'sine.inOut',
        })
        // 3. Drop down gracefully & fade out
        .to(el, {
          x: targetX + dir * 24,
          y: cfg.dropY,
          scale: cfg.scale * 0.72,
          rotation: cfg.rot * 1.35,
          opacity: 0,
          duration: 1.55,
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
          duration: 0.58,
          stagger: 0.016,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      }

      const validCells = cellRefs.current.filter(Boolean);
      if (validCells.length > 0) {
        gsap.from(validCells, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      }

      // Trigger both the Counting Counters & Side-Edge Sparkle Drop on scroll
      ScrollTrigger.create({
        trigger: section,
        start: 'top 84%',
        onEnter: () => {
          runCounters();
          triggerSideEdgeSparkles();
        },
        onEnterBack: () => {
          runCounters();
          triggerSideEdgeSparkles();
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
      {/* Left-Edge & Right-Edge Sparkle Emoji (✨) Burst Emitters */}
      <div className="icat-sparkle-edge icat-sparkle-edge--left" aria-hidden="true">
        {EDGE_SPARKLES.slice(0, 24).map((_, idx) => (
          <span
            key={`l-${idx}`}
            ref={(el) => {
              popRefs.current[idx] = el;
            }}
            className="icat-sparkle-pop"
          >
            ✨
          </span>
        ))}
      </div>

      <div className="icat-sparkle-edge icat-sparkle-edge--right" aria-hidden="true">
        {EDGE_SPARKLES.slice(24).map((_, idx) => (
          <span
            key={`r-${idx}`}
            ref={(el) => {
              popRefs.current[24 + idx] = el;
            }}
            className="icat-sparkle-pop"
          >
            ✨
          </span>
        ))}
      </div>

      {/* Top-only feather so Programmes' #07122B wave merges seamlessly; bottom flows directly into CareerOutcomes */}
      <div className="icat-aimo-edge-mask icat-aimo-edge-mask--top" aria-hidden="true" />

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

            {/* Live Counting Counter for Two Decades */}
            <div className="icat-decade-counter-badge" aria-label="22+ Years of Legacy">
              <strong className="tabular-nums">
                <span ref={decadeCounterRef}>22</span>+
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
