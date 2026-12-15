import React from 'react';
import { Phone, Quote } from 'lucide-react';
import { CAMPUSES, CampusKey } from '../../data/siteData';
import { SmartImage } from '../SmartImage';
import './Campuses.css';

interface CampusHorizontalCard {
  key: CampusKey;
  city: string;
  address: string;
  phone: string;
  cutoutImg: string;
  fallbackImg: string;
  bgGradient: string;
}

const CAMPUS_LOCATION_CARDS: CampusHorizontalCard[] = [
  {
    key: 'chennai',
    city: 'Chennai',
    address: '153, Santhome High Road, Mylapore, Chennai 600 004',
    phone: '044 4293 4293',
    cutoutImg: '/assets/campuses/chennai-campus.png',
    fallbackImg: '/assets/campuses/campus-chennai.jpg',
    bgGradient: 'linear-gradient(145deg, #1D4ED8 0%, #1E3A8A 62%, #0B1C3D 100%)',
  },
  {
    key: 'bengaluru',
    city: 'Bengaluru',
    address: '424, Bommanahalli, Hosur Main Road, Bengaluru 560 068',
    phone: '080 4110 7755',
    cutoutImg: '/assets/campuses/bengaluru-campus.png',
    fallbackImg: '/assets/campuses/campus-bengaluru.jpg',
    bgGradient: 'linear-gradient(145deg, #3B38A0 0%, #1D4ED8 60%, #102B5C 100%)',
  },
  {
    key: 'hyderabad',
    city: 'Hyderabad',
    address: 'Bahadurguda, Saroornagar, L.B. Nagar, Hyderabad 500 074',
    phone: '040 24477 755',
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
      className="relative bg-gradient-to-b from-white via-[#F8FAFF] to-[#EFF6FF] pt-14 pb-16 lg:pt-20 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-11 reveal-up">
          <span className="icat-eyebrow text-[#1D4ED8]">
            Campuses &amp; Voices
          </span>
          <h2 className="icat-sec-heading text-[#1F2937] mb-3">
            Three Cities. One Creative Culture.
          </h2>
          <p className="icat-sec-sub text-[#4B5563]">
            Studio-equipped campuses in Chennai, Bengaluru &amp; Hyderabad built for hands-on creative learning.
          </p>
        </div>

        {/* 3-Column Horizontal Campus Location Cards (Screenshot 12.51.42 PM Style) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-14 homyz-tilt-grid">
          {CAMPUS_LOCATION_CARDS.map((card) => (
            <article
              key={card.key}
              className="icat-hloc-card homyz-tilt-card rounded-[12px] overflow-hidden border border-[#DCE4F2] bg-white shadow-sm grid grid-cols-12 items-stretch"
            >
              <div className="col-span-7 p-5 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-display font-semibold text-xl text-[#1F2937] mb-1.5">
                    {card.city}
                  </h3>
                  <p className="text-[13px] text-[#4B5563] leading-relaxed">
                    {card.address}
                  </p>
                </div>

                <a
                  href={`tel:${card.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#102B5C]"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>{card.phone}</span>
                </a>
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
                      : 'object-contain drop-shadow-[0_10px_18px_rgba(4,10,24,0.55)]'
                  }`}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Clean Modern 3-Column ICAT Student Voices Layout */}
        <div className="pt-10 border-t border-[#DCE4F2]">
          <div className="text-center mb-8 reveal-up">
            <span className="icat-eyebrow text-[#1D4ED8]">
              Student Voices
            </span>
            <h3 className="icat-type-h3 text-[#1F2937]">
              Heard Across Our Campuses
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 homyz-slide-list">
            {voiceKeys.map((key) => {
              const v = CAMPUSES[key];
              return (
                <article
                  key={key}
                  className="icat-voice-editorial-card homyz-slide-row rounded-[12px] bg-white border border-[#DCE4F2] p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="w-9 h-9 rounded-[10px] bg-[#EFF6FF] text-[#1D4ED8] inline-flex items-center justify-center">
                        <Quote className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-semibold text-[#1D4ED8]">
                        ICAT {key.charAt(0).toUpperCase() + key.slice(1)}
                      </span>
                    </div>
                    <blockquote className="font-display font-medium text-[15.5px] text-[#1F2937] leading-relaxed">
                      {v.quote}
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                    <SmartImage
                      localSrc={v.localAvatar}
                      fallbackSrc={v.fallbackAvatar}
                      alt={v.person}
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-[#DBEAFE] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-sm text-[#1F2937] truncate">
                        {v.person}
                      </p>
                      <p className="text-xs text-[#4B5563] truncate">
                        {v.prog}
                      </p>
                      <p className="text-xs font-semibold text-[#1D4ED8] truncate">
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
    </section>
  );
};
