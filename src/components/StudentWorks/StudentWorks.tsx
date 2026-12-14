import React, { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { STUDENT_WORKS, StudentWorkItem, WorkFilterKey } from '../../data/siteData';
import { SmartImage } from '../SmartImage';
import './StudentWorks.css';

interface StudentWorksProps {
  onSelectWork: (work: StudentWorkItem) => void;
}

const WORK_FILTERS: { key: WorkFilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'animation-vfx', label: 'Animation & VFX' },
  { key: 'games', label: 'Games' },
  { key: 'uiux-design', label: 'UI/UX & Design' },
  { key: '3d', label: '3D' }
];

export const StudentWorks: React.FC<StudentWorksProps> = ({ onSelectWork }) => {
  const [filter, setFilter] = useState<WorkFilterKey>('all');
  const items = filter === 'all' ? STUDENT_WORKS : STUDENT_WORKS.filter((w) => w.filter === filter);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter]);

  return (
    <section id="works" className="relative bg-icat-midnight text-white pt-16 pb-28 lg:pt-24 lg:pb-36 overflow-hidden">
      <div className="pointer-events-none absolute top-16 -right-24 w-[30rem] h-[30rem] rounded-full bg-icat-violet/20 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-icat-blue/25 blur-[130px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 reveal-up">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD] mb-2.5">
              Student Showcase
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              Made by ICAT Students.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter Student Works">
            {WORK_FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-icat-dark shadow-sm'
                      : 'bg-white/10 text-white/85 hover:bg-white/20'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={
            items.length <= 2
              ? 'grid grid-cols-1 md:grid-cols-2 gap-6 homyz-tilt-grid'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 homyz-tilt-grid'
          }
        >
          {items.map((w) => (
            <article
              key={w.id}
              onClick={() => onSelectWork(w)}
              className="work-tile homyz-tilt-card group relative flex flex-col rounded-2xl overflow-hidden bg-[#0D1E40] border border-white/10 cursor-pointer"
            >
              <div className="work-tile-media relative w-full aspect-video overflow-hidden bg-[#08142B]">
                <SmartImage
                  localSrc={w.localImg}
                  fallbackSrc={w.fallbackImg}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="work-tile-backdrop absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-85 pointer-events-none select-none"
                />
                <SmartImage
                  localSrc={w.localImg}
                  fallbackSrc={w.fallbackImg}
                  alt={w.discipline}
                  loading="lazy"
                  className="work-tile-img relative z-10 w-full h-full object-contain"
                />
              </div>

              <div className="px-5 py-4 flex items-center justify-between gap-3 bg-gradient-to-b from-[#0D1E40] to-[#08152E] border-t border-white/[0.08]">
                <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug tracking-tight">
                  {w.discipline}
                </h3>
                <ArrowUpRight className="w-4 h-4 text-[#93C5FD] shrink-0 opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Curved SVG Bottom Transition into Campuses (#FFFFFF) */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none z-10">
        <svg viewBox="0 0 1440 96" fill="none" className="w-full h-14 sm:h-20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 38C460 105 980 -10 1440 54V96H0V38Z" fill="#FFFFFF" />
        </svg>
      </div>
    </section>
  );
};
