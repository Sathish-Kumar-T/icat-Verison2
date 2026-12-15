import React from 'react';
import {
  Building2,
  Clock,
  GraduationCap,
  MapPin,
  Phone,
  UserCheck,
} from 'lucide-react';
import {
  CampusMeta,
  CampusQualificationRecord,
  ProgrammeDetail,
  QualificationId,
} from '../../../data/programDetails';
import { SmartPhoto } from '../SmartMedia';
import { WingedArrow } from '../../Icons/WingedArrow';
import './ProgrammeAdmissions.css';

interface ProgrammeAdmissionsProps {
  detail: ProgrammeDetail;
  activeLevel: QualificationId;
  selectedRecord: CampusQualificationRecord;
  allRecords: CampusQualificationRecord[];
  primaryCampus: CampusMeta;
  onDownloadBrochure: () => void;
  onEnquireNow: () => void;
}

const NEXT_STEPS = [
  {
    num: '01',
    title: 'Submit an enquiry',
    copy: 'Share your contact details and preferred campus so our team can assist you.',
  },
  {
    num: '02',
    title: 'Connect with the admissions team',
    copy: 'Speak with an ICAT counsellor about creative interests and academic background.',
  },
  {
    num: '03',
    title: 'Understand the programme and eligibility',
    copy: 'Review the syllabus, campus studio facilities, and university affiliation criteria.',
  },
  {
    num: '04',
    title: 'Complete the admission process',
    copy: 'Finish your application interaction and confirm your seat for the upcoming intake.',
  },
] as const;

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

export const ProgrammeAdmissions: React.FC<ProgrammeAdmissionsProps> = ({
  detail,
  activeLevel,
  selectedRecord,
  allRecords,
  primaryCampus,
  onDownloadBrochure,
  onEnquireNow,
}) => {
  const eligibilityText =
    activeLevel === 'bachelor'
      ? '+2 or equivalent'
      : 'Undergraduate degree or equivalent';

  return (
    <section className="icat-jx-admissions" id="admissions">
      <div className="icat-jx-container">
        <div className="icat-jx-adm-top-row">
          <div className="icat-jx-sec-head" style={{ marginBottom: 0 }}>
            <span className="icat-jx-eyebrow">Is This Your Next Step?</span>
            <h2>Everything you need to begin.</h2>
            <p>
              Verified programme specifications, university affiliation, and the four-step
              admissions process for {selectedRecord.programmeName}.
            </p>
          </div>

          {allRecords.length > 1 && (
            <div className="icat-jx-adm-campus-pills" aria-label="Available campuses and degrees">
              {allRecords.map((rec, idx) => {
                const isSelected =
                  rec.programmeName === selectedRecord.programmeName &&
                  rec.campus === selectedRecord.campus;
                return (
                  <a
                    key={`${rec.degreeParam}-${rec.campus}-${idx}`}
                    href={buildRecordHash(detail.slug, activeLevel, rec)}
                    className={`icat-jx-adm-pill${isSelected ? ' is-active' : ''}`}
                  >
                    {rec.campus} &bull; {rec.programmeName}
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <div className="icat-jx-adm-grid">
          {/* Left: Compact Structured Programme Information Panel */}
          <div className="icat-jx-facts-panel">
            <div className="icat-jx-facts-cells icat-jx-tilt-group">
              <div className="icat-jx-fact-item icat-jx-tilt-item">
                <span className="icat-jx-fact-lbl">
                  <GraduationCap size={13} aria-hidden="true" />
                  <span>Programme</span>
                </span>
                <b>{selectedRecord.programmeName}</b>
              </div>

              <div className="icat-jx-fact-item icat-jx-tilt-item">
                <span className="icat-jx-fact-lbl">
                  <Clock size={13} aria-hidden="true" />
                  <span>Duration</span>
                </span>
                <b>{selectedRecord.duration}</b>
              </div>

              <div className="icat-jx-fact-item icat-jx-tilt-item">
                <span className="icat-jx-fact-lbl">
                  <MapPin size={13} aria-hidden="true" />
                  <span>Campus</span>
                </span>
                <b>{selectedRecord.campus}</b>
              </div>

              <div className="icat-jx-fact-item icat-jx-tilt-item">
                <span className="icat-jx-fact-lbl">
                  <UserCheck size={13} aria-hidden="true" />
                  <span>Eligibility</span>
                </span>
                <b>{eligibilityText}</b>
              </div>
            </div>

            <div className="icat-jx-affiliation-box">
              <div className="icat-jx-aff-title">
                <Building2 size={15} aria-hidden="true" />
                <span>University Affiliation</span>
              </div>
              <b>{selectedRecord.awardingUniversity}</b>
              <p>
                {selectedRecord.awardingUniversity === 'ICAT College of Design & Media'
                  ? '1-Year intensive Postgraduate Professional Programme (PGPP) awarded by ICAT College of Design & Media.'
                  : `Recognised degree programme offered at ICAT ${selectedRecord.campus} and awarded by ${selectedRecord.awardingUniversity}.`}
              </p>
            </div>

            <div className="icat-jx-who-box">
              <h4>Who can apply?</h4>
              <p>
                Students who have completed{' '}
                {activeLevel === 'bachelor'
                  ? '10+2 or an equivalent qualification'
                  : 'an undergraduate degree or equivalent'}
                , subject to current admission criteria. No prior portfolio is mandatory.
              </p>
            </div>

            <div className="icat-jx-campus-card">
              <div className="icat-jx-campus-thumb">
                <SmartPhoto
                  localSrc={primaryCampus.localImg}
                  fallbackSrc={detail.localImg}
                  alt={`ICAT ${primaryCampus.label} Campus`}
                />
              </div>
              <div className="icat-jx-campus-info">
                <span>ICAT {primaryCampus.label} Campus</span>
                <p>{primaryCampus.address}</p>
                <a href={`tel:${primaryCampus.phone.replace(/\s+/g, '')}`}>
                  <Phone size={13} aria-hidden="true" />
                  <span>{primaryCampus.phone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: 4-Step Admissions Timeline + Direct Actions */}
          <div className="icat-jx-steps-panel">
            <h3>What happens next?</h3>
            <ol className="icat-jx-timeline icat-jx-slide-group">
              {NEXT_STEPS.map((st) => (
                <li key={st.num} className="icat-jx-slide-item">
                  <span className="icat-jx-tl-num">{st.num}</span>
                  <div>
                    <b>{st.title}</b>
                    <p>{st.copy}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="icat-jx-adm-links">
              <button
                type="button"
                className="icat-jx-adm-primary-btn"
                onClick={onEnquireNow}
              >
                <span>Submit an enquiry</span>
                <WingedArrow className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                className="icat-jx-adm-link-btn"
                onClick={onDownloadBrochure}
              >
                <span>Download brochure</span>
                <WingedArrow className="w-4 h-4 shrink-0" />
              </button>

              <a href="#admissions" className="icat-jx-adm-link-btn">
                <span>Explore ICAT admissions</span>
                <WingedArrow className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
