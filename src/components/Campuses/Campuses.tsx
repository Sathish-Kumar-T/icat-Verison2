import React, { useState } from 'react';
import { MapPin, Quote } from 'lucide-react';
import { CAMPUSES, CampusKey } from '../../data/siteData';
import { SmartImage } from '../SmartImage';
import './Campuses.css';

const CAMPUS_TABS: { key: CampusKey; label: string }[] = [
  { key: 'chennai', label: 'Chennai' },
  { key: 'bengaluru', label: 'Bengaluru' },
  { key: 'hyderabad', label: 'Hyderabad' }
];

export const Campuses: React.FC = () => {
  const [selected, setSelected] = useState<CampusKey>('chennai');
  const data = CAMPUSES[selected];

  return (
    <section
      id="campuses"
      className="relative bg-gradient-to-b from-white via-white to-[#EFF6FF] pt-10 pb-14 lg:pt-14 lg:pb-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-9 reveal-up">
          <span className="icat-eyebrow text-[#1D4ED8]">
            Campuses &amp; Voices
          </span>
          <h2 className="icat-sec-heading text-[#1F2937] mb-5">
            Three Cities. One Creative Culture.
          </h2>

          <div
            className="icat-rounded-tabs"
            role="tablist"
            aria-label="Select Campus"
          >
            {CAMPUS_TABS.map((tab) => {
              const active = selected === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(tab.key)}
                  className={`icat-rounded-tab${active ? ' is-active' : ''}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact 2-Column Campus & Voices Stage */}
        <div className="campus-stage max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Campus Image Card — Crisp & Clearly Visible Campus Photo */}
          <div className="lg:col-span-7">
            <div className="icat-campus-photo-card relative rounded-[12px] overflow-hidden bg-[#0B1C3D] aspect-[16/10] lg:h-full min-h-[245px] max-h-[305px] zoom-card shadow-md">
              <SmartImage
                localSrc={data.localImg}
                fallbackSrc={data.fallbackImg}
                alt={data.name}
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle bottom-only gradient so the campus architecture remains clearly visible */}
              <div
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060A1C]/88 via-[#060A1C]/42 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#060A1C]/72 backdrop-blur-md border border-white/20 text-xs font-medium text-white">
                <MapPin className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                <span>{data.badge}</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-display font-semibold text-xl sm:text-2xl text-white mb-2">
                  {data.name}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {data.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-white/16 backdrop-blur-md border border-white/20 text-[11px] font-medium text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Voices Card — Navbar Dropdown Spotlight Aurora Gradient + Topographic Pattern */}
          <div className="lg:col-span-5 flex">
            <article className="icat-voices-spotlight-card w-full rounded-[12px] p-6 sm:p-7 max-h-[305px] shadow-lg flex flex-col justify-between">
              <div className="icat-voices-aurora" aria-hidden="true" />
              <div className="icat-voices-topo-overlay" aria-hidden="true" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#93C5FD] mb-3.5">
                  <Quote className="w-3.5 h-3.5 shrink-0" />
                  <span>Student Voice</span>
                </div>
                <blockquote className="font-display font-medium text-base sm:text-lg text-white leading-snug line-clamp-4">
                  {data.quote}
                </blockquote>
              </div>

              <div className="relative z-10 mt-5 pt-4 border-t border-white/15 flex items-center gap-3.5">
                <SmartImage
                  localSrc={data.localAvatar}
                  fallbackSrc={data.fallbackAvatar}
                  alt={data.person}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-white/35 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm text-white truncate">
                    {data.person}
                  </p>
                  <p className="text-xs font-normal text-white/75 truncate">
                    {data.prog}
                  </p>
                  <p className="text-xs font-semibold text-[#67E8F9] truncate">
                    {data.studio}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
