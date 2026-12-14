import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './LogoPreloader.css';

const ROYAL_COLUMNS = [
  '#0B1536',
  '#172554',
  '#1E3A8A',
  '#1D4ED8',
  '#2563EB',
  '#3B82F6',
];

export const LogoPreloader: React.FC = () => {
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDone(true);
      return;
    }

    const overlay = overlayRef.current;
    const logoEl = logoRef.current;
    if (!overlay || !logoEl) {
      setDone(true);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const cols = overlay.querySelectorAll<HTMLElement>('.icat-pre-col');
      const rings = overlay.querySelectorAll<HTMLElement>('.icat-pre-trace');
      const stage = overlay.querySelector<HTMLElement>('.icat-pre-stage');

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = prevOverflow;
          setDone(true);
        },
      });

      // 1. Royal-blue palette columns cascade down (from video_1.mov)
      tl.fromTo(
        cols,
        { yPercent: -100 },
        {
          yPercent: 0,
          duration: 0.42,
          stagger: 0.04,
          ease: 'power3.out',
        }
      )
        // 2. Columns wipe upward to reveal crisp white logo canvas
        .to(
          cols,
          {
            yPercent: -100,
            duration: 0.44,
            stagger: 0.035,
            ease: 'power3.inOut',
          },
          '+=0.08'
        )
        // 3. Geometric trace & ICAT crest logo bloom
        .fromTo(
          rings,
          { scale: 0.72, opacity: 0, rotate: -18 },
          {
            scale: 1,
            opacity: 1,
            rotate: 0,
            duration: 0.42,
            stagger: 0.06,
            ease: 'power2.out',
          },
          '-=0.3'
        )
        .fromTo(
          logoEl,
          { scale: 0.86, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.38,
            ease: 'power2.out',
          },
          '-=0.32'
        )
        // 4. Dock / fly the ICAT logo directly to the Navbar logo position & reveal site
        .add(() => {
          const targetLogo = document.querySelector<HTMLElement>('.icat-nav-logo');
          if (!targetLogo) return;
          const srcRect = logoEl.getBoundingClientRect();
          const dstRect = targetLogo.getBoundingClientRect();
          if (srcRect.width > 0 && dstRect.width > 0) {
            const dx =
              dstRect.left + dstRect.width / 2 - (srcRect.left + srcRect.width / 2);
            const dy =
              dstRect.top + dstRect.height / 2 - (srcRect.top + srcRect.height / 2);
            const scaleRatio = Math.max(0.45, Math.min(0.85, dstRect.height / srcRect.height));

            gsap.to(logoEl, {
              x: dx,
              y: dy,
              scale: scaleRatio,
              duration: 0.56,
              ease: 'power3.inOut',
            });
          }
        }, '+=0.14')
        .to(
          rings,
          {
            opacity: 0,
            scale: 1.15,
            duration: 0.3,
            ease: 'power2.out',
          },
          '<'
        )
        .to(
          stage,
          {
            opacity: 0,
            duration: 0.48,
            ease: 'power2.inOut',
          },
          '<+0.12'
        )
        .to(
          overlay,
          {
            opacity: 0,
            duration: 0.2,
            ease: 'none',
          },
          '-=0.14'
        );
    }, overlay);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className="icat-preloader"
      aria-label="Loading ICAT College of Design and Media"
      role="status"
    >
      {/* Clean White Reveal Stage */}
      <div className="icat-pre-stage">
        <div className="icat-pre-center">
          <span className="icat-pre-trace icat-pre-trace--outer" aria-hidden="true" />
          <span className="icat-pre-trace icat-pre-trace--inner" aria-hidden="true" />

          <div ref={logoRef} className="icat-pre-logo-lockup">
            <img
              src="/assets/icat-logo.svg"
              alt="ICAT College of Design and Media"
              className="icat-pre-main-logo"
            />
            <span className="icat-pre-sep" aria-hidden="true" />
            <img
              src="/assets/icat-22-years-logo.svg"
              alt="22 Years of Excellence"
              className="icat-pre-years-logo"
            />
          </div>
        </div>
      </div>

      {/* Royal Blue (#1D4ED8) Cascade Curtain Columns */}
      <div className="icat-pre-columns" aria-hidden="true">
        {ROYAL_COLUMNS.map((hex) => (
          <div
            key={hex}
            className="icat-pre-col"
            style={{ backgroundColor: hex }}
          />
        ))}
      </div>
    </div>
  );
};
