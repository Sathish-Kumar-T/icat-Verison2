import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import {
  CampusQualificationRecord,
  ProgrammeDetail,
  QualificationId,
} from '../../../data/programDetails';
import {
  DisciplineJourneyConfig,
  buildYearWiseCurriculum,
} from '../../../data/programmeJourneyData';
import { SmartPhoto } from '../SmartMedia';
import { WingedArrow } from '../../Icons/WingedArrow';
import './LearningJourney.css';

interface LearningJourneyProps {
  detail: ProgrammeDetail;
  journey: DisciplineJourneyConfig;
  activeLevel: QualificationId;
  selectedRecord: CampusQualificationRecord;
  onDownloadBrochure: () => void;
}

export const LearningJourney: React.FC<LearningJourneyProps> = ({
  detail,
  journey,
  activeLevel,
  selectedRecord,
  onDownloadBrochure,
}) => {
  const years = buildYearWiseCurriculum(detail, activeLevel, selectedRecord.duration);
  const [selectedYearIdx, setSelectedYearIdx] = useState(0);
  const [showAllYears, setShowAllYears] = useState(false);

  const safeIdx = Math.min(selectedYearIdx, years.length - 1);
  const currentYear = years[safeIdx];

  const durationEyebrow =
    years.length === 1
      ? 'YOUR 1-YEAR INTENSIVE JOURNEY'
      : `YOUR ${years.length}-YEAR JOURNEY`;

  return (
    <section className="icat-jx-journey" id="journey">
      <div className="icat-jx-container">
        <div className="icat-jx-journey-head">
          <div className="icat-jx-sec-head" style={{ marginBottom: 0 }}>
            <span className="icat-jx-eyebrow">{durationEyebrow}</span>
            <h2>{journey.journeyHeadline}</h2>
            <p>
              Select each year to explore how your creative capabilities, studio subjects, and
              portfolio evolve in {selectedRecord.programmeName}.
            </p>
          </div>

          <div className="icat-jx-journey-actions">
            <button
              type="button"
              className="icat-jx-outline-btn"
              onClick={() => setShowAllYears((prev) => !prev)}
              aria-expanded={showAllYears}
            >
              <span>{showAllYears ? 'Compact year view' : 'View complete curriculum'}</span>
              <ChevronDown
                size={15}
                style={{
                  transform: showAllYears ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s ease',
                }}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              className="icat-jx-text-link"
              onClick={onDownloadBrochure}
            >
              <span>Download brochure</span>
              <WingedArrow className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>

        {/* Desktop Interactive Year Timeline Tabs */}
        {!showAllYears && (
          <>
            <div
              className="icat-jx-year-tabs icat-jx-tilt-group"
              role="tablist"
              aria-label="Academic year progression"
            >
              {years.map((yr, idx) => {
                const isActive = idx === safeIdx;
                return (
                  <button
                    key={yr.yearNumber}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`icat-jx-year-tab icat-jx-tilt-item${isActive ? ' is-active' : ''}`}
                    onClick={() => setSelectedYearIdx(idx)}
                  >
                    <span className="icat-jx-year-tab-num">{yr.yearNumber}</span>
                    <b>{yr.capabilityFocus}</b>
                  </button>
                );
              })}
            </div>

            {/* Active Year Progression Panel */}
            <div className="icat-jx-year-panel" role="tabpanel">
              <div className="icat-jx-year-panel-main">
                <div className="icat-jx-year-badge-row">
                  <span className="icat-jx-year-pill">{currentYear.yearNumber}</span>
                  <span className="icat-jx-year-focus">{currentYear.capabilityFocus}</span>
                </div>

                <h3>{currentYear.yearTitle}</h3>
                <p className="icat-jx-year-summary">{currentYear.summary}</p>

                <div className="icat-jx-sem-grid icat-jx-slide-group">
                  <div className="icat-jx-sem-card icat-jx-slide-item">
                    <div className="icat-jx-sem-head">
                      <BookOpen size={14} aria-hidden="true" />
                      <span>Semester 1</span>
                    </div>
                    <ul>
                      {currentYear.semesterOne.map((subj) => (
                        <li key={subj}>
                          <CheckCircle2 size={14} aria-hidden="true" />
                          <span>{subj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="icat-jx-sem-card icat-jx-slide-item">
                    <div className="icat-jx-sem-head">
                      <BookOpen size={14} aria-hidden="true" />
                      <span>Semester 2</span>
                    </div>
                    <ul>
                      {currentYear.semesterTwo.map((subj) => (
                        <li key={subj}>
                          <CheckCircle2 size={14} aria-hidden="true" />
                          <span>{subj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="icat-jx-year-output">
                  <Sparkles size={15} aria-hidden="true" />
                  <span>
                    Representative Output: <b>{currentYear.studentOutput}</b>
                  </span>
                </div>
              </div>

              <div className="icat-jx-year-panel-media">
                <SmartPhoto
                  localSrc={detail.localImg}
                  alt={`${selectedRecord.programmeName} ${currentYear.yearNumber} student work`}
                />
                <div className="icat-jx-year-media-scrim" aria-hidden="true" />
                <div className="icat-jx-year-media-caption">
                  <span>{selectedRecord.programmeName}</span>
                  <b>{currentYear.studentOutput}</b>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Complete Year-Wise Curriculum Accordion / Expanded View */}
        {showAllYears && (
          <div className="icat-jx-all-years-stack">
            {years.map((yr) => (
              <div key={yr.yearNumber} className="icat-jx-full-year-card">
                <div className="icat-jx-full-year-top">
                  <div>
                    <span className="icat-jx-year-pill">{yr.yearNumber}</span>
                    <h3>{yr.yearTitle}</h3>
                  </div>
                  <span className="icat-jx-full-year-out">{yr.studentOutput}</span>
                </div>
                <div className="icat-jx-sem-grid">
                  <div className="icat-jx-sem-card">
                    <div className="icat-jx-sem-head">
                      <BookOpen size={14} aria-hidden="true" />
                      <span>Semester 1</span>
                    </div>
                    <ul>
                      {yr.semesterOne.map((s) => (
                        <li key={s}>
                          <CheckCircle2 size={14} aria-hidden="true" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="icat-jx-sem-card">
                    <div className="icat-jx-sem-head">
                      <BookOpen size={14} aria-hidden="true" />
                      <span>Semester 2</span>
                    </div>
                    <ul>
                      {yr.semesterTwo.map((s) => (
                        <li key={s}>
                          <CheckCircle2 size={14} aria-hidden="true" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="icat-jx-syllabus-note">
          Illustrative progression. Final semester-wise subjects are aligned with the approved{' '}
          {selectedRecord.awardingUniversity} syllabus for {selectedRecord.programmeName}.
        </p>
      </div>
    </section>
  );
};
