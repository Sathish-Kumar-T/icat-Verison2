import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  Info,
  Layers,
  MapPin,
  Pause,
  Phone,
  Play,
  Sparkles,
  Users,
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
    copy: 'Submit your academic details and programme preference in under 3 minutes.',
  },
  {
    num: '02',
    title: 'Aptitude & Interaction',
    copy: 'Complete the admissions interaction or aptitude review; a portfolio is optional.',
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

/**
 * Crisp Pure-White Elevated Enquiry Card (sits on the Royal-Indigo Admissions Band)
 */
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
      `Enquiry received for ${record.programmeName} (${campusLabel}). Our admissions team will contact you shortly.`
    );
    e.currentTarget.reset();
  };

  return (
    <div ref={enquiryRef} className="icat-enquiry-white-card" id="enquire">
      <div className="icat-enquiry-white-head">
        <h3>Request Programme Details</h3>
        <p>Get syllabus brochure, fee structure, and eligibility for {record.programmeName}.</p>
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
          Submit Enquiry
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
 * Premium Airy Programme Detail Page (ICAT v2 Theme).
 * Features generous breathing space, unified floating hero proof bar,
 * 3-tile editorial collage, royal-indigo wave bands for Careers & Admissions,
 * crisp white elevated cards, and full mobile-first ergonomics.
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
  }, [detail, offering, selectedRecord, displayEligibility]);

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

  const curriculumStages =
    activeLevel === 'master'
      ? [
          {
            num: '01',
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
            num: '02',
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
              num: '01',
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
              num: '02',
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
              num: '01',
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
              num: '02',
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
              num: '03',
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
  const featuredAlumni = ALUMNI_STORIES.slice(0, 3);
  const overviewSecondaryImg = getProgrammeWorkImages(detail.slug, 1);

  const overviewPillars = [
    {
      icon: Layers,
      title: 'Studio-first curriculum',
      copy: 'Hands-on briefs, mentor critiques, and real production workflows from semester one.',
    },
    {
      icon: Users,
      title: 'Practitioner mentors',
      copy: 'Guidance from working artists, directors, and senior design leads.',
    },
    {
      icon: Sparkles,
      title: 'Portfolio as assessment',
      copy: 'Every term builds finished pieces for your final recruiter-facing showreel.',
    },
    {
      icon: Award,
      title: 'Central placements',
      copy: 'Direct showcase access to 800+ hiring studios across India and abroad.',
    },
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

      {/* Topbar: Concise Breadcrumb + Hybrid Variant Switcher */}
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
        {/* Full-Bleed Programme Hero with Video */}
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

        {/* Single Unified Floating White Proof Bar (Matches Reference Hero Bar) */}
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

        {/* =========================================================
            SECTION 1: PROGRAMME OVERVIEW (Airy 3-Tile Collage + 2x2 Minimal Pillars)
           ========================================================= */}
        <section className="icat-prog-section icat-tint-surface" id="overview">
          <div className="icat-prog-container">
            <div className="icat-advantage-layout">
              {/* Left: 3-Tile Editorial Collage (Matches "The ICAT advantage") */}
              <div className="icat-collage-grid">
                <div className="icat-collage-tall">
                  <SmartPhoto
                    localSrc={detail.localImg}
                    fallbackSrc={detail.fallbackImg}
                    alt={`${selectedRecord.programmeName} studio craft`}
                  />
                </div>
                <div className="icat-collage-top">
                  <SmartPhoto
                    localSrc={overviewSecondaryImg.localSrc}
                    fallbackSrc={overviewSecondaryImg.fallbackSrc}
                    alt={`${detail.title} production lab`}
                  />
                </div>
                <div className="icat-collage-stat-tile">
                  <strong>2004</strong>
                  <span>Pioneering studio-first creative degrees across South India</span>
                </div>
              </div>

              {/* Right: Clean Heading + Borderless 2x2 Pillars */}
              <div className="icat-advantage-copy">
                <span className="icat-prog-eyebrow">Programme Overview</span>
                <h2>{detail.kicker}</h2>
                <p className="icat-section-lead">
                  {detail.intro} Every module at ICAT {selectedRecord.campus} balances creative
                  foundations with real studio production.
                </p>

                <div className="icat-minimal-pillars">
                  {overviewPillars.map(({ icon: Icon, title, copy }) => (
                    <div key={title} className="icat-minimal-pillar">
                      <span className="icat-minimal-pillar-icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <div>
                        <h3>{title}</h3>
                        <p>{copy}</p>
                      </div>
                    </div>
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
            SECTION 2: CURRICULUM & STUDIO WORKFLOW (Clean White Breathing Space)
           ========================================================= */}
        <section className="icat-prog-section" id="curriculum">
          <div className="icat-prog-container">
            <div className="icat-section-header-row">
              <div className="icat-prog-heading" style={{ marginBottom: 0 }}>
                <span className="icat-prog-eyebrow">Curriculum &amp; Studio Workflow</span>
                <h2>A structured studio learning journey</h2>
                <p>
                  Switch between stages to see how {selectedRecord.programmeName} builds toward your
                  final portfolio.
                </p>
              </div>

              {/* Clean Pill Stage Switcher */}
              <div className="icat-stage-pills" role="tablist" aria-label="Curriculum stages">
                {curriculumStages.map((stage, idx) => {
                  const isActive = safeActiveYear === idx;
                  return (
                    <button
                      key={stage.label}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`icat-stage-pill${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveYear(idx)}
                    >
                      {stage.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="icat-curriculum-stage-box" role="tabpanel">
              <div className="icat-stage-intro">
                <span className="icat-stage-badge">
                  Stage {curriculumStages[safeActiveYear].num}
                </span>
                <h3>{curriculumStages[safeActiveYear].title}</h3>
                <p>{curriculumStages[safeActiveYear].summary}</p>
              </div>

              <div className="icat-stage-modules-grid">
                {curriculumStages[safeActiveYear].modules.map((mod, idx) => (
                  <div key={mod} className="icat-stage-module">
                    <span className="icat-stage-module-num">0{idx + 1}</span>
                    <div className="icat-stage-module-text">
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{mod}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="icat-tools-row">
                <span className="icat-tools-row-label">Tools &amp; Pipeline:</span>
                <div className="icat-tools-row-pills">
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
            SECTION 3: CAREERS, ALUMNI & PLACEMENTS (Royal-Indigo Wave Band)
           ========================================================= */}
        <section className="icat-wave-band" id="careers">
          <div className="icat-wave-top" aria-hidden="true">
            <svg viewBox="0 0 1440 72" fill="none" preserveAspectRatio="none">
              <path d="M0 0H1440V32C1120 78 360 -12 0 46V0Z" fill="#FFFFFF" />
            </svg>
          </div>

          <div className="icat-prog-container icat-wave-inner">
            <div className="icat-prog-heading icat-heading-light">
              <span className="icat-prog-eyebrow">Careers, Alumni &amp; Placements</span>
              <h2>Careers that start in the studio</h2>
              <p>
                Portfolio reviews, mock interviews, and the Graduate Showcase connect{' '}
                {selectedRecord.campus} graduates directly to top hiring studios.
              </p>
            </div>

            {/* Reference Layout: Left Stacked Stat Cards + Right White Floating Alumni Cards */}
            <div className="icat-careers-showcase">
              <div className="icat-careers-stat-col">
                <div className="icat-glass-stat is-accent">
                  <strong>800+</strong>
                  <span>Hiring studios &amp; global recruiter partners</span>
                </div>
                <div className="icat-glass-stat">
                  <strong>9,500+</strong>
                  <span>ICAT alumni working across India &amp; abroad</span>
                </div>
              </div>

              <div className="icat-white-alumni-grid" aria-label="Featured ICAT alumni placements">
                {featuredAlumni.map((alum) => (
                  <article key={alum.name} className="icat-white-alumni-card">
                    <div className="icat-white-alumni-top">
                      <div className="icat-white-alumni-avatar">
                        <SmartPhoto
                          localSrc={alum.localImg}
                          fallbackSrc={alum.fallbackImg}
                          alt={`${alum.name}, ${alum.designation}`}
                        />
                      </div>
                      <div className="icat-white-alumni-meta">
                        <h3>{alum.name}</h3>
                        <p>{alum.designation}</p>
                      </div>
                    </div>
                    <div className="icat-white-alumni-foot">
                      <span className="icat-white-alumni-co">{alum.company}</span>
                      <span className="icat-white-alumni-lpa">{alum.packageLpa}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Clean Translucent Career Roles & Recruiters Strip */}
            <div className="icat-wave-pills-group">
              <div className="icat-wave-pills-row">
                <span className="icat-wave-pills-label">
                  <Briefcase size={13} aria-hidden="true" />
                  Roles
                </span>
                <div className="icat-wave-pills-list">
                  {detail.careers.map((role) => (
                    <span key={role} className="icat-wave-pill">
                      {role}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </span>
                  ))}
                </div>
              </div>

              <div className="icat-wave-pills-row">
                <span className="icat-wave-pills-label">
                  <Building2 size={13} aria-hidden="true" />
                  Recruiters
                </span>
                <div className="icat-wave-pills-list">
                  {RECRUITERS.slice(0, 9).map((company) => (
                    <span key={company} className="icat-wave-pill is-subtle">
                      {company}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="icat-wave-bottom" aria-hidden="true">
            <svg viewBox="0 0 1440 72" fill="none" preserveAspectRatio="none">
              <path d="M0 72H1440V26C1080 -12 360 78 0 18V72Z" fill="#FFFFFF" />
            </svg>
          </div>
        </section>

        {/* =========================================================
            SECTION 4: STUDENT WORK & STUDIO CULTURE (Editorial Bento)
           ========================================================= */}
        <section className="icat-prog-section" id="student-work">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Student Work &amp; Studio Culture</span>
              <h2>Studio projects beyond the classroom</h2>
              <p>
                Every brief is crafted to become part of your final recruiter-facing portfolio.
              </p>
            </div>

            <div className="icat-work-bento">
              {detail.works.map((work, idx) => {
                const img = getProgrammeWorkImages(detail.slug, idx);
                return (
                  <article
                    key={work}
                    className={`icat-bento-card${idx === 0 ? ' is-featured' : ''}`}
                  >
                    <SmartPhoto
                      localSrc={img.localSrc}
                      fallbackSrc={img.fallbackSrc}
                      alt={`${work} — ${detail.title} student project`}
                    />
                    <div className="icat-bento-scrim" aria-hidden="true" />
                    <div className="icat-bento-caption">
                      <span className="icat-bento-index">0{idx + 1}</span>
                      <h3>{work}</h3>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="icat-culture-notes">
              {detail.industryExposure.map((point) => (
                <div key={point} className="icat-culture-note">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 5: ADMISSIONS (Royal-Indigo Band + Crisp White Form Card)
           ========================================================= */}
        <section className="icat-wave-band icat-admissions-band" id="admissions">
          <div className="icat-wave-top" aria-hidden="true">
            <svg viewBox="0 0 1440 72" fill="none" preserveAspectRatio="none">
              <path d="M0 0H1440V32C1120 78 360 -12 0 46V0Z" fill="#FFFFFF" />
            </svg>
          </div>

          <div className="icat-prog-container icat-wave-inner">
            <div className="icat-admissions-split">
              {/* Left: Heading + 3 Translucent Step Pills + Campus Contact */}
              <div className="icat-admissions-left">
                <span className="icat-prog-eyebrow" style={{ color: '#93C5FD' }}>
                  Admissions 2027–28
                </span>
                <h2>Apply for {selectedRecord.programmeName}</h2>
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
                          ICAT {c.label} Helpline: <b>{c.phone}</b>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Right: Crisp Pure-White Elevated Form Card */}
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
            SECTION 6: FAQS (Airy 2-Column Editorial Accordions)
           ========================================================= */}
        <section className="icat-prog-section" id="faqs">
          <div className="icat-prog-container">
            <div className="icat-faq-split">
              <div className="icat-faq-intro">
                <span className="icat-prog-eyebrow">FAQs</span>
                <h2>Key details before you apply</h2>
                <p>
                  Quick answers on university affiliation, eligibility, tools, and placements for{' '}
                  {selectedRecord.programmeName}.
                </p>
                <button
                  type="button"
                  className="icat-faq-cta-link"
                  onClick={() => scrollToSection('enquire')}
                >
                  <span>Still have questions? Ask admissions</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>

              <FaqAccordion items={faqs} />
            </div>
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
