import React, { useEffect, useMemo, useState } from 'react';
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
  Phone,
} from 'lucide-react';
import { Navbar } from '../components/Navbar/Navbar';
import { Footer } from '../components/Footer/Footer';
import { ALUMNI_STORIES, RECRUITERS } from '../data/siteData';
import {
  PROGRAM_CAMPUSES,
  QUALIFICATIONS,
  findProgrammeBySlug,
  getFirstAvailableLevel,
  getProgrammeWorkImages,
  isCampusAvailable,
  isQualificationId,
  type CampusId,
  type ProgrammeDetail,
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
  { id: 'offerings', label: 'Degrees & Campuses' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'careers', label: 'Careers & Placements' },
  { id: 'student-work', label: 'Student Work' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'faqs', label: 'FAQs' },
] as const;

const ADMISSION_STEPS = [
  {
    num: '01',
    title: 'Apply Online',
    copy: 'Share your academic details, preferred discipline, and campus choice in under 3 minutes.',
  },
  {
    num: '02',
    title: 'Aptitude & Interaction',
    copy: 'Complete the admissions interaction or aptitude review; a creative portfolio is optional.',
  },
  {
    num: '03',
    title: 'Offer & Enrollment',
    copy: 'Receive your provisional offer letter and confirm your seat at your chosen ICAT campus.',
  },
] as const;

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const offset = window.innerWidth <= 768 ? 126 : 142;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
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
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setVideoFailed(false);
  }, [localVideo]);

  if (videoFailed) {
    return <SmartPhoto localSrc={posterLocal} fallbackSrc={posterFallback} alt={alt} />;
  }

  return (
    <video
      key={localVideo}
      src={localVideo}
      poster={posterFallback}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={`${alt} studio showcase video`}
      onError={() => setVideoFailed(true)}
    />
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

function ConsolidatedEnquiry({
  programme,
  selectedLevel,
  initialCampus,
  onOpenApply,
}: {
  programme: ProgrammeDetail;
  selectedLevel: QualificationId;
  initialCampus?: CampusId;
  onOpenApply?: () => void;
}) {
  const availableLevels = QUALIFICATIONS.filter((q) => Boolean(programme.offerings[q.id]));
  const [level, setLevel] = useState<QualificationId>(selectedLevel);
  const currentOffering =
    programme.offerings[level] ?? programme.offerings[getFirstAvailableLevel(programme)]!;

  const [campus, setCampus] = useState<CampusId>(() => {
    if (initialCampus && currentOffering.campuses.includes(initialCampus)) return initialCampus;
    return currentOffering.campuses[0];
  });
  const [status, setStatus] = useState('');

  useEffect(() => {
    setLevel(selectedLevel);
  }, [selectedLevel]);

  useEffect(() => {
    const offering = programme.offerings[level];
    if (offering && !offering.campuses.includes(campus)) {
      setCampus(offering.campuses[0]);
    }
  }, [level, programme]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isCampusAvailable(programme, level, campus)) return;
    setStatus(
      `Enquiry received for ${currentOffering.title} at ICAT ${PROGRAM_CAMPUSES[campus].label}. Our admissions team will contact you shortly.`
    );
    e.currentTarget.reset();
  };

  return (
    <div className="icat-enquiry-panel" id="enquire">
      <div>
        <span className="icat-prog-eyebrow">Admissions 2027–28</span>
        <h3>Talk to the ICAT admissions team</h3>
        <p>
          Get fee details, syllabus brochures, and campus-specific eligibility for{' '}
          <strong>{programme.title}</strong>. Only confirmed campus combinations are shown.
        </p>
        {onOpenApply && (
          <button
            type="button"
            className="icat-btn-primary"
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
            required
            autoComplete="email"
            placeholder="you@email.com"
          />
        </label>
        <label>
          Qualification / Pathway
          <select
            name="level"
            value={level}
            onChange={(e) => setLevel(e.target.value as QualificationId)}
          >
            {availableLevels.map((q) => (
              <option key={q.id} value={q.id}>
                {programme.offerings[q.id]?.title}
              </option>
            ))}
          </select>
        </label>
        <label className="is-full">
          Preferred Campus
          <select
            name="campus"
            value={campus}
            onChange={(e) => setCampus(e.target.value as CampusId)}
          >
            {currentOffering.campuses.map((c) => (
              <option key={c} value={c}>
                ICAT {PROGRAM_CAMPUSES[c].label}
              </option>
            ))}
          </select>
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
 * Refined Consolidated Programme Detail Page for each ICAT discipline.
 * Combines verified per-campus qualifications & awarding universities,
 * Year 1–3 studio curriculum, alumni & recruiter outcomes, 3-step admissions,
 * and mobile-first sticky Apply / Enquire actions in a single page.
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
  const [activeSection, setActiveSection] = useState<string>('offerings');

  // Dynamic SEO document title & meta description
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveYear(0);
    setActiveSection('offerings');

    if (!detail) return;
    const prevTitle = document.title;
    document.title = `${detail.title} Courses | ICAT College of Design & Media`;
    return () => {
      document.title = prevTitle;
    };
  }, [slug, initialLevel, initialDegree, detail]);

  // Highlight active section in sticky sub-nav while scrolling
  useEffect(() => {
    const onScroll = () => {
      const offset = 180;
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

  // Structured Course JSON-LD for SEO
  const structuredData = useMemo(() => {
    if (!detail) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: detail.title,
      description: detail.intro,
      provider: {
        '@type': 'CollegeOrUniversity',
        name: 'ICAT College of Design and Media',
        url: 'https://www.icat.ac.in',
      },
    };
  }, [detail]);

  if (!detail) {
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

  const activeLevel: QualificationId =
    isQualificationId(initialLevel) && detail.offerings[initialLevel]
      ? initialLevel
      : getFirstAvailableLevel(detail);

  const preselectedCampus = campusSlug
    ? (campusSlug.replace(/^in-/, '') as CampusId)
    : undefined;

  const offeringsList = QUALIFICATIONS.map((q) => detail.offerings[q.id]).filter(
    (item): item is NonNullable<typeof item> => Boolean(item)
  );

  // Deduplicated campuses & awarding universities for the Quick Facts bar
  const uniqueCampusIds = Array.from(
    new Set(offeringsList.flatMap((o) => o.campuses))
  ) as CampusId[];

  const uniqueUniversities = Array.from(
    new Set(
      offeringsList
        .flatMap((o) => o.records.map((r) => r.awardingUniversity))
        .filter((u) => !u.toLowerCase().includes('not '))
    )
  );

  const primaryOffering = detail.offerings[activeLevel] ?? offeringsList[0];

  // Year 1 / Year 2 / Year 3 studio curriculum journey built from verified craft & tools
  const curriculumStages = [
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

  // Featured alumni cards (reusing verified ALUMNI_STORIES from siteData.ts)
  const featuredAlumni = ALUMNI_STORIES.slice(0, 4);

  const faqs: [string, string][] = [
    [
      `Which universities award ${detail.title} qualifications at ICAT?`,
      offeringsList
        .flatMap((o) =>
          o.records.map(
            (r) => `${r.programmeName} (${r.campus}) — ${r.awardingUniversity}`
          )
        )
        .join(' • '),
    ],
    [
      `Do I need prior ${detail.title} experience to apply?`,
      'No. Programmes start with core visual and technical foundations before advancing into studio production and portfolio creation.',
    ],
    [
      'Which industry tools are covered?',
      `Students train on ${detail.tools.join(', ')} alongside studio critique workflows.`,
    ],
    [
      'Does ICAT provide placement support across all campuses?',
      "Yes. Portfolio reviews, mock interviews and recruiter introductions are coordinated through ICAT's central placement division across Chennai, Bengaluru and Hyderabad.",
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

      {/* Compact Breadcrumb Bar */}
      <div className="icat-prog-topbar">
        <div className="icat-prog-container">
          <nav className="icat-breadcrumbs" aria-label="Breadcrumb">
            <a href="#hero">Home</a>
            <span aria-hidden="true">/</span>
            <a href="#programmes">Programmes</a>
            <span aria-hidden="true">/</span>
            <span className="is-current" aria-current="page">
              {detail.title}
            </span>
          </nav>
        </div>
      </div>

      <main>
        {/* 1. Full-Bleed Programme Hero with Video */}
        <section className="icat-prog-hero-wrap">
          <div className="icat-prog-hero-bg" aria-hidden="true">
            <HeroVideo
              localVideo={detail.localVideo}
              posterLocal={detail.localImg}
              posterFallback={detail.fallbackImg}
              alt={detail.title}
            />
          </div>
          <div className="icat-prog-hero-overlay" aria-hidden="true" />

          <div className="icat-prog-container">
            <div className="icat-prog-hero-content">
              <span className="icat-prog-hero-pill">
                <span className="icat-prog-hero-pill-dot" aria-hidden="true" />
                <span>
                  ICAT {detail.title} &bull; {uniqueCampusIds.map((c) => PROGRAM_CAMPUSES[c].label).join(' • ')}
                </span>
              </span>
              <h1>{detail.hero}</h1>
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

        {/* Quick-Scan Programme Facts Strip */}
        <div className="icat-prog-container">
          <div className="icat-facts-strip" aria-label="Programme key facts">
            <div className="icat-fact-item">
              <span className="icat-fact-label">
                <MapPin size={13} aria-hidden="true" />
                Campuses
              </span>
              <b>{uniqueCampusIds.map((c) => PROGRAM_CAMPUSES[c].label).join(', ')}</b>
            </div>
            <div className="icat-fact-item">
              <span className="icat-fact-label">
                <Clock size={13} aria-hidden="true" />
                Duration
              </span>
              <b>{primaryOffering.duration}</b>
            </div>
            <div className="icat-fact-item">
              <span className="icat-fact-label">
                <GraduationCap size={13} aria-hidden="true" />
                Eligibility
              </span>
              <b>{primaryOffering.eligibility}</b>
            </div>
            <div className="icat-fact-item">
              <span className="icat-fact-label">
                <Building2 size={13} aria-hidden="true" />
                Awarding Bodies
              </span>
              <b>
                {uniqueUniversities.length > 0
                  ? uniqueUniversities.slice(0, 2).join(', ') +
                    (uniqueUniversities.length > 2 ? ` +${uniqueUniversities.length - 2}` : '')
                  : 'Confirm with Admissions'}
              </b>
            </div>
          </div>
        </div>

        {/* Sticky In-Page Jump Navigation (No Hash Override) */}
        <nav className="icat-prog-subnav" aria-label="Programme sections">
          <div className="icat-prog-container icat-prog-subnav-inner">
            {SUBNAV_ITEMS.map((item) => (
              <button
                key={item.id}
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

        {/* 2. Consolidated Qualifications, Campuses & Awarding Universities */}
        <section className="icat-prog-section" id="offerings">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Compare Pathways</span>
              <h2>Degrees, campuses &amp; awarding universities</h2>
              <p>
                Qualification titles and awarding institutions can vary by campus. Compare every
                published {detail.title} pathway side-by-side below.
              </p>
            </div>

            <div className="icat-offerings-grid">
              {offeringsList.map((offering) => {
                const isHighlighted = offering.level === activeLevel;
                return (
                  <article
                    key={offering.level}
                    className={`icat-offering-card${isHighlighted ? ' is-highlighted' : ''}`}
                  >
                    <div className="icat-offering-head">
                      <span className="icat-offering-level-tag">
                        {offering.level === 'bachelor'
                          ? "Bachelor's Degree"
                          : offering.level === 'pg'
                            ? 'PG Professional (Diploma)'
                            : "Master's Degree"}
                      </span>
                      <h3>{offering.title}</h3>
                      {offering.categoryNote && (
                        <p className="icat-offering-cat-note">
                          <Info size={13} aria-hidden="true" />
                          <span>{offering.categoryNote}</span>
                        </p>
                      )}
                    </div>

                    <div className="icat-campus-award-list">
                      {offering.records.map((rec, idx) => (
                        <div
                          key={`${rec.programmeName}-${rec.campus}-${idx}`}
                          className="icat-campus-award-row"
                        >
                          <div className="icat-campus-award-top">
                            <strong className="icat-campus-award-name">{rec.programmeName}</strong>
                            <span className="icat-campus-chip">
                              <MapPin size={12} color="#1746A2" aria-hidden="true" />
                              <span>{rec.campus}</span>
                            </span>
                          </div>
                          <div className="icat-award-uni-line">
                            <Building2 size={13} aria-hidden="true" />
                            <span>
                              Awarded by: <b>{rec.awardingUniversity}</b>
                            </span>
                          </div>
                          {rec.verificationNote && (
                            <span className="icat-verify-note">{rec.verificationNote}</span>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="icat-offering-meta">
                      <div className="icat-offering-meta-item">
                        <span>Duration</span>
                        <b>{offering.duration}</b>
                      </div>
                      <div className="icat-offering-meta-item">
                        <span>Mode</span>
                        <b>{offering.studyMode}</b>
                      </div>
                      <div className="icat-offering-meta-item is-full">
                        <span>Eligibility</span>
                        <b>{offering.eligibility}</b>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Curriculum & Studio Learning Journey (Dark Midnight Contrast Section) */}
        <section className="icat-prog-dark" id="curriculum">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Curriculum &amp; Studio Workflow</span>
              <h2>From foundations to a recruiter-ready portfolio</h2>
              <p>{detail.kicker}. Modules are sequenced as a studio production journey.</p>
            </div>

            {/* Interactive Year 1 / Year 2 / Year 3 Tabs (Reduces Scrolling vs 6-Semester Wall) */}
            <div className="icat-curriculum-layout">
              <div className="icat-year-tabs" role="tablist" aria-label="Curriculum stages">
                {curriculumStages.map((stage, idx) => (
                  <button
                    key={stage.label}
                    type="button"
                    role="tab"
                    aria-selected={activeYear === idx}
                    className={`icat-year-tab${activeYear === idx ? ' is-active' : ''}`}
                    onClick={() => setActiveYear(idx)}
                  >
                    <span>{stage.year}</span>
                    <b>{stage.label}</b>
                  </button>
                ))}
              </div>

              <div className="icat-year-panel" role="tabpanel">
                <span className="icat-year-panel-tag">{curriculumStages[activeYear].label}</span>
                <h3>{curriculumStages[activeYear].title}</h3>
                <p>{curriculumStages[activeYear].summary}</p>
                <ul className="icat-year-modules">
                  {curriculumStages[activeYear].modules.map((mod) => (
                    <li key={mod}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pipeline Tools */}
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
                ICAT&apos;s central placement cell connects Chennai, Bengaluru, and Hyderabad
                graduates directly to leading studios and tech companies.
              </p>
            </div>

            <div className="icat-career-split">
              <div className="icat-role-list">
                {detail.careers.map((role) => (
                  <div key={role} className="icat-role-tile">
                    <span>{role}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </div>
                ))}
              </div>
              <aside className="icat-career-stats">
                <strong>800+</strong>
                <span>recruiter relationships</span>
                <strong>9,500+</strong>
                <span>alumni across India &amp; abroad</span>
                <strong>21+ Yrs</strong>
                <span>pioneering creative education since 2004</span>
              </aside>
            </div>

            {/* Compact Verified Alumni Strip */}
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

            {/* Compact Recruiter Strip */}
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
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Admissions Route, Campus Contacts & Inline Enquiry */}
        <section className="icat-prog-section icat-admissions-bg" id="admissions">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Admissions &amp; Campuses</span>
              <h2>Your route into {detail.title}</h2>
              <p>
                You can begin your application even before final board or university results are
                published.
              </p>
            </div>

            {/* 3-Step Admission Process */}
            <div className="icat-steps-grid">
              {ADMISSION_STEPS.map((step) => (
                <article key={step.num} className="icat-step-card">
                  <strong>{step.num}</strong>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </article>
              ))}
            </div>

            {/* Inline Enquiry Form */}
            <ConsolidatedEnquiry
              programme={detail}
              selectedLevel={activeLevel}
              initialCampus={preselectedCampus}
              onOpenApply={onOpenApply}
            />

            {/* Direct Campus Contact Cards (Only for Campuses Offering This Discipline) */}
            <div className="icat-campus-contact-grid">
              {uniqueCampusIds.map((cId) => {
                const c = PROGRAM_CAMPUSES[cId];
                return (
                  <div key={c.id} className="icat-campus-contact-card">
                    <div className="icat-campus-contact-head">
                      <MapPin size={15} color="#1746A2" aria-hidden="true" />
                      <b>ICAT {c.label}</b>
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

      {/* Mobile Sticky Bottom Apply / Enquire Bar */}
      <div className="icat-mobile-sticky-cta" aria-label="Quick programme actions">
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
