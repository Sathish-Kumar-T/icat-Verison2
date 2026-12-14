import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './AdmissionsCTA.css';

interface AdmissionsCTAProps {
  onOpenApply: () => void;
}

export const AdmissionsCTA: React.FC<AdmissionsCTAProps> = ({ onOpenApply }) => {
  return (
    <section id="admissions-cta" className="admissions-cta-bg relative overflow-hidden py-20 sm:py-28 text-center">
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 homyz-banner-reveal">
        <span className="icat-eyebrow inline-block px-4 py-1.5 rounded-full bg-white/12 border border-white/20 text-white mb-6">
          Admissions 2027–28
        </span>
        <h2 className="icat-sec-heading text-white mb-5">
          Your Creative Career Starts Here.
        </h2>
        <p className="icat-sec-sub text-white/85 max-w-xl mx-auto mb-10">
          Applications open for 2027–28 across Chennai, Bengaluru &amp; Hyderabad.
        </p>

        <button
          type="button"
          onClick={onOpenApply}
          className="icat-btn icat-btn--light icat-btn--lg"
        >
          <span className="icat-btn-track">
            <span className="icat-btn-label icat-btn-label--main">
              <span>Apply Now</span>
              <ArrowUpRight className="icat-btn-arrow" aria-hidden="true" />
            </span>
            <span className="icat-btn-label icat-btn-label--clone" aria-hidden="true">
              <span>Apply Now</span>
              <ArrowUpRight className="icat-btn-arrow" />
            </span>
          </span>
        </button>
      </div>
    </section>
  );
};
