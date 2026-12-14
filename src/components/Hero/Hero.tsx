import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onOpenApply: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  depth: number;
  alpha: number;
  phase: number;
  phaseSpeed: number;
  color: string;
  shape: 'dot' | 'ring' | 'diamond';
}

interface RippleWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

const PARTICLE_COLORS = [
  '147, 197, 253', // soft sky blue (#93C5FD)
  '96, 165, 250',  // cobalt glow (#60A5FA)
  '255, 255, 255', // crisp studio white
  '191, 219, 254', // pale ice blue (#BFDBFE)
];

export const Hero: React.FC<HeroProps> = ({ onOpenApply }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroStatRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Hero entrance + subtle scroll parallax (GSAP)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Homyz-style rolling count-up counters inside the Hero
      const targets = [22, 800, 3];
      targets.forEach((target, idx) => {
        const el = heroStatRefs.current[idx];
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.65,
          delay: 0.35 + idx * 0.1,
          ease: 'power3.out',
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val));
          },
          onComplete: () => {
            el.textContent = String(target);
          },
        });
      });

      const isDesktop = window.innerWidth >= 768;

      if (videoRef.current && isDesktop) {
        gsap.to(videoRef.current, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: isDesktop ? -44 : -22,
          opacity: 0.84,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Interactive GSAP-driven floating particles & constellation canvas
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = section.clientWidth;
    let height = section.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isVisible = true;
    let particles: Particle[] = [];
    const ripples: RippleWave[] = [];

    const pointer = {
      x: width * 0.62,
      y: height * 0.45,
      strength: 0,
    };

    const movePointerX = gsap.quickTo(pointer, 'x', { duration: 0.42, ease: 'power3.out' });
    const movePointerY = gsap.quickTo(pointer, 'y', { duration: 0.42, ease: 'power3.out' });
    const fadePointer = gsap.quickTo(pointer, 'strength', { duration: 0.5, ease: 'power2.out' });

    const createParticles = (w: number, h: number): Particle[] => {
      const count = w < 640 ? 34 : w < 1024 ? 54 : 74;
      return Array.from({ length: count }, (_, idx) => {
        const depth = 0.35 + Math.random() * 0.95;
        const speed = (0.14 + Math.random() * 0.28) * depth;
        const angle = Math.random() * Math.PI * 2;
        const shapeRoll = idx % 11;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.08 * depth,
          baseRadius: (1.15 + Math.random() * 2.1) * depth,
          depth,
          alpha: 0.22 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          phaseSpeed: 0.012 + Math.random() * 0.018,
          color: PARTICLE_COLORS[idx % PARTICLE_COLORS.length],
          shape: shapeRoll === 0 ? 'ring' : shapeRoll === 5 ? 'diamond' : 'dot',
        };
      });
    };

    const resize = () => {
      width = section.clientWidth;
      height = section.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawFrame = (animate: boolean) => {
      ctx2d.clearRect(0, 0, width, height);

      const influenceRadius = width < 640 ? 130 : 195;
      const linkDist = width < 640 ? 96 : 138;
      const linkDistSq = linkDist * linkDist;

      // Soft interactive cursor spotlight glow on canvas
      if (pointer.strength > 0.02) {
        const glow = ctx2d.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          influenceRadius * 1.15
        );
        glow.addColorStop(0, `rgba(96, 165, 250, ${0.14 * pointer.strength})`);
        glow.addColorStop(0.55, `rgba(52, 120, 246, ${0.05 * pointer.strength})`);
        glow.addColorStop(1, 'rgba(52, 120, 246, 0)');
        ctx2d.fillStyle = glow;
        ctx2d.beginPath();
        ctx2d.arc(pointer.x, pointer.y, influenceRadius * 1.15, 0, Math.PI * 2);
        ctx2d.fill();
      }

      // Draw GSAP-tweened click ripple rings
      for (let r = ripples.length - 1; r >= 0; r--) {
        const wave = ripples[r];
        if (wave.alpha <= 0.01) {
          ripples.splice(r, 1);
          continue;
        }
        ctx2d.save();
        ctx2d.strokeStyle = `rgba(147, 197, 253, ${wave.alpha})`;
        ctx2d.lineWidth = 1.25;
        ctx2d.beginPath();
        ctx2d.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.restore();
      }

      // Update particle positions
      if (animate) {
        const dt = Math.min(gsap.ticker.deltaRatio(60), 2.2);
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.phase += p.phaseSpeed * dt;

          // Subtle organic drift
          p.x += (p.vx + Math.sin(p.phase) * 0.14 * p.depth) * dt;
          p.y += (p.vy + Math.cos(p.phase * 0.85) * 0.1 * p.depth) * dt;

          // Interactive cursor repulsion + gentle orbital swirl
          if (pointer.strength > 0.02) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 0.001 && distSq < influenceRadius * influenceRadius) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / influenceRadius) * pointer.strength * 1.35 * p.depth;
              const nx = dx / dist;
              const ny = dy / dist;
              p.x += (nx * force - ny * force * 0.25) * dt;
              p.y += (ny * force + nx * force * 0.25) * dt;
            }
          }

          // Subtle push from active click ripple waves
          for (let r = 0; r < ripples.length; r++) {
            const wave = ripples[r];
            const dx = p.x - wave.x;
            const dy = p.y - wave.y;
            const dist = Math.hypot(dx, dy);
            const band = Math.abs(dist - wave.radius);
            if (dist > 1 && band < 28) {
              const push = (1 - band / 28) * wave.alpha * 3.2 * p.depth * dt;
              p.x += (dx / dist) * push;
              p.y += (dy / dist) * push;
            }
          }

          // Wrap seamlessly around hero edges
          const pad = 24;
          if (p.x < -pad) p.x = width + pad;
          else if (p.x > width + pad) p.x = -pad;
          if (p.y < -pad) p.y = height + pad;
          else if (p.y > height + pad) p.y = -pad;
        }
      }

      // Draw crisp translucent constellation filaments between nearby particles
      ctx2d.lineWidth = 0.85;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            const proximity = 1 - Math.sqrt(distSq) / linkDist;
            let boost = 1;
            if (pointer.strength > 0.02) {
              const midX = (a.x + b.x) * 0.5;
              const midY = (a.y + b.y) * 0.5;
              const pDist = Math.hypot(midX - pointer.x, midY - pointer.y);
              if (pDist < influenceRadius) {
                boost = 1 + (1 - pDist / influenceRadius) * 2.1 * pointer.strength;
              }
            }
            const lineAlpha = Math.min(0.42, proximity * 0.14 * boost);
            ctx2d.strokeStyle = `rgba(147, 197, 253, ${lineAlpha})`;
            ctx2d.beginPath();
            ctx2d.moveTo(a.x, a.y);
            ctx2d.lineTo(b.x, b.y);
            ctx2d.stroke();
          }
        }
      }

      // Draw subtle cursor tether lines to the nearest nodes
      if (pointer.strength > 0.05) {
        const tetherRadius = influenceRadius * 0.78;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (dist < tetherRadius) {
            const lineAlpha = (1 - dist / tetherRadius) * 0.24 * pointer.strength;
            ctx2d.strokeStyle = `rgba(191, 219, 254, ${lineAlpha})`;
            ctx2d.beginPath();
            ctx2d.moveTo(pointer.x, pointer.y);
            ctx2d.lineTo(p.x, p.y);
            ctx2d.stroke();
          }
        }
      }

      // Draw individual particles (dots, crisp hollow rings, and studio diamonds)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const pulse = 0.8 + Math.sin(p.phase) * 0.2;
        let cursorBoost = 0;

        if (pointer.strength > 0.02) {
          const dist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (dist < influenceRadius) {
            cursorBoost = (1 - dist / influenceRadius) * pointer.strength;
          }
        }

        const radius = p.baseRadius * (1 + cursorBoost * 0.45);
        const alpha = Math.min(0.95, p.alpha * pulse + cursorBoost * 0.35);

        if (p.shape === 'ring') {
          ctx2d.strokeStyle = `rgba(${p.color}, ${alpha})`;
          ctx2d.lineWidth = 1.1;
          ctx2d.beginPath();
          ctx2d.arc(p.x, p.y, radius * 1.45, 0, Math.PI * 2);
          ctx2d.stroke();
        } else if (p.shape === 'diamond') {
          const s = radius * 1.5;
          ctx2d.fillStyle = `rgba(${p.color}, ${alpha})`;
          ctx2d.beginPath();
          ctx2d.moveTo(p.x, p.y - s);
          ctx2d.lineTo(p.x + s, p.y);
          ctx2d.lineTo(p.x, p.y + s);
          ctx2d.lineTo(p.x - s, p.y);
          ctx2d.closePath();
          ctx2d.fill();
        } else {
          ctx2d.fillStyle = `rgba(${p.color}, ${alpha})`;
          ctx2d.beginPath();
          ctx2d.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
    };

    resize();

    if (prefersReduced) {
      drawFrame(false);
      const roStatic = new ResizeObserver(() => {
        resize();
        drawFrame(false);
      });
      roStatic.observe(section);
      return () => roStatic.disconnect();
    }

    const onTick = () => {
      if (!isVisible || document.hidden) return;
      drawFrame(true);
    };

    gsap.ticker.add(onTick);

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      movePointerX(e.clientX - rect.left);
      movePointerY(e.clientY - rect.top);
      fadePointer(1);
    };

    const onPointerLeave = () => {
      fadePointer(0);
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      movePointerX(x);
      movePointerY(y);
      fadePointer(1);

      const wave: RippleWave = {
        x,
        y,
        radius: 8,
        maxRadius: width < 640 ? 130 : 210,
        alpha: 0.42,
      };
      ripples.push(wave);

      gsap.to(wave, {
        radius: wave.maxRadius,
        alpha: 0,
        duration: 0.95,
        ease: 'power2.out',
      });
    };

    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave);
    section.addEventListener('pointerdown', onPointerDown, { passive: true });

    const ro = new ResizeObserver(() => resize());
    ro.observe(section);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    io.observe(section);

    return () => {
      gsap.ticker.remove(onTick);
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      section.removeEventListener('pointerdown', onPointerDown);
      ro.disconnect();
      io.disconnect();
      ripples.forEach((wave) => gsap.killTweensOf(wave));
      gsap.killTweensOf(pointer);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[88vh] flex items-center overflow-hidden bg-icat-midnight pt-24 pb-16 sm:pb-20"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          className="hero-parallax-video block w-full h-[116%] -top-[8%] relative scale-105 object-cover object-center opacity-95 pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/assets/hero/hero-studio.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/65 via-slate-950/35 to-icat-midnight/15" />
        <div className="pointer-events-none absolute -top-24 -right-24 w-[32rem] h-[32rem] rounded-full bg-icat-accent/12 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-10 -left-24 w-[28rem] h-[28rem] rounded-full bg-icat-blue/18 blur-[120px]" />
        <canvas
          ref={canvasRef}
          className="hero-particles-canvas"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div ref={contentRef} className="hero-parallax-content max-w-3xl">
          <div className="hero-stagger inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs sm:text-sm font-medium text-white/95 mb-7">
            <span className="w-2 h-2 rounded-full bg-icat-red animate-pulse" />
            <span>Admissions 2027–28 &bull; Chennai &bull; Bengaluru &bull; Hyderabad</span>
          </div>

          <h1 className="hero-stagger relative z-10 font-display font-extrabold text-4xl sm:text-6xl lg:text-[4.5rem] text-white leading-[1.04] tracking-[-0.03em] mb-6">
            <span className="homyz-headline-orb">Design</span> the Future of{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#93C5FD] via-white to-[#C4B5FD]">
              Media &amp; Games.
            </span>
          </h1>

          <p className="hero-stagger text-base sm:text-xl text-white/80 font-normal leading-relaxed max-w-2xl mb-9">
            India&apos;s premier college for Animation, Games, Design, and Digital Media.
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-4 mb-11">
            <a
              href="#programmes"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-white text-icat-dark hover:bg-icat-sky font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5 shadow-xl shadow-black/20"
            >
              <span>Explore Programmes</span>
              <ArrowDownRight className="w-4 h-4 text-icat-blue" />
            </a>
            <button
              type="button"
              onClick={onOpenApply}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-icat-red hover:bg-[#d11928] text-white font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5 shadow-xl shadow-icat-red/30 cursor-pointer"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Homyz-Style Rolling Count-Up Hero Metrics */}
          <div className="hero-stagger grid grid-cols-3 gap-5 sm:gap-8 max-w-md pt-6 border-t border-white/15">
            <div>
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
                <span ref={(el) => { heroStatRefs.current[0] = el; }}>22</span>
                <span className="text-[#FF922B]">+</span>
              </div>
              <p className="text-[11px] sm:text-xs text-white/70 mt-0.5 leading-snug">
                Years of Excellence
              </p>
            </div>
            <div>
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
                <span ref={(el) => { heroStatRefs.current[1] = el; }}>800</span>
                <span className="text-[#FF922B]">+</span>
              </div>
              <p className="text-[11px] sm:text-xs text-white/70 mt-0.5 leading-snug">
                Studio Partners
              </p>
            </div>
            <div>
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
                <span ref={(el) => { heroStatRefs.current[2] = el; }}>3</span>
                <span className="text-[#FF922B]">+</span>
              </div>
              <p className="text-[11px] sm:text-xs text-white/70 mt-0.5 leading-snug">
                Metro Campuses
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
