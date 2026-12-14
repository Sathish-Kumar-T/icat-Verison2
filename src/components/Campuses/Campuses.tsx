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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-8 reveal-up">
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

        {/* Joined Single Unified Card: Campus Visual (Left) + Plain Light-Pattern Voice (Right) */}
        <div className="icat-campus-joined-card max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left Side: Navbar Spotlight Aurora Gradient Behind Full-Bleed Visible Campus Image */}
          <div className="icat-campus-media-pane lg:col-span-7 relative min-h-[250px] sm:min-h-[285px] overflow-hidden zoom-card">
            <div className="icat-campus-spotlight-bg" aria-hidden="true" />

            <SmartImage
              localSrc={data.localImg}
              fallbackSrc={data.fallbackImg}
              alt={data.name}
              className="relative z-10 w-full h-full object-cover object-center"
            />

            {/* Light bottom title scrim so campus building remains clearly visible */}
            <div
              className="absolute inset-x-0 bottom-0 h-28 z-20 bg-gradient-to-t from-[#06091B]/90 via-[#06091B]/45 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            <div className="absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#06091B]/72 backdrop-blur-md border border-white/20 text-xs font-medium text-white">
              <MapPin className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              <span>{data.badge}</span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 z-20">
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

          {/* Right Side: Plain Light Surface + Subtle Light Texture Background */}
          <article className="icat-voice-plain-pane lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#1D4ED8] mb-3.5">
                <Quote className="w-3.5 h-3.5 shrink-0" />
                <span>Student Voice</span>
              </div>
              <blockquote className="font-display font-medium text-base sm:text-[17px] text-[#1F2937] leading-relaxed">
                {data.quote}
              </blockquote>
            </div>

            <div className="relative z-10 mt-6 pt-4 border-t border-slate-200/80 flex items-center gap-3.5">
              <SmartImage
                localSrc={data.localAvatar}
                fallbackSrc={data.fallbackAvatar}
                alt={data.person}
                className="w-11 h-11 rounded-full object-cover ring-2 ring-[#EFF6FF] shrink-0"
              />
              <div className="min-w-0">
                <p className="font-display font-semibold text-sm text-[#1F2937] truncate">
                  {data.person}
                </p>
                <p className="text-xs font-normal text-[#4B5563] truncate">
                  {data.prog}
                </p>
                <p className="text-xs font-semibold text-[#1D4ED8] truncate">
                  {data.studio}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
