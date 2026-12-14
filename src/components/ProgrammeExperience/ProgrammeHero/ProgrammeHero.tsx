import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  CampusQualificationRecord,
  ProgrammeDetail,
  QualificationId,
} from '../../../data/programDetails';
import { DisciplineJourneyConfig } from '../../../data/programmeJourneyData';
import { HeroVideo } from '../SmartMedia';
import './ProgrammeHero.css';

gsap.registerPlugin(ScrollTrigger);

interface ProgrammeHeroProps {
  detail: ProgrammeDetail;
  journey: DisciplineJourneyConfig;
  activeLevel: QualificationId;
  selectedRecord: CampusQualificationRecord;
  allRecords: CampusQualificationRecord[];
  onExplore: () => void;
  onDownloadBrochure: () => void;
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

export const ProgrammeHero: React.FC<ProgrammeHeroProps> = ({
  detail,
  journey,
  activeLevel,
  selectedRecord,
  allRecords,
  onExplore,
  onDownloadBrochure,
}) => {
  const heroWrapRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.icat-jx-hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: heroWrapRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }
    }, heroWrapRef);

    return () => ctx.revert();
  }, [detail.slug, selectedRecord.campus, selectedRecord.programmeName]);

  const levelPrefix =
    activeLevel === 'master'
      ? "MASTER'S PROGRAMME"
      : activeLevel === 'pg'
        ? 'PG PROFESSIONAL PROGRAMME'
        : "BACHELOR'S PROGRAMME";

  const selectedIndex = Math.max(
    0,
    allRecords.findIndex(
      (r) =>
        r.programmeName === selectedRecord.programmeName && r.campus === selectedRecord.campus
    )
  );

  return (
    <section ref={heroWrapRef} className="icat-jx-hero" id="prog-hero">
      {/* Top Minimal Breadcrumb & Campus/Degree Switcher Strip */}
      <div className="icat-jx-hero-topstrip">
        <div className="icat-jx-container icat-jx-hero-topstrip-inner">
          <nav className="icat-jx-crumb" aria-label="Breadcrumb">
            <a href="#hero">ICAT</a>
            <span aria-hidden="true">/</span>
            <a href="#programmes">Programmes</a>
            <span aria-hidden="true">/</span>
            <span>{selectedRecord.programmeName}</span>
          </nav>

          {allRecords.length > 1 && (
            <div className="icat-jx-hero-switcher">
              <span className="icat-jx-hero-switcher-lbl">Campus / Track</span>
              <div className="icat-jx-hero-select-wrap">
                <select
                  aria-label={`Select ${detail.title} degree and campus`}
                  value={selectedIndex}
                  onChange={(e) => {
                    const rec = allRecords[Number(e.target.value)];
                    if (rec) {
                      window.location.hash = buildRecordHash(detail.slug, activeLevel, rec);
                    }
                  }}
                >
                  {allRecords.map((rec, idx) => (
                    <option key={`${rec.degreeParam}-${rec.campus}-${idx}`} value={idx}>
                      {rec.programmeName} — {rec.campus}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} aria-hidden="true" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Full-Bleed Parallax Showreel Background */}
      <div ref={bgRef} className="icat-jx-hero-media">
        <HeroVideo
          localVideo={detail.localVideo}
          posterLocal={detail.localImg}
          alt={selectedRecord.programmeName}
        />
      </div>
      <div className="icat-jx-hero-scrim" aria-hidden="true" />

      {/* Focused High-Impact Editorial Hero Content */}
      <div className="icat-jx-container icat-jx-hero-body">
        <div className="icat-jx-hero-copy">
          <span className="icat-jx-hero-eyebrow icat-jx-hero-reveal">
            <span className="icat-jx-hero-dot" aria-hidden="true" />
            <span>
              {levelPrefix} &bull; {journey.heroEyebrowSuffix}
            </span>
          </span>

          <h1 className="icat-jx-hero-reveal">{journey.heroHeadline}</h1>
          <p className="icat-jx-hero-sub icat-jx-hero-reveal">{journey.heroSubcopy}</p>

          <div className="icat-jx-hero-ctas icat-jx-hero-reveal">
            <button type="button" className="icat-btn icat-btn--lg" onClick={onExplore}>
              <span>Explore the programme</span>
              <ArrowDown size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="icat-btn icat-btn--glass icat-btn--lg"
              onClick={onDownloadBrochure}
            >
              <span>Download brochure</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Compact Bottom Proof Dock (Straddling Hero Edge like Aspira) */}
      <div className="icat-jx-container icat-jx-hero-dock-wrap">
        <div className="icat-jx-hero-dock" aria-label="Programme quick facts">
          <div className="icat-jx-dock-cell">
            <span>Programme</span>
            <b>{selectedRecord.programmeName}</b>
          </div>
          <div className="icat-jx-dock-cell">
            <span>Duration &amp; Campus</span>
            <b>
              {selectedRecord.duration} &bull; {selectedRecord.campus}
            </b>
          </div>
          <div className="icat-jx-dock-cell">
            <span>Awarding Body</span>
            <b>{selectedRecord.awardingUniversity}</b>
          </div>
          <div className="icat-jx-dock-cell is-scroll-cue">
            <button type="button" onClick={onExplore} aria-label="Scroll to discover">
              <span>Scroll to discover</span>
              <ArrowDown size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
