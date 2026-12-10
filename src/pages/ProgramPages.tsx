import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Expand,
  Film,
  Flame,
  Globe2,
  GraduationCap,
  Info,
  Layers,
  MapPin,
  Pause,
  Phone,
  Play,
  Quote,
  Sparkles,
  Star,
  ThumbsUp,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  Wrench,
  X,
} from 'lucide-react';
import { Navbar } from '../components/Navbar/Navbar';
import { Footer } from '../components/Footer/Footer';
import { ALUMNI_STORIES } from '../data/siteData';
import {
  PROGRAM_CAMPUSES,
  findProgrammeBySlug,
  getFirstAvailableLevel,
  getProgrammeWorkImages,
  isCampusId,
  isQualificationId,
  resolveSelectedRecord,
  type CampusId,
  type CampusQualificationRecord,
  type ProgrammeOffering,
  type QualificationId,
} from '../data/programDetails';
import './ProgramPages.css';

gsap.registerPlugin(ScrollTrigger);

export interface ProgramPageProps {
  slug: string;
  initialLevel?: string | null;
  initialDegree?: string | null;
  campusSlug?: string;
  onOpenApply?: () => void;
}

const SUBNAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'careers', label: 'Careers' },
  { id: 'student-work', label: 'Student Work' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'faqs', label: 'FAQs' },
] as const;

const ADMISSION_STEPS = [
  {
    num: '01',
    title: 'Apply Online',
    copy: 'Submit your academic details and programme preference in under 3 minutes.',
  },
  {
    num: '02',
    title: 'Aptitude & Interaction',
    copy: 'Complete the admissions interaction or aptitude review; a prior portfolio is optional.',
  },
  {
    num: '03',
    title: 'Offer & Enrollment',
    copy: 'Receive your provisional offer letter and confirm your seat at ICAT.',
  },
] as const;

/**
 * Verified ICAT Movie & Game Credits (from official ICAT course page)
 */
const BIG_CREDITS = [
  { title: 'Spider-Man: Across the Spider-Verse', tag: 'Feature Animation' },
  { title: 'The Lion King', tag: 'Global VFX & CGI' },
  { title: 'Pathaan', tag: 'Blockbuster VFX' },
  { title: 'Jawan', tag: 'Action & Digital FX' },
  { title: 'Leo', tag: 'Cinema Post & VFX' },
  { title: 'Ponniyin Selvan', tag: 'Epic World-Building' },
] as const;

/**
 * Verified Alumni Turned Entrepreneurs & Leaders (from official ICAT course page)
 */
const ALUMNI_FOUNDERS = [
  {
    name: 'Bejoy Arputharaj',
    role: 'Founder',
    company: 'Phantom FX',
    highlight: 'Built one of India’s premier visual effects studios contributing to global cinema.',
  },
  {
    name: 'Jikku Ben Pothen',
    role: 'Principal Game Designer',
    company: 'Gameloft',
    highlight: 'Leads large-scale mobile and console game design teams for global franchises.',
  },
  {
    name: 'Dilip Arjun',
    role: 'Co-Founder',
    company: 'Weloadin',
    highlight: 'Co-founded an independent creative & interactive product venture after ICAT.',
  },
] as const;

/**
 * Verified ICAT Student Testimonials & National Awards (from official ICAT course page)
 */
interface StudentVoiceCard {
  name: string;
  program: string;
  rating?: number;
  quote: string;
  badge: string;
  isAward?: boolean;
  localImg?: string;
  fallbackImg?: string;
}

const PARALLAX_TESTIMONIAL_COLS: [StudentVoiceCard[], StudentVoiceCard[], StudentVoiceCard[]] = [
  [
    {
      name: 'Roshni Mohan',
      program: 'UG Animation · ICAT',
      rating: 4.5,
      quote:
        'I wish to express my heartfelt thanks to all faculty of ICAT who led me through and guided me to gain knowledge. At the time of projects, they supported us every step.',
      badge: 'Verified Graduate',
      localImg: '/assets/alumni/roshni-mohan.jpg',
      fallbackImg:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=85',
    },
    {
      name: 'Manoj Panchamukhi',
      program: 'IFH National Short Film Contest',
      quote:
        'Won the 3rd Best Film Award at the IFH National-level short film competition with a capstone short developed inside ICAT’s production studios.',
      badge: 'National Film Award',
      isAward: true,
    },
  ],
  [
    {
      name: 'Ranjith Battu',
      program: 'UG Animation · ICAT',
      rating: 4,
      quote:
        'It was an amazing experience at ICAT. I improved my skills a lot with the help of friendly staff. It was really a joyful learning environment.',
      badge: 'Student Voice',
      localImg: '/assets/alumni/ranjith-battu.jpg',
      fallbackImg:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=85',
    },
    {
      name: 'Huzefa Sikandar',
      program: 'GAFX Conference',
      quote:
        'Won the Runner-Up Award at the GAFX Conference, competing against creative talent from studios and colleges across India.',
      badge: 'GAFX Runner-Up',
      isAward: true,
    },
  ],
  [
    {
      name: 'Jithin Das P',
      program: 'UG Animation · Co-Founder',
      rating: 4.5,
      quote:
        'ICAT helped me lay a strong foundation in Art. After working for a couple of great companies, I have co-founded a design agency now.',
      badge: 'Alumni Founder',
      localImg: '/assets/alumni/jithin-das.jpg',
      fallbackImg:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=85',
    },
    {
      name: 'Sudhan',
      program: 'Pocket Gamer Connects · GAME HACK',
      quote:
        'Won 2nd Prize at Pocket Gamer Connects GAME HACK for "Black Hole", a gravity-based game built through ICAT’s rapid studio prototyping workflow.',
      badge: 'GAME HACK 2nd Prize',
      isAward: true,
    },
  ],
];

/**
 * Verified International Masterclass Mentors (from official ICAT course page)
 */
const INTERNATIONAL_MENTORS = [
  {
    name: 'Christian Rivers',
    role: 'Oscar & BAFTA Winning Animator',
    credit: 'King Kong · Lord of the Rings',
  },
  {
    name: 'Shelley Page',
    role: 'Head of International Outreach',
    credit: 'DreamWorks Animation',
  },
  {
    name: 'Ed Hooks',
    role: 'Author of Acting for Animators',
    credit: 'SAG-AFTRA · United States',
  },
  {
    name: 'Shesha Prasad',
    role: 'Vice President',
    credit: 'Rhythm & Hues Studios',
  },
  {
    name: 'Praveen Chrispug',
    role: 'Stop Motion Animation Consultant',
    credit: 'Birmingham City University, UK',
  },
  {
    name: 'Arjun Gupte',
    role: 'Animator & Visual Storyteller',
    credit: 'National Institute of Design (NID)',
  },
] as const;

interface OrbitalRecruiterItem {
  name: string;
  slug: string;
  ring: 'inner' | 'outer';
  angleDeg: number;
}

const ORBITAL_RECRUITERS: OrbitalRecruiterItem[] = [
  { name: 'TCS', slug: 'tcs', ring: 'inner', angleDeg: -72 },
  { name: 'Studio 56', slug: 'studio-56', ring: 'inner', angleDeg: -32 },
  { name: 'Crazy Pencilz', slug: 'crazy-pencilz', ring: 'inner', angleDeg: 10 },
  { name: 'Amazon', slug: 'amazon', ring: 'inner', angleDeg: 52 },
  { name: 'Tata Elxsi', slug: 'tata-elxsi', ring: 'outer', angleDeg: -66 },
  { name: 'DNEG', slug: 'dneg', ring: 'outer', angleDeg: -34 },
  { name: 'Rockstar Games', slug: 'rockstar-games', ring: 'outer', angleDeg: 0 },
  { name: 'Electronic Arts', slug: 'electronic-arts', ring: 'outer', angleDeg: 34 },
  { name: 'NVIDIA', slug: 'nvidia', ring: 'outer', angleDeg: 64 },
];

interface GraduateLandingCard {
  name: string;
  role: string;
  handle: string;
  company: string;
  companySlug: string;
  lpa: string;
  localImg: string;
  fallbackImg: string;
}

function toRecruiterSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const GRADUATE_LANDINGS: GraduateLandingCard[] = [
  {
    name: 'Purnasis Samanta',
    role: '3D Support',
    handle: 'Purnasis',
    company: 'TCS',
    companySlug: 'tcs',
    lpa: '7 Lpa',
    localImg: '/assets/placements/purnasis-samanta.jpg',
    fallbackImg:
      ALUMNI_STORIES[1]?.fallbackImg ||
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=640&q=85',
  },
  {
    name: 'Balaji T',
    role: 'Animator',
    handle: 'Balaji T',
    company: 'Studio 56',
    companySlug: 'studio-56',
    lpa: '6.3 Lpa',
    localImg: '/assets/placements/balaji-t.jpg',
    fallbackImg:
      ALUMNI_STORIES[0]?.fallbackImg ||
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=640&q=85',
  },
  {
    name: 'Hawi Akath S',
    role: '3D Artist',
    handle: 'hawiakath',
    company: 'Crazy Pencilz',
    companySlug: 'crazy-pencilz',
    lpa: '10 Lpa',
    localImg: '/assets/placements/hawi-akath.jpg',
    fallbackImg:
      ALUMNI_STORIES[3]?.fallbackImg ||
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=640&q=85',
  },
  {
    name: 'Siva Subramani K',
    role: '3D Artist',
    handle: 'Siva Subramani K',
    company: 'Amazon',
    companySlug: 'amazon',
    lpa: '7 Lpa',
    localImg: '/assets/placements/siva-subramani.jpg',
    fallbackImg:
      ALUMNI_STORIES[4]?.fallbackImg ||
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=640&q=85',
  },
  ...ALUMNI_STORIES.slice(0, 2).map((a) => ({
    name: a.name,
    role: a.designation,
    handle: a.name.toLowerCase().replace(/\s+/g, ''),
    company: a.company,
    companySlug: toRecruiterSlug(a.company),
    lpa: a.packageLpa,
    localImg: a.localImg,
    fallbackImg: a.fallbackImg,
  })),
];

interface StudentProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  discipline: string;
  studentCredit: string;
  stageTag: string;
  summary: string;
  processSteps: [string, string, string];
  toolsUsed: string[];
  localSrc: string;
  fallbackSrc: string;
}

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const offset = window.innerWidth <= 768 ? 122 : 142;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}

function buildRecordHash(
  slug: string,
  level: QualificationId,
  rec: CampusQualificationRecord
): string {
  const params = new URLSearchParams({ level, degree: rec.degreeParam });
  if (rec.campusIds[0]) {
    params.set('campus', rec.campusIds[0]);
  }
  return `#/programs/${slug}?${params.toString()}`;
}

function SmartPhoto({
  localSrc,
  fallbackSrc,
  alt,
  className,
}: {
  localSrc: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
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
      className={className}
      onError={() => {
        if (src !== fallbackSrc) setSrc(fallbackSrc);
      }}
    />
  );
}

function HeroVideo({
  localVideo,
  posterLocal,
  posterFallback,
  alt,
}: {
  localVideo: string;
  posterLocal: string;
  posterFallback: string;
  alt: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const attemptPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = isMuted;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          if (!video.muted) {
            video.muted = true;
            setIsMuted(true);
            video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
          } else {
            setIsPlaying(false);
          }
        });
    }
  };

  useEffect(() => {
    setVideoFailed(false);
    setIsPlaying(false);
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    setIsMuted(true);
    video.load();
    attemptPlay();
  }, [localVideo]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  if (videoFailed) {
    return <SmartPhoto localSrc={posterLocal} fallbackSrc={posterFallback} alt={alt} />;
  }

  return (
    <>
      <video
        ref={videoRef}
        key={localVideo}
        src={localVideo}
        poster={posterLocal}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="auto"
        aria-label={`${alt} studio showcase video`}
        onLoadedData={attemptPlay}
        onCanPlay={attemptPlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setVideoFailed(true)}
      />
      <div className="icat-hero-video-controls">
        <button
          type="button"
          className="icat-video-ctrl-btn"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
          title={isPlaying ? 'Pause video' : 'Play video'}
        >
          {isPlaying ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
        </button>
        <button
          type="button"
          className="icat-video-ctrl-btn"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
          title={isMuted ? 'Unmute video' : 'Mute video'}
        >
          {isMuted ? <VolumeX size={14} aria-hidden="true" /> : <Volume2 size={14} aria-hidden="true" />}
        </button>
      </div>
    </>
  );
}

function OrbitalLogoNode({ item }: { item: OrbitalRecruiterItem }) {
  const [attempt, setAttempt] = useState(0);
  const sources = [`/assets/recruiters/${item.slug}.svg`, `/assets/recruiters/${item.slug}.png`];

  return (
    <div
      className={`icat-orbit-node icat-orbit-node--${item.ring}`}
      style={{ '--orbit-angle': `${item.angleDeg}deg` } as React.CSSProperties}
      title={item.name}
    >
      <div className="icat-orbit-badge">
        {attempt < sources.length ? (
          <img
            src={sources[attempt]}
            alt={item.name}
            loading="lazy"
            decoding="async"
            onError={() => setAttempt((prev) => prev + 1)}
          />
        ) : (
          <span>{item.name}</span>
        )}
      </div>
    </div>
  );
}

function OrbitalRecruitersBanner() {
  return (
    <div className="icat-orbital-banner" aria-label="Top Recruiters">
      <div className="icat-orbital-glow-right" aria-hidden="true" />

      <div className="icat-orbital-stage" aria-hidden="true">
        <div className="icat-orbital-ring icat-orbital-ring--outer" />
        <div className="icat-orbital-ring icat-orbital-ring--inner" />
        <div className="icat-orbital-pattern-disc" />

        <div className="icat-orbital-emblem">
          <span className="icat-orbital-emblem-dot" />
          <span className="icat-orbital-emblem-stem" />
        </div>

        {ORBITAL_RECRUITERS.map((item) => (
          <OrbitalLogoNode key={`${item.ring}-${item.slug}`} item={item} />
        ))}
      </div>

      <div className="icat-orbital-copy">
        <span className="icat-orbital-pill">Top Recruiters</span>
        <h3>
          We Collaborate With
          <br />
          800+ Leading
          <br />
          Companies
        </h3>
        <p>
          Central placement drives across Chennai, Bengaluru &amp; Hyderabad connect ICAT showreels
          directly with global studios.
        </p>
      </div>
    </div>
  );
}

function CompanyCircleBadge({ name, slug }: { name: string; slug: string }) {
  const [attempt, setAttempt] = useState(0);
  const sources = [`/assets/recruiters/${slug}.svg`, `/assets/recruiters/${slug}.png`];
  return (
    <div className="icat-grad-co-circle" title={name}>
      {attempt < sources.length ? (
        <img
          src={sources[attempt]}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={() => setAttempt((prev) => prev + 1)}
        />
      ) : (
        <span>{name.slice(0, 6)}</span>
      )}
    </div>
  );
}

function GraduatesLandedSection({
  programmeName,
  campus,
}: {
  programmeName: string;
  campus: string;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncArrows = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    syncArrows();
    window.addEventListener('resize', syncArrows);
    return () => window.removeEventListener('resize', syncArrows);
  }, []);

  const slide = (dir: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('.icat-grad-split-card');
    const step = (card ? card.offsetWidth : 280) + 18;
    el.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  };

  return (
    <div className="icat-grad-landed-wrap">
      <div className="icat-grad-landed-head">
        <span className="icat-grad-pill">Placements 2025–2026</span>
        <h2>Check Where Our Graduates Landed</h2>
        <p>
          Verified placement outcomes from ICAT&apos;s {programmeName} studios in {campus}.
        </p>
      </div>

      <div className="icat-grad-arrows">
        <button
          type="button"
          className="icat-grad-arrow-btn"
          onClick={() => slide('prev')}
          disabled={!canPrev}
          aria-label="Previous graduates"
        >
          <ArrowLeft size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="icat-grad-arrow-btn"
          onClick={() => slide('next')}
          disabled={!canNext}
          aria-label="Next graduates"
        >
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>

      <div ref={trackRef} onScroll={syncArrows} className="icat-grad-split-track">
        {GRADUATE_LANDINGS.map((grad, idx) => (
          <article
            key={`${grad.name}-${idx}`}
            className={`icat-grad-split-card${idx % 2 === 1 ? ' is-offset' : ''}`}
          >
            <div className="icat-grad-photo-col">
              <SmartPhoto
                localSrc={grad.localImg}
                fallbackSrc={grad.fallbackImg}
                alt={`${grad.name}, ${grad.role} at ${grad.company}`}
              />
            </div>

            <div className="icat-grad-info-col">
              <div className="icat-grad-info-top">
                <h3>{grad.name}</h3>
                <p className="icat-grad-role">{grad.role}</p>
                <span className="icat-grad-linkedin">
                  <span className="icat-in-badge" aria-hidden="true">
                    in
                  </span>
                  <span>{grad.handle}</span>
                </span>
              </div>

              <div className="icat-grad-info-bottom">
                <CompanyCircleBadge name={grad.company} slug={grad.companySlug} />
                <div className="icat-grad-lpa-box">
                  <strong>{grad.lpa}</strong>
                  <span>@ {grad.company}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function StarRow({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="icat-stagger-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: full }).map((_, i) => (
        <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" aria-hidden="true" />
      ))}
      {half && <Star size={14} fill="#FCD34D" color="#F59E0B" aria-hidden="true" />}
    </div>
  );
}

/**
 * Multi-Column Opposing Scroll-Parallax Testimonials & National Student Awards Wall
 */
function ParallaxTestimonialsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const col0Ref = useRef<HTMLDivElement | null>(null);
  const col1Ref = useRef<HTMLDivElement | null>(null);
  const col2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || window.innerWidth < 769 || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (col0Ref.current) {
        gsap.fromTo(
          col0Ref.current,
          { y: 28 },
          {
            y: -34,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      }
      if (col1Ref.current) {
        gsap.fromTo(
          col1Ref.current,
          { y: -32 },
          {
            y: 34,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      }
      if (col2Ref.current) {
        gsap.fromTo(
          col2Ref.current,
          { y: 24 },
          {
            y: -30,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const colRefs = [col0Ref, col1Ref, col2Ref];

  return (
    <section
      ref={sectionRef}
      className="icat-prog-section icat-stagger-testi-section"
      id="testimonials"
    >
      <div className="icat-prog-container">
        <div className="icat-stagger-testi-head">
          <span className="icat-prog-eyebrow">Student Testimonials &amp; Awards</span>
          <h2>Check What Our Students Say</h2>
          <p>
            Verified student experiences, studio founders, and national competition winners across
            ICAT campuses.
          </p>
        </div>

        <div className="icat-stagger-canvas">
          {/* Floating Left "Recommended ★★★★★" Sticker */}
          <div className="icat-float-sticker icat-float-sticker--left" aria-hidden="true">
            <span className="icat-sticker-word">Recommended</span>
            <span className="icat-sticker-pill">★★★★★</span>
          </div>

          {/* Floating Right Thumbs-Up + Stars Sticker */}
          <div className="icat-float-sticker icat-float-sticker--right" aria-hidden="true">
            <span className="icat-sticker-stars">★★★★★</span>
            <span className="icat-sticker-thumb">
              <ThumbsUp size={17} />
            </span>
          </div>

          <div className="icat-parallax-3col-grid">
            {PARALLAX_TESTIMONIAL_COLS.map((cards, colIdx) => (
              <div
                key={colIdx}
                ref={colRefs[colIdx]}
                className={`icat-parallax-col-stack icat-parallax-col-stack--${colIdx}`}
              >
                {cards.map((item) => (
                  <article
                    key={item.name}
                    className={`icat-stagger-card${item.isAward ? ' is-award' : ''}`}
                  >
                    <div className="icat-stagger-card-top">
                      <div className="icat-stagger-card-head">
                        {item.localImg && item.fallbackImg ? (
                          <div className="icat-stagger-avatar">
                            <SmartPhoto
                              localSrc={item.localImg}
                              fallbackSrc={item.fallbackImg}
                              alt={item.name}
                            />
                          </div>
                        ) : (
                          <div className="icat-stagger-award-icon" aria-hidden="true">
                            <Trophy size={18} />
                          </div>
                        )}
                        <div>
                          <h3>{item.name}</h3>
                          <span>{item.program}</span>
                        </div>
                      </div>

                      <span className="icat-stagger-badge">
                        {item.isAward ? (
                          <Trophy size={11} aria-hidden="true" />
                        ) : (
                          <Quote size={11} aria-hidden="true" />
                        )}
                        <span>{item.badge}</span>
                      </span>
                    </div>

                    {item.rating && <StarRow rating={item.rating} />}
                    <p className="icat-stagger-quote">&ldquo;{item.quote}&rdquo;</p>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Expandable Process-to-Final-Work Project Lightbox Modal
 */
function ProjectLightboxModal({
  projects,
  activeIndex,
  onClose,
  onSelectIndex,
  onOpenApply,
}: {
  projects: StudentProjectItem[];
  activeIndex: number;
  onClose: () => void;
  onSelectIndex: (idx: number) => void;
  onOpenApply?: () => void;
}) {
  const project = projects[activeIndex];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % projects.length);
      if (e.key === 'ArrowLeft')
        onSelectIndex((activeIndex - 1 + projects.length) % projects.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, projects.length, onClose, onSelectIndex]);

  if (!project) return null;

  return (
    <div
      className="icat-work-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} studio breakdown`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="icat-work-modal-panel">
        <button
          type="button"
          className="icat-work-modal-close"
          onClick={onClose}
          aria-label="Close project preview"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="icat-work-modal-grid">
          <div className="icat-work-modal-media">
            <SmartPhoto
              localSrc={project.localSrc}
              fallbackSrc={project.fallbackSrc}
              alt={project.title}
            />
            <span className="icat-work-modal-stage-pill">{project.stageTag}</span>

            <div className="icat-work-modal-nav">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() =>
                  onSelectIndex((activeIndex - 1 + projects.length) % projects.length)
                }
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <span>
                {project.indexLabel} / 0{projects.length}
              </span>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => onSelectIndex((activeIndex + 1) % projects.length)}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="icat-work-modal-body">
            <span className="icat-prog-eyebrow">{project.discipline}</span>
            <h3>{project.title}</h3>
            <p className="icat-work-modal-credit">{project.studentCredit}</p>
            <p className="icat-work-modal-summary">{project.summary}</p>

            <div className="icat-process-pipeline">
              <span className="icat-process-heading">Process → Production → Final Outcome</span>
              <div className="icat-process-steps">
                {project.processSteps.map((step, i) => (
                  <div key={step} className="icat-process-step">
                    <span className="icat-process-step-num">0{i + 1}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="icat-work-modal-tools">
              {project.toolsUsed.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>

            <div className="icat-work-modal-actions">
              <button
                type="button"
                className="icat-btn-red"
                onClick={() => {
                  onClose();
                  onOpenApply?.();
                }}
              >
                <span>Build Your Portfolio at ICAT</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FaqAccordion({ items }: { items: [string, string][] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div className="icat-faq-list">
      {items.map(([q, a], idx) => {
        const isOpen = openIdx === idx;
        const panelId = `icat-faq-panel-${idx}`;
        return (
          <div key={q} className={`icat-faq-item${isOpen ? ' open' : ''}`}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
            >
              <span>{q}</span>
              <span className="icat-faq-icon" aria-hidden="true">
                <ChevronDown
                  size={16}
                  style={{
                    transform: isOpen ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </span>
            </button>
            {isOpen && (
              <div id={panelId} role="region" className="icat-faq-body">
                {a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function FocusedEnquiryForm({
  record,
  offering,
  enquiryRef,
}: {
  record: CampusQualificationRecord;
  offering: ProgrammeOffering;
  enquiryRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const validCampuses = record.campusIds.length > 0 ? record.campusIds : offering.campuses;
  const [selectedCampus, setSelectedCampus] = useState<CampusId>(validCampuses[0] || 'chennai');
  const [status, setStatus] = useState('');

  useEffect(() => {
    setSelectedCampus(validCampuses[0] || 'chennai');
    setStatus('');
  }, [record.programmeName, record.campus]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const campusLabel =
      validCampuses.length === 1
        ? PROGRAM_CAMPUSES[validCampuses[0]].label
        : PROGRAM_CAMPUSES[selectedCampus]?.label || record.campus;
    setStatus(
      `Enquiry received for ${record.programmeName} (${campusLabel}). Our admissions counsellor will contact you shortly.`
    );
    e.currentTarget.reset();
  };

  return (
    <div ref={enquiryRef} className="icat-enquiry-white-card" id="enquire">
      <div className="icat-enquiry-white-head">
        <h3>Request Syllabus &amp; Fee Details</h3>
        <p>Get the complete curriculum guide, fee structure, and eligibility for {record.programmeName}.</p>
      </div>

      <form className="icat-enquiry-form" onSubmit={handleSubmit}>
        <label>
          Full Name
          <input name="name" required autoComplete="name" placeholder="Your full name" />
        </label>
        <label>
          Mobile Number
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            placeholder="+91 98765 43210"
          />
        </label>
        <label className="is-full">
          Email Address
          <input
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            placeholder="you@email.com"
          />
        </label>
        <label>
          Programme
          <input name="programme" readOnly value={record.programmeName} />
        </label>
        <label>
          Campus
          {validCampuses.length <= 1 ? (
            <input name="campus" readOnly value={record.campus} />
          ) : (
            <select
              name="campus"
              value={selectedCampus}
              onChange={(e) => setSelectedCampus(e.target.value as CampusId)}
            >
              {validCampuses.map((c) => (
                <option key={c} value={c}>
                  ICAT {PROGRAM_CAMPUSES[c].label}
                </option>
              ))}
            </select>
          )}
        </label>

        <button type="submit" className="icat-enquiry-submit-red">
          <span>Enquire Now</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>

        {status && (
          <p className="icat-enquiry-status" role="status" aria-live="polite">
            {status}
          </p>
        )}
      </form>
    </div>
  );
}

export const ProgramDetailPage: React.FC<ProgramPageProps> = ({
  slug,
  initialLevel,
  initialDegree,
  campusSlug,
  onOpenApply,
}) => {
  const detail = findProgrammeBySlug(slug);
  const [activeYear, setActiveYear] = useState(0);
  const [activeFourW, setActiveFourW] = useState<'who' | 'what' | 'where' | 'why'>('who');
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [hideStickyBar, setHideStickyBar] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const pageRef = useRef<HTMLDivElement | null>(null);
  const heroBgRef = useRef<HTMLDivElement | null>(null);
  const collageFloatRef = useRef<HTMLDivElement | null>(null);
  const subnavBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const enquiryRef = useRef<HTMLDivElement | null>(null);

  const activeLevel: QualificationId =
    detail && isQualificationId(initialLevel) && detail.offerings[initialLevel]
      ? initialLevel
      : detail
        ? getFirstAvailableLevel(detail)
        : 'bachelor';

  const normalizedCampus = campusSlug ? campusSlug.replace(/^in-/, '') : undefined;
  const resolvedCampusId = isCampusId(normalizedCampus) ? normalizedCampus : undefined;

  const offering = detail
    ? detail.offerings[activeLevel] ?? detail.offerings[getFirstAvailableLevel(detail)]!
    : undefined;

  const selectedRecord =
    detail && offering
      ? resolveSelectedRecord(detail, activeLevel, initialDegree, resolvedCampusId)
      : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveYear(0);
    setActiveFourW('who');
    setActiveSection('overview');
    setLightboxIndex(null);

    if (!selectedRecord) return;
    const prevTitle = document.title;
    document.title = `${selectedRecord.programmeName} (${selectedRecord.campus}) | ICAT College of Design & Media`;
    return () => {
      document.title = prevTitle;
    };
  }, [slug, initialLevel, initialDegree, campusSlug, selectedRecord]);

  // GSAP Hero Entrance, Parallax Scrub & Section Micro-Interactions
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      // Hero stagger entrance
      gsap.from('.icat-hero-anim', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Hero background subtle parallax drift on scroll
      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: '.icat-prog-hero-wrap',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }

      // Overview secondary collage card parallax float
      if (collageFloatRef.current && window.innerWidth >= 769) {
        gsap.fromTo(
          collageFloatRef.current,
          { y: 26 },
          {
            y: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: '#overview',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      }

      // Bento cards scroll reveal
      gsap.utils.toArray<HTMLElement>('.icat-bento-card').forEach((card, i) => {
        gsap.from(card, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          delay: i * 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, [slug, activeLevel, selectedRecord?.campus]);

  // Active Sticky Subnav Tracking
  useEffect(() => {
    const onScroll = () => {
      const offset = window.innerWidth <= 768 ? 160 : 180;
      let current: string = SUBNAV_ITEMS[0].id;
      for (const item of SUBNAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const btn = subnavBtnRefs.current[activeSection];
    if (btn && window.innerWidth <= 1024) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeSection]);

  useEffect(() => {
    const el = enquiryRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setHideStickyBar(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [slug, initialDegree, campusSlug]);

  const displayDuration = selectedRecord?.duration || offering?.duration || '';
  const displayEligibility = selectedRecord?.eligibility || offering?.eligibility || '';

  const faqs: [string, string][] = useMemo(() => {
    if (!detail || !offering || !selectedRecord) return [];
    return [
      [
        `What is the duration and awarding body for ${selectedRecord.programmeName} at ICAT ${selectedRecord.campus}?`,
        `${selectedRecord.programmeName} at ICAT ${selectedRecord.campus} is a ${displayDuration} ${offering.studyMode.toLowerCase()} programme awarded by ${selectedRecord.awardingUniversity}.${
          selectedRecord.verificationNote ? ` (${selectedRecord.verificationNote})` : ''
        }`,
      ],
      [
        `What are the eligibility criteria for ${selectedRecord.programmeName}?`,
        `Applicants need ${displayEligibility}. No prior ${detail.title.toLowerCase()} portfolio is mandatory—the curriculum builds creative foundations from day one.`,
      ],
      [
        `What subjects and studio skills are covered in the ${detail.title} curriculum?`,
        `Across your terms, you progress from ${detail.craft.slice(0, 3).join(', ')} into ${detail.craft
          .slice(3)
          .join(', ')}, alongside an industry internship and capstone project.`,
      ],
      [
        `Does the ${selectedRecord.programmeName} course include practical studio training and software?`,
        `Yes. Students work daily in ICAT labs on ${detail.tools.join(', ')} with mentor critiques, interdisciplinary studio briefs, and guest masterclasses from global professionals.`,
      ],
      [
        `Will I graduate with a portfolio and placement support at ICAT ${selectedRecord.campus}?`,
        `Every student completes a real-world internship and graduates with a recruiter-facing portfolio or showreel presented at ICAT's annual Graduate Showcase to 800+ hiring companies.`,
      ],
    ];
  }, [detail, offering, selectedRecord, displayDuration, displayEligibility]);

  const structuredData = useMemo(() => {
    if (!detail || !selectedRecord) return null;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: selectedRecord.programmeName,
        description: detail.intro,
        educationalCredentialAwarded: selectedRecord.programmeName,
        provider: {
          '@type': 'CollegeOrUniversity',
          name: 'ICAT College of Design and Media',
          url: 'https://www.icat.ac.in',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: a,
          },
        })),
      },
    ];
  }, [detail, selectedRecord, faqs]);

  if (!detail || !offering || !selectedRecord) {
    return (
      <div className="icat-prog-page">
        <Navbar onOpenApply={onOpenApply} />
        <main className="icat-prog-container icat-prog-section">
          <span className="icat-prog-eyebrow">Programme not found</span>
          <h1>That programme is not in the current catalogue.</h1>
          <a href="#programmes" className="icat-btn-red">
            Back to Programmes
          </a>
        </main>
        <Footer onOpenApply={onOpenApply} />
      </div>
    );
  }

  const displayCampusIds =
    selectedRecord.campusIds.length > 0 ? selectedRecord.campusIds : offering.campuses;

  const selectedRecordIndex = Math.max(
    0,
    offering.records.findIndex(
      (r) =>
        r.programmeName === selectedRecord.programmeName && r.campus === selectedRecord.campus
    )
  );

  const primaryCampusMeta =
    PROGRAM_CAMPUSES[displayCampusIds[0] || 'chennai'] || PROGRAM_CAMPUSES.chennai;

  // 4Ws Interactive Lens Data (WHO, WHAT, WHERE, WHY integrated seamlessly)
  const fourWLenses = [
    {
      id: 'who' as const,
      eyebrow: 'WHO',
      label: 'Who It’s For',
      headline: `Built for visual storytellers & creative builders (${displayEligibility})`,
      points: [
        `Open to students with ${displayEligibility}—no prior software or portfolio required.`,
        `Ideal for creators passionate about ${detail.title.toLowerCase()}, visual storytelling, and hands-on studio craft.`,
        'Beyond film & entertainment, graduates apply 3D and design thinking across gaming, architecture, automotive, and digital media.',
      ],
    },
    {
      id: 'what' as const,
      eyebrow: 'WHAT',
      label: 'What You Master',
      headline: `${selectedRecord.programmeName} · ${displayDuration} Studio Pipeline`,
      points: [
        `End-to-end mastery across ${detail.craft.slice(0, 4).join(', ')}.`,
        `Daily hands-on training in ${detail.tools.slice(0, 4).join(', ')} inside studio workflows.`,
        'Graduate with a completed real-world internship and a recruiter-tested showreel.',
      ],
    },
    {
      id: 'where' as const,
      eyebrow: 'WHERE',
      label: 'Where You Study',
      headline: `ICAT ${selectedRecord.campus} Campus · Awarded by ${selectedRecord.awardingUniversity}`,
      points: [
        `Full-time studio training at ${primaryCampusMeta.address}`,
        `Recognised degree awarded by ${selectedRecord.awardingUniversity} (${displayDuration}).`,
        'Equipped with green-screen cycloramas, motion labs, high-spec workstations, and collaborative critique rooms.',
      ],
    },
    {
      id: 'why' as const,
      eyebrow: 'WHY',
      label: 'Why ICAT',
      headline: '22+ Years of Studio-First Education & 800+ Hiring Partners',
      points: [
        'Portfolio-first semesters: every term produces finished work reviewed by working industry leads.',
        'Masterclasses with Oscar, BAFTA & DreamWorks veterans plus international studio exposure.',
        'Alumni working on Spider-Man: Across the Spider-Verse, The Lion King, Pathaan, Jawan & leading studios.',
      ],
    },
  ];

  const activeFourWData = fourWLenses.find((w) => w.id === activeFourW) || fourWLenses[0];

  // Visual Curriculum Stages (Aligned with PDF Semester / Year structure & dynamic duration)
  const curriculumStages =
    activeLevel === 'master'
      ? [
          {
            num: '01',
            label: 'Year 1',
            semesters: 'Semesters 1 & 2 · Studio Immersion',
            title: 'Advanced Studio Foundations & Pipeline',
            summary:
              'Deepen technical mastery, visual research methodology, and collaborative production briefs.',
            modules: [
              detail.craft[0] || 'Core foundations',
              detail.craft[2] || 'Specialist production',
              `${detail.tools[0] || 'Industry'} & ${detail.tools[1] || 'Pipeline'} workflows`,
              'Studio critique & mini production project',
            ],
            outcome: 'Deliverable: Specialist Studio Reel & Research Dossier',
          },
          {
            num: '02',
            label: 'Year 2',
            semesters: 'Semesters 3 & 4 · Capstone & Industry',
            title: 'Specialisation, Dissertation & Portfolio',
            summary:
              'Lead an independent capstone production, complete your dissertation, and present at the Graduate Showcase.',
            modules: [
              detail.craft[4] || 'Finishing & integration',
              detail.craft[5] || 'Recruiter-ready portfolio',
              'Master’s dissertation & major project',
              'Studio interviews & Graduate Showcase',
            ],
            outcome: 'Deliverable: Master’s Capstone Film / Build & Showreel',
          },
        ]
      : activeLevel === 'pg'
        ? [
            {
              num: '01',
              label: 'Term 1',
              semesters: 'Months 1–6 · Intensive Craft',
              title: 'Intensive Core Craft & Studio Tools',
              summary:
                'Fast-track hands-on training in core creative foundations and industry-standard production tools.',
              modules: [
                detail.craft[0] || 'Core foundations',
                detail.craft[2] || 'Production techniques',
                `${detail.tools[0] || 'Industry'} & ${detail.tools[1] || 'Pipeline'} training`,
                'Weekly studio mentor critiques',
              ],
              outcome: 'Deliverable: Mid-Term Production Shots & Asset Pack',
            },
            {
              num: '02',
              label: 'Term 2',
              semesters: 'Months 7–12 · Showreel & Placements',
              title: 'Production Portfolio & Placement Prep',
              summary:
                'Build a polished, recruiter-ready showreel or case-study portfolio backed by ICAT’s placement cell.',
              modules: [
                detail.craft[3] || 'Advanced studio production',
                detail.craft[5] || 'Portfolio & showreel finishing',
                'Live industry brief simulation',
                'Mock interviews & placement drives',
              ],
              outcome: 'Deliverable: Industry-Ready Showreel & Placement Portfolio',
            },
          ]
        : displayDuration.startsWith('4')
          ? [
              {
                num: '01',
                label: 'Year 1',
                semesters: 'Semesters 1 & 2 · 10 Studio Subjects',
                title: 'Foundation & Visual Fundamentals',
                summary:
                  'Build core drawing, visual communication, design study, and studio critique habits from day one.',
                modules: [
                  'Fundamentals of Art & Visual Communication',
                  'Design Study & Digital Design Techniques',
                  detail.craft[0] || 'Visual foundations',
                  'Mini Project & Studio Critique',
                ],
                outcome: 'Deliverable: Foundation Sketchbook & Visual Design Portfolio',
              },
              {
                num: '02',
                label: 'Year 2',
                semesters: 'Semesters 3 & 4 · 10 Studio Subjects',
                title: 'Digital Production & Core Pipelines',
                summary:
                  'Develop technical fluency across foundational production tools and collaborative studio briefs.',
                modules: [
                  detail.craft[1] || 'Concept & storytelling',
                  detail.craft[2] || 'Core production techniques',
                  `${detail.tools[0] || 'Industry'} & ${detail.tools[1] || 'Pipeline'} practice`,
                  'Cross-department studio production brief',
                ],
                outcome: 'Deliverable: Production Sequence & Pipeline Assets',
              },
              {
                num: '03',
                label: 'Year 3',
                semesters: 'Semesters 5 & 6 · Specialist Tracks',
                title: 'Advanced Specialisation & Industry Briefs',
                summary:
                  'Dive deep into specialist electives, multi-disciplinary team projects, and real-world studio briefs.',
                modules: [
                  detail.craft[3] || 'Advanced studio workflows',
                  detail.craft[4] || 'Finishing & integration',
                  'Real-world studio internship',
                  'Industry mentor reviews',
                ],
                outcome: 'Deliverable: Internship Case Study & Specialist Reel',
              },
              {
                num: '04',
                label: 'Year 4',
                semesters: 'Semesters 7 & 8 · Honours Capstone',
                title: 'Honours Capstone, Portfolio & Placements',
                summary:
                  'Complete your honours dissertation/capstone, polish a recruiter-ready portfolio, and present at the Graduate Showcase.',
                modules: [
                  detail.craft[5] || 'Portfolio & showreel development',
                  'Honours capstone project & dissertation',
                  'Mock studio interviews & portfolio review',
                  'Annual Graduate Showcase & placements',
                ],
                outcome: 'Deliverable: Honours Thesis & Final Recruiter Showreel',
              },
            ]
          : [
              {
                num: '01',
                label: 'Year 1',
                semesters: 'Semesters 1 & 2 · 10 Studio Subjects',
                title: 'Foundation & Fundamentals',
                summary:
                  'Build core drawing, visual communication, design study, and digital design habits from day one.',
                modules: [
                  'Fundamentals of Art & Visual Communication',
                  'Design Study & Digital Design Techniques',
                  detail.craft[0] || 'Visual foundations',
                  'Internship / Mini Project',
                ],
                outcome: 'Deliverable: Foundation Art Book & Mini Project',
              },
              {
                num: '02',
                label: 'Year 2',
                semesters: 'Semesters 3 & 4 · 10 Studio Subjects',
                title: 'Digital Production & Studio Craft',
                summary:
                  'Move into industry-standard pipelines, collaborative studio briefs, and technical production workflows.',
                modules: [
                  detail.craft[2] || 'Core production techniques',
                  detail.craft[3] || 'Advanced studio workflows',
                  `${detail.tools[0] || 'Industry'} & ${detail.tools[1] || 'Pipeline'} practice`,
                  'Live team production briefs',
                ],
                outcome: 'Deliverable: Studio Production Sequence & Demo Reel',
              },
              {
                num: '03',
                label: 'Year 3',
                semesters: 'Semesters 5 & 6 · 10 Studio Subjects',
                title: 'Specialisation, Internship & Industry Project',
                summary:
                  'Complete a real-world internship, polish a recruiter-ready portfolio, and present at the annual Graduate Showcase.',
                modules: [
                  detail.craft[4] || 'Finishing & integration',
                  detail.craft[5] || 'Portfolio & showreel development',
                  'Real-world industry internship & capstone',
                  'Mock studio interviews & Graduate Showcase',
                ],
                outcome: 'Deliverable: Final Recruiter Showreel & Internship',
              },
            ];

  const safeActiveYear = Math.min(activeYear, curriculumStages.length - 1);
  const overviewSecondaryImg = getProgrammeWorkImages(detail.slug, 1);
  const curriculumStageImg = getProgrammeWorkImages(detail.slug, safeActiveYear);

  // Build Asymmetric 2027 Student Work Portfolio with Process-to-Final Storytelling
  const studentProjects: StudentProjectItem[] = useMemo(() => {
    const stageLabels = ['Year 1 · Concept & Study', 'Year 2 · Studio Pipeline', 'Year 3 · Capstone Reel', 'Graduate Showcase'];
    const baseWorks = detail.works.map((work, idx) => {
      const img = getProgrammeWorkImages(detail.slug, idx);
      return {
        id: `${detail.slug}-work-${idx}`,
        indexLabel: `0${idx + 1}`,
        title: work,
        discipline: detail.title,
        studentCredit: `ICAT ${selectedRecord.campus} Studio · ${selectedRecord.programmeName}`,
        stageTag: stageLabels[idx % stageLabels.length],
        summary: `Developed end-to-end inside ICAT ${selectedRecord.campus}'s production labs—taking ${work.toLowerCase()} from initial visual research and mentor critiques to a recruiter-ready final deliverable.`,
        processSteps: [
          `Pre-Production: Visual research, concept sketches & ${detail.craft[0] || 'foundations'}`,
          `Production: Studio execution in ${detail.tools[idx % detail.tools.length] || detail.tools[0]} with faculty critiques`,
          `Final Outcome: Polished ${work.toLowerCase()} ready for Graduate Showcase`,
        ] as [string, string, string],
        toolsUsed: detail.tools.slice(0, 4),
        localSrc: img.localSrc,
        fallbackSrc: img.fallbackSrc,
      };
    });

    // Add 5th editorial tile for a balanced 5-card asymmetric agency bento
    const fifthImg = getProgrammeWorkImages(detail.slug, 0);
    baseWorks.push({
      id: `${detail.slug}-work-05`,
      indexLabel: '05',
      title: 'Graduate Showreel & Capstone',
      discipline: `${detail.title} · Final Reel`,
      studentCredit: `Class of 2025–26 · ICAT ${selectedRecord.campus}`,
      stageTag: 'Capstone · Recruiter Jury',
      summary: `Cumulative showreel combining solo specialization shots and cross-disciplinary studio productions reviewed directly by visiting studio leads.`,
      processSteps: [
        'Curation: Selecting strongest shots across 6 semesters with mentor feedback',
        `Finishing: Grading, sound sync & breakdown pass in ${detail.tools[detail.tools.length - 1] || 'DaVinci Resolve'}`,
        'Outcome: Live jury presentation to 800+ hiring partners',
      ],
      toolsUsed: detail.tools.slice(0, 4),
      localSrc: detail.localImg,
      fallbackSrc: fifthImg.fallbackSrc,
    });

    return baseWorks;
  }, [detail, selectedRecord]);

  return (
    <div ref={pageRef} className="icat-prog-page">
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}

      <Navbar onOpenApply={onOpenApply} />

      {/* Topbar: Concise Breadcrumb + Hybrid Degree/Campus Switcher */}
      <div className="icat-prog-topbar">
        <div className="icat-prog-container icat-prog-topbar-inner">
          <nav className="icat-breadcrumbs" aria-label="Breadcrumb">
            <a href="#hero">Home</a>
            <span aria-hidden="true">/</span>
            <a href="#programmes">Programmes</a>
            <span aria-hidden="true">/</span>
            <span className="is-current" aria-current="page">
              {detail.title}
            </span>
          </nav>

          {offering.records.length > 1 && (
            <>
              <div className="icat-variant-mobile-wrap">
                <label className="icat-variant-mobile-label" htmlFor="icat-programme-variant-select">
                  <span>Switch Degree / Campus</span>
                  <span className="icat-variant-count">{offering.records.length} options</span>
                </label>
                <div className="icat-variant-select-box">
                  <select
                    id="icat-programme-variant-select"
                    value={selectedRecordIndex}
                    onChange={(e) => {
                      const nextRec = offering.records[Number(e.target.value)];
                      if (nextRec) {
                        window.location.hash = buildRecordHash(detail.slug, activeLevel, nextRec);
                      }
                    }}
                  >
                    {offering.records.map((rec, idx) => (
                      <option key={`${rec.degreeParam}-${rec.campus}-${idx}`} value={idx}>
                        {rec.programmeName} — {rec.campus}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="icat-variant-select-icon" aria-hidden="true" />
                </div>
              </div>

              <div
                className="icat-variant-tabs"
                role="tablist"
                aria-label={`Switch ${detail.title} degree and campus`}
              >
                {offering.records.map((rec, idx) => {
                  const isSelected = idx === selectedRecordIndex;
                  return (
                    <button
                      key={`${rec.degreeParam}-${rec.campus}-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      className={`icat-variant-tab${isSelected ? ' is-active' : ''}`}
                      onClick={() => {
                        if (!isSelected) {
                          window.location.hash = buildRecordHash(detail.slug, activeLevel, rec);
                        }
                      }}
                    >
                      <span>{rec.programmeName}</span>
                      <span className="icat-variant-tab-campus">{rec.campus}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      <main>
        {/* =========================================================
            CREATIVE AGENCY HERO WITH PARALLAX VIDEO & GRAPHICAL RETICLES
           ========================================================= */}
        <section className="icat-prog-hero-wrap">
          <div ref={heroBgRef} className="icat-prog-hero-bg">
            <HeroVideo
              localVideo={detail.localVideo}
              posterLocal={detail.localImg}
              posterFallback={detail.fallbackImg}
              alt={selectedRecord.programmeName}
            />
          </div>
          <div className="icat-prog-hero-overlay" aria-hidden="true" />

          {/* Ambient Agency Architectural Lines & Orbital Ring */}
          <svg
            className="icat-hero-agency-svg"
            viewBox="0 0 1440 560"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <circle cx="1220" cy="240" r="210" stroke="rgba(147,197,253,0.16)" strokeWidth="1" />
            <circle cx="1220" cy="240" r="140" stroke="rgba(52,120,246,0.24)" strokeWidth="1" />
            <path
              d="M-40 460 C 320 380, 680 510, 1480 310"
              stroke="rgba(147,197,253,0.18)"
              strokeWidth="1.2"
            />
          </svg>

          <div className="icat-prog-container">
            <div className="icat-prog-hero-content">
              <span className="icat-prog-hero-pill icat-hero-anim">
                <span className="icat-prog-hero-pill-dot" aria-hidden="true" />
                <span>
                  {selectedRecord.level} &bull; {selectedRecord.campus} &bull; Admissions 2027–28
                </span>
              </span>
              <h1 className="icat-hero-anim">{selectedRecord.programmeName}</h1>
              <p className="icat-hero-anim">{detail.hero}</p>
              <div className="icat-prog-actions icat-hero-anim">
                <button type="button" className="icat-btn-red" onClick={onOpenApply}>
                  <span>Apply Now 2027</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="icat-btn-hero-glass"
                  onClick={() => scrollToSection('enquire')}
                >
                  <span>Enquire / Fees</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Single Unified Floating White Proof Bar */}
        <div className="icat-prog-container">
          <div className="icat-floating-proof-bar" aria-label="Selected programme key facts">
            <div className="icat-proof-cell">
              <span className="icat-proof-label">
                <MapPin size={12} aria-hidden="true" />
                Campus
              </span>
              <b>{selectedRecord.campus}</b>
            </div>
            <div className="icat-proof-cell">
              <span className="icat-proof-label">
                <Clock size={12} aria-hidden="true" />
                Duration
              </span>
              <b>{displayDuration}</b>
            </div>
            <div className="icat-proof-cell">
              <span className="icat-proof-label">
                <GraduationCap size={12} aria-hidden="true" />
                Eligibility
              </span>
              <b>{displayEligibility}</b>
            </div>
            <div className="icat-proof-cell">
              <span className="icat-proof-label">
                <Building2 size={12} aria-hidden="true" />
                Awarded By
              </span>
              <b>{selectedRecord.awardingUniversity}</b>
            </div>
          </div>
        </div>

        {/* Sticky Secondary Navigation (Exact Required Labels) */}
        <nav className="icat-prog-subnav" aria-label="Programme sections">
          <div className="icat-prog-container icat-prog-subnav-inner">
            {SUBNAV_ITEMS.map((item) => (
              <button
                key={item.id}
                ref={(el) => {
                  subnavBtnRefs.current[item.id] = el;
                }}
                type="button"
                className={`icat-prog-subnav-btn${activeSection === item.id ? ' is-active' : ''}`}
                onClick={() => {
                  setActiveSection(item.id);
                  scrollToSection(item.id);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>

        {/* =========================================================
            SECTION 1: OVERVIEW (Asymmetric Parallax Collage + 4Ws Interactive Lens)
           ========================================================= */}
        <section className="icat-prog-section icat-overview-agency" id="overview">
          <div className="icat-overview-bg-orb" aria-hidden="true" />

          <div className="icat-prog-container">
            <div className="icat-advantage-layout">
              {/* Asymmetric 3-Tile Parallax Studio Collage */}
              <div className="icat-collage-grid">
                <div className="icat-collage-tall">
                  <SmartPhoto
                    localSrc={detail.localImg}
                    fallbackSrc={detail.fallbackImg}
                    alt={`${selectedRecord.programmeName} studio craft`}
                  />
                  <span className="icat-collage-tag">Studio Practice · {selectedRecord.campus}</span>
                </div>
                <div ref={collageFloatRef} className="icat-collage-top">
                  <SmartPhoto
                    localSrc={overviewSecondaryImg.localSrc}
                    fallbackSrc={overviewSecondaryImg.fallbackSrc}
                    alt={`${detail.title} production lab`}
                  />
                </div>
                <div className="icat-collage-stat-tile">
                  <span className="icat-collage-stat-kicker">Since 2004</span>
                  <strong>22+ Yrs</strong>
                  <span>Shaping creative careers across India &amp; global studios</span>
                </div>
              </div>

              {/* Right Column: Concise Editorial Kicker + Interactive 4Ws Lens */}
              <div className="icat-advantage-copy">
                <span className="icat-prog-eyebrow">Overview</span>
                <h2>{detail.kicker}</h2>
                <p className="icat-section-lead">{detail.intro}</p>

                {/* 4Ws Interactive Progressive-Disclosure Switcher (WHO · WHAT · WHERE · WHY) */}
                <div className="icat-fourw-box">
                  <div className="icat-fourw-tabs" role="tablist" aria-label="Programme 4Ws guide">
                    {fourWLenses.map((lens) => {
                      const isActive = activeFourW === lens.id;
                      return (
                        <button
                          key={lens.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`icat-fourw-tab${isActive ? ' is-active' : ''}`}
                          onClick={() => setActiveFourW(lens.id)}
                        >
                          <span className="icat-fourw-tab-code">{lens.eyebrow}</span>
                          <span>{lens.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="icat-fourw-panel" role="tabpanel">
                    <h3>{activeFourWData.headline}</h3>
                    <ul className="icat-fourw-list">
                      {activeFourWData.points.map((pt) => (
                        <li key={pt}>
                          <CheckCircle2 size={15} aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {offering.categoryNote && (
                  <p className="icat-offering-cat-note">
                    <Info size={14} aria-hidden="true" />
                    <span>{offering.categoryNote}</span>
                  </p>
                )}

                {selectedRecord.verificationNote && (
                  <span className="icat-verify-note">{selectedRecord.verificationNote}</span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 2: CURRICULUM (Dark Midnight-Navy Agency Studio Journey)
           ========================================================= */}
        <section className="icat-curriculum-agency" id="curriculum">
          <div className="icat-curr-aurora icat-curr-aurora--left" aria-hidden="true" />
          <div className="icat-curr-aurora icat-curr-aurora--right" aria-hidden="true" />
          <svg
            className="icat-curr-wave"
            viewBox="0 0 1440 320"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M-50 64 C 280 120, 520 280, 960 264 C 1190 255, 1340 205, 1490 225"
              stroke="rgba(125,211,252,0.16)"
              strokeWidth="1.4"
            />
          </svg>

          <div className="icat-prog-container icat-curr-inner">
            <div className="icat-section-header-row">
              <div className="icat-prog-heading icat-heading-light" style={{ marginBottom: 0 }}>
                <span className="icat-prog-eyebrow">Curriculum</span>
                <h2>A visual studio learning journey</h2>
                <p>
                  Progress semester by semester from core foundations to an industry internship and
                  recruiter-ready showreel.
                </p>
              </div>

              <div className="icat-stage-pills-dark" role="tablist" aria-label="Curriculum stages">
                {curriculumStages.map((stage, idx) => {
                  const isActive = safeActiveYear === idx;
                  return (
                    <button
                      key={stage.label}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`icat-stage-pill-dark${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveYear(idx)}
                    >
                      <span className="icat-stage-pill-num">{stage.num}</span>
                      <span>{stage.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Stage Visual Showcase Card */}
            <div className="icat-curr-stage-card" role="tabpanel">
              <div className="icat-curr-stage-grid">
                <div className="icat-curr-stage-main">
                  <div className="icat-curr-stage-meta">
                    <span className="icat-curr-stage-badge">
                      Stage {curriculumStages[safeActiveYear].num}
                    </span>
                    <span className="icat-curr-stage-sem">
                      {curriculumStages[safeActiveYear].semesters}
                    </span>
                  </div>

                  <h3>{curriculumStages[safeActiveYear].title}</h3>
                  <p className="icat-curr-stage-summary">
                    {curriculumStages[safeActiveYear].summary}
                  </p>

                  <div className="icat-curr-modules-grid">
                    {curriculumStages[safeActiveYear].modules.map((mod, idx) => (
                      <div key={mod} className="icat-curr-module-tile">
                        <span className="icat-curr-module-idx">0{idx + 1}</span>
                        <span className="icat-curr-module-name">{mod}</span>
                      </div>
                    ))}
                  </div>

                  <div className="icat-curr-outcome-bar">
                    <Sparkles size={15} aria-hidden="true" />
                    <span>{curriculumStages[safeActiveYear].outcome}</span>
                  </div>
                </div>

                {/* Right Visual Studio Frame */}
                <div className="icat-curr-stage-visual">
                  <SmartPhoto
                    localSrc={curriculumStageImg.localSrc}
                    fallbackSrc={curriculumStageImg.fallbackSrc}
                    alt={`${curriculumStages[safeActiveYear].title} studio preview`}
                  />
                  <div className="icat-curr-stage-visual-scrim" aria-hidden="true" />
                  <div className="icat-curr-stage-visual-caption">
                    <span>Skills You&apos;ll Graduate With</span>
                    <div className="icat-curr-skills-tags">
                      {detail.craft.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Studio Tools & Pipeline Footer */}
              <div className="icat-curr-tools-footer">
                <span className="icat-curr-tools-label">
                  <Wrench size={13} aria-hidden="true" />
                  <span>Studio Software &amp; Pipeline</span>
                </span>
                <div className="icat-curr-tools-list">
                  {detail.tools.map((tool) => (
                    <span key={tool} className="icat-curr-tool-pill">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 3: CAREERS (Graduates Landed + Big Credits + Founders + Orbital Recruiters)
           ========================================================= */}
        <section className="icat-prog-section" id="careers">
          <div className="icat-prog-container">
            <GraduatesLandedSection
              programmeName={selectedRecord.programmeName}
              campus={selectedRecord.campus}
            />

            {/* Verified Big Movie & Game Credits + Alumni Founders Showcase (from ICAT PDF) */}
            <div className="icat-credits-founders-grid">
              {/* Left: Big Movie & Game Credits */}
              <div className="icat-credits-card">
                <div className="icat-cf-head">
                  <span className="icat-cf-eyebrow">
                    <Film size={13} aria-hidden="true" />
                    <span>ICAT Alumni Credits</span>
                  </span>
                  <h3>Across the Big Movie &amp; Game Credits</h3>
                  <p>
                    ICAT graduates have contributed to global cinema and AAA entertainment
                    productions.
                  </p>
                </div>

                <div className="icat-credits-pills">
                  {BIG_CREDITS.map((item) => (
                    <div key={item.title} className="icat-credit-tile">
                      <b>{item.title}</b>
                      <span>{item.tag}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Alumni Turned Entrepreneurs */}
              <div className="icat-founders-card">
                <div className="icat-cf-head">
                  <span className="icat-cf-eyebrow">
                    <Flame size={13} aria-hidden="true" />
                    <span>Alumni Turned Entrepreneurs</span>
                  </span>
                  <h3>Started as Students. Now Proud Founders.</h3>
                  <p>Graduates who built studios and creative ventures of their own.</p>
                </div>

                <div className="icat-founders-list">
                  {ALUMNI_FOUNDERS.map((founder) => (
                    <div key={founder.name} className="icat-founder-row">
                      <div className="icat-founder-badge">
                        {founder.name
                          .split(' ')
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join('')}
                      </div>
                      <div className="icat-founder-meta">
                        <div className="icat-founder-title-line">
                          <b>{founder.name}</b>
                          <span>
                            {founder.role} · {founder.company}
                          </span>
                        </div>
                        <p>{founder.highlight}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Career Pathways Strip */}
            <div className="icat-roles-strip-light">
              <span className="icat-roles-strip-label">
                <Briefcase size={14} aria-hidden="true" />
                <span>Career Pathways After {detail.title}</span>
              </span>
              <div className="icat-roles-strip-list">
                {detail.careers.map((role) => (
                  <span key={role} className="icat-role-pill-light">
                    <span>{role}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Deep Navy Orbital "We Collaborate With 800+ Leading Companies" Banner */}
          <div className="icat-orbital-section-wrap">
            <OrbitalRecruitersBanner />
          </div>
        </section>

        {/* =========================================================
            SECTION 4: STUDENT WORK (Asymmetric 2027 Bento + Process Lightbox + Masterclasses)
           ========================================================= */}
        <section className="icat-prog-section" id="student-work">
          <div className="icat-prog-container">
            <div className="icat-section-header-row">
              <div className="icat-prog-heading" style={{ marginBottom: 0 }}>
                <span className="icat-prog-eyebrow">Student Work</span>
                <h2>Studio projects beyond the classroom</h2>
                <p>
                  Select any project to inspect the pre-production to final outcome workflow.
                </p>
              </div>
              <span className="icat-bento-helper-pill">
                <Expand size={13} aria-hidden="true" />
                <span>Click any piece for process breakdown</span>
              </span>
            </div>

            {/* Asymmetric 5-Tile Creative Agency Bento */}
            <div className="icat-work-bento-2027">
              {studentProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`icat-bento-card${idx === 0 ? ' is-featured' : ''}${
                    idx === 4 ? ' is-wide' : ''
                  }`}
                  aria-label={`Inspect process and final work for ${project.title}`}
                >
                  <SmartPhoto
                    localSrc={project.localSrc}
                    fallbackSrc={project.fallbackSrc}
                    alt={`${project.title} — ${detail.title} student project`}
                  />
                  <div className="icat-bento-scrim" aria-hidden="true" />

                  <div className="icat-bento-top-bar">
                    <span className="icat-bento-stage-badge">{project.stageTag}</span>
                    <span className="icat-bento-expand-btn" aria-hidden="true">
                      <Expand size={14} />
                    </span>
                  </div>

                  <div className="icat-bento-caption">
                    <span className="icat-bento-index">
                      {project.indexLabel} &bull; {project.discipline}
                    </span>
                    <h3>{project.title}</h3>
                    <p className="icat-bento-credit">{project.studentCredit}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* International Masterclasses Gallery Strip */}
            <div className="icat-mentors-band">
              <div className="icat-mentors-head">
                <span className="icat-mentors-eyebrow">
                  <Globe2 size={14} aria-hidden="true" />
                  <span>Guest Lectures &amp; Global Masterclasses</span>
                </span>
                <h3>Learn directly from international studio leaders</h3>
              </div>
              <div className="icat-mentors-grid">
                {INTERNATIONAL_MENTORS.map((mentor, i) => (
                  <div key={mentor.name} className="icat-mentor-chip">
                    <div className="icat-mentor-chip-top">
                      <span className="icat-mentor-num">0{i + 1}</span>
                      <span className="icat-mentor-credit">{mentor.credit}</span>
                    </div>
                    <b>{mentor.name}</b>
                    <span>{mentor.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 5: TESTIMONIALS (Opposing Scroll-Parallax Wall + Student Awards)
           ========================================================= */}
        <ParallaxTestimonialsSection />

        {/* =========================================================
            SECTION 6: ADMISSIONS (Royal-Indigo Wave Band + High-Contrast Enquiry Card)
           ========================================================= */}
        <section className="icat-wave-band icat-admissions-band" id="admissions">
          <div className="icat-wave-top" aria-hidden="true">
            <svg viewBox="0 0 1440 72" fill="none" preserveAspectRatio="none">
              <path d="M0 0H1440V32C1120 78 360 -12 0 46V0Z" fill="#F8FAFC" />
            </svg>
          </div>

          <div className="icat-prog-container icat-wave-inner">
            <div className="icat-admissions-split">
              <div className="icat-admissions-left">
                <span className="icat-prog-eyebrow" style={{ color: '#93C5FD' }}>
                  Admissions 2027–28
                </span>
                <h2>Start Your {detail.title} Career at ICAT {selectedRecord.campus}</h2>
                <p className="icat-admissions-sub">
                  Begin your application now—even before final board or university results are
                  published.
                </p>

                <ol className="icat-glass-steps">
                  {ADMISSION_STEPS.map((step) => (
                    <li key={step.num} className="icat-glass-step">
                      <span className="icat-glass-step-num">{step.num}</span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.copy}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="icat-admissions-campus-line">
                  {displayCampusIds.map((cId) => {
                    const c = PROGRAM_CAMPUSES[cId] || primaryCampusMeta;
                    return (
                      <a
                        key={c.id}
                        href={`tel:${c.phone.replace(/\s+/g, '')}`}
                        className="icat-campus-helpline"
                      >
                        <Phone size={14} aria-hidden="true" />
                        <span>
                          ICAT {c.label} Admissions: <b>{c.phone}</b>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              <FocusedEnquiryForm
                enquiryRef={enquiryRef}
                record={selectedRecord}
                offering={offering}
              />
            </div>
          </div>

          <div className="icat-wave-bottom" aria-hidden="true">
            <svg viewBox="0 0 1440 72" fill="none" preserveAspectRatio="none">
              <path d="M0 72H1440V26C1080 -12 360 78 0 18V72Z" fill="#FFFFFF" />
            </svg>
          </div>
        </section>

        {/* =========================================================
            SECTION 7: FAQS (Airy 2-Column Editorial Accordions)
           ========================================================= */}
        <section className="icat-prog-section" id="faqs">
          <div className="icat-prog-container">
            <div className="icat-faq-split">
              <div className="icat-faq-intro">
                <span className="icat-prog-eyebrow">FAQs</span>
                <h2>Frequently Asked Questions</h2>
                <p>
                  Clear answers on duration, eligibility, practical training, and placements for{' '}
                  {selectedRecord.programmeName}.
                </p>
                <button
                  type="button"
                  className="icat-faq-cta-link"
                  onClick={() => scrollToSection('enquire')}
                >
                  <span>Talk to an admissions counsellor</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>

              <FaqAccordion items={faqs} />
            </div>
          </div>
        </section>
      </main>

      {/* Expandable Process-to-Final-Work Lightbox */}
      {lightboxIndex !== null && (
        <ProjectLightboxModal
          projects={studentProjects}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onSelectIndex={setLightboxIndex}
          onOpenApply={onOpenApply}
        />
      )}

      {/* Smart Mobile Sticky Bottom Apply / Enquire Bar */}
      <div
        className={`icat-mobile-sticky-cta${hideStickyBar ? ' is-hidden' : ''}`}
        aria-label="Quick programme actions"
      >
        <button
          type="button"
          className="icat-sticky-enquire"
          onClick={() => scrollToSection('enquire')}
        >
          Enquire Now
        </button>
        <button type="button" className="icat-sticky-apply" onClick={onOpenApply}>
          <span>Apply Now</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>

      <Footer onOpenApply={onOpenApply} />
    </div>
  );
};

export const ProgramOverviewPage = ProgramDetailPage;
export const ProgramCampusPage = ProgramDetailPage;
