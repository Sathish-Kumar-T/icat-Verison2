import React from 'react';
import { MapPin, Quote } from 'lucide-react';
import { CAMPUSES, CampusKey } from '../../data/siteData';
import { SmartImage } from '../SmartImage';
import './Campuses.css';

interface CampusHorizontalCard {
  key: CampusKey;
  city: string;
  landmark: string;
  address: string;
  cutoutImg: string;
  fallbackImg: string;
  bgGradient: string;
}

const CAMPUS_LOCATION_CARDS: CampusHorizontalCard[] = [
  {
    key: 'chennai',
    city: 'Chennai',
    landmark: 'Mylapore Campus',
    address: '153, Santhome High Road, Mylapore, Chennai 600 004',
    cutoutImg: '/assets/campuses/chennai-campus.png',
    fallbackImg: '/assets/campuses/campus-chennai.jpg',
    bgGradient: 'linear-gradient(145deg, #1D4ED8 0%, #1E3A8A 62%, #0B1C3D 100%)',
  },
  {
    key: 'bengaluru',
    city: 'Bengaluru',
    landmark: 'Bommanahalli Campus',
    address: '424, Bommanahalli, Hosur Main Road, Bengaluru 560 068',
    cutoutImg: '/assets/campuses/bengaluru-campus.png',
    fallbackImg: '/assets/campuses/campus-bengaluru.jpg',
    bgGradient: 'linear-gradient(145deg, #3B38A0 0%, #1D4ED8 60%, #102B5C 100%)',
  },
  {
    key: 'hyderabad',
    city: 'Hyderabad',
    landmark: 'L.B. Nagar Campus',
    address: 'Bahadurguda, Saroornagar, L.B. Nagar, Hyderabad 500 074',
    cutoutImg: '/assets/campuses/campus-hyderabad.jpg',
    fallbackImg: '/assets/campuses/campus-hyderabad.jpg',
    bgGradient: 'linear-gradient(145deg, #0284C7 0%, #1D4ED8 60%, #0B1C3D 100%)',
  },
];

export const Campuses: React.FC = () => {
  const voiceKeys: CampusKey[] = ['chennai', 'bengaluru', 'hyderabad'];

  return (
    <section
      id="campuses"
      className="icat-campuses-dark relative pt-12 pb-24 lg:pt-16 lg:pb-36 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 reveal-up">
          <span className="icat-eyebrow text-[#93C5FD]">
            Campuses &amp; Voices
          </span>
          <h2 className="icat-sec-heading text-[#DBEAFE] mb-3">
            Three Cities. One Creative Culture.
          </h2>
          <p className="icat-sec-sub text-[#93C5FD]">
            Studio-equipped campuses in Chennai, Bengaluru &amp; Hyderabad built for hands-on creative learning.
          </p>
        </div>

        {/* 3-Column Dark-Mode Horizontal Campus Location Cards (No Phone Numbers) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-16 homyz-tilt-grid">
          {CAMPUS_LOCATION_CARDS.map((card) => {
            const info = CAMPUSES[card.key];
            return (
              <article
                key={card.key}
                className="icat-hloc-dark-card homyz-tilt-card rounded-[12px] overflow-hidden grid grid-cols-12 items-stretch"
              >
                <div className="col-span-7 p-5 flex flex-col justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#93C5FD] mb-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{card.landmark}</span>
                    </span>
                    <h3 className="font-display font-semibold text-xl text-white mb-1.5">
                      {card.city}
                    </h3>
                    <p className="text-[13.5px] text-white/90 leading-relaxed">
                      {card.address}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {info.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-[#DBEAFE]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="col-span-5 relative flex items-end justify-center pt-3 px-2 pb-0 overflow-hidden"
                  style={{ background: card.bgGradient }}
                >
                  <SmartImage
                    localSrc={card.cutoutImg}
                    fallbackSrc={card.fallbackImg}
                    alt={`ICAT ${card.city} Campus`}
                    className={`w-full h-36 object-bottom ${
                      card.key === 'hyderabad'
                        ? 'object-cover rounded-t-[8px] shadow-md'
                        : 'object-contain drop-shadow-[0_10px_18px_rgba(4,10,24,0.65)]'
                    }`}
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* Dark-Mode 3-Column Student Voices Section */}
        <div className="pt-12 border-t border-white/12">
          <div className="text-center mb-9 reveal-up">
            <span className="icat-eyebrow text-[#93C5FD]">
              Student Voices
            </span>
            <h3 className="icat-type-h3 text-[#DBEAFE]">
              Heard Across Our Campuses
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 homyz-slide-list">
            {voiceKeys.map((key) => {
              const v = CAMPUSES[key];
              return (
                <article
                  key={key}
                  className="icat-voice-dark-card homyz-slide-row rounded-[12px] p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="w-9 h-9 rounded-[10px] bg-[#1D4ED8]/30 border border-[#60A5FA]/30 text-[#93C5FD] inline-flex items-center justify-center">
                        <Quote className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-semibold text-[#93C5FD]">
                        ICAT {key.charAt(0).toUpperCase() + key.slice(1)}
                      </span>
                    </div>
                    <blockquote className="font-display font-medium text-[15.5px] text-white/95 leading-relaxed">
                      {v.quote}
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-white/12 flex items-center gap-3">
                    <SmartImage
                      localSrc={v.localAvatar}
                      fallbackSrc={v.fallbackAvatar}
                      alt={v.person}
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-[#3B82F6]/45 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-sm text-white truncate">
                        {v.person}
                      </p>
                      <p className="text-xs font-medium text-white/85 truncate">
                        {v.prog}
                      </p>
                      <p className="text-xs font-semibold text-[#93C5FD] truncate">
                        {v.studio}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Curved SVG Bottom Wave Transition into White GraduationShowcase (#FFFFFF) */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none z-10" aria-hidden="true">
        <svg viewBox="0 0 1440 96" fill="none" className="w-full h-14 sm:h-20" preserveAspectRatio="none">
          <path d="M0 38C460 105 980 -10 1440 54V96H0V38Z" fill="#FFFFFF" />
        </svg>
      </div>
    </section>
  );
};
