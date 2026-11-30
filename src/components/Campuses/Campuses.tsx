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
    <section id="campuses" className="relative bg-gradient-to-b from-white via-white to-[#EEF4FF] pt-20 pb-28 lg:pt-28 lg:pb-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal-up">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-icat-blue mb-2.5">
              Campuses &amp; Voices
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-icat-dark tracking-tight">
              Three Cities. One Creative Culture.
            </h2>
          </div>

          <div className="inline-flex p-1.5 rounded-full bg-icat-sky border border-icat-line self-start md:self-auto" role="tablist" aria-label="Select Campus">
            {CAMPUS_TABS.map((tab) => {
              const active = selected === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelected(tab.key)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-icat-dark text-white shadow-sm'
                      : 'text-icat-slate hover:text-icat-dark'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="campus-stage grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden bg-icat-dark aspect-[16/10] lg:h-full min-h-[320px] zoom-card shadow-lg shadow-icat-dark/10">
              <SmartImage
                localSrc={data.localImg}
                fallbackSrc={data.fallbackImg}
                alt={data.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-icat-midnight/90 via-icat-midnight/25 to-transparent" />

              <div className="absolute top-5 left-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold text-white">
                <MapPin className="w-3.5 h-3.5 text-icat-red" />
                <span>{data.badge}</span>
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">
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

          <div className="lg:col-span-5 flex">
            <article className="w-full rounded-3xl bg-white border border-icat-line p-8 sm:p-10 shadow-lg shadow-icat-blue/5 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-icat-sky to-icat-lavender text-icat-blue flex items-center justify-center mb-6">
                  <Quote className="w-5 h-5" />
                </div>
                <blockquote className="font-display font-semibold text-xl sm:text-2xl text-icat-dark leading-snug">
                  {data.quote}
                </blockquote>
              </div>

              <div className="mt-8 pt-6 border-t border-icat-line flex items-center gap-4">
                <SmartImage
                  localSrc={data.localAvatar}
                  fallbackSrc={data.fallbackAvatar}
                  alt={data.person}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-icat-sky shrink-0"
                />
                <div>
                  <p className="font-display font-bold text-base text-icat-dark">{data.person}</p>
                  <p className="text-xs font-medium text-icat-slate mt-0.5">{data.prog}</p>
                  <p className="text-xs font-bold text-icat-blue mt-0.5">{data.studio}</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* Curved SVG Bottom Transition into AdmissionsCTA (#1746A2) */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none z-10">
        <svg viewBox="0 0 1440 96" fill="none" className="w-full h-14 sm:h-20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 54C360 110 1080 -12 1440 44V96H0V54Z" fill="#1746A2" />
        </svg>
      </div>
    </section>
  );
};
