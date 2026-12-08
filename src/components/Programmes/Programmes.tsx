import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  HOME_PROGRAMME_CARDS,
  HomeProgrammeTab,
  QualificationId,
  formatCampusLine,
} from '../../data/programDetails';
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
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const resolvedTab: QualificationId = controlledTab ?? internalTab;

  const setTab = (next: QualificationId) => {
    setInternalTab(next);
    setActiveCardId(null);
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
    setActiveCardId(null);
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
    const card = el.querySelector<HTMLElement>('.icat-reveal-card');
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

        {/* Desktop: 4-Col Grid | Mobile/Tablet: Horizontal Swipe Carousel */}
        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className="icat-prog-reveal-grid"
        >
          {items.map((item) => {
            const campusLine = formatCampusLine(item.campuses);
            const isExpanded = activeCardId === item.id;
            const degreeCount = item.degreeLinks.length;
            const badgeText =
              item.level === 'pg'
                ? 'PG Diploma'
                : `${degreeCount} ${degreeCount === 1 ? 'Degree' : 'Degrees'}`;

            return (
              <article
                key={item.id}
                tabIndex={0}
                className={`icat-reveal-card${isExpanded ? ' is-revealed' : ''}`}
                aria-expanded={isExpanded}
                onClick={() => setActiveCardId(isExpanded ? null : item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveCardId(isExpanded ? null : item.id);
                  } else if (e.key === 'Escape' && isExpanded) {
                    setActiveCardId(null);
                  }
                }}
              >
                {/* Portrait Image Layer */}
                <div className="icat-reveal-media">
                  <SmartImage
                    localSrc={item.localImg}
                    fallbackSrc={item.fallbackImg}
                    alt={item.title}
                    loading="lazy"
                    className="icat-reveal-img"
                  />
                </div>

                {/* Base Gradient + Hover Frosted Navy Reveal Layer */}
                <div className="icat-reveal-scrim" aria-hidden="true" />
                <div className="icat-reveal-backdrop" aria-hidden="true" />

                {/* Top-Right Compact Degree Count Pill */}
                <span className="icat-reveal-badge">{badgeText}</span>

                {/* Bottom Content + Smooth Member-Reveal Degree Links */}
                <div className="icat-reveal-content">
                  <div className="icat-reveal-head">
                    <span className="icat-reveal-campuses">
                      <MapPin size={12} aria-hidden="true" />
                      <span>{campusLine}</span>
                    </span>
                    <h3 className="icat-reveal-title">{item.title}</h3>
                  </div>

                  <div className="icat-reveal-drawer">
                    <div className="icat-reveal-drawer-inner">
                      <div className="icat-reveal-degree-list">
                        {item.degreeLinks.map((deg, idx) => (
                          <a
                            key={`${item.id}-${deg.degreeParam}-${deg.campus || idx}`}
                            href={buildProgrammeHref(
                              item.slug,
                              item.level,
                              deg.degreeParam,
                              deg.campus
                            )}
                            className="icat-reveal-degree-link"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span>{deg.label}</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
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
