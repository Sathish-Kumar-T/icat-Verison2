import React, { useEffect, useRef, useState } from 'react';
import { TRUST_STATS } from '../../data/siteData';
import './TrustStats.css';

export const TrustStats: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState<number[]>(TRUST_STATS.map(() => 0));
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const runAnimation = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;

      const duration = 1400;
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(TRUST_STATS.map((s) => Math.round(eased * s.target)));
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setCounts(TRUST_STATS.map((s) => s.target));
        }
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="trust-stats" ref={sectionRef} className="trust-stats-section relative py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-icat-blue/15 reveal-up">
          {TRUST_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-4 sm:py-2 px-3 sm:px-6 text-left sm:text-center ${
                idx === 0 ? 'first:pl-0' : ''
              } ${idx === TRUST_STATS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
            >
              <div className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] text-icat-dark tracking-tight">
                <span>{counts[idx]}</span>
                {stat.suffix && <span className={stat.suffixClass}>{stat.suffix}</span>}
              </div>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-icat-slate">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
