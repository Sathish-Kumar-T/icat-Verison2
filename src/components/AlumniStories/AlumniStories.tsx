import React, { useEffect, useRef, useState } from 'react';
import { MoveHorizontal, Play, X } from 'lucide-react';
import { ALUMNI_STORIES, AlumniStoryItem } from '../../data/siteData';
import { SmartImage } from '../SmartImage';
import './AlumniStories.css';

const ALUMNI_VIDEO_MAP: Record<
  AlumniStoryItem['logoKey'],
  { videoId: string; highlight: string }
> = {
  happyfox: {
    videoId: 's0p6CkjrpXw',
    highlight: 'Product design sprints & portfolio reviews at ICAT prepared me for SaaS UI/UX.',
  },
  tcs: {
    videoId: 'u8r5sL_OOmQ',
    highlight: 'Hands-on multimedia mentorship built the foundation for enterprise design teams.',
  },
  illumine: {
    videoId: 's0p6CkjrpXw',
    highlight: 'The studio critiques pushed my interaction design craft to industry standards.',
  },
  xiaomi: {
    videoId: 'u8r5sL_OOmQ',
    highlight: 'Brand design workshops and real briefs helped me land my graphic design role.',
  },
  bebetta: {
    videoId: 'Q_uQwB8wZ0g',
    highlight: 'Real-time 3D pipelines and asset reviews made the transition to game art seamless.',
  },
  nextgen: {
    videoId: 'Q_uQwB8wZ0g',
    highlight: 'Playable game prototypes and jury feedback shaped my game design portfolio.',
  },
  amazon: {
    videoId: 'aHwPbxNokcw',
    highlight: 'Production-grade animation & VFX training laid the foundation for my studio career.',
  },
  cognizant: {
    videoId: 'G2BjXDc5rfo',
    highlight: 'Cross-disciplinary creative studios helped me build a standout multimedia reel.',
  },
};

const CompanyBadge: React.FC<{ logoKey: AlumniStoryItem['logoKey'] }> = ({ logoKey }) => {
  switch (logoKey) {
    case 'happyfox':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#FF6B2C" />
          <path d="M7 7.5H9.6V11H14.4V7.5H17V16.5H14.4V13.1H9.6V16.5H7V7.5Z" fill="#FFFFFF" />
        </svg>
      );
    case 'tcs':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#1746A2" />
          <path d="M5.5 8.5H12.5V10.5H10.2V16H7.8V10.5H5.5V8.5ZM13.4 12.2C13.4 10 14.9 8.4 17.2 8.4C18.1 8.4 18.8 8.7 19.3 9.1L18.4 10.8C18.1 10.5 17.7 10.3 17.2 10.3C16.1 10.3 15.6 11.1 15.6 12.2C15.6 13.4 16.2 14.1 17.2 14.1C17.8 14.1 18.2 13.9 18.6 13.6L19.4 15.2C18.8 15.8 18 16.1 17 16.1C14.8 16.1 13.4 14.5 13.4 12.2Z" fill="#FFFFFF" />
        </svg>
      );
    case 'illumine':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#7C3AED" />
          <rect x="10.5" y="7" width="3" height="10" rx="1.5" fill="#FFFFFF" />
          <circle cx="12" cy="5.2" r="1.2" fill="#C4B5FD" />
        </svg>
      );
    case 'xiaomi':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#FF6900" />
          <path d="M6.5 15.5V8.5H12.5C13.9 8.5 14.7 9.3 14.7 10.6V15.5H12.6V11C12.6 10.5 12.3 10.2 11.8 10.2H8.6V15.5H6.5ZM9.6 12H11.6V15.5H9.6V12ZM16 8.5H18V15.5H16V8.5Z" fill="#FFFFFF" />
        </svg>
      );
    case 'bebetta':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#102B5C" />
          <path d="M7.5 7.5H13.2C15 7.5 16.2 8.4 16.2 9.8C16.2 10.8 15.6 11.4 14.7 11.8C15.8 12.1 16.6 12.9 16.6 14.1C16.6 15.6 15.3 16.5 13.3 16.5H7.5V7.5ZM10 9.4V11.1H12.7C13.4 11.1 13.8 10.8 13.8 10.2C13.8 9.7 13.4 9.4 12.7 9.4H10ZM10 12.8V14.6H13C13.8 14.6 14.2 14.3 14.2 13.7C14.2 13.1 13.8 12.8 13 12.8H10Z" fill="#FFFFFF" />
        </svg>
      );
    case 'nextgen':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#3478F6" />
          <path d="M7 16V8H9.4L14.5 13.1V8H17V16H14.7L9.5 10.8V16H7Z" fill="#FFFFFF" />
        </svg>
      );
    case 'amazon':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#0B1C3D" />
          <path d="M12 6.8L15.8 14.2H13.5L12.8 12.7H10.1L9.4 14.2H7.2L11 6.8H12ZM10.8 11H12.1L11.5 9.4L10.8 11Z" fill="#FFFFFF" />
          <path d="M7.5 15.8C10.2 17.4 13.9 17.4 16.7 15.6" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'cognizant':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#1746A2" />
          <path d="M7.5 12L12.2 7.5H16.5L11.8 12L16.5 16.5H12.2L7.5 12Z" fill="#FFFFFF" />
        </svg>
      );
  }
};

export const AlumniStories: React.FC = () => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const didDragRef = useRef(false);
  const modalOpenRef = useRef(false);
  const [selectedStory, setSelectedStory] = useState<AlumniStoryItem | null>(null);

  useEffect(() => {
    modalOpenRef.current = Boolean(selectedStory);
    if (!selectedStory) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedStory(null);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedStory]);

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
      if (!isPaused && !isDragging && !modalOpenRef.current) {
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
      didDragRef.current = false;
      capturedPointerId = null;
      startX = e.clientX;
      dragStartOffset = offset;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) {
        didDragRef.current = true;
        if (capturedPointerId === null) {
          try {
            viewport.setPointerCapture(e.pointerId);
            capturedPointerId = e.pointerId;
          } catch {}
        }
      }
      if (!didDragRef.current) return;
      offset = dragStartOffset + dx;
      normalize();
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
    };
    const endDrag = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      isPaused = false;
      if (capturedPointerId !== null) {
        try { viewport.releasePointerCapture(e.pointerId); } catch {}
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
  const activeVideoMeta = selectedStory ? ALUMNI_VIDEO_MAP[selectedStory.logoKey] : null;

  const handleSelectStory = (item: AlumniStoryItem) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    setSelectedStory(item);
  };

  return (
    <section
      id="alumni-stories"
      className="relative bg-gradient-to-b from-[#F4F7FF] via-[#F7F3FF] to-[#EEF4FF] pt-16 pb-28 lg:pt-24 lg:pb-36 overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[28rem] h-[28rem] rounded-full bg-icat-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-20 right-1/5 w-[26rem] h-[26rem] rounded-full bg-icat-violet/10 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 lg:mb-14 reveal-up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-icat-blue/10 border border-icat-blue/15 text-[11px] font-bold uppercase tracking-[0.18em] text-icat-blue mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-icat-accent" />
              <span>Alumni &amp; Placement Stories</span>
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-icat-dark tracking-[-0.025em] leading-[1.08]">
              Real success, real stories
            </h2>
            <p className="mt-3 text-base sm:text-lg text-icat-slate leading-relaxed">
              From ICAT studios to leading global gaming, VFX, animation, and design teams.
            </p>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2.5 text-xs font-medium text-icat-slate/80 pb-1">
            <MoveHorizontal className="w-4 h-4 text-icat-accent" />
            <span>Drag to explore &bull; Click any story to watch</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full">
        <div className="pointer-events-none hidden md:block absolute left-0 top-0 bottom-0 w-20 lg:w-32 bg-gradient-to-r from-[#F4F7FF] via-[#F5F5FF]/80 to-transparent z-20" />
        <div className="pointer-events-none hidden md:block absolute right-0 top-0 bottom-0 w-20 lg:w-32 bg-gradient-to-l from-[#EEF4FF] via-[#F4F3FF]/80 to-transparent z-20" />

        <div
          ref={viewportRef}
          className="stories-marquee-viewport relative overflow-hidden py-4 cursor-grab active:cursor-grabbing"
          aria-label="ICAT alumni placement stories marquee"
        >
          <div ref={trackRef} className="stories-marquee-track flex items-stretch gap-6 w-max px-4 sm:px-6">
            {cards.map((item, idx) => (
              <article
                key={`${item.name}-${idx}`}
                onClick={() => handleSelectStory(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedStory(item);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Watch featured video testimonial for ${item.name}, ${item.designation} at ${item.company}`}
                className="story-card group w-[255px] sm:w-[290px] shrink-0 rounded-[24px] bg-white border border-icat-blue/10 shadow-[0_14px_34px_-16px_rgba(16,43,92,0.12)] overflow-hidden flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-icat-accent"
              >
                <div className="relative aspect-[4/4.2] overflow-hidden bg-icat-sky">
                  <SmartImage
                    localSrc={item.localImg}
                    fallbackSrc={item.fallbackImg}
                    alt={item.name}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-icat-midnight/75 via-icat-midnight/25 to-transparent" />
                  <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 text-icat-dark font-display font-bold text-[11px] tracking-wide shadow-md transition-transform duration-300 group-hover:scale-105">
                    <span className="w-5 h-5 rounded-full bg-icat-blue text-white inline-flex items-center justify-center">
                      <Play className="w-2.5 h-2.5 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                    <span>Watch Story</span>
                  </span>
                </div>

                <div className="p-5 flex flex-col gap-3.5">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-icat-dark leading-tight truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-icat-slate mt-1 truncate">
                      {item.designation}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-icat-line/80 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <CompanyBadge logoKey={item.logoKey} />
                      <span className="font-display font-bold text-xs text-icat-dark truncate">
                        {item.company}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-icat-sky border border-icat-blue/15 font-display font-extrabold text-xs text-icat-blue whitespace-nowrap shrink-0">
                      {item.packageLpa}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Video Testimonial Modal */}
      {selectedStory && activeVideoMeta && (
        <div
          className="fixed inset-0 z-[1100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedStory.name} video testimonial`}
        >
          <div
            className="absolute inset-0 bg-icat-midnight/85 backdrop-blur-md"
            onClick={() => setSelectedStory(null)}
          />
          <div className="relative z-10 w-full max-w-3xl rounded-2xl overflow-hidden bg-[#08172F] border border-white/15 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedStory(null)}
              aria-label="Close video testimonial"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-icat-midnight/75 hover:bg-icat-red text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full bg-black aspect-video">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideoMeta.videoId}?autoplay=1&rel=0`}
                title={`${selectedStory.name} — ICAT alumni video testimonial`}
                className="w-full h-full border-0 block"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="font-display font-extrabold text-lg sm:text-xl leading-tight">
                    {selectedStory.name}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-icat-blue/30 border border-white/15 text-xs font-bold text-[#93C5FD]">
                    {selectedStory.packageLpa}
                  </span>
                </div>
                <p className="text-sm text-white/75 mt-1">
                  {selectedStory.designation} &bull; {selectedStory.company}
                </p>
                <p className="text-xs sm:text-sm text-white/65 italic mt-2 leading-relaxed">
                  &ldquo;{activeVideoMeta.highlight}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 shrink-0 self-start sm:self-center">
                <CompanyBadge logoKey={selectedStory.logoKey} />
                <span className="font-display font-bold text-xs text-white">
                  {selectedStory.company}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Curved SVG Bottom Transition into StudentWorks (#0B1C3D) */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none z-10">
        <svg viewBox="0 0 1440 96" fill="none" className="w-full h-14 sm:h-20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 60C420 -8 1020 108 1440 28V96H0V60Z" fill="#0B1C3D" />
        </svg>
      </div>
    </section>
  );
};
