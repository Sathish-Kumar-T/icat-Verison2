import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './AdmissionsCTA.css';

interface AdmissionsCTAProps {
  onOpenApply: () => void;
}

export const AdmissionsCTA: React.FC<AdmissionsCTAProps> = ({ onOpenApply }) => {
  return (
    <section id="admissions-cta" className="admissions-cta-bg relative overflow-hidden py-20 sm:py-28 text-center">
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[28rem] h-[28rem] rounded-full bg-icat-accent/35 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 w-[28rem] h-[28rem] rounded-full bg-icat-violet/40 blur-[130px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 homyz-banner-reveal">
        <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 mb-6">
          Admissions 2027–28
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.06] mb-5">
          Your Creative Career Starts Here.
        </h2>
        <p className="text-base sm:text-lg text-white/80 max-w-xl mx-auto mb-10">
          Applications open for 2027–28 across Chennai, Bengaluru &amp; Hyderabad.
        </p>

        <button
          type="button"
          onClick={onOpenApply}
          className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full bg-icat-red hover:bg-[#d11928] text-white font-semibold text-base shadow-2xl shadow-icat-red/35 transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          <span>Apply Now</span>
          <ArrowUpRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
