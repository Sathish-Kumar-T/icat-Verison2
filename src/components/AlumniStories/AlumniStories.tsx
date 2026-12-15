import React, { useEffect, useRef } from 'react';
import { ALUMNI_STORIES, AlumniStoryItem } from '../../data/siteData';
import { SmartImage } from '../SmartImage';
import './AlumniStories.css';

const CompanyBadge: React.FC<{ logoKey: AlumniStoryItem['logoKey'] }> = ({ logoKey }) => {
  switch (logoKey) {
    case 'happyfox':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0 rounded-lg shadow-sm" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#FF6B2C" />
          <path d="M7 7.5H9.6V11H14.4V7.5H17V16.5H14.4V13.1H9.6V16.5H7V7.5Z" fill="#FFFFFF" />
        </svg>
      );
    case 'tcs':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0 rounded-lg shadow-sm" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#1746A2" />
          <path d="M5.5 8.5H12.5V10.5H10.2V16H7.8V10.5H5.5V8.5ZM13.4 12.2C13.4 10 14.9 8.4 17.2 8.4C18.1 8.4 18.8 8.7 19.3 9.1L18.4 10.8C18.1 10.5 17.7 10.3 17.2 10.3C16.1 10.3 15.6 11.1 15.6 12.2C15.6 13.4 16.2 14.1 17.2 14.1C17.8 14.1 18.2 13.9 18.6 13.6L19.4 15.2C18.8 15.8 18 16.1 17 16.1C14.8 16.1 13.4 14.5 13.4 12.2Z" fill="#FFFFFF" />
        </svg>
      );
    case 'illumine':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0 rounded-lg shadow-sm" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#7C3AED" />
          <rect x="10.5" y="7" width="3" height="10" rx="1.5" fill="#FFFFFF" />
          <circle cx="12" cy="5.2" r="1.2" fill="#C4B5FD" />
        </svg>
      );
    case 'xiaomi':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0 rounded-lg shadow-sm" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#FF6900" />
          <path d="M6.5 15.5V8.5H12.5C13.9 8.5 14.7 9.3 14.7 10.6V15.5H12.6V11C12.6 10.5 12.3 10.2 11.8 10.2H8.6V15.5H6.5ZM9.6 12H11.6V15.5H9.6V12ZM16 8.5H18V15.5H16V8.5Z" fill="#FFFFFF" />
        </svg>
      );
    case 'bebetta':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0 rounded-lg shadow-sm" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#102B5C" />
          <path d="M7.5 7.5H13.2C15 7.5 16.2 8.4 16.2 9.8C16.2 10.8 15.6 11.4 14.7 11.8C15.8 12.1 16.6 12.9 16.6 14.1C16.6 15.6 15.3 16.5 13.3 16.5H7.5V7.5ZM10 9.4V11.1H12.7C13.4 11.1 13.8 10.8 13.8 10.2C13.8 9.7 13.4 9.4 12.7 9.4H10ZM10 12.8V14.6H13C13.8 14.6 14.2 14.3 14.2 13.7C14.2 13.1 13.8 12.8 13 12.8H10Z" fill="#FFFFFF" />
        </svg>
      );
    case 'nextgen':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0 rounded-lg shadow-sm" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#3478F6" />
          <path d="M7 16V8H9.4L14.5 13.1V8H17V16H14.7L9.5 10.8V16H7Z" fill="#FFFFFF" />
        </svg>
      );
    case 'amazon':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0 rounded-lg shadow-sm" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#0B1C3D" />
          <path d="M12 6.8L15.8 14.2H13.5L12.8 12.7H10.1L9.4 14.2H7.2L11 6.8H12ZM10.8 11H12.1L11.5 9.4L10.8 11Z" fill="#FFFFFF" />
          <path d="M7.5 15.8C10.2 17.4 13.9 17.4 16.7 15.6" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'cognizant':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0 rounded-lg shadow-sm" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#1746A2" />
          <path d="M7.5 12L12.2 7.5H16.5L11.8 12L16.5 16.5H12.2L7.5 12Z" fill="#FFFFFF" />
        </svg>
      );
  }
};

const CARD_MILD_THEMES = [
  {
    cardBg: 'linear-gradient(180deg, #EFF6FF 0%, #DBEAFE 100%)',
    photoBg: 'linear-gradient(160deg, #DBEAFE 0%, #BFDBFE 100%)',
    border: '#BFDBFE',
    divider: 'rgba(29, 78, 216, 0.12)',
  },
  {
    cardBg: 'linear-gradient(180deg, #F5F3FF 0%, #EDE9FE 100%)',
    photoBg: 'linear-gradient(160deg, #E0E7FF 0%, #C7D2FE 100%)',
    border: '#DDD6FE',
    divider: 'rgba(109, 40, 217, 0.12)',
  },
  {
    cardBg: 'linear-gradient(180deg, #FDF2F8 0%, #FCE7F3 100%)',
    photoBg: 'linear-gradient(160deg, #FCE7F3 0%, #FBCFE8 100%)',
    border: '#FBCFE8',
    divider: 'rgba(219, 39, 119, 0.12)',
  },
  {
    cardBg: 'linear-gradient(180deg, #FFFBEB 0%, #FEF3C7 100%)',
    photoBg: 'linear-gradient(160deg, #FEF3C7 0%, #FDE68A 100%)',
    border: '#FDE68A',
    divider: 'rgba(217, 119, 6, 0.14)',
  },
  {
    cardBg: 'linear-gradient(180deg, #ECFDF5 0%, #D1FAE5 100%)',
    photoBg: 'linear-gradient(160deg, #D1FAE5 0%, #A7F3D0 100%)',
    border: '#A7F3D0',
    divider: 'rgba(5, 150, 105, 0.14)',
  },
  {
    cardBg: 'linear-gradient(180deg, #FFF7ED 0%, #FFEDD5 100%)',
    photoBg: 'linear-gradient(160deg, #FFEDD5 0%, #FED7AA 100%)',
    border: '#FED7AA',
    divider: 'rgba(234, 88, 12, 0.14)',
  },
  {
    cardBg: 'linear-gradient(180deg, #ECFEFF 0%, #CFFAFE 100%)',
    photoBg: 'linear-gradient(160deg, #CFFAFE 0%, #A5F3FC 100%)',
    border: '#A5F3FC',
    divider: 'rgba(8, 145, 178, 0.14)',
  },
];

export const AlumniStories: React.FC = () => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let offset = 0;
    let isPaused = false;
    let isDragging = false;
    let capturedPointerId: number | null = null;
    let startX = 0;
    let dragStartOffset = 0;
    let rafId = 0;
    const baseSpeed = 0.65;

    const normalize = () => {
      const half = track.scrollWidth / 2;
      if (half <= 0) return;
      while (offset <= -half) offset += half;
      while (offset > 0) offset -= half;
    };

    const tick = () => {
      if (!isPaused && !isDragging) {
        offset -= baseSpeed;
        normalize();
        track.style.transform = `translate3d(${offset}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onEnter = () => { isPaused = true; };
    const onLeave = () => { if (!isDragging) isPaused = false; };
    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      isPaused = true;
      capturedPointerId = null;
      startX = e.clientX;
      dragStartOffset = offset;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6 && capturedPointerId === null) {
        try {
          viewport.setPointerCapture(e.pointerId);
          capturedPointerId = e.pointerId;
        } catch {}
      }
      offset = dragStartOffset + dx;
      normalize();
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
    };
    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      isPaused = false;
      if (capturedPointerId !== null) {
        try { viewport.releasePointerCapture(capturedPointerId); } catch {}
        capturedPointerId = null;
      }
    };

    viewport.addEventListener('mouseenter', onEnter);
    viewport.addEventListener('mouseleave', onLeave);
    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointermove', onPointerMove);
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      viewport.removeEventListener('mouseenter', onEnter);
      viewport.removeEventListener('mouseleave', onLeave);
      viewport.removeEventListener('pointerdown', onPointerDown);
      viewport.removeEventListener('pointermove', onPointerMove);
      viewport.removeEventListener('pointerup', endDrag);
      viewport.removeEventListener('pointercancel', endDrag);
    };
  }, []);

  const cards = [...ALUMNI_STORIES, ...ALUMNI_STORIES];

  return (
    <section
      id="alumni-stories"
      className="relative bg-gradient-to-b from-[#F4F7FF] via-[#F7F3FF] to-[#EEF4FF] pt-12 pb-22 lg:pt-16 lg:pb-28 overflow-hidden"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-7 lg:mb-9 text-center reveal-up">
        <span className="icat-eyebrow text-[#1D4ED8]">
          Alumni &amp; Placement Stories
        </span>
        <h2 className="icat-sec-heading text-[#1F2937] mb-2.5">
          Real success, real stories
        </h2>
        <p className="icat-sec-sub text-[#4B5563] max-w-2xl mx-auto">
          From ICAT studios to leading global gaming, VFX, animation, and design teams.
        </p>
      </div>

      <div className="relative z-10 w-full">
        <div className="pointer-events-none hidden md:block absolute left-0 top-0 bottom-0 w-16 lg:w-28 bg-gradient-to-r from-[#F4F7FF] via-[#F5F5FF]/80 to-transparent z-20" />
        <div className="pointer-events-none hidden md:block absolute right-0 top-0 bottom-0 w-16 lg:w-28 bg-gradient-to-l from-[#EEF4FF] via-[#F4F3FF]/80 to-transparent z-20" />

        <div
          ref={viewportRef}
          className="stories-marquee-viewport relative overflow-hidden py-2 cursor-grab active:cursor-grabbing"
          aria-label="ICAT alumni placement stories marquee"
        >
          <div ref={trackRef} className="stories-marquee-track flex items-stretch gap-4 w-max px-4 sm:px-6">
            {cards.map((item, idx) => {
              const theme = CARD_MILD_THEMES[idx % CARD_MILD_THEMES.length];

              return (
                <article
                  key={`${item.name}-${idx}`}
                  style={{ background: theme.cardBg, borderColor: theme.border }}
                  className="story-card group w-[224px] sm:w-[246px] shrink-0 rounded-[12px] border shadow-[0_12px_28px_-14px_rgba(16,43,92,0.14)] overflow-hidden flex flex-col"
                >
                  {/* Larger, Brighter Portrait Area for High Person Visibility */}
                  <div
                    className="relative aspect-[4/4.35] overflow-hidden"
                    style={{ background: theme.photoBg }}
                  >
                    <SmartImage
                      localSrc={item.localImg}
                      fallbackSrc={item.fallbackImg}
                      alt={item.name}
                      loading="lazy"
                      draggable={false}
                      className="w-full h-full object-cover object-top brightness-[1.04] contrast-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-icat-midnight/35 to-transparent" />
                    <span className="story-package-pill absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-icat-midnight/90 backdrop-blur-md border border-white/20 font-display font-semibold text-[11px] text-white tracking-wide shadow-sm">
                      {item.packageLpa}
                    </span>
                  </div>

                  {/* Mild Tinted Bottom Metadata Area (Matches Card Color Theme) */}
                  <div className="p-3 flex flex-col gap-2">
                    <div>
                      <h3 className="font-display font-semibold text-[15px] text-[#0F172A] leading-tight truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs font-medium text-[#334155] mt-0.5 truncate">
                        {item.designation}
                      </p>
                    </div>

                    <div
                      style={{ borderColor: theme.divider }}
                      className="pt-2 border-t flex items-center gap-2"
                    >
                      <CompanyBadge logoKey={item.logoKey} />
                      <div className="min-w-0 flex items-baseline gap-1.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 shrink-0">
                          @
                        </span>
                        <span className="font-display font-semibold text-[13px] text-[#102B5C] truncate">
                          {item.company}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Curved SVG Bottom Transition carrying exact section-bg.jpg pattern into StudentWorks */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none z-10">
        <svg viewBox="0 0 1440 96" fill="none" className="w-full h-14 sm:h-20" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id="alumToWorksBg" patternUnits="userSpaceOnUse" width="1440" height="460">
              <image href="/assets/section-bg.jpg" x="0" y="0" width="1440" height="460" preserveAspectRatio="xMidYMid slice" />
            </pattern>
          </defs>
          <path d="M0 60C420 -8 1020 108 1440 28V96H0V60Z" fill="url(#alumToWorksBg)" />
          <path d="M0 60C420 -8 1020 108 1440 28V96H0V60Z" fill="rgba(7, 18, 43, 0.48)" />
        </svg>
      </div>
    </section>
  );
};
