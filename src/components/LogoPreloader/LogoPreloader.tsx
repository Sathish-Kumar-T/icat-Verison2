import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './LogoPreloader.css';

const BAR_COLORS = [
  '#0B1536',
  '#172554',
  '#1E3A8A',
  '#1D4ED8',
  '#2563EB',
  '#3B82F6',
];

export const LogoPreloader: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const logoBoxRef = useRef<HTMLDivElement | null>(null);
  const barFillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const root = rootRef.current;
    const stage = stageRef.current;
    const logoBox = logoBoxRef.current;
    const barFill = barFillRef.current;

    if (!root || !stage || !logoBox) {
      setVisible(false);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const safetyTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setVisible(false);
    }, 3200);

    const ctx = gsap.context(() => {
      const bars = root.querySelectorAll<HTMLElement>('.icat-pre-bar');

      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safetyTimer);
          document.body.style.overflow = prevOverflow;
          setVisible(false);
        },
      });

      if (barFill) {
        tl.fromTo(
          barFill,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.55,
            ease: 'power2.inOut',
          }
        );
      }

      tl.to(
        bars,
        {
          yPercent: -105,
          duration: 0.52,
          stagger: 0.045,
          ease: 'power3.inOut',
        },
        barFill ? '-=0.12' : 0.1
      );

      tl.fromTo(
        logoBox,
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.36,
          ease: 'power2.out',
        },
        '-=0.32'
      );

      tl.add(() => {
        const navLogo = document.querySelector<HTMLElement>('.icat-nav-logo');
        if (!navLogo) return;

        const src = logoBox.getBoundingClientRect();
        const dst = navLogo.getBoundingClientRect();

        if (src.width > 0 && dst.width > 0 && dst.height > 0) {
          const dx = dst.left + dst.width / 2 - (src.left + src.width / 2);
          const dy = dst.top + dst.height / 2 - (src.top + src.height / 2);
          const scale = dst.height / src.height;

          gsap.to(logoBox, {
            x: dx,
            y: dy,
            scale,
            duration: 0.58,
            ease: 'power3.inOut',
          });
        }
      }, '+=0.18');

      tl.to(
        stage,
        {
          opacity: 0,
          duration: 0.46,
          ease: 'power2.inOut',
        },
        '<+0.16'
      );

      tl.to(
        root,
        {
          opacity: 0,
          duration: 0.16,
          ease: 'none',
        },
        '-=0.1'
      );
    }, root);

    return () => {
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="icat-preloader"
      role="status"
      aria-label="Loading ICAT College of Design and Media"
    >
      <div ref={stageRef} className="icat-pre-stage">
        <div ref={logoBoxRef} className="icat-pre-logo-lockup">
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

      <div className="icat-pre-bars" aria-hidden="true">
        {BAR_COLORS.map((color) => (
          <div
            key={color}
            className="icat-pre-bar"
            style={{ backgroundColor: color }}
          />
        ))}
        <div className="icat-pre-progress-track">
          <div ref={barFillRef} className="icat-pre-progress-fill" />
        </div>
      </div>
    </div>
  );
};
