import React, { useEffect, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import './NewsEvents.css';

export interface EventPhotoItem {
  id: string;
  num: string;
  date: string;
  city: string;
  /** Short label displayed on the collapsed vertical strip (desktop) */
  shortTitle: string;
  /** Exact full event name from icat.ac.in News & Events Highlights */
  title: string;
  localSrc: string;
  fallbackSrc: string;
}

interface NewsEventsProps {
  /** Choose 'dark' (#0B1C3D midnight-navy) or 'light' (white -> #EEF4FF) */
  theme?: 'dark' | 'light';
  /** Optional custom event photos */
  events?: EventPhotoItem[];
}

// 6 Curated Official News & Events Highlights from https://www.icat.ac.in/default.aspx
const DEFAULT_EVENTS: EventPhotoItem[] = [
  {
    id: 'ev-1',
    num: '01',
    date: '16 October 2027',
    city: 'Chennai',
    shortTitle: 'Animation Expo 2027',
    title: 'Animation Expo 2027, Chennai',
    localSrc: '/assets/events/event-01.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'ev-2',
    num: '02',
    date: 'September - October, 2027',
    city: 'ICAT Campuses',
    shortTitle: 'Kampus 360° 2027',
    title: 'Kampus 360°: September - October 2027 @ ICAT',
    localSrc: '/assets/events/event-02.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'ev-3',
    num: '03',
    date: '2027',
    city: 'Hyderabad',
    shortTitle: 'Anti-Drugs Awareness',
    title:
      'Anti-Narcotics & Anti-Drugs Awareness Program for 500 Students 2027 @ ICAT, Hyderabad',
    localSrc: '/assets/events/event-03.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'ev-4',
    num: '04',
    date: '08 August 2027',
    city: 'Chennai',
    shortTitle: 'Fashion Expo 2027',
    title: 'Fashion Expo 2027, Chennai',
    localSrc: '/assets/events/event-04.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'ev-5',
    num: '05',
    date: '14 March 2027',
    city: 'Chennai',
    shortTitle: 'Media Catalyst 2027 Award',
    title:
      'Our Dean Mrs. Lakshmi was Honored with Media Catalyst 2027 Award by Loyola College.',
    localSrc: '/assets/events/event-05.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'ev-6',
    num: '06',
    date: '07 February 2027',
    city: 'Chennai',
    shortTitle: '18th Graduation Showcase',
    title:
      '18th Graduation Showcase 2027 of ICAT College of Design & Media, Chennai',
    localSrc: '/assets/events/event-06.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
  },
];

function EventPhoto({
  localSrc,
  fallbackSrc,
  alt,
}: {
  localSrc: string;
  fallbackSrc: string;
  alt: string;
}) {
  const [src, setSrc] = useState(localSrc);

  useEffect(() => {
    setSrc(localSrc);
  }, [localSrc]);

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => {
        if (src !== fallbackSrc) setSrc(fallbackSrc);
      }}
    />
  );
}

export function NewsEvents({
  theme = 'dark',
  events = DEFAULT_EVENTS,
}: NewsEventsProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [mobileIndex, setMobileIndex] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const accordionRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % events.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + events.length) % events.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, events.length]);

  // Track active mobile card on horizontal snap scroll
  const handleMobileScroll = () => {
    const el = accordionRef.current;
    if (!el || window.innerWidth > 768) return;
    const firstCard = el.querySelector<HTMLElement>('.icat-events-panel');
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 12;
    const idx = Math.round(el.scrollLeft / step);
    setMobileIndex(Math.max(0, Math.min(events.length - 1, idx)));
  };

  const scrollToMobileCard = (idx: number) => {
    const el = accordionRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('.icat-events-panel');
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 12;
    el.scrollTo({ left: idx * step, behavior: 'smooth' });
    setMobileIndex(idx);
  };

  const handlePanelClick = (idx: number) => {
    // On mobile, cards are already expanded in the swipe deck — tap opens Lightbox directly
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      setLightboxIndex(idx);
      return;
    }
    if (activeIndex !== idx) {
      setActiveIndex(idx);
    } else {
      setLightboxIndex(idx);
    }
  };

  // Touch swipe left/right inside Lightbox
  const handleLightboxTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleLightboxTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || lightboxIndex === null) return;
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        setLightboxIndex((lightboxIndex + 1) % events.length);
      } else {
        setLightboxIndex((lightboxIndex - 1 + events.length) % events.length);
      }
    }
    touchStartXRef.current = null;
  };

  const activeLightboxItem =
    lightboxIndex !== null ? events[lightboxIndex] : null;

  return (
    <section
      id="news"
      className={`icat-events-section icat-events-section--${theme}`}
      aria-labelledby="icat-events-heading"
    >
      {/* Subtle ICAT Blue & Violet Ambient Glows */}
      <div className="icat-events-glow icat-events-glow--left" aria-hidden="true" />
      <div className="icat-events-glow icat-events-glow--right" aria-hidden="true" />

      <div className="icat-events-container">
        {/* Clean Minimal Gallery Header */}
        <div className="icat-events-header reveal-up">
          <div>
            <span className="icat-events-eyebrow">
              <span className="icat-events-eyebrow-dot" aria-hidden="true" />
              <span>News &amp; Events</span>
            </span>
            <h2 id="icat-events-heading" className="icat-events-title">
              Highlights <span className="icat-events-accent">@ ICAT</span>
            </h2>
          </div>

          <p className="icat-events-hint">
            <span className="icat-events-hint-desktop">
              Hover any photo to expand &bull; Click for full screen
            </span>
            <span className="icat-events-hint-mobile">
              Swipe to explore &bull; Tap photo to zoom
            </span>
          </p>
        </div>

        {/* Desktop: 6-Col Expanding Accordion | Mobile: Horizontal Snap-Swipe Deck */}
        <div
          ref={accordionRef}
          className="icat-events-accordion"
          role="list"
          onScroll={handleMobileScroll}
        >
          {events.map((item, idx) => {
            const isActive = idx === activeIndex;

            return (
              <div
                key={item.id}
                role="listitem"
                tabIndex={0}
                aria-expanded={isActive}
                className={`icat-events-panel${isActive ? ' is-active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => handlePanelClick(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handlePanelClick(idx);
                  }
                }}
              >
                <EventPhoto
                  localSrc={item.localSrc}
                  fallbackSrc={item.fallbackSrc}
                  alt={item.title}
                />

                <div className="icat-events-scrim" aria-hidden="true" />

                {/* Collapsed Vertical Strip Label (Desktop Only) */}
                <div className="icat-events-collapsed" aria-hidden={isActive}>
                  <span className="icat-events-num">{item.num}</span>
                  <span className="icat-events-vertical-title">{item.shortTitle}</span>
                </div>

                {/* Expanded Photo-First Overlay (Always visible on Mobile) */}
                <div className="icat-events-expanded">
                  <div className="icat-events-top-bar">
                    <span className="icat-events-badge">
                      <Calendar size={12} aria-hidden="true" />
                      <span>{item.date}</span>
                      <span className="icat-events-sep">&bull;</span>
                      <span>{item.city}</span>
                    </span>

                    <button
                      type="button"
                      className="icat-events-zoom-btn"
                      aria-label={`Open ${item.title} in full screen`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIndex(idx);
                      }}
                    >
                      <Maximize2 size={15} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="icat-events-bottom-bar">
                    <h3 className="icat-events-card-title">{item.title}</h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile-Only Pagination Dots + Counter */}
        <div className="icat-events-mobile-controls" aria-label="Event gallery navigation">
          <div className="icat-events-dots">
            {events.map((ev, idx) => (
              <button
                key={ev.id}
                type="button"
                aria-label={`Go to event ${idx + 1}: ${ev.shortTitle}`}
                className={`icat-events-dot${idx === mobileIndex ? ' is-active' : ''}`}
                onClick={() => scrollToMobileCard(idx)}
              />
            ))}
          </div>
          <span className="icat-events-mobile-counter">
            0{mobileIndex + 1} / 0{events.length}
          </span>
        </div>
      </div>

      {/* Full-Screen Photo Gallery Lightbox (Touch Swipe Supported) */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="icat-events-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
        >
          <div
            className="icat-events-lightbox-backdrop"
            onClick={() => setLightboxIndex(null)}
          />

          <div
            className="icat-events-lightbox-panel"
            onTouchStart={handleLightboxTouchStart}
            onTouchEnd={handleLightboxTouchEnd}
          >
            <button
              type="button"
              className="icat-events-lightbox-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery preview"
            >
              <X size={18} />
            </button>

            <button
              type="button"
              className="icat-events-lightbox-nav icat-events-lightbox-nav--prev"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + events.length) % events.length
                )
              }
              aria-label="Previous event photo"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              className="icat-events-lightbox-nav icat-events-lightbox-nav--next"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % events.length)
              }
              aria-label="Next event photo"
            >
              <ChevronRight size={20} />
            </button>

            <div className="icat-events-lightbox-media">
              <EventPhoto
                localSrc={activeLightboxItem.localSrc}
                fallbackSrc={activeLightboxItem.fallbackSrc}
                alt={activeLightboxItem.title}
              />
            </div>

            <div className="icat-events-lightbox-footer">
              <div>
                <span className="icat-events-lightbox-meta">
                  {activeLightboxItem.date} &bull; {activeLightboxItem.city}
                </span>
                <h3 className="icat-events-lightbox-title">
                  {activeLightboxItem.title}
                </h3>
              </div>
              <span className="icat-events-lightbox-counter">
                {activeLightboxItem.num} / 0{events.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default NewsEvents;
