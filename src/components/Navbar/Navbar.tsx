import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, MapPin, Phone } from 'lucide-react';
import { CAMPUSES as SITE_CAMPUSES, CampusKey, PROGRAMMES } from '../../data/siteData';
import './Navbar.css';

interface NavbarProps {
  onOpenApply?: () => void;
}

type MenuId =
  | 'program'
  | 'admission'
  | 'placements'
  | 'campus'
  | 'student-work'
  | 'events'
  | 'contact';

type QualificationId = 'bachelor' | 'pg' | 'master';

interface NavLinkItem {
  label: string;
  href: string;
  desc?: string;
  opensApply?: boolean;
}

interface NavGroup {
  heading: string;
  items: NavLinkItem[];
}

const QUALIFICATIONS: { id: QualificationId; heading: string }[] = [
  { id: 'bachelor', heading: 'Bachelor’s Degree' },
  { id: 'pg', heading: 'PG Program' },
  { id: 'master', heading: 'Master’s Degree' },
];

const MASTER_PROGRAMMES = [
  { slug: 'msc-game-technology', title: 'M.Sc. Game Technology' },
  { slug: 'msc-multimedia', title: 'M.Sc. Multimedia' },
  { slug: 'mdes-ui-ux-design', title: 'M.Des. UI/UX Design' },
  { slug: 'msc-visual-effects', title: 'M.Sc. Visual Effects' },
];

function getProgrammesByLevel(level: QualificationId): { slug: string; title: string }[] {
  if (level === 'master') return MASTER_PROGRAMMES;
  if (level === 'pg') {
    return PROGRAMMES.filter(
      (p) => p.degree.includes('PG') || p.degree.includes('Diploma')
    ).map((p) => ({
      slug: p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: p.title,
    }));
  }
  return PROGRAMMES.map((p) => ({
    slug: p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    title: p.title,
  }));
}

const CAMPUS_INFO: Record<
  CampusKey,
  { label: string; image: string; address: string; phones: string[] }
> = {
  chennai: {
    label: SITE_CAMPUSES.chennai.name,
    image: SITE_CAMPUSES.chennai.localImg,
    address: '153, Santhome High Rd, Mylapore, Chennai',
    phones: ['044 - 4293 4293', '+91 - 95001 28555'],
  },
  bengaluru: {
    label: SITE_CAMPUSES.bengaluru.name,
    image: SITE_CAMPUSES.bengaluru.localImg,
    address: '42, Hosur Main Rd, Bommanahalli, Bengaluru',
    phones: ['080 - 4110 7755', '+91 - 96111 73607'],
  },
  hyderabad: {
    label: SITE_CAMPUSES.hyderabad.name,
    image: SITE_CAMPUSES.hyderabad.localImg,
    address: 'Plot 18, Victoria Memorial Rd, Kothapet, Hyderabad',
    phones: ['040 - 2447 7755', '+91 - 75694 34552'],
  },
};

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
    href: '#admissions-cta',
    desc: 'Academic criteria for Bachelor’s, PG, and Master’s tracks.',
  },
  {
    label: 'Admission Procedure',
    href: '#admissions-cta',
    desc: 'Step-by-step counseling, portfolio review, and enrollment.',
  },
  {
    label: 'Apply Online',
    href: '#admissions-cta',
    desc: 'Submit your 2026–27 application in under five minutes.',
    opensApply: true,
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
      ctaHref: string;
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
          { label: 'Top Recruiters', href: '#outcomes' },
          { label: 'Frequent Recruiters', href: '#outcomes' },
          { label: 'Top Placements', href: '#alumni-stories' },
          { label: 'Placement Report', href: '#alumni-stories' },
        ],
      },
      {
        heading: 'Student Readiness',
        items: [
          { label: 'Placement Process', href: '#outcomes' },
          { label: 'Pre-Placement Support', href: '#outcomes' },
          { label: 'Recruiters Feedback', href: '#alumni-stories' },
        ],
      },
    ],
    spotlight: {
      kicker: 'Career Launchpad',
      title: 'Your Career Story Starts Here',
      desc: 'From portfolio reviews to campus drives with DNEG, EA, Zoho, and Tata Elxsi.',
      ctaLabel: 'Explore placements',
      ctaHref: '#alumni-stories',
    },
  },
  'student-work': {
    title: 'Student Portfolio Showcase',
    subtitle: 'Browse original films, games, interfaces, and spatial designs.',
    groups: [
      {
        heading: 'Visual & Media Arts',
        items: [
          { label: 'Animation', href: '#works' },
          { label: 'Visual Effects', href: '#works' },
          { label: 'Graphic Design', href: '#works' },
          { label: 'Media Technology', href: '#works' },
        ],
      },
      {
        heading: 'Interactive & Spatial',
        items: [
          { label: 'UI/UX Design', href: '#works' },
          { label: 'Game Programming', href: '#works' },
          { label: 'Interior Design', href: '#works' },
        ],
      },
    ],
    spotlight: {
      kicker: 'ICAT Studios',
      title: 'Made by Minds Like Yours',
      desc: 'Every discipline culminates in industry-vetted capstone portfolios and showreels.',
      ctaLabel: 'View all student work',
      ctaHref: '#works',
    },
  },
  events: {
    title: 'Campus Events & Stories',
    subtitle: 'Festivals, graduate exhibitions, and year-round creative culture.',
    groups: [
      {
        heading: 'Flagship & Milestones',
        items: [
          { label: 'Miraki Cultural Fest', href: '#campuses' },
          { label: 'Graduate Showcase', href: '#works' },
          { label: 'Convocation Ceremony', href: '#alumni-stories' },
          { label: 'Fresher’s Day Celebration', href: '#campuses' },
        ],
      },
      {
        heading: 'Campus & Community',
        items: [
          { label: 'News & Events', href: '#campuses' },
          { label: 'Student Diary', href: '#alumni-stories' },
          { label: 'Social Responsibility', href: '#campuses' },
          { label: 'Celebration', href: '#campuses' },
        ],
      },
    ],
    spotlight: {
      kicker: 'Life Beyond Studios',
      title: 'Own the Stage',
      desc: 'Collaborate across disciplines at annual fests, showcases, and live critiques.',
      ctaLabel: 'See campus life',
      ctaHref: '#campuses',
    },
  },
};

function NavLogo({ onNavigate }: { onNavigate: () => void }) {
  return (
    <a className="icat-nav-logo" href="#hero" aria-label="ICAT home" onClick={onNavigate}>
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
    </a>
  );
}

function ProgrammeDropdown({
  onNavigate,
  onApplyClick,
}: {
  onNavigate: () => void;
  onApplyClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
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

            return (
              <div className="icat-dropdown-column" key={qual.id}>
                <p className="icat-dd-eyebrow">
                  {qual.heading}
                  <span className="icat-dd-count">{programs.length}</span>
                </p>
                <div className="icat-dd-link-stack">
                  {programs.map((prog) => (
                    <a
                      key={prog.slug}
                      className="icat-dd-link"
                      href="#programmes"
                      onClick={onNavigate}
                    >
                      <span>{prog.title}</span>
                      <ArrowRight size={14} className="icat-dd-link-arrow" aria-hidden="true" />
                    </a>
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
        <a className="icat-dd-spotlight-cta" href="#admissions-cta" onClick={onApplyClick}>
          <span>Apply Now 2026</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </aside>
    </div>
  );
}

function AdmissionDropdown({
  onNavigate,
  onApplyClick,
}: {
  onNavigate: () => void;
  onApplyClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <div className="icat-dropdown-inner">
      <div>
        <div className="icat-dd-section-header">
          <h2 className="icat-dd-section-title">Admissions 2026–27</h2>
          <p className="icat-dd-section-sub">Everything you need to start your application</p>
        </div>
        <div className="icat-dd-rich-list">
          {ADMISSION_ITEMS.map((item) => (
            <a
              key={item.label}
              className="icat-dd-rich-card"
              href={item.href}
              onClick={item.opensApply ? onApplyClick : onNavigate}
            >
              <span className="icat-dd-rich-title">
                <span>{item.label}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </span>
              {item.desc && <p className="icat-dd-rich-desc">{item.desc}</p>}
            </a>
          ))}
        </div>
      </div>

      <aside className="icat-dd-spotlight">
        <p className="icat-dd-spotlight-kicker">Join ICAT</p>
        <h3 className="icat-dd-spotlight-title">Join the Creative League</h3>
        <p className="icat-dd-spotlight-desc">
          Book a one-on-one counseling session or submit your application directly online.
        </p>
        <a className="icat-dd-spotlight-cta" href="#admissions-cta" onClick={onApplyClick}>
          <span>Start application</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </aside>
    </div>
  );
}

function GroupedDropdown({
  menu,
  onNavigate,
}: {
  menu: 'placements' | 'student-work' | 'events';
  onNavigate: () => void;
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
                  <a
                    key={item.label}
                    className="icat-dd-link"
                    href={item.href}
                    onClick={onNavigate}
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={14} className="icat-dd-link-arrow" aria-hidden="true" />
                  </a>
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
        <a
          className="icat-dd-spotlight-cta"
          href={config.spotlight.ctaHref}
          onClick={onNavigate}
        >
          <span>{config.spotlight.ctaLabel}</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </aside>
    </div>
  );
}

function CampusDropdown({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="icat-dropdown-inner">
      <div>
        <div className="icat-dd-section-header">
          <h2 className="icat-dd-section-title">Our Campuses</h2>
          <p className="icat-dd-section-sub">
            Explore studios, labs, and student life across South India
          </p>
        </div>
        <div className="icat-campus-cards">
          {(Object.keys(CAMPUS_INFO) as CampusKey[]).map((key) => (
            <a
              key={key}
              className="icat-campus-card"
              href="#campuses"
              onClick={onNavigate}
            >
              <div className="icat-campus-media">
                <img
                  src={CAMPUS_INFO[key].image}
                  alt={CAMPUS_INFO[key].label}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="icat-campus-meta">
                <span className="icat-campus-name">{CAMPUS_INFO[key].label}</span>
                <span className="icat-campus-tag">Explore →</span>
              </div>
            </a>
          ))}
        </div>
      </div>

      <aside className="icat-dd-spotlight">
        <p className="icat-dd-spotlight-kicker">Campus Life</p>
        <h3 className="icat-dd-spotlight-title">3 Cities. 1 Creative Pulse.</h3>
        <p className="icat-dd-spotlight-desc">
          Dedicated motion-capture labs, design studios, and collaborative maker spaces in every city.
        </p>
        <a className="icat-dd-spotlight-cta" href="#campuses" onClick={onNavigate}>
          <span>Tour campus life</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </aside>
    </div>
  );
}

function ContactDropdown({
  onApplyClick,
}: {
  onApplyClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const cityContacts = (Object.keys(CAMPUS_INFO) as CampusKey[]).map((key) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    address: CAMPUS_INFO[key].address,
    phones: CAMPUS_INFO[key].phones,
  }));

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
        <a className="icat-dd-spotlight-cta" href="#admissions-cta" onClick={onApplyClick}>
          <span>Request a callback</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </aside>
    </div>
  );
}

export function Navbar({ onOpenApply }: NavbarProps) {
  const [activeHash, setActiveHash] = useState<string>(() => window.location.hash);
  const [activeMenu, setActiveMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActiveHash(window.location.hash);
      setActiveMenu(null);
      setMobileOpen(false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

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

  const closeAll = () => {
    cancelScheduledClose();
    setActiveMenu(null);
    setMobileOpen(false);
  };

  const handleApplyClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    closeAll();
    if (onOpenApply) {
      e.preventDefault();
      onOpenApply();
    }
  };

  const renderDropdown = () => {
    if (!activeMenu) return null;
    if (activeMenu === 'program') {
      return <ProgrammeDropdown onNavigate={closeAll} onApplyClick={handleApplyClick} />;
    }
    if (activeMenu === 'admission') {
      return <AdmissionDropdown onNavigate={closeAll} onApplyClick={handleApplyClick} />;
    }
    if (activeMenu === 'campus') return <CampusDropdown onNavigate={closeAll} />;
    if (activeMenu === 'contact') return <ContactDropdown onApplyClick={handleApplyClick} />;
    return <GroupedDropdown menu={activeMenu} onNavigate={closeAll} />;
  };

  const isNavActive = (id: MenuId): boolean => {
    if (activeMenu === id) return true;
    const hashMap: Record<MenuId, string[]> = {
      program: ['#programmes'],
      admission: ['#admissions-cta', '#apply'],
      placements: ['#outcomes', '#alumni-stories'],
      campus: ['#campuses'],
      'student-work': ['#works'],
      events: ['#news'],
      contact: ['#footer'],
    };
    return hashMap[id]?.includes(activeHash) ?? false;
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
          <NavLogo onNavigate={closeAll} />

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

            <a className="icat-mobile-apply" href="#admissions-cta" onClick={handleApplyClick}>
              Apply Now 2026
            </a>
          </nav>

          <a className="icat-apply-button" href="#admissions-cta" onClick={handleApplyClick}>
            Apply Now 2026
          </a>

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
