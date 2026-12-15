import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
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
    const step = (card ? card.offsetWidth : 240) + 16;
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="programmes"
      className="relative bg-gradient-to-b from-[#EFF6FF] via-white to-white pt-16 pb-24 lg:pt-24 lg:pb-36 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header + Rounded Pill Tabs Placed Below Heading */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 lg:mb-12 reveal-up">
          <span className="icat-eyebrow text-[#1D4ED8]">
            Programmes
          </span>
          <h2 className="icat-sec-heading text-[#1F2937] mb-4">
            Explore ICAT Programmes
          </h2>
          <p className="icat-sec-sub text-[#4B5563] mb-6">
            Industry-aligned degrees across Animation, Games, Visual Effects, Design &amp; Digital Media.
          </p>

          <div
            className="icat-rounded-tabs max-w-full overflow-x-auto no-scrollbar"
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
                  className={`icat-rounded-tab${isActive ? ' is-active' : ''}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile/Tablet Swipe Controls + Arrows */}
        <div className="flex lg:hidden items-center justify-between mb-4">
          <span className="text-xs font-medium text-[#4B5563]">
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

        {/* Portrait 4-Column Grid on Desktop | Portrait Horizontal Swipe on Mobile */}
        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className="icat-prog-reveal-grid homyz-tilt-grid"
        >
          {items.map((item) => {
            const campusLine = formatCampusLine(item.campuses);
            const isExpanded = activeCardId === item.id;
            return (
              <article
                key={item.id}
                tabIndex={0}
                className={`icat-reveal-card homyz-tilt-card${isExpanded ? ' is-revealed' : ''}`}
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
                <div className="icat-reveal-media">
                  <SmartImage
                    localSrc={item.localImg}
                    fallbackSrc={item.fallbackImg}
                    alt={item.title}
                    loading="lazy"
                    className="icat-reveal-img"
                  />
                </div>

                <div className="icat-reveal-scrim" aria-hidden="true" />
                <div className="icat-reveal-backdrop" aria-hidden="true" />

                <div className="icat-reveal-content">
                  <div className="icat-reveal-head">
                    <h3 className="icat-reveal-title">{item.title}</h3>
                    <span className="icat-reveal-campuses">{campusLine}</span>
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

      {/* Curved SVG Bottom Transition carrying exact section-bg.jpg pattern into TrustStats */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none z-10">
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          className="w-full h-14 sm:h-20"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="progToDarkBg" patternUnits="userSpaceOnUse" width="1440" height="460">
              <image href="/assets/section-bg.jpg" x="0" y="0" width="1440" height="460" preserveAspectRatio="xMidYMid slice" />
            </pattern>
          </defs>
          <path d="M0 64C420 -10 1020 110 1440 26V96H0V64Z" fill="url(#progToDarkBg)" />
          <path d="M0 64C420 -10 1020 110 1440 26V96H0V64Z" fill="rgba(7, 18, 43, 0.45)" />
        </svg>
      </div>
    </section>
  );
};
