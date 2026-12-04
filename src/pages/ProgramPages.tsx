import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Info,
  MapPin,
} from 'lucide-react';
import { Navbar } from '../components/Navbar/Navbar';
import { Footer } from '../components/Footer/Footer';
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

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}

function SmartPhoto({
  localSrc,
  fallbackSrc,
  alt,
}: {
  localSrc: string;
  fallbackSrc: string;
  alt: string;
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
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
            >
              <span>{q}</span>
              <ChevronDown
                size={18}
                style={{
                  transform: isOpen ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s ease',
                  flexShrink: 0,
                }}
              />
            </button>
            {isOpen && <div className="icat-faq-body">{a}</div>}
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
      `Enquiry submitted for ${currentOffering.title} at ICAT ${PROGRAM_CAMPUSES[campus].label}. Our admissions team will reach out shortly.`
    );
    e.currentTarget.reset();
  };

  return (
    <div className="icat-enquiry-panel" id="enquire">
      <div>
        <span className="icat-prog-eyebrow">Admissions 2027–28</span>
        <h2>Apply or enquire for {programme.title}</h2>
        <p>
          Select your preferred degree level and campus below. Only confirmed ICAT combinations are
          shown.
        </p>
        {onOpenApply && (
          <button
            type="button"
            className="icat-btn-primary"
            style={{ background: '#EB2030' }}
            onClick={onOpenApply}
          >
            <span>Apply Now</span>
            <ArrowRight size={16} />
          </button>
        )}
      </div>

      <form className="icat-enquiry-form" onSubmit={handleSubmit}>
        <label>
          Full Name
          <input name="name" required placeholder="Your name" />
        </label>
        <label>
          Email Address
          <input name="email" type="email" required placeholder="you@email.com" />
        </label>
        <label>
          Degree / Pathway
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
        <label>
          Preferred Campus
          <select
            name="campus"
            value={campus}
            onChange={(e) => setCampus(e.target.value as CampusId)}
          >
            {currentOffering.campuses.map((c) => (
              <option key={c} value={c}>
                {PROGRAM_CAMPUSES[c].label}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="icat-enquiry-submit">
          Enquire Now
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

/**
 * Single Consolidated Programme Detail Page for each of the 12 ICAT disciplines.
 * Displays campus-specific qualifications and awarding universities inline.
 */
export const ProgramDetailPage: React.FC<ProgramPageProps> = ({
  slug,
  initialLevel,
  initialDegree,
  campusSlug,
  onOpenApply,
}) => {
  const detail = findProgrammeBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug, initialLevel, initialDegree]);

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
      <Navbar onOpenApply={onOpenApply} />

      <div className="icat-prog-topbar">
        <div className="icat-prog-container">
          <nav className="icat-breadcrumbs" aria-label="Breadcrumb">
            <a href="#hero">Home</a>
            <span>/</span>
            <a href="#programmes">Programmes</a>
            <span>/</span>
            <span className="is-current">{detail.title}</span>
          </nav>
        </div>
      </div>

      <main>
        {/* 1. Programme Hero */}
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
                <span>ICAT Programme &bull; {detail.title}</span>
              </span>
              <h1>{detail.hero}</h1>
              <p>{detail.intro}</p>
              <div className="icat-prog-actions">
                <button
                  type="button"
                  className="icat-btn-hero-light"
                  onClick={onOpenApply}
                >
                  <span>Apply Now</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="icat-btn-hero-glass"
                  onClick={() => scrollToSection('enquire')}
                >
                  <span>Enquire Now</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2, 3, 4. Available Degree Offerings, Campus & Awarding University Breakdown */}
        <section className="icat-prog-section" id="offerings">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Qualifications, Campuses &amp; Awarding Universities</span>
              <h2>Available pathways for {detail.title}</h2>
              <p>
                Qualification titles and awarding universities can differ by campus. All published
                combinations are listed below.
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

                    {/* Per-Campus Qualification & Awarding University Rows */}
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

                    {/* Duration, Study Mode & Eligibility */}
                    <div className="icat-offering-meta">
                      <div className="icat-offering-meta-item">
                        <span>Duration</span>
                        <b>{offering.duration}</b>
                      </div>
                      <div className="icat-offering-meta-item">
                        <span>Study Mode</span>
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

        {/* 5. What You'll Learn */}
        <section className="icat-prog-dark" id="curriculum">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">What You&apos;ll Learn</span>
              <h2>Studio workflow from foundations to portfolio</h2>
              <p>{detail.kicker}.</p>
            </div>

            <div className="icat-skill-grid">
              {detail.craft.map((moduleName, idx) => (
                <article key={moduleName} className="icat-skill-card">
                  <span>0{idx + 1}</span>
                  <h3>{moduleName}</h3>
                </article>
              ))}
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

        {/* 6. Career Opportunities */}
        <section className="icat-prog-section" id="careers">
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Career Opportunities</span>
              <h2>Where {detail.title} graduates work</h2>
              <p>
                Portfolio reviews, mock interviews and the Graduate Showcase connect final-year work
                directly to studios and product companies.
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
                <span>alumni across creative industries</span>
              </aside>
            </div>
          </div>
        </section>

        {/* 7. Relevant Student Work & Industry Exposure */}
        <section className="icat-prog-section" id="student-work" style={{ paddingTop: 0 }}>
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">Student Work &amp; Industry Exposure</span>
              <h2>Built through briefs, critiques and showcases</h2>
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

        {/* 8. FAQs in Compact Accordions */}
        <section className="icat-prog-section" id="faqs" style={{ paddingTop: 0 }}>
          <div className="icat-prog-container">
            <div className="icat-prog-heading">
              <span className="icat-prog-eyebrow">FAQs</span>
              <h2>Key details before you apply</h2>
            </div>
            <FaqAccordion items={faqs} />
          </div>
        </section>

        {/* 9. Clear Apply Now / Enquire Now CTA */}
        <section className="icat-prog-section" style={{ paddingTop: 0 }}>
          <div className="icat-prog-container">
            <ConsolidatedEnquiry
              programme={detail}
              selectedLevel={activeLevel}
              initialCampus={preselectedCampus}
              onOpenApply={onOpenApply}
            />
          </div>
        </section>
      </main>

      {/* Mobile Sticky Bottom CTA */}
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
          <ArrowRight size={15} />
        </button>
      </div>

      <Footer onOpenApply={onOpenApply} />
    </div>
  );
};

export const ProgramOverviewPage = ProgramDetailPage;
export const ProgramCampusPage = ProgramDetailPage;
