import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowRight, ChevronDown, MapPin, Phone } from 'lucide-react';
import { CAMPUSES, QUALIFICATIONS, getProgrammesByLevel } from '../data/programmes';
import './Navbar.css';

type MenuId =
  | 'program'
  | 'admission'
  | 'placements'
  | 'campus'
  | 'student-work'
  | 'events'
  | 'contact';

interface NavLinkItem {
  label: string;
  to: string;
  desc?: string;
}

interface NavGroup {
  heading: string;
  items: NavLinkItem[];
}

const NAV_ITEMS: { id: MenuId; label: string }[] = [
  { id: 'program', label: 'Program' },
  { id: 'admission', label: 'Admission' },
  { id: 'placements', label: 'Placements' },
  { id: 'campus', label: 'Campus Life' },
  { id: 'student-work', label: 'Student work' },
  { id: 'events', label: 'Events' },
  { id: 'contact', label: 'Contact Us' },
];

const ADMISSION_ITEMS: NavLinkItem[] = [
  {
    label: 'Eligibility',
    to: '/#admissions',
    desc: 'Academic criteria for Bachelor’s, PG, and Master’s tracks.',
  },
  {
    label: 'Admission Procedure',
    to: '/#admissions',
    desc: 'Step-by-step counseling, portfolio review, and enrollment.',
  },
  {
    label: 'Apply Online',
    to: '/#apply',
    desc: 'Submit your 2026–27 application in under five minutes.',
  },
];

const GROUPED_MENUS: Record<
  'placements' | 'student-work' | 'events',
  {
    title: string;
    subtitle: string;
    groups: NavGroup[];
    spotlight: {
      kicker: string;
      title: string;
      desc: string;
      ctaLabel: string;
      ctaTo: string;
    };
  }
> = {
  placements: {
    title: 'Placements & Career Outcomes',
    subtitle: 'Dedicated recruitment support across global studios and tech leaders.',
    groups: [
      {
        heading: 'Recruiters & Outcomes',
        items: [
          { label: 'Top Recruiters', to: '/#alumni' },
          { label: 'Frequent Recruiters', to: '/#alumni' },
          { label: 'Top Placements', to: '/#alumni' },
          { label: 'Placement Report', to: '/#alumni' },
        ],
      },
      {
        heading: 'Student Readiness',
        items: [
          { label: 'Placement Process', to: '/#alumni' },
          { label: 'Pre-Placement Support', to: '/#alumni' },
          { label: 'Recruiters Feedback', to: '/#alumni' },
        ],
      },
    ],
    spotlight: {
      kicker: 'Career Launchpad',
      title: 'Your Career Story Starts Here',
      desc: 'From portfolio reviews to campus drives with DNEG, EA, Zoho, and Tata Elxsi.',
      ctaLabel: 'Explore placements',
      ctaTo: '/#alumni',
    },
  },
  'student-work': {
    title: 'Student Portfolio Showcase',
    subtitle: 'Browse original films, games, interfaces, and spatial designs.',
    groups: [
      {
        heading: 'Visual & Media Arts',
        items: [
          { label: 'Animation', to: '/#works' },
          { label: 'Visual Effects', to: '/#works' },
          { label: 'Graphic Design', to: '/#works' },
          { label: 'Media Technology', to: '/#works' },
        ],
      },
      {
        heading: 'Interactive & Spatial',
        items: [
          { label: 'UI/UX Design', to: '/#works' },
          { label: 'Game Programming', to: '/#works' },
          { label: 'Interior Design', to: '/#works' },
        ],
      },
    ],
    spotlight: {
      kicker: 'ICAT Studios',
      title: 'Made by Minds Like Yours',
      desc: 'Every discipline culminates in industry-vetted capstone portfolios and showreels.',
      ctaLabel: 'View all student work',
      ctaTo: '/#works',
    },
  },
  events: {
    title: 'Campus Events & Stories',
    subtitle: 'Festivals, graduate exhibitions, and year-round creative culture.',
    groups: [
      {
        heading: 'Flagship & Milestones',
        items: [
          { label: 'Miraki Cultural Fest', to: '/#news' },
          { label: 'Graduate Showcase', to: '/#news' },
          { label: 'Convocation Ceremony', to: '/#news' },
          { label: 'Fresher’s Day Celebration', to: '/#news' },
        ],
      },
      {
        heading: 'Campus & Community',
        items: [
          { label: 'News & Events', to: '/#news' },
          { label: 'Student Diary', to: '/#news' },
          { label: 'Social Responsibility', to: '/#news' },
          { label: 'Celebration', to: '/#news' },
        ],
      },
    ],
    spotlight: {
      kicker: 'Life Beyond Studios',
      title: 'Own the Stage',
      desc: 'Collaborate across disciplines at annual fests, showcases, and live critiques.',
      ctaLabel: 'See upcoming events',
      ctaTo: '/#news',
    },
  },
};

function NavLogo() {
  return (
    <Link className="icat-nav-logo" to="/" aria-label="ICAT home">
      <img
        className="icat-main-logo"
        src="/assets/icat-logo.svg"
        alt="ICAT College of Design and Media"
      />
      <span className="icat-nav-logo-sep" aria-hidden="true" />
      <img
        className="icat-years-logo"
        src="/assets/icat-22-years-logo.svg"
        alt="22 years of excellence"
      />
    </Link>
  );
}

function ProgrammeDropdown() {
  return (
    <div className="icat-dropdown-inner">
      <div>
        <div className="icat-dd-section-header">
          <h2 className="icat-dd-section-title">Academic Programs</h2>
          <p className="icat-dd-section-sub">Choose your degree level to view specializations</p>
        </div>
        <div className="icat-programme-columns">
          {QUALIFICATIONS.map((qual) => {
            const programs = getProgrammesByLevel(qual.id);
            const heading =
              qual.id === 'bachelor'
                ? 'Bachelor’s Degree'
                : qual.id === 'pg'
                  ? 'PG Program'
                  : 'Master’s Degree';

            return (
              <div className="icat-dropdown-column" key={qual.id}>
                <p className="icat-dd-eyebrow">
                  {heading}
                  <span className="icat-dd-count">{programs.length}</span>
                </p>
                <div className="icat-dd-link-stack">
                  {programs.map((prog) => (
                    <Link
                      key={prog.slug}
                      className="icat-dd-link"
                      to={`/programs/${prog.slug}?level=${qual.id}`}
                    >
                      <span>{prog.title}</span>
                      <ArrowRight size={14} className="icat-dd-link-arrow" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <aside className="icat-dd-spotlight">
        <p className="icat-dd-spotlight-kicker">Admissions 2026–27</p>
        <h3 className="icat-dd-spotlight-title">Programs That Create Futures</h3>
        <p className="icat-dd-spotlight-desc">
          Studio-led degrees built with industry mentors across design, animation, VFX, and gaming.
        </p>
        <Link className="icat-dd-spotlight-cta" to="/#apply">
          <span>Apply Now 2026</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </aside>
    </div>
  );
}

function AdmissionDropdown() {
  return (
    <div className="icat-dropdown-inner">
      <div>
        <div className="icat-dd-section-header">
          <h2 className="icat-dd-section-title">Admissions 2026–27</h2>
          <p className="icat-dd-section-sub">Everything you need to start your application</p>
        </div>
        <div className="icat-dd-rich-list">
          {ADMISSION_ITEMS.map((item) => (
            <Link key={item.label} className="icat-dd-rich-card" to={item.to}>
              <span className="icat-dd-rich-title">
                <span>{item.label}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </span>
              {item.desc && <p className="icat-dd-rich-desc">{item.desc}</p>}
            </Link>
          ))}
        </div>
      </div>

      <aside className="icat-dd-spotlight">
        <p className="icat-dd-spotlight-kicker">Join ICAT</p>
        <h3 className="icat-dd-spotlight-title">Join the Creative League</h3>
        <p className="icat-dd-spotlight-desc">
          Book a one-on-one counseling session or submit your application directly online.
        </p>
        <Link className="icat-dd-spotlight-cta" to="/#apply">
          <span>Start application</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </aside>
    </div>
  );
}

function GroupedDropdown({
  menu,
}: {
  menu: 'placements' | 'student-work' | 'events';
}) {
  const config = GROUPED_MENUS[menu];

  return (
    <div className="icat-dropdown-inner">
      <div>
        <div className="icat-dd-section-header">
          <h2 className="icat-dd-section-title">{config.title}</h2>
          <p className="icat-dd-section-sub">{config.subtitle}</p>
        </div>
        <div className="icat-grouped-columns">
          {config.groups.map((group) => (
            <div className="icat-dropdown-column" key={group.heading}>
              <p className="icat-dd-eyebrow">{group.heading}</p>
              <div className="icat-dd-link-stack">
                {group.items.map((item) => (
                  <Link key={item.label} className="icat-dd-link" to={item.to}>
                    <span>{item.label}</span>
                    <ArrowRight size={14} className="icat-dd-link-arrow" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside className="icat-dd-spotlight">
        <p className="icat-dd-spotlight-kicker">{config.spotlight.kicker}</p>
        <h3 className="icat-dd-spotlight-title">{config.spotlight.title}</h3>
        <p className="icat-dd-spotlight-desc">{config.spotlight.desc}</p>
        <Link className="icat-dd-spotlight-cta" to={config.spotlight.ctaTo}>
          <span>{config.spotlight.ctaLabel}</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </aside>
    </div>
  );
}

function CampusDropdown() {
  const images: Record<keyof typeof CAMPUSES, string> = {
    chennai: '/assets/d94b1.png',
    bengaluru: '/assets/1b87a.png',
    hyderabad: '/assets/e47f5.png',
  };

  return (
    <div className="icat-dropdown-inner">
      <div>
        <div className="icat-dd-section-header">
          <h2 className="icat-dd-section-title">Our Campuses</h2>
          <p className="icat-dd-section-sub">Explore studios, labs, and student life across South India</p>
        </div>
        <div className="icat-campus-cards">
          {(Object.keys(CAMPUSES) as (keyof typeof CAMPUSES)[]).map((key) => (
            <Link key={key} className="icat-campus-card" to="/#campus-life">
              <div className="icat-campus-media">
                <img src={images[key]} alt={CAMPUSES[key].label} loading="lazy" decoding="async" />
              </div>
              <div className="icat-campus-meta">
                <span className="icat-campus-name">{CAMPUSES[key].label}</span>
                <span className="icat-campus-tag">Explore →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <aside className="icat-dd-spotlight">
        <p className="icat-dd-spotlight-kicker">Campus Life</p>
        <h3 className="icat-dd-spotlight-title">3 Cities. 1 Creative Pulse.</h3>
        <p className="icat-dd-spotlight-desc">
          Dedicated motion-capture labs, design studios, and collaborative maker spaces in every city.
        </p>
        <Link className="icat-dd-spotlight-cta" to="/#campus-life">
          <span>Tour campus life</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </aside>
    </div>
  );
}

function ContactDropdown() {
  const cityContacts = [
    {
      name: 'Chennai',
      address: CAMPUSES.chennai.address,
      phones: ['044 - 4293 4293', '+91 - 95001 28555'],
    },
    {
      name: 'Bengaluru',
      address: CAMPUSES.bengaluru.address,
      phones: ['080 - 4110 7755', '+91 - 96111 73607'],
    },
    {
      name: 'Hyderabad',
      address: CAMPUSES.hyderabad.address,
      phones: ['040 - 2447 7755', '+91 - 75694 34552'],
    },
  ];

  return (
    <div className="icat-dropdown-inner">
      <div>
        <div className="icat-dd-section-header">
          <h2 className="icat-dd-section-title">Campus Admissions Offices</h2>
          <p className="icat-dd-section-sub">Reach out directly to your preferred campus</p>
        </div>
        <div className="icat-contact-cities">
          {cityContacts.map((city) => (
            <div className="icat-contact-city-card" key={city.name}>
              <span className="icat-contact-city-name">
                <MapPin size={15} aria-hidden="true" />
                {city.name}
              </span>
              <p className="icat-contact-address">{city.address}</p>
              <div className="icat-contact-phones">
                {city.phones.map((phone) => (
                  <a
                    key={phone}
                    className="icat-contact-phone-link"
                    href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                  >
                    <Phone size={12} aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside className="icat-dd-spotlight">
        <p className="icat-dd-spotlight-kicker">Get in Touch</p>
        <h3 className="icat-dd-spotlight-title">Your Creative Story Starts with Hello</h3>
        <p className="icat-dd-spotlight-desc">
          Have questions about courses, fees, or campus visits? Our counselors are ready to help.
        </p>
        <Link className="icat-dd-spotlight-cta" to="/#apply">
          <span>Request a callback</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </aside>
    </div>
  );
}

export function Navbar() {
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const cancelScheduledClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (id: MenuId) => {
    cancelScheduledClose();
    setActiveMenu(id);
  };

  const scheduleClose = () => {
    cancelScheduledClose();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 130);
  };

  const renderDropdown = () => {
    if (!activeMenu) return null;
    if (activeMenu === 'program') return <ProgrammeDropdown />;
    if (activeMenu === 'admission') return <AdmissionDropdown />;
    if (activeMenu === 'campus') return <CampusDropdown />;
    if (activeMenu === 'contact') return <ContactDropdown />;
    return <GroupedDropdown menu={activeMenu} />;
  };

  const isNavActive = (id: MenuId): boolean => {
    if (activeMenu === id) return true;
    if (id === 'program') return location.pathname.startsWith('/programs');
    const hashMap: Record<Exclude<MenuId, 'program'>, string[]> = {
      admission: ['#admissions', '#apply'],
      placements: ['#alumni'],
      campus: ['#campus-life'],
      'student-work': ['#works'],
      events: ['#news'],
      contact: ['#footer'],
    };
    return hashMap[id]?.includes(location.hash) ?? false;
  };

  return (
    <div className="icat-navbar-wrapper">
      <div
        className={`icat-nav-backdrop${activeMenu ? ' visible' : ''}`}
        aria-hidden="true"
        onClick={() => setActiveMenu(null)}
      />

      <header
        className={`icat-navbar${activeMenu ? ' dropdown-open' : ''}`}
        onMouseLeave={scheduleClose}
        onMouseEnter={cancelScheduledClose}
      >
        <div className="icat-navbar-bar">
          <NavLogo />

          <nav
            className={`icat-main-navigation${mobileOpen ? ' mobile-open' : ''}`}
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isOpen = activeMenu === item.id;
              return (
                <div className="icat-nav-item" key={item.id}>
                  <button
                    className={`icat-nav-trigger${isNavActive(item.id) ? ' active' : ''}${isOpen ? ' open' : ''}`}
                    type="button"
                    aria-expanded={isOpen}
                    onMouseEnter={() => {
                      if (!mobileOpen) openMenu(item.id);
                    }}
                    onFocus={() => {
                      if (!mobileOpen) openMenu(item.id);
                    }}
                    onClick={() => setActiveMenu(isOpen ? null : item.id)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={14} className="icat-nav-chevron" aria-hidden="true" />
                    <span className="mobile-chevron" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="icat-mobile-menu-panel">{renderDropdown()}</div>
                  )}
                </div>
              );
            })}

            <Link className="icat-mobile-apply" to="/#apply">
              Apply Now 2026
            </Link>
          </nav>

          <Link className="icat-apply-button" to="/#apply">
            Apply Now 2026
          </Link>

          <button
            className="icat-mobile-toggle"
            type="button"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setActiveMenu(null);
            }}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <div
          className={`icat-navbar-dropdown${activeMenu ? ' visible' : ''}`}
          onMouseEnter={cancelScheduledClose}
        >
          {renderDropdown()}
        </div>
      </header>
    </div>
  );
}

export default Navbar;
