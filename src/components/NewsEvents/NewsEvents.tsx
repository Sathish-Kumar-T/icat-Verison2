import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  MapPin,
  Minus,
  Plus,
  Ticket,
  X,
} from 'lucide-react';
import './NewsEvents.css';

export type CampusFilter = 'All' | 'Chennai' | 'Bengaluru' | 'Hyderabad';

export interface EventPassItem {
  id: string;
  month: string;
  day: string;
  type: 'Open House' | 'Workshop' | 'Festival';
  title: string;
  campus: Exclude<CampusFilter, 'All'>;
  time: string;
  status: string;
  accent: 'blue' | 'violet' | 'red';
}

export interface NewsArticleItem {
  id: string;
  date: string;
  category: string;
  title: string;
  campus: Exclude<CampusFilter, 'All'> | 'All Campuses';
  summary: string;
  highlights: string[];
  localImg: string;
  fallbackImg: string;
  ctaLabel: string;
  ctaHref: string;
}

interface NewsEventsProps {
  /** Optional external handler (e.g., to open your global ApplyModal) */
  onRegisterEvent?: (eventTitle: string) => void;
}

const CAMPUS_FILTERS: CampusFilter[] = ['All', 'Chennai', 'Bengaluru', 'Hyderabad'];

const UPCOMING_PASSES: EventPassItem[] = [
  {
    id: 'ev-1',
    month: 'DEC',
    day: '18',
    type: 'Open House',
    title: 'ICAT Open House & Live Portfolio Review',
    campus: 'Chennai',
    time: '10:00 AM – 4:00 PM',
    status: 'Seats Filling Fast',
    accent: 'blue',
  },
  {
    id: 'ev-2',
    month: 'JAN',
    day: '10',
    type: 'Workshop',
    title: 'Unreal Engine 5 & Game Art 48-Hr Jam',
    campus: 'Bengaluru',
    time: '9:30 AM Onwards',
    status: 'Free Entry',
    accent: 'violet',
  },
  {
    id: 'ev-3',
    month: 'FEB',
    day: '06',
    type: 'Festival',
    title: 'Miraki 2027 — Annual Creative & Media Fest',
    campus: 'Hyderabad',
    time: '11:00 AM – 7:00 PM',
    status: 'Early Pass Open',
    accent: 'red',
  },
];

const NEWS_ITEMS: NewsArticleItem[] = [
  {
    id: 'news-1',
    date: 'NOV 24, 2026',
    category: 'Industry Visit',
    title: 'Global VFX Supervisors Lead Live Compositing Masterclass on Campus',
    campus: 'Chennai',
    summary:
      'Senior compositing and FX leads from DNEG and Phantom FX broke down feature-film shots inside ICAT’s grading theatre, reviewing final-year showreels one-on-one.',
    highlights: ['Nuke & Houdini Breakdown', 'Live Reel Critiques', '140+ Students Attended'],
    localImg: '/assets/news/news-01.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=900&q=85',
    ctaLabel: 'Explore VFX & Animation',
    ctaHref: '#programmes',
  },
  {
    id: 'news-2',
    date: 'NOV 12, 2026',
    category: 'Student Award',
    title: 'B.Sc. Game Art & Programming Cohort Wins Best Indie Prototype at IndiaGDC',
    campus: 'Bengaluru',
    summary:
      'A four-student interdisciplinary team built and shipped a stylized co-op action prototype in Unreal Engine 5, earning jury honours among 90+ collegiate entries nationwide.',
    highlights: ['Unreal Engine 5', 'National Jury Winner', 'Playable Showcase'],
    localImg: '/assets/news/news-02.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85',
    ctaLabel: 'View Student Works',
    ctaHref: '#works',
  },
  {
    id: 'news-3',
    date: 'OCT 29, 2026',
    category: 'Campus Drive',
    title: '2026–27 Placement Season Opens with 35+ Design, Gaming & Tech Studios',
    campus: 'All Campuses',
    summary:
      'Early campus recruitment drives welcomed hiring panels from Electronic Arts, Zoho, Tata Elxsi, and Accenture across UI/UX Design, 3D Animation, and Game Development.',
    highlights: ['35+ Hiring Panels', '10 LPA Top Offer', 'All 3 Campuses'],
    localImg: '/assets/news/news-03.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85',
    ctaLabel: 'See Placement Stories',
    ctaHref: '#alumni-stories',
  },
  {
    id: 'news-4',
    date: 'OCT 14, 2026',
    category: 'Exhibition',
    title: 'Spatial & Fashion Design Studios Host Sustainable Materials Biennale',
    campus: 'Hyderabad',
    summary:
      'Interior Design, Fashion, and Photography students transformed the atrium into an interactive pavilion showcasing low-impact textiles, scale architecture, and editorial lookbooks.',
    highlights: ['Scale Models', 'Editorial Photography', 'Open to Industry'],
    localImg: '/assets/news/news-04.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85',
    ctaLabel: 'Tour Campus Life',
    ctaHref: '#campuses',
  },
];

function NewsImage({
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

export function NewsEvents({ onRegisterEvent }: NewsEventsProps) {
  const [campusFilter, setCampusFilter] = useState<CampusFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>(NEWS_ITEMS[0].id);

  // Built-in lightweight RSVP modal state (used if onRegisterEvent prop is not passed)
  const [rsvpEvent, setRsvpEvent] = useState<EventPassItem | null>(null);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpEmail, setRsvpEmail] = useState('');
  const [rsvpPhone, setRsvpPhone] = useState('');
  const [rsvpError, setRsvpError] = useState('');
  const [rsvpDone, setRsvpDone] = useState(false);

  const filteredPasses =
    campusFilter === 'All'
      ? UPCOMING_PASSES
      : UPCOMING_PASSES.filter((ev) => ev.campus === campusFilter);

  const filteredNews =
    campusFilter === 'All'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter(
          (item) => item.campus === campusFilter || item.campus === 'All Campuses'
        );

  useEffect(() => {
    if (!rsvpEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setRsvpEvent(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [rsvpEvent]);

  const handlePassClick = (pass: EventPassItem) => {
    if (onRegisterEvent) {
      onRegisterEvent(pass.title);
      return;
    }
    setRsvpEvent(pass);
    setRsvpDone(false);
    setRsvpError('');
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim() || !rsvpEmail.trim() || !rsvpPhone.trim()) {
      setRsvpError('Please enter your name, email, and phone number.');
      return;
    }
    setRsvpError('');
    setRsvpDone(true);
    setRsvpName('');
    setRsvpEmail('');
    setRsvpPhone('');
  };

  return (
    <section
      id="news"
      className="icat-ne-section"
      aria-labelledby="icat-ne-heading"
    >
      <div className="icat-ne-container">
        {/* Section Header + Campus Filter Switcher */}
        <div className="icat-ne-header reveal-up">
          <div>
            <span className="icat-ne-eyebrow">
              <span className="icat-ne-eyebrow-dot" aria-hidden="true" />
              <span>News &amp; Events</span>
            </span>
            <h2 id="icat-ne-heading" className="icat-ne-title">
              Campus Pulse &amp; Upcoming Passes.
            </h2>
          </div>

          <div
            className="icat-ne-filters"
            role="tablist"
            aria-label="Filter News and Events by Campus"
          >
            {CAMPUS_FILTERS.map((campus) => {
              const active = campusFilter === campus;
              return (
                <button
                  key={campus}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCampusFilter(campus)}
                  className={`icat-ne-filter-btn${active ? ' active' : ''}`}
                >
                  {campus}
                </button>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            PART 1: TACTILE "EVENT PASS" TICKETS
        ============================================================ */}
        <div className="icat-ne-subbar">
          <span className="icat-ne-sublabel">
            <Ticket size={14} aria-hidden="true" />
            <span>Upcoming Event Passes</span>
          </span>
          <span className="icat-ne-subhint">Tap any pass to reserve your spot</span>
        </div>

        <div className="icat-ne-tickets-grid">
          {filteredPasses.map((pass) => (
            <article
              key={pass.id}
              className={`icat-ne-ticket icat-ne-ticket--${pass.accent}`}
            >
              {/* Left Perforated Date Stub */}
              <div className="icat-ne-ticket-stub">
                <span className="icat-ne-ticket-month">{pass.month}</span>
                <span className="icat-ne-ticket-day">{pass.day}</span>
                <span className="icat-ne-ticket-type">{pass.type}</span>
              </div>

              {/* Right Ticket Body */}
              <div className="icat-ne-ticket-body">
                <div className="icat-ne-ticket-top">
                  <span className="icat-ne-ticket-campus">
                    <MapPin size={12} aria-hidden="true" />
                    <span>{pass.campus}</span>
                  </span>
                  <span className="icat-ne-ticket-status">{pass.status}</span>
                </div>

                <h3 className="icat-ne-ticket-title">{pass.title}</h3>

                <div className="icat-ne-ticket-bottom">
                  <span className="icat-ne-ticket-time">
                    <Clock size={12} aria-hidden="true" />
                    <span>{pass.time}</span>
                  </span>

                  <button
                    type="button"
                    className="icat-ne-ticket-cta"
                    onClick={() => handlePassClick(pass)}
                  >
                    <span>Reserve</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ============================================================
            PART 2: EXPANDABLE "EDITORIAL ACCORDION" NEWSROOM
        ============================================================ */}
        <div className="icat-ne-newsroom">
          <div className="icat-ne-subbar icat-ne-subbar--news">
            <span className="icat-ne-sublabel">
              <Calendar size={14} aria-hidden="true" />
              <span>Latest Campus News &amp; Press</span>
            </span>
            <span className="icat-ne-subhint">Click any headline to read recap</span>
          </div>

          <div className="icat-ne-accordion" role="region" aria-label="Latest ICAT News">
            {filteredNews.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <article
                  key={item.id}
                  className={`icat-ne-acc-item${isOpen ? ' is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="icat-ne-acc-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                  >
                    <span className="icat-ne-acc-date">{item.date}</span>
                    <span className="icat-ne-acc-cat">{item.category}</span>
                    <span className="icat-ne-acc-headline">{item.title}</span>
                    <span className="icat-ne-acc-campus">{item.campus}</span>
                    <span className="icat-ne-acc-icon" aria-hidden="true">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>

                  {/* Smooth CSS Grid Expand Drawer */}
                  <div className="icat-ne-acc-panel">
                    <div className="icat-ne-acc-panel-inner">
                      <div className="icat-ne-acc-content">
                        <div className="icat-ne-acc-media">
                          <NewsImage
                            localSrc={item.localImg}
                            fallbackSrc={item.fallbackImg}
                            alt={item.title}
                          />
                        </div>

                        <div className="icat-ne-acc-details">
                          <p className="icat-ne-acc-summary">{item.summary}</p>
                          <div className="icat-ne-acc-tags">
                            {item.highlights.map((tag) => (
                              <span key={tag} className="icat-ne-acc-tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <a href={item.ctaHref} className="icat-ne-acc-link">
                            <span>{item.ctaLabel}</span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Built-In Quick RSVP Modal */}
      {rsvpEvent && (
        <div
          className="icat-ne-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="icat-ne-modal-title"
        >
          <div
            className="icat-ne-modal-backdrop"
            onClick={() => setRsvpEvent(null)}
          />
          <div className="icat-ne-modal-card">
            <div className="icat-ne-modal-head">
              <div>
                <span className="icat-ne-modal-kicker">
                  {rsvpEvent.month} {rsvpEvent.day} &bull; ICAT {rsvpEvent.campus}
                </span>
                <h3 id="icat-ne-modal-title" className="icat-ne-modal-title">
                  {rsvpEvent.title}
                </h3>
              </div>
              <button
                type="button"
                className="icat-ne-modal-close"
                onClick={() => setRsvpEvent(null)}
                aria-label="Close RSVP modal"
              >
                <X size={16} />
              </button>
            </div>

            <div className="icat-ne-modal-body">
              {!rsvpDone ? (
                <form onSubmit={handleRsvpSubmit} className="icat-ne-form" noValidate>
                  <label className="icat-ne-field">
                    <span>Full Name</span>
                    <input
                      type="text"
                      value={rsvpName}
                      onChange={(e) => setRsvpName(e.target.value)}
                      placeholder="Your full name"
                      required
                    />
                  </label>
                  <label className="icat-ne-field">
                    <span>Email Address</span>
                    <input
                      type="email"
                      value={rsvpEmail}
                      onChange={(e) => setRsvpEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                    />
                  </label>
                  <label className="icat-ne-field">
                    <span>Phone Number</span>
                    <input
                      type="tel"
                      value={rsvpPhone}
                      onChange={(e) => setRsvpPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      required
                    />
                  </label>

                  {rsvpError && <p className="icat-ne-form-err">{rsvpError}</p>}

                  <button type="submit" className="icat-ne-form-submit">
                    Confirm Free Pass
                  </button>
                </form>
              ) : (
                <div className="icat-ne-success">
                  <div className="icat-ne-success-icon">
                    <Check size={22} />
                  </div>
                  <h4>Pass Reserved!</h4>
                  <p>
                    We&apos;ve registered your seat for <strong>{rsvpEvent.title}</strong> at ICAT{' '}
                    {rsvpEvent.campus}. Check your inbox for entry details.
                  </p>
                  <button
                    type="button"
                    className="icat-ne-success-btn"
                    onClick={() => setRsvpEvent(null)}
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default NewsEvents;
