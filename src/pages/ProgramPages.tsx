import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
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
  Plus,
  Quote,
  Sparkles,
  Star,
  ThumbsUp,
  Trophy,
  Volume2,
  VolumeX,
  Wrench,
  X,
  ChevronDown,
} from 'lucide-react';
import { Navbar } from '../components/Navbar/Navbar';
import { Footer } from '../components/Footer/Footer';
import {
  ALUMNI_STORIES,
  STUDENT_WORKS,
  type StudentWorkItem,
} from '../data/siteData';
import {
  PROGRAM_CAMPUSES,
  findProgrammeBySlug,
  getFirstAvailableLevel,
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

const BIG_CREDITS = [
  { title: 'Spider-Man: Across the Spider-Verse', tag: 'Feature Animation' },
  { title: 'The Lion King', tag: 'Global VFX & CGI' },
  { title: 'Pathaan', tag: 'Blockbuster VFX' },
  { title: 'Jawan', tag: 'Action & Digital FX' },
  { title: 'Leo', tag: 'Cinema Post & VFX' },
  { title: 'Ponniyin Selvan', tag: 'Epic World-Building' },
] as const;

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

interface StudentVoiceCard {
  name: string;
  program: string;
  rating?: number;
  quote: string;
  badge: string;
  isAward?: boolean;
  localImg?: string;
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
    fallbackImg: ALUMNI_STORIES[1]?.localImg || '/assets/alumni/thanga-vignesh.jpg',
  },
  {
    name: 'Balaji T',
    role: 'Animator',
    handle: 'Balaji T',
    company: 'Studio 56',
    companySlug: 'studio-56',
    lpa: '6.3 Lpa',
    localImg: '/assets/placements/balaji-t.jpg',
    fallbackImg: ALUMNI_STORIES[0]?.localImg || '/assets/alumni/mohammed-nafees.jpg',
  },
  {
    name: 'Hawi Akath S',
    role: '3D Artist',
    handle: 'hawiakath',
    company: 'Crazy Pencilz',
    companySlug: 'crazy-pencilz',
    lpa: '10 Lpa',
    localImg: '/assets/placements/hawi-akath.jpg',
    fallbackImg: ALUMNI_STORIES[4]?.localImg || '/assets/alumni/jatin-agarwal.jpg',
  },
  {
    name: 'Siva Subramani K',
    role: '3D Artist',
    handle: 'Siva Subramani K',
    company: 'Amazon',
    companySlug: 'amazon',
    lpa: '7 Lpa',
    localImg: '/assets/placements/siva-subramani.jpg',
    fallbackImg: ALUMNI_STORIES[5]?.localImg || '/assets/alumni/prasanta-bhattacharya.jpg',
  },
  ...ALUMNI_STORIES.map((a) => ({
    name: a.name,
    role: a.designation,
    handle: a.name.toLowerCase().replace(/\s+/g, ''),
    company: a.company,
    companySlug: toRecruiterSlug(a.company),
    lpa: a.packageLpa,
    localImg: a.localImg,
    fallbackImg: a.localImg,
  })),
];

interface StudentProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  discipline: string;
  studentCredit: string;
  yearTag: string;
  summary: string;
  processSteps: [string, string, string];
  toolsUsed: string[];
  localSrc: string;
  fallbackSrc: string;
}

interface CurriculumYearItem {
  yearLabel: string;
  subtitle: string;
  summary: string;
  semesters: {
    semTitle: string;
    subjects: string[];
  }[];
  deliverable: string;
}

function readWorkProp(item: StudentWorkItem, keys: string[]): string {
  const rec = item as unknown as Record<string, unknown>;
  for (const k of keys) {
    const val = rec[k];
    if (typeof val === 'string' && val.trim()) return val.trim();
  }
  return '';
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
  fallbackSrc?: string;
  alt: string;
  className?: string;
}) {
  const [src, setSrc] = useState(localSrc);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(localSrc);
    setFailed(false);
  }, [localSrc]);

  if (failed) {
    const initials = alt
      .split(/[\s,·-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    return (
      <div
        className={className}
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          background: 'linear-gradient(135deg, #102B5C 0%, #1746A2 100%)',
          color: '#FFFFFF',
          fontWeight: 800,
          fontSize: '1.1rem',
        }}
        aria-label={alt}
      >
        {initials || 'ICAT'}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={() => {
        if (fallbackSrc && src !== fallbackSrc) {
          setSrc(fallbackSrc);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}

function HeroVideo({
  localVideo,
  posterLocal,
  alt,
}: {
  localVideo: string;
  posterLocal: string;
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
    return <SmartPhoto localSrc={posterLocal} alt={alt} />;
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
          { y: 26 },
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
      if (col1Ref.current) {
        gsap.fromTo(
          col1Ref.current,
          { y: -28 },
          {
            y: 30,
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
          { y: 22 },
          {
            y: -26,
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
          <div className="icat-editorial-title-row is-centered">
            <h2>Check What Our Students Say</h2>
            <span className="icat-editorial-twin-bars" aria-hidden="true">
              <i />
              <i />
            </span>
          </div>
          <p>
            Verified student experiences, studio founders, and national competition winners across
            ICAT campuses.
          </p>
        </div>

        <div className="icat-stagger-canvas">
          <div className="icat-float-sticker icat-float-sticker--left" aria-hidden="true">
            <span className="icat-sticker-word">Recommended</span>
            <span className="icat-sticker-pill">★★★★★</span>
          </div>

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
                        {item.localImg ? (
                          <div className="icat-stagger-avatar">
                            <SmartPhoto localSrc={item.localImg} alt={item.name} />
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
            <span className="icat-work-modal-stage-pill">{project.yearTag}</span>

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
              <span className="icat-process-heading">Concept → Production → Final Outcome</span>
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
                <Plus
                  size={16}
                  style={{
                    transform: isOpen ? 'rotate(45deg)' : 'none',
                    transition: 'transform 0.22s ease',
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
    setActiveSection('overview');
    setLightboxIndex(null);

    if (!selectedRecord) return;
    const prevTitle = document.title;
    document.title = `${selectedRecord.programmeName} (${selectedRecord.campus}) | ICAT College of Design & Media`;
    return () => {
      document.title = prevTitle;
    };
  }, [slug, initialLevel, initialDegree, campusSlug, selectedRecord]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.icat-hero-anim', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: '.icat-prog-hero-wrap',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }

      if (collageFloatRef.current && window.innerWidth >= 769) {
        gsap.fromTo(
          collageFloatRef.current,
          { y: 22 },
          {
            y: -22,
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

      gsap.utils.toArray<HTMLElement>('.icat-bento-card').forEach((card, i) => {
        gsap.from(card, {
          y: 26,
          opacity: 0,
          duration: 0.62,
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
        `Across your academic years, you progress from ${detail.craft.slice(0, 3).join(', ')} into ${detail.craft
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

  const overviewHighlights = [
    {
      icon: Compass,
      tag: 'Eligibility & Fit',
      title: `Open to ${displayEligibility}`,
      copy: `Designed for aspiring visual storytellers—no prior ${detail.title.toLowerCase()} software experience or portfolio required.`,
    },
    {
      icon: Building2,
      tag: `ICAT ${selectedRecord.campus}`,
      title: `Awarded by ${selectedRecord.awardingUniversity}`,
      copy: `${displayDuration} full-time studio immersion at ${primaryCampusMeta.address}`,
    },
    {
      icon: Layers,
      tag: 'Portfolio-First Craft',
      title: 'Real Showreel & Internship',
      copy: `Build finished work every semester across ${detail.craft.slice(0, 3).join(', ')} plus a real-world industry internship.`,
    },
    {
      icon: Award,
      tag: 'Industry Edge',
      title: 'Practitioner Mentors & 800+ Studios',
      copy: 'Learn from working studio leads and global masterclass guests with direct Graduate Showcase placement access.',
    },
  ];

  // Year-Wise Curriculum (Year 1, Year 2, Year 3, Year 4 with Semester 1 & Semester 2)
  const curriculumYears: CurriculumYearItem[] =
    activeLevel === 'master'
      ? [
          {
            yearLabel: 'Year 1',
            subtitle: 'Foundation, Research & Core Studio Production',
            summary:
              'Deepen technical mastery, visual research methodology, and collaborative studio production briefs across two semesters.',
            semesters: [
              {
                semTitle: 'Semester 1',
                subjects: [
                  detail.craft[0] || 'Advanced Visual Foundations',
                  detail.craft[1] || 'Visual Storytelling & Research',
                  `${detail.tools[0] || 'Industry'} Production Lab`,
                  'Studio Critique & Seminar',
                ],
              },
              {
                semTitle: 'Semester 2',
                subjects: [
                  detail.craft[2] || 'Specialist Production Techniques',
                  detail.craft[3] || 'Advanced Pipeline Workflows',
                  `${detail.tools[1] || 'Studio'} Technical Workshop`,
                  'Mini Production Project',
                ],
              },
            ],
            deliverable: 'Year 1 Outcome: Specialist Studio Reel & Visual Research Dossier',
          },
          {
            yearLabel: 'Year 2',
            subtitle: 'Specialisation, Dissertation & Graduate Portfolio',
            summary:
              'Lead an independent capstone production, complete your dissertation, and present your final showreel at the Graduate Showcase.',
            semesters: [
              {
                semTitle: 'Semester 3',
                subjects: [
                  detail.craft[4] || 'Finishing & Look Development',
                  'Pre-Production & Dissertation Proposal',
                  'Cross-Disciplinary Studio Project',
                  'Industry Mentor Review',
                ],
              },
              {
                semTitle: 'Semester 4',
                subjects: [
                  detail.craft[5] || 'Recruiter-Ready Showreel & Portfolio',
                  'Master’s Capstone Project & Dissertation',
                  'Mock Studio Interviews',
                  'Annual Graduate Showcase',
                ],
              },
            ],
            deliverable: 'Year 2 Outcome: Master’s Capstone Film / Build & Final Showreel',
          },
        ]
      : activeLevel === 'pg'
        ? [
            {
              yearLabel: 'Year 1',
              subtitle: '1-Year Intensive Studio Programme (Semester 1 & Semester 2)',
              summary:
                'Fast-track hands-on training in core creative foundations, studio pipelines, and a recruiter-ready portfolio across two intensive semesters.',
              semesters: [
                {
                  semTitle: 'Semester 1 · Core Craft & Tools',
                  subjects: [
                    detail.craft[0] || 'Core Visual Foundations',
                    detail.craft[2] || 'Studio Production Techniques',
                    `${detail.tools[0] || 'Industry'} & ${detail.tools[1] || 'Pipeline'} Lab`,
                    'Weekly Studio Mentor Critiques',
                  ],
                },
                {
                  semTitle: 'Semester 2 · Production & Showreel',
                  subjects: [
                    detail.craft[3] || 'Advanced Studio Production',
                    detail.craft[5] || 'Portfolio & Showreel Finishing',
                    'Live Industry Brief Simulation',
                    'Placement Drives & Mock Interviews',
                  ],
                },
              ],
              deliverable: 'Year 1 Outcome: Industry-Ready Showreel & Placement Portfolio',
            },
          ]
        : displayDuration.startsWith('4')
          ? [
              {
                yearLabel: 'Year 1',
                subtitle: 'Foundation & Visual Fundamentals',
                summary:
                  'Build core drawing, visual communication, design study, and studio critique habits across Semesters 1 & 2.',
                semesters: [
                  {
                    semTitle: 'Semester 1',
                    subjects: [
                      'Fundamentals of Art (Theory & Practical)',
                      'Introduction to Visual Communication',
                      detail.craft[0] || 'Visual Foundations',
                      'General English & Value Education',
                    ],
                  },
                  {
                    semTitle: 'Semester 2',
                    subjects: [
                      'Design Study (Theory & Practical)',
                      'Digital Design Techniques',
                      detail.craft[1] || 'Story & Concept Visualisation',
                      'Internship / Mini Project',
                    ],
                  },
                ],
                deliverable: 'Year 1 Outcome: Foundation Art Book & Mini Project',
              },
              {
                yearLabel: 'Year 2',
                subtitle: 'Digital Production & Core Studio Pipelines',
                summary:
                  'Develop technical fluency across foundational production tools and collaborative studio briefs in Semesters 3 & 4.',
                semesters: [
                  {
                    semTitle: 'Semester 3',
                    subjects: [
                      detail.craft[2] || 'Core Production Techniques',
                      `${detail.tools[0] || 'Industry'} Studio Practice`,
                      'Production Storyboarding & Layout',
                      'Peer & Faculty Studio Reviews',
                    ],
                  },
                  {
                    semTitle: 'Semester 4',
                    subjects: [
                      detail.craft[3] || 'Advanced Studio Workflows',
                      `${detail.tools[1] || 'Pipeline'} Asset Creation`,
                      'Cross-Department Studio Production',
                      'Year 2 Demo Reel Review',
                    ],
                  },
                ],
                deliverable: 'Year 2 Outcome: Production Sequence & Pipeline Asset Pack',
              },
              {
                yearLabel: 'Year 3',
                subtitle: 'Advanced Specialisation & Industry Internship',
                summary:
                  'Dive deep into specialist electives, multi-disciplinary team projects, and a real-world studio internship in Semesters 5 & 6.',
                semesters: [
                  {
                    semTitle: 'Semester 5',
                    subjects: [
                      detail.craft[4] || 'Finishing & Integration',
                      `${detail.tools[2] || 'Specialist'} Production Lab`,
                      'Collaborative Studio Brief',
                      'Guest Masterclass Workshops',
                    ],
                  },
                  {
                    semTitle: 'Semester 6',
                    subjects: [
                      'Real-World Studio Internship',
                      'Specialist Portfolio Development',
                      'Industry Mentor Critique',
                      'Pre-Honours Capstone Pitch',
                    ],
                  },
                ],
                deliverable: 'Year 3 Outcome: Industry Internship Case Study & Specialist Reel',
              },
              {
                yearLabel: 'Year 4',
                subtitle: 'Honours Capstone, Dissertation & Placements',
                summary:
                  'Complete your honours dissertation/capstone, polish a recruiter-ready portfolio, and present at the Graduate Showcase in Semesters 7 & 8.',
                semesters: [
                  {
                    semTitle: 'Semester 7',
                    subjects: [
                      'Honours Capstone Pre-Production',
                      'Design Research & Dissertation',
                      'Advanced Pipeline Optimisation',
                      'Recruiter Portfolio Audit',
                    ],
                  },
                  {
                    semTitle: 'Semester 8',
                    subjects: [
                      detail.craft[5] || 'Final Showreel & Portfolio',
                      'Honours Capstone Production & Jury',
                      'Mock Studio Interviews',
                      'Annual Graduate Showcase & Placements',
                    ],
                  },
                ],
                deliverable: 'Year 4 Outcome: Honours Thesis & Final Recruiter Showreel',
              },
            ]
          : [
              {
                yearLabel: 'Year 1',
                subtitle: 'Foundation & Fundamentals',
                summary:
                  'Build core drawing, visual communication, design study, and digital design habits across Semesters 1 & 2.',
                semesters: [
                  {
                    semTitle: 'Semester 1',
                    subjects: [
                      'Fundamentals of Art (Theory & Practical)',
                      'Introduction to Visual Communication',
                      detail.craft[0] || 'Visual Foundations',
                      'General English I & Value Education',
                    ],
                  },
                  {
                    semTitle: 'Semester 2',
                    subjects: [
                      'Design Study (Theory & Practical)',
                      'Digital Design Techniques',
                      detail.craft[1] || 'Concept & Storyboarding',
                      'Internship / Mini Project',
                    ],
                  },
                ],
                deliverable: 'Year 1 Outcome: Foundation Art Book & Mini Project',
              },
              {
                yearLabel: 'Year 2',
                subtitle: 'Digital Production & Studio Craft',
                summary:
                  'Move into industry-standard pipelines, collaborative studio briefs, and technical production workflows in Semesters 3 & 4.',
                semesters: [
                  {
                    semTitle: 'Semester 3',
                    subjects: [
                      detail.craft[2] || 'Core Production Techniques',
                      `${detail.tools[0] || 'Industry'} Studio Practice`,
                      'Visual Storytelling & Cinematography',
                      'Studio Critique & Production Lab',
                    ],
                  },
                  {
                    semTitle: 'Semester 4',
                    subjects: [
                      detail.craft[3] || 'Advanced Studio Workflows',
                      `${detail.tools[1] || 'Pipeline'} Production Workshop`,
                      'Live Team Studio Brief',
                      'Year 2 Demo Reel Presentation',
                    ],
                  },
                ],
                deliverable: 'Year 2 Outcome: Studio Production Sequence & Demo Reel',
              },
              {
                yearLabel: 'Year 3',
                subtitle: 'Specialisation, Internship & Industry Project',
                summary:
                  'Complete a real-world internship, polish a recruiter-ready portfolio, and present at the annual Graduate Showcase in Semesters 5 & 6.',
                semesters: [
                  {
                    semTitle: 'Semester 5',
                    subjects: [
                      detail.craft[4] || 'Finishing & Look Development',
                      `${detail.tools[2] || 'Specialist'} Advanced Lab`,
                      'Real-World Industry Internship',
                      'Capstone Pre-Production',
                    ],
                  },
                  {
                    semTitle: 'Semester 6',
                    subjects: [
                      detail.craft[5] || 'Portfolio & Showreel Development',
                      'Final Industry Capstone Project',
                      'Mock Studio Interviews',
                      'Annual Graduate Showcase & Placements',
                    ],
                  },
                ],
                deliverable: 'Year 3 Outcome: Final Recruiter Showreel & Internship',
              },
            ];

  const safeActiveYear = Math.min(activeYear, curriculumYears.length - 1);
  const currentYearData = curriculumYears[safeActiveYear];

  // Prioritise actual STUDENT_WORKS matching this programme's discipline; fallback strictly to detail.localImg (programme-specific studio image)
  const studentProjects: StudentProjectItem[] = useMemo(() => {
    const slugTokens = detail.slug
      .split('-')
      .filter((t) => t.length > 2 && t !== 'and');

    const matchesProgramme = (item: StudentWorkItem) => {
      const hay = `${item.category ?? ''} ${readWorkProp(item, ['programme', 'discipline'])} ${item.title ?? ''}`.toLowerCase();
      return slugTokens.some((tok) => hay.includes(tok));
    };

    const matched = STUDENT_WORKS.filter(matchesProgramme);
    const others = STUDENT_WORKS.filter((w) => !matchesProgramme(w));
    const orderedWorks = [...matched, ...others].slice(0, 5);

    if (orderedWorks.length > 0) {
      return orderedWorks.map((item, idx) => {
        const studentName =
          readWorkProp(item, ['student', 'author', 'studentName', 'creator']) ||
          `ICAT ${selectedRecord.campus} Student`;
        const disciplineLabel = item.category || detail.title;
        const campusYear = [
          readWorkProp(item, ['campus']) || selectedRecord.campus,
          readWorkProp(item, ['year', 'batch']),
        ]
          .filter(Boolean)
          .join(' · ');

        return {
          id: `${detail.slug}-real-work-${idx}`,
          indexLabel: `0${idx + 1}`,
          title: item.title,
          discipline: disciplineLabel,
          studentCredit: `${studentName}${campusYear ? ` · ${campusYear}` : ''}`,
          yearTag:
            readWorkProp(item, ['tag', 'year']) || `Student Showcase · 0${idx + 1}`,
          summary:
            readWorkProp(item, ['description', 'summary']) ||
            `Original student production created inside ICAT ${selectedRecord.campus}'s studios as part of the ${selectedRecord.programmeName} portfolio pipeline.`,
          processSteps: [
            `Concept & Visual Study: Storyboard, look-dev & ${detail.craft[0] || 'studio foundations'}`,
            `Studio Production: Built in ${detail.tools[idx % detail.tools.length] || detail.tools[0]} with faculty mentor critiques`,
            'Final Showcase: Completed portfolio piece exhibited to visiting studio recruiters',
          ] as [string, string, string],
          toolsUsed: detail.tools.slice(0, 4),
          localSrc: item.localImg,
          fallbackSrc: detail.localImg,
        };
      });
    }

    return detail.works.map((work, idx) => ({
      id: `${detail.slug}-studio-${idx}`,
      indexLabel: `0${idx + 1}`,
      title: work,
      discipline: detail.title,
      studentCredit: `ICAT ${selectedRecord.campus} · ${selectedRecord.programmeName}`,
      yearTag: `Year ${Math.min(idx + 1, curriculumYears.length)} Deliverable`,
      summary: `Developed inside ICAT ${selectedRecord.campus}'s production studios with mentor critiques and recruiter portfolio reviews.`,
      processSteps: [
        `Pre-Production: Concept research & ${detail.craft[0] || 'visual foundations'}`,
        `Production: Execution in ${detail.tools[idx % detail.tools.length] || detail.tools[0]}`,
        `Final Outcome: Showreel-ready ${work.toLowerCase()}`,
      ] as [string, string, string],
      toolsUsed: detail.tools.slice(0, 4),
      localSrc: detail.localImg,
      fallbackSrc: detail.localImg,
    }));
  }, [detail, selectedRecord, curriculumYears.length]);

  return (
    <div ref={pageRef} className="icat-prog-page">
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}

      <Navbar onOpenApply={onOpenApply} />

      {/* Topbar: Breadcrumb + Degree/Campus Switcher */}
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
            HERO SECTION (Programme-Specific Video + Parallax Scrub)
           ========================================================= */}
        <section className="icat-prog-hero-wrap">
          <div ref={heroBgRef} className="icat-prog-hero-bg">
            <HeroVideo
              localVideo={detail.localVideo}
              posterLocal={detail.localImg}
              alt={selectedRecord.programmeName}
            />
          </div>
          <div className="icat-prog-hero-overlay" aria-hidden="true" />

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

        {/* Sticky Secondary Navigation */}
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
            SECTION 1: OVERVIEW (Programme Craft Image + Campus Image + Studio Highlights)
           ========================================================= */}
        <section className="icat-prog-section icat-overview-agency" id="overview">
          <div className="icat-overview-bg-orb" aria-hidden="true" />

          <div className="icat-prog-container">
            <div className="icat-advantage-layout">
              {/* Left: Content-Matched 3-Tile Collage (Programme Studio + Selected Campus + Legacy) */}
              <div className="icat-collage-grid">
                <div className="icat-collage-tall">
                  <SmartPhoto
                    localSrc={detail.localImg}
                    alt={`${selectedRecord.programmeName} studio craft`}
                  />
                  <span className="icat-collage-tag">
                    {detail.title} Studio · {selectedRecord.campus}
                  </span>
                </div>
                <div ref={collageFloatRef} className="icat-collage-top">
                  <SmartPhoto
                    localSrc={primaryCampusMeta.localImg}
                    fallbackSrc={detail.localImg}
                    alt={`ICAT ${selectedRecord.campus} Campus`}
                  />
                  <span className="icat-collage-campus-pill">
                    ICAT {selectedRecord.campus}
                  </span>
                </div>
                <div className="icat-collage-stat-tile">
                  <span className="icat-collage-stat-kicker">Since 2004</span>
                  <strong>22+ Yrs</strong>
                  <span>Shaping creative careers across India &amp; global studios</span>
                </div>
              </div>

              {/* Right: Editorial Kicker + Studio Highlights */}
              <div className="icat-advantage-copy">
                <span className="icat-prog-eyebrow">Overview</span>
                <div className="icat-editorial-title-row">
                  <h2>{detail.kicker}</h2>
                  <span className="icat-editorial-twin-bars" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </div>
                <p className="icat-section-lead">
                  {detail.intro} Beyond film and entertainment, graduates apply visual
                  storytelling and studio craft across gaming, architecture, product, and digital
                  media.
                </p>

                <div className="icat-overview-cards-grid">
                  {overviewHighlights.map(({ icon: Icon, tag, title, copy }) => (
                    <article key={title} className="icat-overview-card">
                      <div className="icat-overview-card-head">
                        <span className="icat-overview-card-icon" aria-hidden="true">
                          <Icon size={16} />
                        </span>
                        <span className="icat-overview-card-tag">{tag}</span>
                      </div>
                      <h3>{title}</h3>
                      <p>{copy}</p>
                    </article>
                  ))}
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
            SECTION 2: CURRICULUM (Year-Wise: Year 1, Year 2, Year 3 / Year 4)
           ========================================================= */}
        <section className="icat-prog-section icat-curriculum-light" id="curriculum">
          <div className="icat-prog-container">
            <div className="icat-section-header-row">
              <div className="icat-prog-heading" style={{ marginBottom: 0 }}>
                <span className="icat-prog-eyebrow">Curriculum</span>
                <div className="icat-editorial-title-row">
                  <h2>Year-wise studio learning journey</h2>
                  <span className="icat-editorial-twin-bars" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </div>
                <p>
                  Explore what you learn in each academic year of {selectedRecord.programmeName},
                  from foundational studio craft to your final showreel.
                </p>
              </div>

              <div className="icat-year-pills" role="tablist" aria-label="Curriculum by year">
                {curriculumYears.map((yr, idx) => {
                  const isActive = safeActiveYear === idx;
                  return (
                    <button
                      key={yr.yearLabel}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`icat-year-pill${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveYear(idx)}
                    >
                      {yr.yearLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Year Card: Semester 1 + Semester 2 + Programme Studio Image */}
            <div className="icat-year-card" role="tabpanel">
              <div className="icat-year-card-grid">
                <div className="icat-year-card-main">
                  <div className="icat-year-card-head">
                    <span className="icat-year-badge">{currentYearData.yearLabel}</span>
                    <h3>{currentYearData.subtitle}</h3>
                  </div>
                  <p className="icat-year-summary">{currentYearData.summary}</p>

                  <div className="icat-semesters-grid">
                    {currentYearData.semesters.map((sem) => (
                      <div key={sem.semTitle} className="icat-semester-box">
                        <div className="icat-semester-box-head">
                          <BookOpen size={14} aria-hidden="true" />
                          <span>{sem.semTitle}</span>
                        </div>
                        <ul className="icat-semester-subjects">
                          {sem.subjects.map((subj) => (
                            <li key={subj}>
                              <CheckCircle2 size={14} aria-hidden="true" />
                              <span>{subj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="icat-year-deliverable">
                    <Sparkles size={15} aria-hidden="true" />
                    <span>{currentYearData.deliverable}</span>
                  </div>
                </div>

                {/* Right Programme-Specific Studio Visual + Graduate Skills */}
                <div className="icat-year-visual">
                  <SmartPhoto
                    localSrc={detail.localImg}
                    alt={`${selectedRecord.programmeName} ${currentYearData.yearLabel} studio work`}
                  />
                  <div className="icat-year-visual-scrim" aria-hidden="true" />
                  <div className="icat-year-visual-caption">
                    <span>Skills You&apos;ll Graduate With</span>
                    <div className="icat-year-skills-tags">
                      {detail.craft.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tools & Software Pipeline Footer */}
              <div className="icat-year-tools-footer">
                <span className="icat-year-tools-label">
                  <Wrench size={14} aria-hidden="true" />
                  <span>Industry Software &amp; Pipeline:</span>
                </span>
                <div className="icat-year-tools-list">
                  {detail.tools.map((tool) => (
                    <span key={tool} className="icat-tool-chip-light">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 3: CAREERS (Graduates Landed + Credits + Founders + Orbital Recruiters)
           ========================================================= */}
        <section className="icat-prog-section" id="careers">
          <div className="icat-prog-container">
            <GraduatesLandedSection
              programmeName={selectedRecord.programmeName}
              campus={selectedRecord.campus}
            />

            <div className="icat-credits-founders-grid">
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

          <div className="icat-orbital-section-wrap">
            <OrbitalRecruitersBanner />
          </div>
        </section>

        {/* =========================================================
            SECTION 4: STUDENT WORK (Actual STUDENT_WORKS Bento + Process Lightbox + Mentors)
           ========================================================= */}
        <section className="icat-prog-section" id="student-work">
          <div className="icat-prog-container">
            <div className="icat-section-header-row">
              <div className="icat-prog-heading" style={{ marginBottom: 0 }}>
                <span className="icat-prog-eyebrow">Student Work</span>
                <div className="icat-editorial-title-row">
                  <h2>Studio projects beyond the classroom</h2>
                  <span className="icat-editorial-twin-bars" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </div>
                <p>
                  Select any student project to inspect the concept-to-final-outcome workflow.
                </p>
              </div>
              <span className="icat-bento-helper-pill">
                <Expand size={13} aria-hidden="true" />
                <span>Click any piece for process breakdown</span>
              </span>
            </div>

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
                    alt={`${project.title} — ${project.discipline}`}
                  />
                  <div className="icat-bento-scrim" aria-hidden="true" />

                  <div className="icat-bento-top-bar">
                    <span className="icat-bento-stage-badge">{project.yearTag}</span>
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
            SECTION 6: ADMISSIONS (Royal-Indigo Wave Band + White Enquiry Card)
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
            SECTION 7: FAQS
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

      {/* Expandable Concept-to-Final-Work Lightbox */}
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
