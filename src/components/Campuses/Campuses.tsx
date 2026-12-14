import React, { useState } from 'react';
import { Quote } from 'lucide-react';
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

        {/* Joined Two-Panel Card (Zero Gap — Left Campus with Spotlight Gradient, Right Plain Light Voices) */}
        <div className="icat-joined-campus-card max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-[12px] overflow-hidden shadow-lg shadow-[#102B5C]/10">
          {/* Left Panel: Navbar Spotlight Aurora Gradient Behind Campus Photo */}
          <div className="icat-campus-gradient-stage lg:col-span-7 relative p-4 sm:p-5 flex flex-col justify-between">
            <div className="icat-campus-aurora-bg" aria-hidden="true" />

            <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#93C5FD]">
                {data.badge}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {data.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full bg-white/14 border border-white/20 text-[11px] font-medium text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 rounded-[10px] overflow-hidden aspect-[16/9] bg-[#0B1C3D] border border-white/15 zoom-card">
              <SmartImage
                localSrc={data.localImg}
                fallbackSrc={data.fallbackImg}
                alt={data.name}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <h3 className="relative z-10 font-display font-semibold text-xl sm:text-2xl text-white mt-3">
              {data.name}
            </h3>
          </div>

          {/* Right Panel: Joined Plain Light Colour + Light Topographic Texture Voices Card */}
          <article className="icat-voices-light-panel lg:col-span-5 relative p-6 sm:p-8 flex flex-col justify-between">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1D4ED8] mb-4">
                <Quote className="w-4 h-4 shrink-0" />
                <span>Student Voice</span>
              </div>
              <blockquote className="font-display font-medium text-base sm:text-lg text-[#1F2937] leading-relaxed">
                {data.quote}
              </blockquote>
            </div>

            <div className="relative z-10 mt-6 pt-4 border-t border-[#DCE4F2] flex items-center gap-3.5">
              <SmartImage
                localSrc={data.localAvatar}
                fallbackSrc={data.fallbackAvatar}
                alt={data.person}
                className="w-11 h-11 rounded-full object-cover ring-2 ring-[#DBEAFE] shrink-0"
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
