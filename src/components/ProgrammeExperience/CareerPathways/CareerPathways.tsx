import React, { useState } from 'react';
import { ArrowUpRight, Briefcase, Film, Quote } from 'lucide-react';
import { ALUMNI_STORIES } from '../../../data/siteData';
import { ProgrammeDetail } from '../../../data/programDetails';
import {
  ALUMNI_PRODUCTION_CREDITS,
  DisciplineJourneyConfig,
  VERIFIED_RECRUITER_STRIP,
} from '../../../data/programmeJourneyData';
import { RecruiterLogoBadge, SmartPhoto } from '../SmartMedia';
import './CareerPathways.css';

interface CareerPathwaysProps {
  detail: ProgrammeDetail;
  journey: DisciplineJourneyConfig;
}

export const CareerPathways: React.FC<CareerPathwaysProps> = ({
  detail,
  journey,
}) => {
  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0);
  const roles = journey.careerRoles;
  const activeRole = roles[selectedRoleIdx] || roles[0];

  const featuredAlumni = ALUMNI_STORIES.slice(0, 4);

  return (
    <section className="icat-jx-careers" id="careers">
      <div className="icat-jx-container">
        <div className="icat-jx-sec-head">
          <span className="icat-jx-eyebrow">Where Can {detail.title} Take You?</span>
          <h2>Your creativity can take you places.</h2>
          <p>
            Select a career pathway to explore what graduates create in professional studios and
            design teams.
          </p>
        </div>

        {/* Clickable Career Role Cards */}
        <div className="icat-jx-roles-grid icat-jx-tilt-group" role="tablist" aria-label="Career pathways">
          {roles.map((role, idx) => {
            const isSelected = idx === selectedRoleIdx;
            return (
              <button
                key={role.title}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`icat-jx-role-card icat-jx-tilt-item${isSelected ? ' is-active' : ''}`}
                onClick={() => setSelectedRoleIdx(idx)}
              >
                <div className="icat-jx-role-top">
                  <span className="icat-jx-role-tag">{role.focusTag}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </div>
                <h3>{role.title}</h3>
                <p>{role.summary}</p>
              </button>
            );
          })}
        </div>

        {activeRole && (
          <div className="icat-jx-role-spotlight">
            <Briefcase size={16} aria-hidden="true" />
            <span>
              Focus Role: <b>{activeRole.title}</b> — {activeRole.summary}
            </span>
          </div>
        )}

        {/* Lumna-Inspired Sleek Bento Proof + Alumni Stories */}
        <div className="icat-jx-alumni-block">
          <div className="icat-jx-alumni-head">
            <span className="icat-jx-eyebrow">Meet The People Who Started Here</span>
            <h3>Verified ICAT alumni across design, games &amp; media</h3>
          </div>

          <div className="icat-jx-lumna-bento icat-jx-tilt-group">
            {/* Metric Card 1 (Lumna-style bold display card in ICAT Ice-Blue) */}
            <div className="icat-jx-lumna-stat is-ice">
              <span className="icat-jx-lumna-pill">&bull; Studio Heritage</span>
              <strong>22+</strong>
              <p>Years preparing creative professionals across Chennai, Bengaluru &amp; Hyderabad.</p>
            </div>

            {/* Alumni Story Cards */}
            {featuredAlumni.map((alumni) => (
              <article key={alumni.name} className="icat-jx-alumni-card icat-jx-tilt-item">
                <div className="icat-jx-alumni-top">
                  <div className="icat-jx-alumni-avatar">
                    <SmartPhoto localSrc={alumni.localImg} alt={alumni.name} />
                  </div>
                  <div>
                    <h4>{alumni.name}</h4>
                    <span>
                      {alumni.designation} &bull; {alumni.company}
                    </span>
                  </div>
                </div>
                <p className="icat-jx-alumni-quote">
                  <Quote size={13} aria-hidden="true" />
                  <span>
                    Graduated from ICAT and stepped into a full-time {alumni.designation} role at{' '}
                    {alumni.company}.
                  </span>
                </p>
              </article>
            ))}

            {/* Metric Card 2 (Lumna-style bold display card in ICAT Royal Blue) */}
            <div className="icat-jx-lumna-stat is-royal">
              <span className="icat-jx-lumna-pill">&bull; Industry Network</span>
              <strong>800+</strong>
              <p>Recruiting studios and creative partners connected through ICAT’s placement cell.</p>
            </div>
          </div>

          {/* Verified Production Credits Strip */}
          <div className="icat-jx-credits-strip">
            <span className="icat-jx-credits-lbl">
              <Film size={14} aria-hidden="true" />
              <span>Selected Alumni Production Credits:</span>
            </span>
            <div className="icat-jx-credits-tags">
              {ALUMNI_PRODUCTION_CREDITS.map((credit) => (
                <span key={credit}>{credit}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Restrained Horizontal Industry Connections Strip */}
        <div className="icat-jx-recruiters-strip">
          <div className="icat-jx-recruiters-copy">
            <span>Industry Connections</span>
            <p>
              Selected recruiters and industry partners across ICAT’s central placement network
              (hiring varies by campus, portfolio and role).
            </p>
          </div>
          <div className="icat-jx-recruiters-row">
            {VERIFIED_RECRUITER_STRIP.map((rec) => (
              <RecruiterLogoBadge
                key={rec.slug}
                name={rec.name}
                slug={rec.slug}
                className="icat-jx-recruiter-tile"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
