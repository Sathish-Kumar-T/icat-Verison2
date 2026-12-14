import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './AdmissionsCTA.css';

interface AdmissionsCTAProps {
  onOpenApply: () => void;
}

export const AdmissionsCTA: React.FC<AdmissionsCTAProps> = ({ onOpenApply }) => {
  return (
    <section
      id="admissions-cta"
      className="icat-footer-cta-band relative overflow-hidden"
      aria-labelledby="icat-admissions-cta-heading"
    >
      <div className="icat-fcta-glow icat-fcta-glow--left" aria-hidden="true" />
      <div className="icat-fcta-glow icat-fcta-glow--right" aria-hidden="true" />

      <div className="icat-fcta-container homyz-banner-reveal">
        {/* Left Visual Stage: Concentric Orbital Arcs + Ellipse 3397.png + Icat-3d-logo.png */}
        <div className="icat-fcta-visual-stage" aria-hidden="true">
          <div className="icat-fcta-orbit-ring icat-fcta-orbit-ring--outer" />
          <div className="icat-fcta-orbit-ring icat-fcta-orbit-ring--inner" />

          <img
            src="/assets/footer/ellipse-3397.png"
            alt=""
            className="icat-fcta-arch-img"
            loading="lazy"
            decoding="async"
          />

          <img
            src="/assets/footer/icat-3d-logo.png"
            alt=""
            className="icat-fcta-3d-logo"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Right Editorial Copy & Apply Now 2027 CTA */}
        <div className="icat-fcta-copy">
          <p className="icat-fcta-kicker">Creative Career Starts Here.</p>

          <h2 id="icat-admissions-cta-heading" className="icat-fcta-title">
            <span className="icat-fcta-grad-warm">Admissions</span>{' '}
            <span className="icat-fcta-grad-cool">2027–28</span>
          </h2>

          <p className="icat-fcta-sub">
            Applications open for 2027–28 across Chennai,
            <br className="hidden sm:inline" /> Bengaluru &amp; Hyderabad.
          </p>

          <div className="icat-fcta-actions">
            <button
              type="button"
              onClick={onOpenApply}
              className="icat-btn icat-btn--lg"
            >
              <span className="icat-btn-track">
                <span className="icat-btn-label icat-btn-label--main">
                  <span>Apply Now 2027</span>
                  <ArrowUpRight className="icat-btn-arrow" aria-hidden="true" />
                </span>
                <span className="icat-btn-label icat-btn-label--clone" aria-hidden="true">
                  <span>Apply Now 2027</span>
                  <ArrowUpRight className="icat-btn-arrow" />
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
