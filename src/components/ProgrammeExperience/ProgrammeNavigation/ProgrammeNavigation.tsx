import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  CampusQualificationRecord,
  QualificationId,
} from '../../../data/programDetails';
import './ProgrammeNavigation.css';

export const JOURNEY_NAV_ITEMS = [
  { id: 'discover', label: 'Discover' },
  { id: 'journey', label: 'Journey' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'careers', label: 'Careers' },
  { id: 'admissions', label: 'Admissions' },
] as const;

interface ProgrammeNavigationProps {
  slug: string;
  activeLevel: QualificationId;
  selectedRecord: CampusQualificationRecord;
  allRecords: CampusQualificationRecord[];
  activeSection: string;
  onSelectSection: (sectionId: string) => void;
  onOpenApply?: () => void;
}

function buildVariantHash(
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

export const ProgrammeNavigation: React.FC<ProgrammeNavigationProps> = ({
  slug,
  activeLevel,
  selectedRecord,
  allRecords,
  activeSection,
  onSelectSection,
  onOpenApply,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('prog-hero');
      const threshold = heroEl ? Math.max(260, heroEl.offsetHeight - 90) : 340;
      setIsVisible(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  useEffect(() => {
    const activeBtn = btnRefs.current[activeSection];
    if (activeBtn && window.innerWidth <= 1024) {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeSection]);

  const selectedIndex = Math.max(
    0,
    allRecords.findIndex(
      (r) =>
        r.programmeName === selectedRecord.programmeName && r.campus === selectedRecord.campus
    )
  );

  return (
    <nav
      className={`icat-jx-stickynav${isVisible ? ' is-visible' : ''}`}
      aria-label="Programme journey navigation"
    >
      <div className="icat-jx-container icat-jx-stickynav-inner">
        <div className="icat-jx-stickynav-brand">
          <span className="icat-jx-stickynav-title">{selectedRecord.programmeName}</span>
          {allRecords.length > 1 ? (
            <div className="icat-jx-stickynav-campus-select">
              <select
                aria-label="Switch degree or campus"
                value={selectedIndex}
                onChange={(e) => {
                  const rec = allRecords[Number(e.target.value)];
                  if (rec) window.location.hash = buildVariantHash(slug, activeLevel, rec);
                }}
              >
                {allRecords.map((rec, idx) => (
                  <option key={`${rec.degreeParam}-${rec.campus}-${idx}`} value={idx}>
                    {rec.campus} · {rec.programmeName}
                  </option>
                ))}
              </select>
              <ChevronDown size={13} aria-hidden="true" />
            </div>
          ) : (
            <span className="icat-jx-stickynav-campus-badge">{selectedRecord.campus}</span>
          )}
        </div>

        <div className="icat-jx-stickynav-links" role="tablist" aria-label="Page sections">
          {JOURNEY_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  btnRefs.current[item.id] = el;
                }}
                type="button"
                className={`icat-jx-stickynav-link${isActive ? ' is-active' : ''}`}
                onClick={() => onSelectSection(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="icat-jx-stickynav-apply"
          onClick={onOpenApply}
        >
          <span>Apply Now</span>
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
};
