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
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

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
      // Staggered architectural card entrance
      const validCards = cardRefs.current.filter(Boolean);
      if (validCards.length > 0) {
        gsap.from(validCards, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      }

      // GSAP ScrollTrigger count-up for every stat number
      TRUST_STATS.forEach((stat, idx) => {
        const el = numberRefs.current[idx];
        if (!el) return;

        const counter = { val: 0 };
        el.textContent = '0';

        gsap.to(counter, {
          val: stat.target,
          duration: 1.6,
          delay: idx * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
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
      className="icat-trust-section"
      aria-label="ICAT key milestones"
    >
      <div className="icat-trust-container">
        <div className="icat-trust-dock">
          {TRUST_STATS.map((stat, idx) => {
            const isLastOdd =
              idx === TRUST_STATS.length - 1 && TRUST_STATS.length % 2 === 1;

            return (
              <div
                key={stat.label}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`icat-trust-tile${isLastOdd ? ' is-last-odd' : ''}`}
              >
                <div className="icat-trust-tile-top">
                  <span className="icat-trust-index" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="icat-trust-dot" aria-hidden="true" />
                </div>

                <div className="icat-trust-value">
                  <span
                    ref={(el) => {
                      numberRefs.current[idx] = el;
                    }}
                    className="icat-trust-number"
                  >
                    0
                  </span>
                  {stat.suffix && (
                    <span className="icat-trust-suffix">{stat.suffix}</span>
                  )}
                </div>

                <p className="icat-trust-label">{stat.label}</p>
                <span className="icat-trust-rail" aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
