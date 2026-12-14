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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 reveal-up">
          <div>
            <span className="icat-eyebrow inline-block text-[#1D4ED8] mb-2.5">
              Campuses &amp; Voices
            </span>
            <h2 className="icat-sec-heading text-[#0F172A]">
              Three Cities. One Creative Culture.
            </h2>
          </div>

          <div
            className="inline-flex p-1.5 rounded-full bg-[#EFF6FF] border border-[#1D4ED8]/15 self-start md:self-auto"
            role="tablist"
            aria-label="Select Campus"
          >
            {CAMPUS_TABS.map((tab) => {
              const active = selected === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelected(tab.key)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1D4ED8] text-white shadow-sm'
                      : 'text-[#475569] hover:text-[#1D4ED8]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="campus-stage grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Campus Image Card (12px premium radius) */}
          <div className="lg:col-span-7">
            <div className="homyz-arch-frame relative rounded-[12px] overflow-hidden bg-icat-dark aspect-[16/10] lg:h-full min-h-[320px] zoom-card shadow-lg shadow-icat-dark/10">
              <SmartImage
                localSrc={data.localImg}
                fallbackSrc={data.fallbackImg}
                alt={data.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-icat-midnight/90 via-icat-midnight/25 to-transparent" />

              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-medium text-white">
                <MapPin className="w-3.5 h-3.5 text-[#93C5FD]" />
                <span>{data.badge}</span>
              </div>

              <div className="absolute bottom-5 left-5 right-5">
                <h3 className="font-display font-semibold text-2xl sm:text-3xl text-white mb-2.5">
                  {data.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {data.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-medium text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Voices Card — Topographic Contour Pattern in Brand Royal Blue (#1D4ED8) */}
          <div className="lg:col-span-5 flex">
            <article className="icat-voices-topo-card homyz-slide-row w-full rounded-[12px] p-7 sm:p-9 shadow-lg shadow-[#1D4ED8]/15 flex flex-col justify-between">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-semibold uppercase tracking-[0.14em] text-white mb-6">
                  <Quote className="w-3.5 h-3.5" />
                  <span>Student Voice</span>
                </div>
                <blockquote className="font-display font-medium text-xl sm:text-2xl text-white leading-snug">
                  {data.quote}
                </blockquote>
              </div>

              <div className="relative z-10 mt-8 pt-5 border-t border-white/20 flex items-center gap-4">
                <SmartImage
                  localSrc={data.localAvatar}
                  fallbackSrc={data.fallbackAvatar}
                  alt={data.person}
                  className="w-13 h-13 rounded-full object-cover ring-2 ring-white/40 shrink-0"
                />
                <div>
                  <p className="font-display font-semibold text-base text-white">{data.person}</p>
                  <p className="text-xs font-normal text-white/80 mt-0.5">{data.prog}</p>
                  <p className="text-xs font-semibold text-[#DBEAFE] mt-0.5">{data.studio}</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
