import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { WingedArrow } from '../../Icons/WingedArrow';
import {
  CampusId,
  CampusQualificationRecord,
  PROGRAM_CAMPUSES,
  ProgrammeDetail,
  ProgrammeOffering,
  QualificationId,
} from '../../../data/programDetails';
import { DisciplineJourneyConfig } from '../../../data/programmeJourneyData';
import './ProgrammeClosingFAQ.css';

interface ProgrammeClosingFAQProps {
  detail: ProgrammeDetail;
  journey: DisciplineJourneyConfig;
  activeLevel: QualificationId;
  offering: ProgrammeOffering;
  selectedRecord: CampusQualificationRecord;
  onOpenApply?: () => void;
  onDownloadBrochure: () => void;
}

export const ProgrammeClosingFAQ: React.FC<ProgrammeClosingFAQProps> = ({
  detail,
  journey,
  activeLevel,
  offering,
  selectedRecord,
  onOpenApply,
  onDownloadBrochure,
}) => {
  const validCampuses =
    selectedRecord.campusIds.length > 0 ? selectedRecord.campusIds : offering.campuses;
  const [selectedCampus, setSelectedCampus] = useState<CampusId>(validCampuses[0] || 'chennai');
  const [status, setStatus] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [hideStickyCta, setHideStickyCta] = useState(false);

  const ctaSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setSelectedCampus(validCampuses[0] || 'chennai');
    setStatus('');
  }, [selectedRecord.programmeName, selectedRecord.campus]);

  useEffect(() => {
    const el = ctaSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setHideStickyCta(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const eligibilityLabel =
    activeLevel === 'bachelor'
      ? '+2 or equivalent'
      : 'Undergraduate degree or equivalent';

  // Exact 6 required FAQ questions tailored dynamically to the active programme
  const faqItems: [string, string][] = [
    [
      `What is the eligibility for ${selectedRecord.programmeName}?`,
      `Applicants need ${eligibilityLabel}, subject to current admission criteria. No prior ${journey.disciplineNoun} portfolio is mandatory—the curriculum builds creative and technical foundations from semester one.`,
    ],
    [
      'What is the duration of the programme?',
      `${selectedRecord.programmeName} at ICAT ${selectedRecord.campus} is a ${selectedRecord.duration} full-time programme structured across ${
        selectedRecord.duration.startsWith('1') ? 'two intensive semesters' : 'two semesters per academic year'
      }.`,
    ],
    [
      'Which university awards the degree?',
      selectedRecord.awardingUniversity === 'ICAT College of Design & Media'
        ? `${selectedRecord.programmeName} is an industry-focused 1-year Postgraduate Professional Programme awarded by ICAT College of Design & Media.`
        : `${selectedRecord.programmeName} at ICAT ${selectedRecord.campus} is awarded by ${selectedRecord.awardingUniversity}.`,
    ],
    [
      'What software will students learn?',
      `Students gain daily hands-on production practice on ${detail.tools.join(', ')} alongside studio critique workflows and portfolio reviews.`,
    ],
    [
      'What career opportunities are available?',
      `Graduates pursue roles such as ${detail.careers.slice(0, 6).join(', ')} across animation, gaming, VFX, film, and digital design studios.`,
    ],
    [
      'How can I apply?',
      `Submit an online enquiry on this page or click Apply Now to connect with ICAT ${selectedRecord.campus}'s admissions team, review your eligibility, and complete your admission process.`,
    ],
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const campusLabel =
      validCampuses.length === 1
        ? PROGRAM_CAMPUSES[validCampuses[0]].label
        : PROGRAM_CAMPUSES[selectedCampus]?.label || selectedRecord.campus;
    setStatus(
      `Thank you! Your enquiry for ${selectedRecord.programmeName} (${campusLabel}) is confirmed. Our admissions team will reach out shortly.`
    );
    e.currentTarget.reset();
  };

  const scrollToEnquiry = () => {
    const el = document.getElementById('apply-enquire');
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <>
      {/* Beat 08: Emotional Closing Conversion Band (Aspira Royal-Blue + White Enquiry Card) */}
      <section ref={ctaSectionRef} className="icat-jx-closing" id="apply-enquire">
        <div className="icat-jx-container">
          <div className="icat-jx-closing-grid icat-jx-banner-scale">
            <div className="icat-jx-closing-copy">
              <span className="icat-jx-closing-eyebrow">Start Creating Your Future</span>
              <h2>The next great story could be yours.</h2>
              <p className="icat-jx-closing-lead">
                Start your creative journey with ICAT&apos;s {selectedRecord.programmeName}{' '}
                programme.
              </p>
              <p className="icat-jx-closing-sub">
                Ready to bring your imagination to life? Take the next step towards a career in{' '}
                {journey.disciplineNoun}.
              </p>

              <div className="icat-jx-closing-actions">
                <button
                  type="button"
                  className="icat-jx-btn-primary"
                  onClick={onOpenApply}
                >
                  <span>Apply / Enquire Now</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  className="icat-jx-btn-secondary"
                  onClick={onDownloadBrochure}
                >
                  <span>Download Programme Brochure</span>
                  <WingedArrow className="w-[18px] h-[18px] shrink-0" />
                </button>
              </div>
            </div>

            {/* Crisp White Enquiry Card */}
            <div className="icat-jx-enquiry-card">
              <h3>Enquire for {selectedRecord.programmeName}</h3>
              <p>Connect with ICAT {selectedRecord.campus} admissions for syllabus &amp; guidance.</p>

              <form className="icat-jx-enquiry-form" onSubmit={handleSubmit}>
                <label>
                  Full Name
                  <input name="name" required autoComplete="name" placeholder="Your full name" />
                </label>
                <label>
                  Mobile Number
                  <input
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                  />
                </label>
                <label className="is-full">
                  Email Address
                  <input
                    name="email"
                    type="email"
                    inputMode="email"
                    required
                    autoComplete="email"
                    placeholder="you@email.com"
                  />
                </label>
                <label>
                  Programme
                  <input name="programme" readOnly value={selectedRecord.programmeName} />
                </label>
                <label>
                  Campus
                  {validCampuses.length <= 1 ? (
                    <input name="campus" readOnly value={selectedRecord.campus} />
                  ) : (
                    <select
                      name="campus"
                      value={selectedCampus}
                      onChange={(e) => setSelectedCampus(e.target.value as CampusId)}
                    >
                      {validCampuses.map((c) => (
                        <option key={c} value={c}>
                          ICAT {PROGRAM_CAMPUSES[c].label}
                        </option>
                      ))}
                    </select>
                  )}
                </label>

                <button type="submit" className="icat-jx-enquiry-submit">
                  <span>Apply / Enquire Now</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>

                {status && (
                  <p className="icat-jx-enquiry-status" role="status" aria-live="polite">
                    {status}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Compact 6-Question FAQ Accordion */}
      <section className="icat-jx-faq" id="faqs">
        <div className="icat-jx-container">
          <div className="icat-jx-faq-grid">
            <div className="icat-jx-faq-intro">
              <span className="icat-jx-eyebrow">Questions &amp; Answers</span>
              <h2>Frequently Asked Questions</h2>
              <p>
                Quick answers on eligibility, duration, university award, software, and how to
                apply for {selectedRecord.programmeName}.
              </p>
            </div>

            <div className="icat-jx-faq-list icat-jx-slide-group">
              {faqItems.map(([q, a], idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={q} className={`icat-jx-faq-item icat-jx-slide-item${isOpen ? ' open' : ''}`}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    >
                      <span>{q}</span>
                      <span className="icat-jx-faq-plus" aria-hidden="true">
                        <Plus
                          size={16}
                          style={{
                            transform: isOpen ? 'rotate(45deg)' : 'none',
                            transition: 'transform 0.2s ease',
                          }}
                        />
                      </span>
                    </button>
                    {isOpen && <div className="icat-jx-faq-ans">{a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Compact Sticky Mobile Bottom Enquiry CTA */}
      <div
        className={`icat-jx-mobile-bar${hideStickyCta ? ' is-hidden' : ''}`}
        aria-label="Quick programme enquiry"
      >
        <button type="button" className="icat-jx-mb-enquire" onClick={scrollToEnquiry}>
          Enquire Now
        </button>
        <button type="button" className="icat-jx-mb-apply" onClick={onOpenApply}>
          <span>Apply Now</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </>
  );
};
