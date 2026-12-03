import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, Download } from 'lucide-react';
import { Navbar } from '../components/Navbar/Navbar';
import { Footer } from '../components/Footer/Footer';
import { FacilityGallery } from '../components/FacilityGallery/FacilityGallery';
import {
  PROGRAM_CAMPUSES,
  QUALIFICATIONS,
  findProgrammeBySlug,
  getCampusFacilitySlides,
  getFirstAvailableLevel,
  getProgrammeWorkImages,
  isCampusAvailable,
  isQualificationId,
  type CampusId,
  type ProgrammeDetail,
  type QualificationId,
} from '../data/programDetails';
import './ProgramPages.css';

interface ProgramPageProps {
  slug: string;
  campusSlug?: string;
  initialLevel?: string | null;
  onOpenApply?: () => void;
}

const CAMPUS_SUBNAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'careers', label: 'Careers' },
  { id: 'admissions', label: 'Admissions' },
] as const;

function navigateHash(path: string) {
  window.location.hash = path;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Smoothly scrolls to a section on the current program page WITHOUT changing
 * window.location.hash (so the hash router never redirects back to the homepage).
 */
function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const headerOffset = window.innerWidth <= 768 ? 132 : 148;
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}

function SmartPhoto({ localSrc, fallbackSrc, alt }: { localSrc: string; fallbackSrc: string; alt: string }) {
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
      aria-label={`${alt} hero video`}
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
        return (
          <div key={q} className={`icat-faq-item${isOpen ? ' open' : ''}`}>
            <button type="button" aria-expanded={isOpen} onClick={() => setOpenIdx(isOpen ? null : idx)}>
              <span>{q}</span>
              <ChevronDown
                size={18}
                style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}
              />
            </button>
            {isOpen && <div className="icat-faq-body">{a}</div>}
          </div>
        );
      })}
    </div>
  );
}

function EnquiryPanel({
  programme,
  level,
  fixedCampus,
}: {
  programme: ProgrammeDetail;
  level: QualificationId;
  fixedCampus?: CampusId;
}) {
  const offering = programme.offerings[level];
  const [campus, setCampus] = useState<string>(fixedCampus || offering?.campuses[0] || '');
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (fixedCampus) {
      setCampus(fixedCampus);
    } else if (!isCampusAvailable(programme, level, campus)) {
      setCampus(offering?.campuses[0] || '');
    }
  }, [programme, level, fixedCampus]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const chosen = (fixedCampus || String(fd.get('campus') || '')) as CampusId;
    if (isCampusAvailable(programme, level, chosen)) {
      setStatus(
        `Enquiry received for ${offering?.title} at ICAT ${PROGRAM_CAMPUSES[chosen].label}. Our admissions team will contact you shortly.`
      );
      e.currentTarget.reset();
    }
  };

  return (
    <div className="icat-enquiry-panel" id="enquire">
      <div>
        <span className="icat-prog-eyebrow">Programme enquiry</span>
        <h3>Talk to the admissions team</h3>
        <p>Your programme and campus choices are carried into this form automatically.</p>
      </div>

      <form className="icat-enquiry-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" required placeholder="Your name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required placeholder="you@email.com" />
        </label>
        <label>
          Qualification
          <input name="qualification" readOnly value={offering?.title || ''} />
        </label>
        <label>
          Campus
          {fixedCampus ? (
            <input readOnly value={PROGRAM_CAMPUSES[fixedCampus].label} />
          ) : (
            <select name="campus" required value={campus} onChange={(e) => setCampus(e.target.value)}>
              {(Object.keys(PROGRAM_CAMPUSES) as CampusId[]).map((key) => {
                const ok = isCampusAvailable(programme, level, key);
                return (
                  <option key={key} value={key} disabled={!ok}>
                    {PROGRAM_CAMPUSES[key].label}
                    {ok ? '' : ' — unavailable'}
                  </option>
                );
              })}
            </select>
          )}
        </label>
        <button type="submit" className="icat-enquiry-submit">
          Submit enquiry
        </button>
        {status && (
          <p className="icat-enquiry-status" role="status">
            {status}
          </p>
        )}
      </form>
    </div>
  );
}

/* =========================================================
   1. PROGRAM OVERVIEW PAGE (#/programs/:slug)
   ========================================================= */
export const ProgramOverviewPage: React.FC<ProgramPageProps> = ({
  slug,
  initialLevel,
  onOpenApply,
}) => {
  const detail = findProgrammeBySlug(slug);
  const [level, setLevel] = useState<QualificationId>(() => {
    if (!detail) return 'bachelor';
    return isQualificationId(initialLevel) && detail.offerings[initialLevel]
      ? initialLevel
      : getFirstAvailableLevel(detail);
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (detail) {
      if (isQualificationId(initialLevel) && detail.offerings[initialLevel]) {
        setLevel(initialLevel);
      } else {
        setLevel(getFirstAvailableLevel(detail));
      }
    }
  }, [slug, initialLevel]);

  if (!detail) {
    return (
      <div className="icat-prog-page">
        <Navbar onOpenApply={onOpenApply} />
        <main className="icat-prog-container icat-prog-section">
          <span className="icat-prog-eyebrow">Programme not found</span>
          <h1>That programme is not in the current catalogue.</h1>
          <button type="button" className="icat-btn-primary" onClick={() => navigateHash('#programmes')}>
            Browse all programmes
          </button>
        </main>
        <Footer onOpenApply={onOpenApply} />
      </div>
    );
  }

  const offering = detail.offerings[level] || detail.offerings[getFirstAvailableLevel(detail)]!;

  const overviewFaqs: [string, string][] = [
    [
      `What ${detail.title} pathways does ICAT offer?`,
      `ICAT offers studio-led ${detail.title} study at undergraduate and professional levels. Exact levels vary by campus.`,
    ],
    [
      `Do I need previous ${detail.title} experience?`,
      'No. The programme starts with core visual and technical foundations before moving into specialist production.',
    ],
    [
      'Which tools will I learn?',
      `The current workflow includes ${detail.tools.join(', ')}. Tools are updated as professional practice evolves.`,
    ],
    [
      'Will I graduate with a portfolio?',
      `Yes. Every year contributes finished work, and the final stage focuses on a recruiter-ready ${detail.title} portfolio.`,
    ],
  ];

  return (
    <div className="icat-prog-page">
      <Navbar onOpenApply={onOpenApply} />

      <div className="icat-prog-topbar">
        <div className="icat-prog-container icat-prog-topbar-inner">
          <nav className="icat-breadcrumbs" aria-label="Breadcrumb">
            <a href="#hero">Home</a>
            <span>/</span>
            <span className="is-current">{detail.title}</span>
          </nav>

          <div className="icat-qual-tabs" role="tablist" aria-label="Qualification level">
            {QUALIFICATIONS.map((q) => {
              const available = Boolean(detail.offerings[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  role="tab"
                  aria-selected={level === q.id}
                  className={level === q.id ? 'active' : ''}
                  disabled={!available}
                  onClick={() => available && setLevel(q.id)}
                >
                  {q.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <main>
        {/* Full-Bleed Hero Video (Matches Home Hero) */}
        <section className="icat-prog-hero-wrap">
          <div className="icat-prog-hero-bg" aria-hidden="true">
            <HeroVideo
              localVideo={detail.localVideo ?? '/assets/hero/hero-studio.mp4'}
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
                <span>{offering.title}</span>
              </span>
              <h1>{detail.hero}</h1>
              <p>{detail.intro}</p>
              <div className="icat-prog-actions">
                <button
                  type="button"
                  className="icat-btn-hero-light"
                  onClick={() => scrollToSection('program-campuses')}
                >
                  <span>Choose campus</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="icat-btn-hero-glass"
                  onClick={() => scrollToSection('enquire')}
                >
                  <Download size={15} />
                  <span>Download brochure</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="icat-prog-section">
          <div className="icat-prog-container">
            <div className="icat-prog-intro-grid">
              <span className="icat-prog-eyebrow">The discipline</span>
              <div>
                <h2>{detail.kicker}</h2>
                <p>{detail.intro}</p>
                <p>
                  Every brief follows a professional process: research, concept, making, critique,
                  iteration and final presentation.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="icat-prog-section" style={{ paddingTop: 0 }}>
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Study pathways</span>
              <h2>Choose the level that fits where you are</h2>
              <p>Only confirmed {detail.title} qualifications and campuses are shown below.</p>
            </div>
            <div className="icat-pathway-grid">
              {QUALIFICATIONS.filter((q) => detail.offerings[q.id]).map((q, idx) => {
                const item = detail.offerings[q.id]!;
                return (
                  <article key={q.id} className={`icat-pathway-card${level === q.id ? ' active' : ''}`}>
                    <span className="icat-pathway-num">0{idx + 1}</span>
                    <h3>{item.title}</h3>
                    <p>
                      Available in {item.campuses.map((c) => PROGRAM_CAMPUSES[c].label).join(', ')}.
                    </p>
                    <button type="button" onClick={() => setLevel(q.id)}>
                      {level === q.id ? 'Selected' : 'View programme'}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="icat-prog-section" id="program-campuses" style={{ paddingTop: 0 }}>
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Campuses</span>
              <h2>Choose a campus for {offering.title}</h2>
              <p>
                Available campuses are based on ICAT&apos;s published programme records. Unavailable
                combinations cannot be selected.
              </p>
            </div>
            <div className="icat-campus-grid">
              {(Object.keys(PROGRAM_CAMPUSES) as CampusId[]).map((key) => {
                const info = PROGRAM_CAMPUSES[key];
                const available = isCampusAvailable(detail, level, key);
                return (
                  <article key={key} className={`icat-campus-option${available ? '' : ' unavailable'}`}>
                    <div className="icat-campus-option-media">
                      <SmartPhoto localSrc={info.localImg} fallbackSrc={info.fallbackImg} alt={`ICAT ${info.label}`} />
                    </div>
                    <div className="icat-campus-option-body">
                      <h3>{info.label}</h3>
                      <p>{available ? info.address : `${offering.title} is not offered at this campus.`}</p>
                      {available ? (
                        <a
                          className="icat-campus-select-link"
                          href={`#/programs/${detail.slug}/in-${key}?level=${level}`}
                        >
                          <span>Select {info.label}</span>
                          <ArrowRight size={15} />
                        </a>
                      ) : (
                        <span className="icat-campus-unavailable-pill">Unavailable</span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            <EnquiryPanel programme={detail} level={level} />
          </div>
        </section>

        <section className="icat-prog-dark">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">What you will learn</span>
              <h2>A complete professional workflow</h2>
              <p>
                Projects grow in complexity while the focus stays on craft, critical thinking and
                finished {detail.title.toLowerCase()} work.
              </p>
            </div>
            <div className="icat-skill-grid">
              {detail.craft.map((skill, idx) => (
                <article key={skill} className="icat-skill-card">
                  <span>0{idx + 1}</span>
                  <h3>{skill}</h3>
                  <p>Build practical understanding through demonstrations, guided exercises and production briefs.</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="icat-prog-section">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Student work</span>
              <h2>The portfolio is the final assessment</h2>
              <p>A selection of the projects that shape an ICAT {detail.title} portfolio.</p>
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
          </div>
        </section>

        <section className="icat-prog-section" style={{ paddingTop: 0 }}>
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Careers</span>
              <h2>Where {detail.title.toLowerCase()} can take you</h2>
              <p>
                Graduates move into studios, agencies, product companies, production teams and
                independent creative practice.
              </p>
            </div>
            <div className="icat-role-list">
              {detail.careers.map((career) => (
                <div key={career} className="icat-role-tile">
                  <span>{career}</span>
                  <ArrowUpRight size={16} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="icat-prog-section" style={{ paddingTop: 0 }}>
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">{detail.title} FAQs</span>
              <h2>Before you choose your programme</h2>
            </div>
            <FaqAccordion items={overviewFaqs} />
          </div>
        </section>

        <section className="icat-prog-cta">
          <div className="icat-prog-container">
            <span className="icat-prog-eyebrow">Admissions 2027–28</span>
            <h2>Start your {detail.title.toLowerCase()} portfolio</h2>
            <p>
              Applications are open across ICAT&apos;s three campuses. Talk to the admissions team
              about the right level and location for you.
            </p>
            <div className="icat-prog-actions">
              <button
                type="button"
                className="icat-btn-primary"
                style={{ background: '#EB2030' }}
                onClick={onOpenApply}
              >
                <span>Apply Now</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="icat-btn-secondary"
                onClick={() => scrollToSection('enquire')}
              >
                Talk to a counsellor
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenApply={onOpenApply} />
    </div>
  );
};

/* =========================================================
   2. PROGRAM CAMPUS PAGE (#/programs/:slug/in-:campus)
   ========================================================= */
export const ProgramCampusPage: React.FC<ProgramPageProps> = ({
  slug,
  campusSlug = 'chennai',
  initialLevel,
  onOpenApply,
}) => {
  const detail = findProgrammeBySlug(slug);
  const campusId = (campusSlug.replace(/^in-/, '') as CampusId) || 'chennai';
  const campusInfo = PROGRAM_CAMPUSES[campusId];
  const [activeYear, setActiveYear] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('overview');

  const level: QualificationId =
    detail && isQualificationId(initialLevel) && isCampusAvailable(detail, initialLevel, campusId)
      ? initialLevel
      : detail
        ? getFirstAvailableLevel(detail)
        : 'bachelor';

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveYear(0);
    setActiveSection('overview');
  }, [slug, campusSlug, initialLevel]);

  // Highlight active section in the secondary navbar on scroll
  useEffect(() => {
    const onScroll = () => {
      const offset = 180;
      let current = 'overview';
      for (const item of CAMPUS_SUBNAV_ITEMS) {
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

  if (!detail || !campusInfo || !isCampusAvailable(detail, level, campusId)) {
    return <ProgramOverviewPage slug={slug} initialLevel={initialLevel} onOpenApply={onOpenApply} />;
  }

  const offering = detail.offerings[level]!;
  const cityLabel = campusInfo.label;

  const curriculum: [string, string, string[]][] = [
    ['Year 1', 'Creative foundations', [...detail.craft.slice(0, 2), 'Visual research', 'Communication and presentation']],
    ['Year 2', 'Production practice', [...detail.craft.slice(2, 4), detail.tools[0], detail.tools[1]]],
    ['Year 3', 'Portfolio and specialisation', [...detail.craft.slice(4, 6), 'Major professional project', 'Portfolio development']],
  ];

  const campusFaqs: [string, string][] = [
    [
      `Who can apply for ${detail.title} in ${cityLabel}?`,
      level === 'bachelor'
        ? 'Applicants who have completed Plus Two, or an equivalent qualification in any stream, can apply.'
        : 'Applicants with a completed undergraduate degree, or an equivalent qualification, can apply.',
    ],
    [
      'How is the programme delivered?',
      'This is a full-time, studio-led programme built around practical projects and portfolio production.',
    ],
    [
      'Is the programme university affiliated?',
      'Yes. Degree pathways are delivered with university affiliation. Admissions will confirm the current academic award for your campus.',
    ],
    [
      `Does the ${cityLabel} campus provide placement support?`,
      "Yes. Portfolio preparation, mock interviews and recruiter introductions are coordinated through ICAT's central placement division.",
    ],
  ];

  return (
    <div className="icat-prog-page">
      <Navbar onOpenApply={onOpenApply} />

      <div className="icat-prog-topbar">
        <div className="icat-prog-container icat-prog-topbar-inner">
          <nav className="icat-breadcrumbs" aria-label="Breadcrumb">
            <a href="#hero">Home</a>
            <span>/</span>
            <a href={`#/programs/${detail.slug}?level=${level}`}>{detail.title}</a>
            <span>/</span>
            <span className="is-current">{cityLabel}</span>
          </nav>

          <div className="icat-qual-tabs" role="tablist" aria-label="Qualification level">
            {QUALIFICATIONS.map((q) => {
              const available = Boolean(detail.offerings[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  role="tab"
                  aria-selected={level === q.id}
                  className={level === q.id ? 'active' : ''}
                  disabled={!available}
                  onClick={() => {
                    if (!available) return;
                    if (isCampusAvailable(detail, q.id, campusId)) {
                      navigateHash(`#/programs/${detail.slug}/in-${campusId}?level=${q.id}`);
                    } else {
                      navigateHash(`#/programs/${detail.slug}?level=${q.id}`);
                    }
                  }}
                >
                  {q.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <main>
        {/* Full-Bleed Hero Video (Matches Home Hero) */}
        <section className="icat-prog-hero-wrap">
          <div className="icat-prog-hero-bg" aria-hidden="true">
            <HeroVideo
              localVideo={detail.localVideo ?? '/assets/hero/hero-studio.mp4'}
              posterLocal={detail.localImg}
              posterFallback={detail.fallbackImg}
              alt={`${detail.title} in ${cityLabel}`}
            />
          </div>
          <div className="icat-prog-hero-overlay" aria-hidden="true" />

          <div className="icat-prog-container">
            <div className="icat-prog-hero-content">
              <span className="icat-prog-hero-pill">
                <span className="icat-prog-hero-pill-dot" aria-hidden="true" />
                <span>{offering.title} &bull; {cityLabel}</span>
              </span>
              <h1>
                Study {detail.title.toLowerCase()} in {cityLabel}
              </h1>
              <p>
                {detail.intro} Learn through briefs, critique and finished portfolio work at ICAT{' '}
                {cityLabel}.
              </p>
              <div className="icat-prog-actions">
                <button type="button" className="icat-btn-hero-light" onClick={onOpenApply}>
                  <span>Apply for 2027–28</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="icat-btn-hero-glass"
                  onClick={() => scrollToSection('enquire')}
                >
                  <Download size={15} />
                  <span>Download brochure</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="icat-prog-container">
          <div className="icat-course-facts">
            <div className="icat-fact-card">
              <span>Campus</span>
              <b>{cityLabel}</b>
            </div>
            <div className="icat-fact-card">
              <span>Study mode</span>
              <b>Full time</b>
            </div>
            <div className="icat-fact-card">
              <span>Eligibility</span>
              <b>{level === 'bachelor' ? 'Plus Two or equivalent' : 'Degree or equivalent'}</b>
            </div>
            <div className="icat-fact-card">
              <span>Programme</span>
              <b>{offering.title}</b>
            </div>
          </div>
        </div>

        {/* Fixed Secondary Navbar: Uses scrollToSection so hash never redirects to Home */}
        <nav className="icat-course-subnav" aria-label="Course sections">
          <div className="icat-prog-container icat-course-subnav-links">
            {CAMPUS_SUBNAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`icat-course-subnav-btn${activeSection === item.id ? ' is-active' : ''}`}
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

        <section className="icat-prog-section" id="overview">
          <div className="icat-prog-container">
            <div className="icat-prog-intro-grid">
              <span className="icat-prog-eyebrow">Programme overview</span>
              <div>
                <h2>{detail.kicker}</h2>
                <p>{detail.intro}</p>
                <p>
                  Classes operate as working studios: research, briefs, critique, iteration and
                  delivery. Students are assessed through both process and finished work.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="icat-prog-section" style={{ paddingTop: 0 }}>
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Why {cityLabel}</span>
              <h2>A {detail.title.toLowerCase()} studio built around making</h2>
              <p>
                The {cityLabel} campus combines dedicated production spaces, practitioner faculty and
                access to ICAT&apos;s central industry network.
              </p>
            </div>
            <div className="icat-feature-grid">
              {[
                ['Practitioner faculty', 'Mentors bring current methods, briefs and professional expectations into class.'],
                ['Specialist studios', `Facilities and tools support the full ${detail.title.toLowerCase()} workflow.`],
                ['Live project culture', 'Team briefs build the review and communication habits used in professional practice.'],
                ['Industry masterclasses', 'Working professionals share craft, production insight and portfolio feedback.'],
                ['Graduate Showcase', 'Final portfolios are presented to studios, recruiters, peers and families.'],
                ['Central placements', 'One placement division connects all three campuses to 800+ recruiter relationships.'],
              ].map(([title, copy], idx) => (
                <article key={title} className="icat-feature-card">
                  <span className="icat-feature-tile">0{idx + 1}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="icat-curriculum-wrap" id="curriculum">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Curriculum</span>
              <h2>From foundations to a professional portfolio</h2>
              <p>
                The curriculum is sequenced as a production journey. Modules may be updated to
                reflect current university and industry requirements.
              </p>
            </div>
            <div className="icat-curriculum-layout">
              <div className="icat-year-tabs" role="tablist">
                {curriculum.map(([label], idx) => (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    aria-selected={activeYear === idx}
                    className={activeYear === idx ? 'active' : ''}
                    onClick={() => setActiveYear(idx)}
                  >
                    <span>0{idx + 1}</span>
                    {label}
                  </button>
                ))}
              </div>
              <div className="icat-year-panel" role="tabpanel">
                <span className="icat-prog-eyebrow">{curriculum[activeYear][0]}</span>
                <h3>{curriculum[activeYear][1]}</h3>
                <ul>
                  {curriculum[activeYear][2].map((mod) => (
                    <li key={mod}>
                      <CheckCircle2 size={16} color="#1746A2" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <FacilityGallery
          campusLabel={cityLabel}
          programmeTitle={detail.title}
          tools={detail.tools}
          slides={getCampusFacilitySlides(campusId, cityLabel, detail.title)}
        />

        <section className="icat-prog-section" id="careers" style={{ paddingTop: 0 }}>
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Careers &amp; placements</span>
              <h2>Graduate with work recruiters can review</h2>
              <p>
                Portfolio reviews, interview preparation and the Graduate Showcase connect final-year
                work directly to placement.
              </p>
            </div>
            <div className="icat-career-split">
              <div className="icat-role-list">
                {detail.careers.map((career) => (
                  <div key={career} className="icat-role-tile">
                    <span>{career}</span>
                    <ArrowUpRight size={16} />
                  </div>
                ))}
              </div>
              <aside className="icat-career-stats">
                <strong>800+</strong>
                <span>recruiter relationships</span>
                <strong>9,500+</strong>
                <span>alumni across creative industries</span>
              </aside>
            </div>
          </div>
        </section>

        <section className="icat-prog-section" id="admissions" style={{ paddingTop: 0 }}>
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Admissions</span>
              <h2>Your route into {detail.title} at {cityLabel}</h2>
              <p>
                {level === 'bachelor'
                  ? 'You can begin your application before final Plus Two results are published.'
                  : 'You can begin your application while final undergraduate results are pending.'}
              </p>
            </div>
            <div className="icat-steps-grid">
              {[
                ['01', 'Apply online', 'Share your academic details and programme preference.'],
                ['02', 'Aptitude test', 'Complete the online test; a portfolio is optional but recommended.'],
                ['03', 'Interview and offer', 'Speak with admissions and confirm your provisional place.'],
              ].map(([num, title, copy]) => (
                <article key={num} className="icat-step-card">
                  <strong>{num}</strong>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
            <EnquiryPanel programme={detail} level={level} fixedCampus={campusId} />
          </div>
        </section>

        <section className="icat-prog-section" style={{ paddingTop: 0 }}>
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">{cityLabel} programme FAQs</span>
              <h2>The practical details</h2>
            </div>
            <FaqAccordion items={campusFaqs} />
          </div>
        </section>

        <section className="icat-prog-cta">
          <div className="icat-prog-container">
            <span className="icat-prog-eyebrow">Admissions 2027–28</span>
            <h2>Start your {detail.title.toLowerCase()} portfolio in {cityLabel}</h2>
            <p>
              Applications are open across ICAT&apos;s campuses. Talk to the admissions team about
              the right level and location for you.
            </p>
            <div className="icat-prog-actions">
              <button
                type="button"
                className="icat-btn-primary"
                style={{ background: '#EB2030' }}
                onClick={onOpenApply}
              >
                <span>Apply Now</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="icat-btn-secondary"
                onClick={() => scrollToSection('enquire')}
              >
                Talk to a counsellor
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenApply={onOpenApply} />
    </div>
  );
};
