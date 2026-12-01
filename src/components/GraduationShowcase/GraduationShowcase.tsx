import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, X } from 'lucide-react';
import './GraduationShowcase.css';

gsap.registerPlugin(ScrollTrigger);

export interface ShowcasePhoto {
  id: string;
  tag: string;
  caption: string;
  campus: string;
  localSrc: string;
  fallbackSrc: string;
}

interface GraduationShowcaseProps {
  onViewMore?: () => void;
  viewMoreHref?: string;
  /** Shows the curved SVG wave at the bottom transitioning into #1746A2 (AdmissionsCTA) */
  showBottomWave?: boolean;
}

const TOP_ROW_PHOTOS: ShowcasePhoto[] = [
  {
    id: 'gs-1',
    tag: 'Photography Gallery',
    caption: 'Industry veterans reviewing student photography exhibitions',
    campus: 'Chennai',
    localSrc: '/assets/showcase/showcase-01.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'gs-2',
    tag: 'Live Game Demo',
    caption: 'Playtesting original student-built console & PC titles',
    campus: 'Bengaluru',
    localSrc: '/assets/showcase/showcase-02.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'gs-3',
    tag: 'Industry Jury',
    caption: 'Global studio directors critiquing final capstone portfolios',
    campus: 'Chennai',
    localSrc: '/assets/showcase/showcase-03.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'gs-4',
    tag: 'Inauguration',
    caption: 'Traditional lamp lighting opening the Annual Graduation Showcase',
    campus: 'Hyderabad',
    localSrc: '/assets/showcase/showcase-04.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'gs-5',
    tag: 'Design Showcase',
    caption: 'UI/UX, Fashion & Spatial Design installations on the floor',
    campus: 'Bengaluru',
    localSrc: '/assets/showcase/showcase-05.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85',
  },
];

const BOTTOM_ROW_PHOTOS: ShowcasePhoto[] = [
  {
    id: 'gs-6',
    tag: 'VFX & Animation',
    caption: 'Big-screen showreel screenings for recruiting studios',
    campus: 'Hyderabad',
    localSrc: '/assets/showcase/showcase-06.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'gs-7',
    tag: 'Proud ICATians',
    caption: 'Graduating cohorts celebrating 3 years of studio craft',
    campus: 'Chennai',
    localSrc: '/assets/showcase/showcase-07.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'gs-8',
    tag: 'Spatial & Interior',
    caption: 'Scale models and architectural walkthrough displays',
    campus: 'Bengaluru',
    localSrc: '/assets/showcase/showcase-08.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'gs-9',
    tag: 'Studio Critiques',
    caption: 'One-on-one portfolio reviews with art directors and leads',
    campus: 'Chennai',
    localSrc: '/assets/showcase/showcase-09.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'gs-10',
    tag: 'Awards Night',
    caption: 'Honouring best student films, games, and design portfolios',
    campus: 'Hyderabad',
    localSrc: '/assets/showcase/showcase-10.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85',
  },
];

function ShowcaseImage({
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

export function GraduationShowcase({
  onViewMore,
  viewMoreHref = '#works',
  showBottomWave = true,
}: GraduationShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const topRowRef = useRef<HTMLDivElement | null>(null);
  const bottomRowRef = useRef<HTMLDivElement | null>(null);
  const [activePhoto, setActivePhoto] = useState<ShowcasePhoto | null>(null);

  // Desktop: GSAP ScrollTrigger Dual-Row Parallax | Mobile: Native Touch Swipe
  useEffect(() => {
    const section = sectionRef.current;
    const topRow = topRowRef.current;
    const bottomRow = bottomRowRef.current;
    if (!section || !topRow || !bottomRow) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      // Top row glides smoothly LEFT on scroll
      gsap.fromTo(
        topRow,
        { xPercent: 3 },
        {
          xPercent: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        }
      );

      // Bottom row glides smoothly RIGHT on scroll
      gsap.fromTo(
        bottomRow,
        { xPercent: -14 },
        {
          xPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  // Close lightbox on Escape key
  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto]);

  const handleViewMoreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onViewMore) {
      e.preventDefault();
      onViewMore();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="graduation-showcase"
      className="icat-showcase-section"
      aria-labelledby="icat-showcase-heading"
    >
      {/* Subtle Organic Blue & Violet Ambient Glows */}
      <div className="icat-showcase-glow icat-showcase-glow--left" aria-hidden="true" />
      <div className="icat-showcase-glow icat-showcase-glow--right" aria-hidden="true" />

      {/* Centered Editorial Header */}
      <div className="icat-showcase-header reveal-up">
        <span className="icat-showcase-eyebrow">
          <span className="icat-showcase-eyebrow-dot" aria-hidden="true" />
          <span>Graduation Showcase</span>
        </span>
        <h2 id="icat-showcase-heading" className="icat-showcase-title">
          We are Proud <span className="icat-showcase-accent">ICATians</span>
        </h2>
        <p className="icat-showcase-sub">
          Annual exhibitions across Chennai, Bengaluru &amp; Hyderabad where graduating creators present films, games, and design portfolios to industry leaders.
        </p>
      </div>

      {/* Dual-Row Parallax Gallery */}
      <div className="icat-showcase-stage">
        <div className="icat-showcase-fade icat-showcase-fade--left" aria-hidden="true" />
        <div className="icat-showcase-fade icat-showcase-fade--right" aria-hidden="true" />

        {/* TOP ROW — Drifts Left */}
        <div className="icat-showcase-row-wrap">
          <div ref={topRowRef} className="icat-showcase-row">
            {TOP_ROW_PHOTOS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                className="icat-showcase-card"
                onClick={() => setActivePhoto(photo)}
                aria-label={`View ${photo.tag}: ${photo.caption}`}
              >
                <ShowcaseImage
                  localSrc={photo.localSrc}
                  fallbackSrc={photo.fallbackSrc}
                  alt={photo.caption}
                />
                <div className="icat-showcase-card-scrim" aria-hidden="true" />
                <div className="icat-showcase-card-meta">
                  <span className="icat-showcase-pill">{photo.tag}</span>
                  <span className="icat-showcase-campus">{photo.campus}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* BOTTOM ROW — Drifts Right */}
        <div className="icat-showcase-row-wrap">
          <div ref={bottomRowRef} className="icat-showcase-row">
            {BOTTOM_ROW_PHOTOS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                className="icat-showcase-card"
                onClick={() => setActivePhoto(photo)}
                aria-label={`View ${photo.tag}: ${photo.caption}`}
              >
                <ShowcaseImage
                  localSrc={photo.localSrc}
                  fallbackSrc={photo.fallbackSrc}
                  alt={photo.caption}
                />
                <div className="icat-showcase-card-scrim" aria-hidden="true" />
                <div className="icat-showcase-card-meta">
                  <span className="icat-showcase-pill">{photo.tag}</span>
                  <span className="icat-showcase-campus">{photo.campus}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Centered "View More" Pill CTA */}
      <div className="icat-showcase-footer reveal-up">
        <a
          href={viewMoreHref}
          onClick={handleViewMoreClick}
          className="icat-showcase-cta"
        >
          <span>View More</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>

      {/* Curved SVG Bottom Wave Transition into Final Admissions CTA (#1746A2) */}
      {showBottomWave && (
        <div className="icat-showcase-wave" aria-hidden="true">
          <svg
            viewBox="0 0 1440 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path d="M0 54C360 110 1080 -12 1440 44V96H0V54Z" fill="#1746A2" />
          </svg>
        </div>
      )}

      {/* Built-In Lightbox Modal */}
      {activePhoto && (
        <div
          className="icat-showcase-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.tag}
        >
          <div
            className="icat-showcase-lightbox-backdrop"
            onClick={() => setActivePhoto(null)}
          />
          <div className="icat-showcase-lightbox-panel">
            <button
              type="button"
              className="icat-showcase-lightbox-close"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo preview"
            >
              <X size={18} />
            </button>
            <div className="icat-showcase-lightbox-media">
              <ShowcaseImage
                localSrc={activePhoto.localSrc}
                fallbackSrc={activePhoto.fallbackSrc}
                alt={activePhoto.caption}
              />
            </div>
            <div className="icat-showcase-lightbox-info">
              <div>
                <span className="icat-showcase-lightbox-tag">{activePhoto.tag}</span>
                <p className="icat-showcase-lightbox-caption">{activePhoto.caption}</p>
              </div>
              <span className="icat-showcase-lightbox-campus">ICAT {activePhoto.campus}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default GraduationShowcase;
