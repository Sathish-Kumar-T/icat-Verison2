import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const items =
    activeDiscipline === 'all'
      ? PROGRAMMES
      : PROGRAMMES.filter((p) => p.cat === activeDiscipline);

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    ScrollTrigger.refresh();
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
    const timer = window.setTimeout(updateScrollButtons, 150);
    return () => window.clearTimeout(timer);
  }, [activeDiscipline]);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, []);

  const slideBy = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('.programme-card');
    const step = (card ? card.offsetWidth : 280) + 16;
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth'
    });
  };

  return (
    <section id="programmes" className="relative bg-white pt-16 pb-24 lg:pt-28 lg:pb-36 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full bg-icat-sky blur-[120px] opacity-90" />
      <div className="pointer-events-none absolute bottom-16 -left-24 w-[28rem] h-[28rem] rounded-full bg-icat-lavender blur-[110px] opacity-85" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 lg:mb-12 reveal-up">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-icat-blue mb-2">
              Programmes
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-icat-dark tracking-tight">
              12 Programmes. 4 Disciplines.
            </h2>
          </div>

          {/* Horizontally scrollable filter pills on mobile */}
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 lg:flex-wrap"
            role="tablist"
            aria-label="Filter Programmes"
          >
            {FILTERS.map((f) => {
              const isActive = activeDiscipline === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => onChangeDiscipline(f.key)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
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

        {/* Mobile/Tablet Swipe Hint + Arrow Controls */}
        <div className="flex lg:hidden items-center justify-between mb-4">
          <span className="text-xs font-semibold text-icat-slate">
            Swipe to explore ({items.length})
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => slideBy('prev')}
              disabled={!canPrev}
              aria-label="Previous programmes"
              className="w-10 h-10 rounded-full border border-icat-line bg-white text-icat-dark flex items-center justify-center shadow-sm transition-opacity disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => slideBy('next')}
              disabled={!canNext}
              aria-label="Next programmes"
              className="w-10 h-10 rounded-full border border-icat-line bg-white text-icat-dark flex items-center justify-center shadow-sm transition-opacity disabled:opacity-35 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Single-row swipe carousel on mobile/tablet, 4-col grid on desktop */}
        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className="programmes-track no-scrollbar lg:grid lg:grid-cols-4 lg:gap-5"
        >
          {items.map((p) => (
            <a
              key={p.title}
              href={`#/programs/${p.slug}?level=bachelor`}
              className="programme-card zoom-card group relative block rounded-3xl overflow-hidden bg-icat-dark aspect-[3/4] shadow-sm hover:shadow-xl hover:shadow-icat-blue/15 text-left no-underline"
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
            </a>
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
