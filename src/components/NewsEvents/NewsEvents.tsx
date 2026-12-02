import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import './NewsEvents.css';

export interface EventPhotoItem {
  id: string;
  /**
   * Manual GitHub image filename (without extension).
   * Upload to public/assets/events/<imageSlug>.jpg (or .png / .webp).
   */
  imageSlug: string;
  /** Short label displayed on the collapsed vertical strip (desktop) */
  shortTitle: string;
  /** Exact full event name from icat.ac.in News & Events Highlights */
  title: string;
  fallbackSrc: string;
}

interface NewsEventsProps {
  /** Choose 'dark' (#0B1C3D midnight-navy) or 'light' (white -> #EEF4FF) */
  theme?: 'dark' | 'light';
  /** Optional custom event photos */
  events?: EventPhotoItem[];
}

// 6 Curated Official News & Events Highlights from https://www.icat.ac.in/default.aspx
// Rename your real photos to match each imageSlug and upload to public/assets/events/ in GitHub.
const DEFAULT_EVENTS: EventPhotoItem[] = [
  {
    id: 'ev-1',
    imageSlug: 'animation-expo-2026',
    shortTitle: 'Animation Expo 2026',
    title: 'Animation Expo 2026, Chennai',
    fallbackSrc:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'ev-2',
    imageSlug: 'kampus-360-2026',
    shortTitle: 'Kampus 360° 2026',
    title: 'Kampus 360°: September - October 2026 @ ICAT',
    fallbackSrc:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'ev-3',
    imageSlug: 'anti-drugs-awareness-2026',
    shortTitle: 'Anti-Drugs Awareness',
    title:
      'Anti-Narcotics & Anti-Drugs Awareness Program for 500 Students 2026 @ ICAT, Hyderabad',
    fallbackSrc:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'ev-4',
    imageSlug: 'fashion-expo-2026',
    shortTitle: 'Fashion Expo 2026',
    title: 'Fashion Expo 2026, Chennai',
    fallbackSrc:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'ev-5',
    imageSlug: 'media-catalyst-award-2026',
    shortTitle: 'Media Catalyst 2026 Award',
    title:
      'Our Dean Mrs. Lakshmi was Honored with Media Catalyst 2026 Award by Loyola College.',
    fallbackSrc:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'ev-6',
    imageSlug: 'graduation-showcase-2026',
    shortTitle: '18th Graduation Showcase',
    title:
      '18th Graduation Showcase 2026 of ICAT College of Design & Media, Chennai',
    fallbackSrc:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
  },
];

/**
 * Automatically checks /assets/events/<imageSlug>.jpg, .png, then .webp
 * before falling back to the remote preview image.
 */
function EventPhoto({
  imageSlug,
  fallbackSrc,
  alt,
}: {
  imageSlug: string;
  fallbackSrc: string;
  alt: string;
}) {
  const candidates = [
    `/assets/events/${imageSlug}.jpg`,
    `/assets/events/${imageSlug}.png`,
    `/assets/events/${imageSlug}.webp`,
    fallbackSrc,
  ];
  const [candidateIdx, setCandidateIdx] = useState(0);

  useEffect(() => {
    setCandidateIdx(0);
  }, [imageSlug, fallbackSrc]);

  return (
    <img
      src={candidates[candidateIdx] ?? fallbackSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => {
        setCandidateIdx((prev) =>
          prev < candidates.length - 1 ? prev + 1 : prev
        );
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

  // Lock background scroll & handle keyboard navigation while Lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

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
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, events.length]);

  // Track active mobile/tablet card on horizontal snap scroll
  const handleMobileScroll = () => {
    const el = accordionRef.current;
    if (!el || window.innerWidth > 1023) return;
    const firstCard = el.querySelector<HTMLElement>('.icat-events-panel');
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 12;
    const idx = Math.round(el.scrollLeft / step);
    setMobileIndex(Math.max(0, Math.min(events.length - 1, idx)));
  };

  const scrollToMobileCard = (idx: number) => {
    const el = accordionRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(events.length - 1, idx));
    const firstCard = el.querySelector<HTMLElement>('.icat-events-panel');
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 12;
    el.scrollTo({ left: clamped * step, behavior: 'smooth' });
    setMobileIndex(clamped);
  };

  const handlePanelClick = (idx: number) => {
    // On mobile & tablet, cards are already expanded in the swipe deck — tap opens Lightbox directly
    if (typeof window !== 'undefined' && window.innerWidth <= 1023) {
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
              Swipe or use arrows &bull; Tap photo to zoom
            </span>
          </p>
        </div>

        {/* Desktop: 6-Col Expanding Accordion | Mobile/Tablet: Horizontal Snap-Swipe Deck */}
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
                onMouseEnter={() => {
                  if (window.innerWidth > 1023) setActiveIndex(idx);
                }}
                onFocus={() => {
                  if (window.innerWidth > 1023) setActiveIndex(idx);
                }}
                onClick={() => handlePanelClick(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handlePanelClick(idx);
                  }
                }}
              >
                <EventPhoto
                  imageSlug={item.imageSlug}
                  fallbackSrc={item.fallbackSrc}
                  alt={item.title}
                />

                <div className="icat-events-scrim" aria-hidden="true" />

                {/* Collapsed Vertical Strip Label (Desktop Only — No Number) */}
                <div className="icat-events-collapsed" aria-hidden={isActive}>
                  <span className="icat-events-vertical-title">{item.shortTitle}</span>
                </div>

                {/* Expanded Photo-First Overlay (No Date/Location Tag) */}
                <div className="icat-events-expanded">
                  <div className="icat-events-top-bar">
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

        {/* Mobile & Tablet Controls: Pagination Dots + Thumb-Friendly Arrows */}
        <div className="icat-events-mobile-controls" aria-label="Event gallery navigation">
          <div className="icat-events-dots">
            {events.map((ev, idx) => (
              <button
                key={ev.id}
                type="button"
                aria-label={`Go to event: ${ev.shortTitle}`}
                className={`icat-events-dot${idx === mobileIndex ? ' is-active' : ''}`}
                onClick={() => scrollToMobileCard(idx)}
              />
            ))}
          </div>

          <div className="icat-events-mobile-arrows">
            <button
              type="button"
              className="icat-events-arrow-btn"
              disabled={mobileIndex <= 0}
              onClick={() => scrollToMobileCard(mobileIndex - 1)}
              aria-label="Previous event"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icat-events-arrow-btn"
              disabled={mobileIndex >= events.length - 1}
              onClick={() => scrollToMobileCard(mobileIndex + 1)}
              aria-label="Next event"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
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
                imageSlug={activeLightboxItem.imageSlug}
                fallbackSrc={activeLightboxItem.fallbackSrc}
                alt={activeLightboxItem.title}
              />
            </div>

            <div className="icat-events-lightbox-footer">
              <h3 className="icat-events-lightbox-title">
                {activeLightboxItem.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default NewsEvents;
