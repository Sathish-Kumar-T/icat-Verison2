import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowRight, ChevronDown, Clock, MapPin, Phone, Sparkles } from 'lucide-react';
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

type SpotlightTheme =
  | 'aurora-blue'
  | 'aurora-amber'
  | 'aurora-emerald'
  | 'aurora-violet'
  | 'aurora-cyan'
  | 'aurora-magenta'
  | 'aurora-indigo';

interface NavLinkItem {
  label: string;
  to: string;
  desc?: string;
}

interface NavGroup {
  heading: string;
  items: NavLinkItem[];
}

interface SpotlightConfig {
  badge: string;
  badgeIcon?: 'clock' | 'sparkles';
  bannerTitle: string;
  bannerSub: string;
  tileStat: string;
  tileLabel: string;
  title: string;
  ctaLabel: string;
  ctaTo: string;
  theme: SpotlightTheme;
  image: string;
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
    spotlight: SpotlightConfig;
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
      badge: '100% Assist',
      badgeIcon: 'sparkles',
      bannerTitle: 'Global Studio\nPlacements',
      bannerSub: 'DNEG • EA • Zoho • TCS',
      tileStat: '200+',
      tileLabel: 'Recruiters',
      title: 'Your Creative Career Story Starts Here',
      ctaLabel: 'EXPLORE',
      ctaTo: '/#alumni',
      theme: 'aurora-emerald',
      image:
        '<https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=900&q=85>',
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
      badge: 'Showcase',
      badgeIcon: 'sparkles',
      bannerTitle: 'Made by Minds\nLike Yours',
      bannerSub: 'ICAT Studio Reels',
      tileStat: '3D',
      tileLabel: 'Portfolios',
      title: 'Explore Original Student Films, Games & UI',
      ctaLabel: 'VIEW WORK',
      ctaTo: '/#works',
      theme: 'aurora-cyan',
      image:
        '<https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=85>',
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
      badge: 'Live Fest',
      badgeIcon: 'sparkles',
      bannerTitle: 'Own the\nCreative Stage',
      bannerSub: 'Miraki • Showcases',
      tileStat: '22+',
      tileLabel: 'Years Live',
      title: 'Annual Fests, Exhibitions & Live Critiques',
      ctaLabel: 'SEE EVENTS',
      ctaTo: '/#news',
      theme: 'aurora-magenta',
      image:
        '<https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85>',
    },
  },
};

function SpotlightCard({ config }: { config: SpotlightConfig }) {
  return (
    <Link
      className={`icat-dd-spotlight icat-dd-spotlight--${config.theme}`}
      to={config.ctaTo}
    >
      <div className="icat-dd-spotlight-visual">
        <img
          src={config.image}
          alt={config.title}
          className="icat-dd-spotlight-bg-img"
          loading="lazy"
          decoding="async"
        />
        <div className="icat-dd-spotlight-aurora" aria-hidden="true" />
        <div className="icat-dd-spotlight-grid" aria-hidden="true" />
        <span className="icat-dd-geo icat-dd-geo--dot-1" aria-hidden="true" />
        <span className="icat-dd-geo icat-dd-geo--dot-2" aria-hidden="true" />
        <span className="icat-dd-geo icat-dd-geo--sq" aria-hidden="true" />

        <div className="icat-dd-spotlight-pill">
          {config.badgeIcon === 'clock' ? (
            <Clock size={12} aria-hidden="true" />
          ) : (
            <Sparkles size={12} aria-hidden="true" />
          )}
          <span>{config.badge}</span>
        </div>

        <div className="icat-dd-spotlight-stage">
          <div className="icat-dd-spotlight-copy">
            <h3 className="icat-dd-spotlight-banner-title">
              {config.bannerTitle.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}
            </h3>
            <p className="icat-dd-spotlight-banner-sub">{config.bannerSub}</p>
          </div>

          <div className="icat-dd-spotlight-frame" aria-hidden="true">
            <div className="icat-dd-spotlight-frame-inner">
              <span className="icat-dd-spotlight-stat">{config.tileStat}</span>
              <span className="icat-dd-spotlight-stat-label">{config.tileLabel}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="icat-dd-spotlight-footer">
        <p className="icat-dd-spotlight-title">{config.title}</p>
        <span className="icat-dd-spotlight-action">
          <span className="icat-dd-spotlight-action-label">{config.ctaLabel}</span>
          <span className="icat-dd-spotlight-circle" aria-hidden="true">
            <ArrowRight size={13} strokeWidth={2.5} />
          </span>
        </span>
      </div>
    </Link>
  );
}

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

      <SpotlightCard
        config={{
          badge: '2026–27',
          badgeIcon: 'sparkles',
          bannerTitle: 'Programs That\nCreate Futures',
          bannerSub: 'ICAT Design & Media',
          tileStat: '12',
          tileLabel: 'Degrees',
          title: 'Studio-Led Degrees in Design, Games & VFX',
          ctaLabel: 'APPLY NOW',
          ctaTo: '/#apply',
          theme: 'aurora-blue',
          image:
            '<https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=85>',
        }}
      />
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

      <SpotlightCard
        config={{
          badge: '5 min',
          badgeIcon: 'clock',
          bannerTitle: 'Join the\nCreative League',
          bannerSub: 'Admissions Open 2026',
          tileStat: 'ICAT',
          tileLabel: 'Apply Online',
          title: 'Book Counseling or Apply Directly Online',
          ctaLabel: 'START NOW',
          ctaTo: '/#apply',
          theme: 'aurora-amber',
          image:
            '<https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85>',
        }}
      />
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

      <SpotlightCard config={config.spotlight} />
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

      <SpotlightCard
        config={{
          badge: '3 Cities',
          badgeIcon: 'sparkles',
          bannerTitle: '3 Cities.\n1 Creative Pulse.',
          bannerSub: 'Chennai • Blr • Hyd',
          tileStat: 'Labs',
          tileLabel: 'MoCap & XR',
          title: 'Tour Our Studios, Labs & Maker Spaces',
          ctaLabel: 'TOUR LIFE',
          ctaTo: '/#campus-life',
          theme: 'aurora-violet',
          image:
            '<https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=85>',
        }}
      />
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

      <SpotlightCard
        config={{
          badge: '1-on-1',
          badgeIcon: 'clock',
          bannerTitle: 'Your Story Starts\nwith Hello',
          bannerSub: 'Admissions Counselors',
          tileStat: '24h',
          tileLabel: 'Callback',
          title: 'Questions on Courses, Fees or Visits?',
          ctaLabel: 'CALLBACK',
          ctaTo: '/#apply',
          theme: 'aurora-indigo',
          image:
            '<https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=85>',
        }}
      />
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
