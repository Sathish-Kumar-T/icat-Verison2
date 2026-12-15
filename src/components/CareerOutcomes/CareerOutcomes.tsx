import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OUTCOME_CARDS, RECRUITERS } from '../../data/siteData';
import { SmartImage } from '../SmartImage';
import './CareerOutcomes.css';

gsap.registerPlugin(ScrollTrigger);

/** Converts a recruiter name like "Electronic Arts" -> "/assets/recruiters/electronic-arts.png" */
function getRecruiterLogoPath(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `/assets/recruiters/${slug}.png`;
}

const RecruiterLogoCard: React.FC<{ name: string }> = ({ name }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="recruiter-logo-card" title={name}>
      {!imgFailed ? (
        <img
          src={getRecruiterLogoPath(name)}
          alt={`${name} logo`}
          loading="lazy"
          decoding="async"
          className="recruiter-logo-img"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span className="recruiter-logo-fallback">{name}</span>
      )}
    </div>
  );
};

export const CareerOutcomes: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const scrollToStep = (idx: number) => {
    const sentinels = sectionRef.current?.querySelectorAll('.stack-sentinel');
    const target = sentinels?.[idx] as HTMLElement | undefined;
    if (!target) return;
    const offset = window.innerWidth < 1024 ? 92 : 120;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.stack-card');
      const sentinels = gsap.utils.toArray<HTMLElement>('.stack-sentinel');

      if (!cards.length || sentinels.length !== cards.length) return;

      sentinels.forEach((sentinel, idx) => {
        ScrollTrigger.create({
          trigger: sentinel,
          start: 'top 55%',
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx)
        });
      });

      const lastSentinel = sentinels[sentinels.length - 1];
      const isMobile = window.innerWidth < 1024;
      const scaleStep = isMobile ? 0.025 : 0.035;

      cards.forEach((card, idx) => {
        if (idx < cards.length - 1) {
          const depth = cards.length - 1 - idx;
          const targetScale = 1 - depth * scaleStep;
          const targetDim = depth * 0.1;
          const dimEl = card.querySelector<HTMLElement>('.stack-card-dim');

          gsap.fromTo(
            card,
            { scale: 1 },
            {
              scale: targetScale,
              ease: 'none',
              scrollTrigger: {
                trigger: sentinels[idx + 1],
                start: 'top 82%',
                endTrigger: lastSentinel,
                end: 'top 22%',
                scrub: true
              }
            }
          );

          if (dimEl) {
            gsap.fromTo(
              dimEl,
              { opacity: 0 },
              {
                opacity: targetDim,
                ease: 'none',
                scrollTrigger: {
                  trigger: sentinels[idx + 1],
                  start: 'top 82%',
                  endTrigger: lastSentinel,
                  end: 'top 22%',
                  scrub: true
                }
              }
            );
          }
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const doubledRecruiters = [...RECRUITERS, ...RECRUITERS];

  return (
    <section
      id="outcomes"
      ref={sectionRef}
      style={{
        backgroundColor: '#07122B',
        backgroundImage:
          "linear-gradient(180deg, rgba(7, 18, 43, 0.45) 0%, rgba(7, 18, 43, 0.56) 100%), url('/assets/section-bg.jpg')",
        backgroundSize: '100% 100%, 760px auto',
        backgroundRepeat: 'no-repeat, repeat',
        backgroundPosition: 'center, top center',
      }}
      className="relative text-white pt-12 pb-24 lg:pt-16 lg:pb-36"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-12 -left-24 w-[32rem] h-[32rem] rounded-full bg-icat-blue/25 blur-[130px]" />
        <div className="absolute bottom-32 -right-24 w-[34rem] h-[34rem] rounded-full bg-icat-violet/25 blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#93C5FD] mb-3">
              Career Outcomes
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.08] mb-4">
              Built for Global Studios.
            </h2>
            <p className="text-sm sm:text-base text-white/70 max-w-md leading-relaxed mb-6 lg:mb-8">
              From studio pipelines to live portfolio reviews, every step is engineered for creative careers.
            </p>

            {/* Mobile Step Indicator */}
            <div className="flex lg:hidden items-center justify-between py-3 px-4 rounded-2xl bg-white/[0.06] border border-white/10">
              <div className="flex items-center gap-3">
                <span className="font-display font-extrabold text-lg text-white">
                  0{activeStep + 1}
                  <span className="text-white/40 text-sm font-semibold"> / 0{OUTCOME_CARDS.length}</span>
                </span>
                <span className="text-xs font-semibold text-[#C4B5FD] truncate max-w-[170px]">
                  {OUTCOME_CARDS[activeStep]?.title}
                </span>
              </div>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Career Outcome Steps">
                {OUTCOME_CARDS.map((card, i) => (
                  <button
                    key={card.number}
                    type="button"
                    onClick={() => scrollToStep(i)}
                    aria-label={`Go to step ${i + 1}: ${card.title}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      i === activeStep ? 'w-5 bg-icat-accent' : 'w-2 bg-white/25'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Desktop Vertical Step Indicator */}
            <div className="hidden lg:flex items-center gap-5 pt-2">
              <div className="relative w-1 h-40 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="absolute top-0 left-0 right-0 rounded-full bg-gradient-to-b from-icat-accent via-icat-indigo to-icat-violet transition-all duration-300"
                  style={{ height: `${((activeStep + 1) / OUTCOME_CARDS.length) * 100}%` }}
                />
              </div>
              <div className="space-y-2.5">
                <div className="font-display font-extrabold text-3xl tracking-tight text-white">
                  <span>0{activeStep + 1}</span>
                  <span className="text-white/35 text-xl font-semibold"> / 0{OUTCOME_CARDS.length}</span>
                </div>
                <p className="text-sm font-medium text-[#C4B5FD]">
                  {OUTCOME_CARDS[activeStep]?.title}
                </p>
                <div className="flex items-center gap-2 pt-1" role="tablist" aria-label="Career Outcome Steps">
                  {OUTCOME_CARDS.map((card, i) => (
                    <button
                      key={card.number}
                      type="button"
                      onClick={() => scrollToStep(i)}
                      aria-label={`Go to step ${i + 1}: ${card.title}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        i === activeStep ? 'w-6 bg-icat-accent' : 'w-2 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Scroll-Stacking Cards (Sticky on Mobile AND Desktop) */}
          <div className="lg:col-span-7 flex flex-col pb-10 lg:pb-24">
            {OUTCOME_CARDS.map((card, idx) => (
              <React.Fragment key={card.number}>
                <div
                  className={`stack-sentinel h-0 pointer-events-none ${idx > 0 ? 'mt-8 sm:mt-12 lg:mt-20' : ''}`}
                />
                <article
                  style={{ top: `${86 + idx * 14}px` }}
                  className={`stack-card sticky ${card.zIndexClass} lg:min-h-[320px] flex items-center rounded-3xl border border-white/15 bg-gradient-to-br ${card.gradientClass} p-5 sm:p-8 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55)]`}
                >
                  <div className="stack-card-dim pointer-events-none absolute inset-0 rounded-3xl bg-[#07132B] opacity-0 z-20" />

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center w-full relative z-10">
                    <div className="sm:col-span-7 space-y-3 sm:space-y-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold tracking-wider text-white">
                        <span>{card.number}</span>
                        <span className="text-white/40">&bull;</span>
                        <span>{card.badge}</span>
                      </div>
                      <h3 className="font-display font-extrabold text-xl sm:text-3xl text-white leading-tight">
                        {card.title}
                      </h3>
                      <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                        {card.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] sm:text-xs font-medium text-white/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="sm:col-span-5">
                      <div className="rounded-2xl overflow-hidden h-36 sm:h-auto sm:aspect-square bg-icat-midnight/50 border border-white/10">
                        <SmartImage
                          localSrc={card.localImg}
                          fallbackSrc={card.fallbackImg}
                          alt={card.alt}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Authentic Recruiter Logo Marquee */}
        <div className="mt-14 lg:mt-24 pt-10 border-t border-white/10 reveal-up">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-white/45 mb-6">
            Where Our Graduates Work
          </p>
          <div className="marquee-wrap relative overflow-hidden py-2">
            <div className="marquee-track flex items-center gap-3 sm:gap-4">
              {doubledRecruiters.map((name, i) => (
                <RecruiterLogoCard key={`${name}-${i}`} name={name} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Curved SVG Bottom Transition into AlumniStories (#F4F7FF) */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none z-10">
        <svg viewBox="0 0 1440 96" fill="none" className="w-full h-14 sm:h-20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 32C480 105 960 -15 1440 58V96H0V32Z" fill="#F4F7FF" />
        </svg>
      </div>
    </section>
  );
};
