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
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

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
      const validItems = itemRefs.current.filter(Boolean);
      if (validItems.length > 0) {
        gsap.from(validItems, {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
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
          duration: 1.6,
          delay: idx * 0.08,
          ease: 'power3.out',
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
      className="icat-trust-strip"
      aria-label="ICAT key milestones"
    >
      <div className="icat-trust-strip-container">
        <div className="icat-trust-strip-grid">
          {TRUST_STATS.map((stat, idx) => {
            const isLastOdd =
              idx === TRUST_STATS.length - 1 && TRUST_STATS.length % 2 === 1;

            return (
              <div
                key={stat.label}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className={`icat-trust-stat-item${isLastOdd ? ' is-last-odd' : ''}`}
              >
                <span className="icat-trust-accent-bar" aria-hidden="true" />
                <div className="icat-trust-stat-body">
                  <div className="icat-trust-stat-value">
                    <span
                      ref={(el) => {
                        numberRefs.current[idx] = el;
                      }}
                    >
                      0
                    </span>
                    {stat.suffix && (
                      <span className="icat-trust-stat-suffix">{stat.suffix}</span>
                    )}
                  </div>
                  <p className="icat-trust-stat-label">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
