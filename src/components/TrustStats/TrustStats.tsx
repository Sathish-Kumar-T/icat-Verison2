import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TRUST_STATS } from '../../data/siteData';
import './TrustStats.css';

gsap.registerPlugin(ScrollTrigger);

const STAT_SUBTITLES: Record<string, string> = {
  'Years of Excellence': 'Dedicated design & media education',
  'Placement Assistance': 'Portfolio reviews & studio drives',
  'Creative Programmes': 'UG, PG & specialised studio tracks',
  'Metro Campuses': 'Chennai, Bengaluru & Hyderabad',
  'Studio Partners': 'Active industry & hiring network',
};

export const TrustStats: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      TRUST_STATS.forEach((stat, idx) => {
        const node = numberRefs.current[idx];
        if (node) node.textContent = String(stat.target);
      });
      return;
    }

    const ctx = gsap.context(() => {
      const cells = gsap.utils.toArray<HTMLElement>('.trust-stat-cell', section);
      const bars = gsap.utils.toArray<HTMLElement>('.trust-stat-bar-fill', section);

      // Initialize numbers to 0 prior to entering viewport
      TRUST_STATS.forEach((_, idx) => {
        const node = numberRefs.current[idx];
        if (node) node.textContent = '0';
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          once: true,
        },
      });

      tl.from(cells, {
        y: 24,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      tl.fromTo(
        bars,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.15,
          stagger: 0.08,
          ease: 'power3.out',
        },
        0.08
      );

      TRUST_STATS.forEach((stat, idx) => {
        const node = numberRefs.current[idx];
        if (!node) return;
        const counter = { value: 0 };

        tl.to(
          counter,
          {
            value: stat.target,
            duration: 1.55,
            ease: 'power3.out',
            onUpdate: () => {
              node.textContent = String(Math.round(counter.value));
            },
            onComplete: () => {
              node.textContent = String(stat.target);
            },
          },
          0.08 + idx * 0.08
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="trust-stats"
      ref={sectionRef}
      className="trust-stats-section"
      aria-label="ICAT College key institutional figures"
    >
      <div className="trust-stats-container">
        <div className="trust-stats-ledger">
          <div className="trust-stats-header">
            <span className="trust-stats-kicker">ICAT in Numbers · Since 2004</span>
            <span className="trust-stats-meta">Chennai · Bengaluru · Hyderabad</span>
          </div>

          <div className="trust-stats-grid">
            {TRUST_STATS.map((stat, idx) => {
              const subtitle = STAT_SUBTITLES[stat.label] ?? '';
              const indexLabel = String(idx + 1).padStart(2, '0');

              return (
                <div
                  key={stat.label}
                  className={`trust-stat-cell${
                    idx === TRUST_STATS.length - 1 ? ' is-last' : ''
                  }`}
                >
                  <div className="trust-stat-top">
                    <span className="trust-stat-index" aria-hidden="true">
                      {indexLabel}
                    </span>
                    <span className="trust-stat-bar" aria-hidden="true">
                      <span className="trust-stat-bar-fill" />
                    </span>
                  </div>

                  <div
                    className="trust-stat-figure"
                    aria-label={`${stat.target}${stat.suffix} ${stat.label}`}
                  >
                    <span
                      ref={(el) => {
                        numberRefs.current[idx] = el;
                      }}
                      className="trust-stat-number"
                    >
                      {stat.target}
                    </span>
                    {stat.suffix && (
                      <span className="trust-stat-suffix" aria-hidden="true">
                        {stat.suffix}
                      </span>
                    )}
                  </div>

                  <p className="trust-stat-label">{stat.label}</p>
                  {subtitle && <p className="trust-stat-sub">{subtitle}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
