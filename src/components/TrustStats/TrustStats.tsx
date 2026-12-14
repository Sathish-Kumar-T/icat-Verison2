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

// 28 Sparkle Emoji (✨) Pop Trajectories (DuallStudio-inspired celebratory scroll burst)
const SPARKLE_POPS = [
  { tx: -340, ty: -115, rot: -28, scale: 1.25, delay: 0.00 },
  { tx: -275, ty: -145, rot: 22,  scale: 0.95, delay: 0.03 },
  { tx: -210, ty: -95,  rot: -18, scale: 1.15, delay: 0.05 },
  { tx: -145, ty: -135, rot: 34,  scale: 0.85, delay: 0.02 },
  { tx: -80,  ty: -120, rot: -24, scale: 1.2,  delay: 0.06 },
  { tx: -20,  ty: -148, rot: 16,  scale: 1.0,  delay: 0.04 },
  { tx: 45,   ty: -132, rot: -30, scale: 1.3,  delay: 0.01 },
  { tx: 115,  ty: -110, rot: 26,  scale: 0.9,  delay: 0.07 },
  { tx: 185,  ty: -142, rot: -15, scale: 1.2,  delay: 0.03 },
  { tx: 255,  ty: -98,  rot: 32,  scale: 1.05, delay: 0.05 },
  { tx: 330,  ty: -125, rot: -22, scale: 1.25, delay: 0.02 },
  { tx: 390,  ty: -75,  rot: 18,  scale: 0.95, delay: 0.08 },
  { tx: -380, ty: -25,  rot: 24,  scale: 1.1,  delay: 0.06 },
  { tx: -310, ty: 35,   rot: -32, scale: 1.2,  delay: 0.09 },
  { tx: -235, ty: 75,   rot: 19,  scale: 0.9,  delay: 0.04 },
  { tx: -160, ty: 95,   rot: -26, scale: 1.15, delay: 0.07 },
  { tx: -90,  ty: 80,   rot: 28,  scale: 0.85, delay: 0.10 },
  { tx: 75,   ty: 88,   rot: -20, scale: 1.1,  delay: 0.05 },
  { tx: 150,  ty: 72,   rot: 25,  scale: 1.25, delay: 0.08 },
  { tx: 225,  ty: 96,   rot: -34, scale: 0.95, delay: 0.03 },
  { tx: 295,  ty: 55,   rot: 21,  scale: 1.15, delay: 0.06 },
  { tx: 375,  ty: 20,   rot: -25, scale: 1.05, delay: 0.09 },
  { tx: -420, ty: -85,  rot: 15,  scale: 1.15, delay: 0.11 },
  { tx: 430,  ty: -95,  rot: -19, scale: 1.2,  delay: 0.10 },
  { tx: -120, ty: -65,  rot: 30,  scale: 1.0,  delay: 0.08 },
  { tx: 130,  ty: -70,  rot: -27, scale: 1.05, delay: 0.07 },
  { tx: -55,  ty: 112,  rot: 22,  scale: 0.9,  delay: 0.11 },
  { tx: 55,   ty: 115,  rot: -18, scale: 0.95, delay: 0.12 },
];

export const TrustStats: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const suffixRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const popRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const triggerSparkleBurst = () => {
    const validPops = popRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!validPops.length) return;

    const isMobile = window.innerWidth < 640;
    const spreadScale = isMobile ? 0.46 : 1;

    validPops.forEach((el, idx) => {
      const cfg = SPARKLE_POPS[idx % SPARKLE_POPS.length];
      gsap.killTweensOf(el);
      gsap.set(el, {
        x: 0,
        y: 0,
        scale: 0,
        rotation: 0,
        opacity: 0,
      });

      const tl = gsap.timeline({ delay: cfg.delay });
      tl.to(el, {
        x: cfg.tx * spreadScale,
        y: cfg.ty * spreadScale,
        scale: cfg.scale,
        rotation: cfg.rot,
        opacity: 1,
        duration: 0.62,
        ease: 'back.out(1.8)',
      }).to(
        el,
        {
          y: cfg.ty * spreadScale + 36,
          scale: cfg.scale * 0.72,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.in',
        },
        '+=0.15'
      );
    });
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
            start: 'top 84%',
            once: true,
          },
        });
      }

      // DuallStudio-style Sparkle Emoji (✨) Burst on Scroll
      ScrollTrigger.create({
        trigger: section,
        start: 'top 80%',
        onEnter: () => triggerSparkleBurst(),
        onEnterBack: () => triggerSparkleBurst(),
      });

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
            start: 'top 84%',
            once: true,
          },
        });
      }

      TRUST_STATS.forEach((stat, idx) => {
        const el = numberRefs.current[idx];
        const suffixEl = suffixRefs.current[idx];
        if (!el) return;

        const counter = { val: 0 };
        el.textContent = '0';

        gsap.to(counter, {
          val: stat.target,
          duration: 1.5,
          delay: 0.08 + idx * 0.07,
          ease: 'power2.out',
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
              gsap.fromTo(
                suffixEl,
                { scale: 0.8 },
                { scale: 1, duration: 0.3, ease: 'power2.out', clearProps: 'transform' }
              );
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
      {/* DuallStudio-Inspired Sparkle Emoji (✨) Scroll Pop Burst Layer */}
      <div className="icat-sparkle-burst-stage" aria-hidden="true">
        {SPARKLE_POPS.map((_, idx) => (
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

      {/* Top & Bottom Edge Feather Masks so Programmes & CareerOutcomes curves merge seamlessly */}
      <div className="icat-aimo-edge-mask icat-aimo-edge-mask--top" aria-hidden="true" />
      <div className="icat-aimo-edge-mask icat-aimo-edge-mask--bottom" aria-hidden="true" />

      <div className="icat-aimo-container">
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
