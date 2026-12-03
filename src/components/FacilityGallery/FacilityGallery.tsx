import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { FacilitySlide } from '../../data/programDetails';

interface FacilityGalleryProps {
  campusLabel: string;
  programmeTitle: string;
  tools: string[];
  slides: FacilitySlide[];
}

function SlideImage({ localSrc, fallbackSrc, alt }: { localSrc: string; fallbackSrc: string; alt: string }) {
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
      onError={() => {
        if (src !== fallbackSrc) setSrc(fallbackSrc);
      }}
    />
  );
}

export const FacilityGallery: React.FC<FacilityGalleryProps> = ({
  campusLabel,
  programmeTitle,
  tools,
  slides,
}) => {
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = slides[active] ?? slides[0];

  const prev = () => setActive((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setActive((i) => (i + 1) % slides.length);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, slides.length]);

  return (
    <section className="icat-prog-section" id="facilities">
      <div className="icat-prog-container">
        <div className="icat-prog-heading">
          <span className="icat-prog-eyebrow">Studios and facilities</span>
          <h2>Professional workflows from the first project</h2>
          <p>
            Explore the specialist production spaces at ICAT {campusLabel} supporting{' '}
            {programmeTitle.toLowerCase()} briefs, critique sessions and final portfolio shoots.
          </p>
        </div>

        {/* Tools + Counter Bar */}
        <div className="icat-fac-toolbar">
          <div className="icat-fac-tools">
            {tools.map((tool) => (
              <span key={tool} className="icat-fac-tool-pill">
                {tool}
              </span>
            ))}
          </div>

          <div className="icat-fac-controls">
            <span className="icat-fac-counter">
              {current.num} / 0{slides.length}
            </span>
            <button type="button" onClick={prev} aria-label="Previous facility">
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={next} aria-label="Next facility">
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Expand facility photo"
            >
              <Maximize2 size={16} />
            </button>
          </div>
        </div>

        {/* Main Stage */}
        <div className="icat-fac-stage" onClick={() => setLightboxOpen(true)}>
          <SlideImage localSrc={current.localSrc} fallbackSrc={current.fallbackSrc} alt={current.title} />
          <div className="icat-fac-scrim" aria-hidden="true" />
          <div className="icat-fac-caption">
            <span className="icat-fac-tag">{current.tag}</span>
            <h3>{current.title}</h3>
            <p>{current.caption}</p>
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="icat-fac-thumbs" role="tablist" aria-label="Facility slides">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === active}
              className={`icat-fac-thumb${idx === active ? ' is-active' : ''}`}
              onClick={() => setActive(idx)}
            >
              <div className="icat-fac-thumb-media">
                <SlideImage localSrc={slide.localSrc} fallbackSrc={slide.fallbackSrc} alt={slide.shortLabel} />
              </div>
              <div className="icat-fac-thumb-meta">
                <span>{slide.num}</span>
                <b>{slide.shortLabel}</b>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="icat-fac-lightbox" role="dialog" aria-modal="true" aria-label={current.title}>
          <div className="icat-fac-lightbox-backdrop" onClick={() => setLightboxOpen(false)} />
          <div className="icat-fac-lightbox-card">
            <button
              type="button"
              className="icat-fac-lightbox-close"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
            >
              <X size={18} />
            </button>
            <SlideImage localSrc={current.localSrc} fallbackSrc={current.fallbackSrc} alt={current.title} />
            <div className="icat-fac-lightbox-foot">
              <div>
                <span>{current.tag}</span>
                <h4>{current.title}</h4>
              </div>
              <div className="icat-fac-controls">
                <button type="button" onClick={prev} aria-label="Previous slide">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" onClick={next} aria-label="Next slide">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
