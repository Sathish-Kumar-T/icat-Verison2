import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  HOME_PROGRAMME_CARDS,
  HomeProgrammeTab,
  QualificationId,
  formatCampusLine,
} from '../../data/programDetails';
import { FlipCard } from '../FlipCard/FlipCard';
import { SmartImage } from '../SmartImage';
import './Programmes.css';

interface ProgrammesProps {
  activeTab?: HomeProgrammeTab;
  onChangeTab?: (tab: HomeProgrammeTab) => void;
}

const TABS: { key: QualificationId; label: string }[] = [
  { key: 'bachelor', label: "Bachelor's Degree" },
  { key: 'master', label: "Master's Degree" },
  { key: 'pg', label: 'PG Professional Programmes' },
];

function buildProgrammeHref(
  slug: string,
  level: QualificationId,
  degreeParam?: string,
  campus?: string
): string {
  const params = new URLSearchParams({ level });
  if (degreeParam) params.set('degree', degreeParam);
  if (campus) params.set('campus', campus);
  return `#/programs/${slug}?${params.toString()}`;
}

export const Programmes: React.FC<ProgrammesProps> = ({
  activeTab: controlledTab,
  onChangeTab,
}) => {
  const [internalTab, setInternalTab] = useState<QualificationId>('bachelor');
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const resolvedTab: QualificationId = controlledTab ?? internalTab;

  const setTab = (next: QualificationId) => {
    setInternalTab(next);
    onChangeTab?.(next);
  };

  const items = HOME_PROGRAMME_CARDS.filter((item) => item.level === resolvedTab);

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
  }, [resolvedTab]);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, []);

  const slideBy = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('.rb-flip-card');
    const step = (card ? card.offsetWidth : 250) + 14;
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="programmes"
      className="relative bg-white pt-16 pb-24 lg:pt-28 lg:pb-36 overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full bg-icat-sky blur-[120px] opacity-90" />
      <div className="pointer-events-none absolute bottom-16 -left-24 w-[28rem] h-[28rem] rounded-full bg-icat-lavender blur-[110px] opacity-85" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6 lg:mb-12 reveal-up">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-icat-blue mb-2">
              Programmes
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-icat-dark tracking-tight">
              Explore ICAT Programmes
            </h2>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 lg:flex-wrap"
            role="tablist"
            aria-label="Filter Programmes by Qualification"
          >
            {TABS.map((tab) => {
              const isActive = resolvedTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTab(tab.key)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-icat-dark text-white shadow-sm'
                      : 'bg-icat-sky/75 text-icat-dark hover:bg-icat-sky'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile/Tablet Swipe Controls + Arrows */}
        <div className="flex lg:hidden items-center justify-between mb-4">
          <span className="text-xs font-semibold text-icat-slate">
            Swipe or use arrows ({items.length})
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => slideBy('prev')}
              disabled={!canPrev}
              aria-label="Previous programmes"
              className="icat-prog-arrow-btn"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => slideBy('next')}
              disabled={!canNext}
              aria-label="Next programmes"
              className="icat-prog-arrow-btn"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop: 4-Col Grid | Mobile/Tablet: Horizontal Swipe Carousel with Scrollbar */}
        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className="icat-prog-flip-grid"
        >
          {items.map((item) => {
            const campusLine = formatCampusLine(item.campuses);
            const primaryLink = item.degreeLinks[0];
            const defaultHref = buildProgrammeHref(
              item.slug,
              item.level,
              primaryLink?.degreeParam,
              primaryLink?.campus
            );

            return (
              <FlipCard
                key={item.id}
                axis="y"
                flipOnHover
                flipOnClick
                tilt
                tiltMax={12}
                glare
                glareOpacity={0.22}
                hoverScale={1.03}
                perspective={1100}
                height={370}
                radius={22}
                background="#0B1C3D"
                color="#FFFFFF"
                shadow
                shadowColor="#0B1C3D"
                shadowOpacity={0.32}
                className="icat-prog-flip-item"
                front={
                  <div className="icat-pcard-front">
                    <SmartImage
                      localSrc={item.localImg}
                      fallbackSrc={item.fallbackImg}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="icat-pcard-front-scrim" aria-hidden="true" />
                    <div className="icat-pcard-front-body">
                      <span className="icat-pcard-campuses">
                        <MapPin size={12} aria-hidden="true" />
                        <span>{campusLine}</span>
                      </span>
                      <h3 className="icat-pcard-title">{item.title}</h3>
                      <span className="icat-pcard-flip-hint">
                        Hover / tap to choose degree &amp; campus
                      </span>
                    </div>
                  </div>
                }
                back={
                  <div className="icat-pcard-back">
                    <div className="icat-pcard-back-head">
                      <h3 className="icat-pcard-back-title">{item.title}</h3>
                      <p className="icat-pcard-back-campuses">{campusLine}</p>
                    </div>

                    <div className="icat-pcard-degree-list">
                      {item.degreeLinks.map((deg, idx) => (
                        <a
                          key={`${item.id}-${deg.degreeParam}-${deg.campus || idx}`}
                          href={buildProgrammeHref(item.slug, item.level, deg.degreeParam, deg.campus)}
                          className="icat-pcard-degree-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>{deg.label}</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </a>
                      ))}
                    </div>

                    <a
                      href={defaultHref}
                      className="icat-pcard-back-cta"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>{item.directLabel || 'View Programme Details'}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                }
              />
            );
          })}
        </div>
      </div>

      {/* Curved SVG Bottom Transition into CareerOutcomes (#0B1C3D) */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none z-10">
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          className="w-full h-14 sm:h-20"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 64C420 -10 1020 110 1440 26V96H0V64Z" fill="#0B1C3D" />
        </svg>
      </div>
    </section>
  );
};
