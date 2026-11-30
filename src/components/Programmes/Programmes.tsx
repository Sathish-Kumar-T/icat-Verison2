import React, { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DisciplineKey, PROGRAMMES } from '../../data/siteData';
import { SmartImage } from '../SmartImage';
import './Programmes.css';

interface ProgrammesProps {
  activeDiscipline: DisciplineKey;
  onChangeDiscipline: (cat: DisciplineKey) => void;
}

const FILTERS: { key: DisciplineKey; label: string }[] = [
  { key: 'all', label: 'All (12)' },
  { key: 'animation', label: 'Animation & Screen' },
  { key: 'games', label: 'Games' },
  { key: 'design', label: 'Design & Communication' },
  { key: 'space', label: 'Space & Lifestyle' }
];

export const Programmes: React.FC<ProgrammesProps> = ({
  activeDiscipline,
  onChangeDiscipline
}) => {
  const items =
    activeDiscipline === 'all'
      ? PROGRAMMES
      : PROGRAMMES.filter((p) => p.cat === activeDiscipline);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [activeDiscipline]);

  return (
    <section id="programmes" className="relative bg-white pt-20 pb-28 lg:pt-28 lg:pb-36 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full bg-icat-sky blur-[120px] opacity-90" />
      <div className="pointer-events-none absolute bottom-16 -left-24 w-[28rem] h-[28rem] rounded-full bg-icat-lavender blur-[110px] opacity-85" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 reveal-up">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-icat-blue mb-2.5">
              Programmes
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-icat-dark tracking-tight">
              12 Programmes. 4 Disciplines.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter Programmes">
            {FILTERS.map((f) => {
              const isActive = activeDiscipline === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => onChangeDiscipline(f.key)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-icat-dark text-white shadow-sm'
                      : 'bg-icat-sky/70 text-icat-dark hover:bg-icat-sky'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((p) => (
            <article
              key={p.title}
              className="programme-card zoom-card group relative rounded-3xl overflow-hidden bg-icat-dark aspect-[3/4] shadow-sm hover:shadow-xl hover:shadow-icat-blue/15"
            >
              <SmartImage
                localSrc={p.localImg}
                fallbackSrc={p.fallbackImg}
                alt={p.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-icat-midnight/95 via-icat-midnight/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <span className="inline-block px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-semibold text-[#C4B5FD] mb-2">
                  {p.degree}
                </span>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white leading-snug group-hover:text-[#93C5FD] transition-colors">
                  {p.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Curved SVG Bottom Transition into CareerOutcomes (#0B1C3D) */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none z-10">
        <svg viewBox="0 0 1440 96" fill="none" className="w-full h-14 sm:h-20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 64C420 -10 1020 110 1440 26V96H0V64Z" fill="#0B1C3D" />
        </svg>
      </div>
    </section>
  );
};
