import React, { useEffect, useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  HOME_PROGRAMME_CARDS,
  HomeProgrammeTab,
  formatCampusLine,
} from '../../data/programDetails';
import { FlipCard } from '../FlipCard/FlipCard';
import { SmartImage } from '../SmartImage';
import './Programmes.css';

interface ProgrammesProps {
  activeTab?: HomeProgrammeTab;
  onChangeTab?: (tab: HomeProgrammeTab) => void;
}

const TABS: { key: HomeProgrammeTab; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'bachelor', label: "Bachelor's Degree" },
  { key: 'master', label: "Master's Degree" },
  { key: 'pg', label: 'PG Professional Programmes' },
];

const LEVEL_BADGE: Record<'bachelor' | 'master' | 'pg', string> = {
  bachelor: "Bachelor's Degree",
  master: "Master's Degree",
  pg: 'PG Professional',
};

export const Programmes: React.FC<ProgrammesProps> = ({
  activeTab: controlledTab,
  onChangeTab,
}) => {
  const [internalTab, setInternalTab] = useState<HomeProgrammeTab>('bachelor');
  const activeTab = controlledTab ?? internalTab;

  const setTab = (next: HomeProgrammeTab) => {
    setInternalTab(next);
    onChangeTab?.(next);
  };

  const items =
    activeTab === 'all'
      ? HOME_PROGRAMME_CARDS
      : HOME_PROGRAMME_CARDS.filter((item) => item.level === activeTab);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [activeTab]);

  return (
    <section
      id="programmes"
      className="relative bg-white pt-16 pb-24 lg:pt-28 lg:pb-36 overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full bg-icat-sky blur-[120px] opacity-90" />
      <div className="pointer-events-none absolute bottom-16 -left-24 w-[28rem] h-[28rem] rounded-full bg-icat-lavender blur-[110px] opacity-85" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 lg:mb-12 reveal-up">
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
              const isActive = activeTab === tab.key;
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

        {/* Direct FlipCard Grid (Hover to Flip on Desktop, Tap to Flip on Mobile) */}
        <div className="icat-prog-flip-grid">
          {items.map((item) => {
            const campusLine = formatCampusLine(item.campuses);
            const defaultHref = `#/programs/${item.slug}?level=${item.level}${
              item.degreeLinks[0] ? `&degree=${item.degreeLinks[0].degreeParam}` : ''
            }`;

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
                height={360}
                radius={22}
                background="#0B1C3D"
                color="#FFFFFF"
                shadow
                shadowColor="#0B1C3D"
                shadowOpacity={0.32}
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
                    <span className="icat-pcard-level-pill">
                      {LEVEL_BADGE[item.level]}
                    </span>
                    <div className="icat-pcard-front-body">
                      <span className="icat-pcard-campuses">
                        <MapPin size={12} aria-hidden="true" />
                        <span>{campusLine}</span>
                      </span>
                      <h3 className="icat-pcard-title">{item.title}</h3>
                      <span className="icat-pcard-flip-hint">
                        {item.degreeLinks.map((d) => d.label).join(' / ')} &bull; Flip to view
                      </span>
                    </div>
                  </div>
                }
                back={
                  <div className="icat-pcard-back">
                    <div className="icat-pcard-back-head">
                      <span className="icat-pcard-back-tag">
                        {LEVEL_BADGE[item.level]}
                      </span>
                      <h3 className="icat-pcard-back-title">{item.title}</h3>
                      <p className="icat-pcard-back-campuses">{campusLine}</p>
                    </div>

                    <div className="icat-pcard-degree-list">
                      {item.degreeLinks.map((deg) => (
                        <a
                          key={`${item.id}-${deg.degreeParam}`}
                          href={`#/programs/${item.slug}?level=${item.level}&degree=${deg.degreeParam}`}
                          className="icat-pcard-degree-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>{deg.label}</span>
                          <ArrowRight size={15} aria-hidden="true" />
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
