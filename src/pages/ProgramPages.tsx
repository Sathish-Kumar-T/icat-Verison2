import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  Info,
  MapPin,
  Pause,
  Phone,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Navbar } from '../components/Navbar/Navbar';
import { Footer } from '../components/Footer/Footer';
import { ALUMNI_STORIES, RECRUITERS } from '../data/siteData';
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
  { id: 'admissions', label: 'Admissions' },
  { id: 'faqs', label: 'FAQs' },
] as const;

const ADMISSION_STEPS = [
  {
    num: '01',
    title: 'Apply Online',
    copy: 'Share your academic details and programme preference in under 3 minutes.',
  },
  {
    num: '02',
    title: 'Aptitude & Interaction',
    copy: 'Complete the admissions interaction or aptitude review; a creative portfolio is optional.',
  },
  {
    num: '03',
    title: 'Offer & Enrollment',
    copy: 'Receive your provisional offer letter and confirm your seat at ICAT.',
  },
] as const;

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
          // If unmuted autoplay was blocked, retry muted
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
              <ChevronDown
                size={18}
                aria-hidden="true"
                style={{
                  transform: isOpen ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s ease',
                  flexShrink: 0,
                }}
              />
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
  onOpenApply,
  enquiryRef,
}: {
  record: CampusQualificationRecord;
  offering: ProgrammeOffering;
  onOpenApply?: () => void;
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
      `Enquiry received for ${record.programmeName} (${campusLabel}). Our admissions team will contact you shortly.`
    );
    e.currentTarget.reset();
  };

  return (
    <div ref={enquiryRef} className="icat-enquiry-panel" id="enquire">
      <div>
        <span className="icat-prog-eyebrow">Admissions 2027–28</span>
        <h3>Enquire for {record.programmeName}</h3>
        <p>
          Get fee details, syllabus brochures, and eligibility confirmation for{' '}
          <strong>{record.programmeName}</strong> ({record.campus}).
        </p>
        {onOpenApply && (
          <button
            type="button"
            className="icat-btn-primary icat-enquiry-apply-btn"
            style={{ background: '#EB2030' }}
            onClick={onOpenApply}
          >
            <span>Apply Online Now</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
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
        <label>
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
          Selected Programme
          <input name="programme" readOnly value={record.programmeName} />
        </label>
        <label className="is-full">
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
        <button type="submit" className="icat-enquiry-submit">
          Request Programme Details &amp; Callback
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

/**
 * World-Class Focused Programme Detail Page.
 * Displays ONLY the exact programme & campus chosen by the user,
 * with a responsive Campus/Degree switcher:
 * - Desktop/Tablet: Non-clipping wrapping pill tabs
 * - Mobile: Native full-width selector dropdown with full untruncated labels
 */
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

  // Dynamic SEO document title strictly for the chosen programme
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveYear(0);
    setActiveSection('overview');

    if (!selectedRecord) return;
    const prevTitle = document.title;
    document.title = `${selectedRecord.programmeName} (${selectedRecord.campus}) | ICAT College of Design & Media`;
    return () => {
      document.title = prevTitle;
    };
  }, [slug, initialLevel, initialDegree, campusSlug, selectedRecord]);

  // Track active section in sticky sub-nav on scroll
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

  // Auto-center active pill inside horizontal mobile sub-nav
  useEffect(() => {
    const btn = subnavBtnRefs.current[activeSection];
    if (btn && window.innerWidth <= 1024) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeSection]);

  // Hide mobile sticky CTA bar when the inline Enquiry form is visible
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

  // Structured Course JSON-LD for SEO
  const structuredData = useMemo(() => {
    if (!detail || !selectedRecord) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: selectedRecord.programmeName,
      description: detail.intro,
      provider: {
        '@type': 'CollegeOrUniversity',
        name: 'ICAT College of Design and Media',
        url: 'https://www.icat.ac.in',
      },
    };
  }, [detail, selectedRecord]);

  if (!detail || !offering || !selectedRecord) {
    return (
      <div className="icat-prog-page">
        <Navbar onOpenApply={onOpenApply} />
        <main className="icat-prog-container icat-prog-section">
          <span className="icat-prog-eyebrow">Programme not found</span>
          <h1>That programme is not in the current catalogue.</h1>
          <a href="#programmes" className="icat-btn-primary">
            Back to Programmes
          </a>
        </main>
        <Footer onOpenApply={onOpenApply} />
      </div>
    );
  }

  const displayDuration = selectedRecord.duration || offering.duration;
  const displayEligibility = selectedRecord.eligibility || offering.eligibility;
  const displayCampusIds =
    selectedRecord.campusIds.length > 0 ? selectedRecord.campusIds : offering.campuses;

  const selectedRecordIndex = Math.max(
    0,
    offering.records.findIndex(
      (r) =>
        r.programmeName === selectedRecord.programmeName && r.campus === selectedRecord.campus
    )
  );

  // Tailored Curriculum Stages based on Qualification Level
  const curriculumStages =
    activeLevel === 'master'
      ? [
          {
            year: 'Stage 01',
            label: 'Year 1',
            title: 'Advanced Studio Foundations & Pipeline',
            summary:
              'Deepen technical mastery, studio research methodology, and collaborative production briefs.',
            modules: [
              detail.craft[0] || 'Core foundations',
              detail.craft[2] || 'Specialist production',
              `${detail.tools[0] || 'Industry'} & ${detail.tools[1] || 'Pipeline'} workflows`,
              'Research & studio critique',
            ],
          },
          {
            year: 'Stage 02',
            label: 'Year 2',
            title: 'Specialisation, Dissertation & Portfolio',
            summary:
              'Lead an independent capstone production, complete your dissertation, and present at the Graduate Showcase.',
            modules: [
              detail.craft[4] || 'Finishing & integration',
              detail.craft[5] || 'Recruiter-ready portfolio',
              'Master’s dissertation & major project',
              'Studio interviews & Graduate Showcase',
            ],
          },
        ]
      : activeLevel === 'pg'
        ? [
            {
              year: 'Phase 01',
              label: 'Term 1',
              title: 'Intensive Core Craft & Studio Tools',
              summary:
                'Fast-track hands-on training in core creative foundations and industry-standard production tools.',
              modules: [
                detail.craft[0] || 'Core foundations',
                detail.craft[2] || 'Production techniques',
                `${detail.tools[0] || 'Industry'} & ${detail.tools[1] || 'Pipeline'} training`,
                'Weekly studio mentor critiques',
              ],
            },
            {
              year: 'Phase 02',
              label: 'Term 2',
              title: 'Production Portfolio & Placement Prep',
              summary:
                'Build a polished, recruiter-ready showreel or case-study portfolio backed by ICAT’s placement cell.',
              modules: [
                detail.craft[3] || 'Advanced studio production',
                detail.craft[5] || 'Portfolio & showreel finishing',
                'Live industry brief simulation',
                'Mock interviews & placement drives',
              ],
            },
          ]
        : [
            {
              year: 'Stage 01',
              label: 'Year 1',
              title: 'Creative & Visual Foundations',
              summary:
                'Build core drawing, visual storytelling, design principles, and studio critique habits from day one.',
              modules: [
                detail.craft[0] || 'Visual foundations',
                detail.craft[1] || 'Concept & storytelling',
                'Visual research & observation',
                'Studio critique & presentation',
              ],
            },
            {
              year: 'Stage 02',
              label: 'Year 2',
              title: 'Specialist Production Practice',
              summary:
                'Move into industry-standard pipelines, collaborative studio briefs, and technical production workflows.',
              modules: [
                detail.craft[2] || 'Core production techniques',
                detail.craft[3] || 'Advanced studio workflows',
                `${detail.tools[0] || 'Industry'} & ${detail.tools[1] || 'Pipeline'} practice`,
                'Live team production briefs',
              ],
            },
            {
              year: 'Stage 03',
              label: 'Year 3 / Final',
              title: 'Portfolio, Showreel & Placement Readiness',
              summary:
                'Complete a capstone project, polish a recruiter-ready portfolio, and present at the annual Graduate Showcase.',
              modules: [
                detail.craft[4] || 'Finishing & integration',
                detail.craft[5] || 'Portfolio & showreel development',
                'Capstone project / dissertation',
                'Mock studio interviews & Graduate Showcase',
              ],
            },
          ];

  const safeActiveYear = Math.min(activeYear, curriculumStages.length - 1);
  const featuredAlumni = ALUMNI_STORIES.slice(0, 4);

  const faqs: [string, string][] = [
    [
      `Who awards ${selectedRecord.programmeName} at ICAT ${selectedRecord.campus}?`,
      `${selectedRecord.programmeName} (${selectedRecord.campus}) is awarded by ${selectedRecord.awardingUniversity}.${
        selectedRecord.verificationNote ? ` Note: ${selectedRecord.verificationNote}.` : ''
      }`,
    ],
    [
      `What is the eligibility for ${selectedRecord.programmeName}?`,
      `${displayEligibility}. Study mode is ${offering.studyMode}.`,
    ],
    [
      `Do I need prior ${detail.title} experience to apply?`,
      'No. The programme begins with core visual and technical foundations before advancing into studio production and portfolio creation.',
    ],
    [
      'Which industry tools will I learn?',
      `Students train on ${detail.tools.join(', ')} alongside studio critique workflows.`,
    ],
    [
      `Does ICAT ${selectedRecord.campus} provide placement support?`,
      "Yes. Portfolio reviews, mock interviews, and recruiter introductions are coordinated through ICAT's central placement division connecting graduates to 800+ recruiters.",
    ],
  ];

  return (
    <div className="icat-prog-page">
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}

      <Navbar onOpenApply={onOpenApply} />

      {/* Topbar: Concise Breadcrumb + Non-Overlapping Variant Switcher */}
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
              {/* Mobile Native Selector Dropdown (Zero Clipping on 320px–768px) */}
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

              {/* Desktop / Tablet Wrapping Pill Tabs (Never Clips or Overlaps) */}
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
                      <span className="icat-variant-tab-name">{rec.programmeName}</span>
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
        {/* 1. Full-Bleed Programme Hero (Locked to Selected Programme) */}
        <section className="icat-prog-hero-wrap">
          <div className="icat-prog-hero-bg">
            <HeroVideo
              localVideo={detail.localVideo}
              posterLocal={detail.localImg}
              posterFallback={detail.fallbackImg}
              alt={selectedRecord.programmeName}
            />
          </div>
          <div className="icat-prog-hero-overlay" aria-hidden="true" />

          <div className="icat-prog-container">
            <div className="icat-prog-hero-content">
              <span className="icat-prog-hero-pill">
                <span className="icat-prog-hero-pill-dot" aria-hidden="true" />
                <span>
                  {selectedRecord.level} &bull; {selectedRecord.campus}
                </span>
              </span>
              <h1>{selectedRecord.programmeName}</h1>
              <p>{detail.intro}</p>
              <div className="icat-prog-actions">
                <button
                  type="button"
                  className="icat-btn-hero-light"
                  onClick={onOpenApply}
                >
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

        {/* Quick-Scan Programme Facts Strip (Strictly for This Programme) */}
        <div className="icat-prog-container">
          <div className="icat-facts-strip" aria-label="Selected programme key facts">
            <div className="icat-fact-item">
              <span className="icat-fact-label">
                <MapPin size={12} aria-hidden="true" />
                Campus
              </span>
              <b>{selectedRecord.campus}</b>
            </div>
            <div className="icat-fact-item">
              <span className="icat-fact-label">
                <Clock size={12} aria-hidden="true" />
                Duration
              </span>
              <b>{displayDuration}</b>
            </div>
            <div className="icat-fact-item">
              <span className="icat-fact-label">
                <GraduationCap size={12} aria-hidden="true" />
                Eligibility
              </span>
              <b>{displayEligibility}</b>
            </div>
            <div className="icat-fact-item">
              <span className="icat-fact-label">
                <Building2 size={12} aria-hidden="true" />
                Awarded By
              </span>
              <b>{selectedRecord.awardingUniversity}</b>
            </div>
          </div>
        </div>

        {/* Sticky In-Page Jump Navigation */}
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

        {/* 2. Focused Programme Overview (Only This Selected Programme) */}
        <section className="icat-prog-section" id="overview">
          <div className="icat-prog-container">
            <div className="icat-single-overview-card">
              <div className="icat-single-overview-copy">
                <span className="icat-prog-eyebrow">Programme Overview</span>
                <h2>{detail.kicker}</h2>
                <p>{detail.intro}</p>
                <p>
                  Classes operate as working studios: research, briefs, mentor critique, iteration,
                  and final portfolio delivery.
                </p>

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

              <div className="icat-single-spec-box">
                <span className="icat-offering-level-tag">{selectedRecord.level}</span>
                <h3>{selectedRecord.programmeName}</h3>
                <dl className="icat-single-spec-list">
                  <div>
                    <dt>Campus</dt>
                    <dd>{selectedRecord.campus}</dd>
                  </div>
                  <div>
                    <dt>Awarding University / Body</dt>
                    <dd>{selectedRecord.awardingUniversity}</dd>
                  </div>
                  <div>
                    <dt>Duration &amp; Mode</dt>
                    <dd>
                      {displayDuration} &bull; {offering.studyMode}
                    </dd>
                  </div>
                  <div>
                    <dt>Eligibility</dt>
                    <dd>{displayEligibility}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Curriculum & Studio Learning Journey */}
        <section className="icat-prog-dark" id="curriculum">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Curriculum &amp; Studio Workflow</span>
              <h2>From foundations to a recruiter-ready portfolio</h2>
              <p>
                {selectedRecord.programmeName} is sequenced as a hands-on studio production journey.
              </p>
            </div>

            <div className="icat-curriculum-layout">
              <div
                className="icat-year-tabs"
                style={{
                  gridTemplateColumns: `repeat(${curriculumStages.length}, minmax(0, 1fr))`,
                }}
                role="tablist"
                aria-label="Curriculum stages"
              >
                {curriculumStages.map((stage, idx) => (
                  <button
                    key={stage.label}
                    type="button"
                    role="tab"
                    aria-selected={safeActiveYear === idx}
                    className={`icat-year-tab${safeActiveYear === idx ? ' is-active' : ''}`}
                    onClick={() => setActiveYear(idx)}
                  >
                    <span>{stage.year}</span>
                    <b>{stage.label}</b>
                  </button>
                ))}
              </div>

              <div className="icat-year-panel" role="tabpanel">
                <span className="icat-year-panel-tag">{curriculumStages[safeActiveYear].label}</span>
                <h3>{curriculumStages[safeActiveYear].title}</h3>
                <p>{curriculumStages[safeActiveYear].summary}</p>
                <ul className="icat-year-modules">
                  {curriculumStages[safeActiveYear].modules.map((mod) => (
                    <li key={mod}>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="icat-tools-bar">
              <span className="icat-tools-label">Tools &amp; Pipeline:</span>
              {detail.tools.map((tool) => (
                <span key={tool} className="icat-tool-pill">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Careers, Alumni Outcomes & Top Recruiters */}
        <section className="icat-prog-section" id="careers">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Careers, Alumni &amp; Placements</span>
              <h2>Graduate with work global studios review</h2>
              <p>
                ICAT&apos;s central placement cell connects {selectedRecord.campus} graduates
                directly to leading studios and tech companies.
              </p>
            </div>

            <div className="icat-career-split">
              <div className="icat-role-list">
                {detail.careers.map((role) => (
                  <div key={role} className="icat-role-tile">
                    <span>{role}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </div>
                ))}
              </div>
              <aside className="icat-career-stats">
                <div className="icat-stat-block">
                  <strong>800+</strong>
                  <span>recruiter relationships</span>
                </div>
                <div className="icat-stat-block">
                  <strong>9,500+</strong>
                  <span>alumni in India &amp; abroad</span>
                </div>
                <div className="icat-stat-block">
                  <strong>21+ Yrs</strong>
                  <span>creative education since 2004</span>
                </div>
              </aside>
            </div>

            <div className="icat-mobile-deck-head">
              <span>Featured Placements</span>
              <small>Swipe &rarr;</small>
            </div>
            <div className="icat-alumni-mini-grid" aria-label="Featured ICAT alumni placements">
              {featuredAlumni.map((alum) => (
                <div key={alum.name} className="icat-alumni-mini-card">
                  <div className="icat-alumni-mini-avatar">
                    <SmartPhoto
                      localSrc={alum.localImg}
                      fallbackSrc={alum.fallbackImg}
                      alt={alum.name}
                    />
                  </div>
                  <div className="icat-alumni-mini-info">
                    <b>{alum.name}</b>
                    <span>
                      {alum.designation} &bull; {alum.company}
                    </span>
                  </div>
                  <span className="icat-alumni-mini-lpa">{alum.packageLpa}</span>
                </div>
              ))}
            </div>

            <div className="icat-recruiter-pills" aria-label="Top recruiters">
              <span className="icat-recruiter-pills-label">Top Recruiters:</span>
              {RECRUITERS.slice(0, 10).map((company) => (
                <span key={company} className="icat-recruiter-pill">
                  {company}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Student Work & Studio Exposure */}
        <section className="icat-prog-section" id="student-work" style={{ paddingTop: 0 }}>
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Student Work &amp; Studio Culture</span>
              <h2>Learning beyond the classroom</h2>
              <p>
                Every brief follows a working studio process: research, making, mentor critique, and
                final portfolio presentation.
              </p>
            </div>

            <div className="icat-mobile-deck-head">
              <span>Portfolio Highlights</span>
              <small>Swipe &rarr;</small>
            </div>
            <div className="icat-work-grid">
              {detail.works.map((work, idx) => {
                const img = getProgrammeWorkImages(detail.slug, idx);
                return (
                  <article key={work} className="icat-work-card">
                    <div className="icat-work-card-media">
                      <SmartPhoto localSrc={img.localSrc} fallbackSrc={img.fallbackSrc} alt={work} />
                    </div>
                    <h3>{work}</h3>
                  </article>
                );
              })}
            </div>

            <div className="icat-exposure-list">
              {detail.industryExposure.map((point) => (
                <div key={point} className="icat-exposure-item">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Admissions Route, Inline Enquiry & Selected Campus Contact */}
        <section className="icat-prog-section icat-admissions-bg" id="admissions">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Admissions</span>
              <h2>Your route into {selectedRecord.programmeName}</h2>
              <p>
                You can begin your application even before final board or university results are
                published.
              </p>
            </div>

            <div className="icat-steps-grid">
              {ADMISSION_STEPS.map((step) => (
                <article key={step.num} className="icat-step-card">
                  <strong>{step.num}</strong>
                  <div className="icat-step-copy">
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </div>
                </article>
              ))}
            </div>

            <FocusedEnquiryForm
              enquiryRef={enquiryRef}
              record={selectedRecord}
              offering={offering}
              onOpenApply={onOpenApply}
            />

            {/* Campus Contact Card(s) — Strictly for This Selected Programme's Campus */}
            {displayCampusIds.length > 0 && (
              <div className="icat-campus-contact-grid">
                {displayCampusIds.map((cId) => {
                  const c = PROGRAM_CAMPUSES[cId];
                  return (
                    <div key={c.id} className="icat-campus-contact-card">
                      <div className="icat-campus-contact-head">
                        <MapPin size={15} color="#1746A2" aria-hidden="true" />
                        <b>ICAT {c.label} Campus</b>
                      </div>
                      <p>{c.address}</p>
                      <a href={`tel:${c.phone.replace(/\s+/g, '')}`} className="icat-campus-phone">
                        <Phone size={13} aria-hidden="true" />
                        <span>{c.phone}</span>
                      </a>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 7. Compact FAQ Accordions */}
        <section className="icat-prog-section" id="faqs">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">FAQs</span>
              <h2>Key details before you apply</h2>
            </div>
            <FaqAccordion items={faqs} />
          </div>
        </section>
      </main>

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
        <button
          type="button"
          className="icat-sticky-apply"
          onClick={onOpenApply}
        >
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
