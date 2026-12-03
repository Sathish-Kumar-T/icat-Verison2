import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Clock, MapPin, Phone, Sparkles } from 'lucide-react';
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
  href: string;
  desc?: string;
  opensApply?: boolean;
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
  ctaHref: string;
  opensApply?: boolean;
  theme: SpotlightTheme;
  image: string;
}

const QUALIFICATIONS: { id: QualificationId; heading: string }[] = [
  { id: 'bachelor', heading: 'Bachelor’s Degree' },
  { id: 'pg', heading: 'PG Program' },
  { id: 'master', heading: 'Master’s Degree' },
];

const MASTER_PROGRAMMES = [
  { slug: 'game-design-and-development', level: 'master', title: 'M.Sc. Game Technology' },
  { slug: 'multimedia-and-media-technology', level: 'master', title: 'M.Sc. Multimedia' },
  { slug: 'ui-ux-design', level: 'pg', title: 'M.Des. UI/UX Design' },
  { slug: 'visual-effects', level: 'pg', title: 'M.Sc. Visual Effects' },
];

function getProgrammesByLevel(level: QualificationId): { slug: string; level: string; title: string }[] {
  if (level === 'master') return MASTER_PROGRAMMES;
  if (level === 'pg') {
    return PROGRAMMES.filter(
      (p) => p.degree.includes('PG') || p.degree.includes('Diploma')
    ).map((p) => ({
      slug: p.slug,
      level: 'pg',
      title: p.title,
    }));
  }
  return PROGRAMMES.map((p) => ({
    slug: p.slug,
    level: 'bachelor',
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
    desc: 'Submit your 2027–28 application in under five minutes.',
    opensApply: true,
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
      badge: '100% Assist',
      badgeIcon: 'sparkles',
      bannerTitle: 'Global Studio\nPlacements',
      bannerSub: 'DNEG • EA • Zoho • TCS',
      tileStat: '200+',
      tileLabel: 'Recruiters',
      title: 'Your Creative Career Story Starts Here',
      ctaLabel: 'EXPLORE',
      ctaHref: '#alumni-stories',
      theme: 'aurora-emerald',
      image:
        'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=900&q=85',
    },
  },
  'student-work': {
    title: 'Student Portfolio Showcase',
    subtitle: 'Browse original films, games, interfaces, and spatial designs.',
    groups: [
      {
        heading: 'Visual & Media Arts',
        items: [
          { label: 'Animation', href: '#/programs/animation' },
          { label: 'Visual Effects', href: '#/programs/visual-effects' },
          { label: 'Graphic Design', href: '#/programs/graphic-design' },
          { label: 'Media Technology', href: '#/programs/multimedia-and-media-technology' },
        ],
      },
      {
        heading: 'Interactive & Spatial',
        items: [
          { label: 'UI/UX Design', href: '#/programs/ui-ux-design' },
          { label: 'Game Programming', href: '#/programs/game-programming' },
          { label: 'Interior Design', href: '#/programs/interior-design' },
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
      ctaHref: '#works',
      theme: 'aurora-cyan',
      image:
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=85',
    },
  },
  events: {
    title: 'Campus Events & Stories',
    subtitle: 'Festivals, graduate exhibitions, and year-round creative culture.',
    groups: [
      {
        heading: 'Flagship & Milestones',
        items: [
          { label: 'Miraki Cultural Fest', href: '#news' },
          { label: 'Graduate Showcase', href: '#graduation-showcase' },
          { label: 'Convocation Ceremony', href: '#alumni-stories' },
          { label: 'Fresher’s Day Celebration', href: '#campuses' },
        ],
      },
      {
        heading: 'Campus & Community',
        items: [
          { label: 'News & Events', href: '#news' },
          { label: 'Student Diary', href: '#alumni-stories' },
          { label: 'Social Responsibility', href: '#news' },
          { label: 'Celebration', href: '#campuses' },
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
      ctaHref: '#news',
      theme: 'aurora-magenta',
      image:
        'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85',
    },
  },
};

function SpotlightCard({
  config,
  onNavigate,
  onApplyClick,
}: {
  config: SpotlightConfig;
  onNavigate: () => void;
  onApplyClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      className={`icat-dd-spotlight icat-dd-spotlight--${config.theme}`}
      href={config.ctaHref}
      onClick={config.opensApply ? onApplyClick : onNavigate}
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
    </a>
  );
}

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
                      key={`${qual.id}-${prog.slug}`}
                      className="icat-dd-link"
                      href={`#/programs/${prog.slug}?level=${prog.level}`}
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

      <SpotlightCard
        onNavigate={onNavigate}
        onApplyClick={onApplyClick}
        config={{
          badge: '2027–28',
          badgeIcon: 'sparkles',
          bannerTitle: 'Programs That\nCreate Futures',
          bannerSub: 'ICAT Design & Media',
          tileStat: '12',
          tileLabel: 'Degrees',
          title: 'Studio-Led Degrees in Design, Games & VFX',
          ctaLabel: 'APPLY NOW',
          ctaHref: '#admissions-cta',
          opensApply: true,
          theme: 'aurora-blue',
          image:
            'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=85',
        }}
      />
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
          <h2 className="icat-dd-section-title">Admissions 2027–28</h2>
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

      <SpotlightCard
        onNavigate={onNavigate}
        onApplyClick={onApplyClick}
        config={{
          badge: '5 min',
          badgeIcon: 'clock',
          bannerTitle: 'Join the\nCreative League',
          bannerSub: 'Admissions Open 2027',
          tileStat: 'ICAT',
          tileLabel: 'Apply Online',
          title: 'Book Counseling or Apply Directly Online',
          ctaLabel: 'START NOW',
          ctaHref: '#admissions-cta',
          opensApply: true,
          theme: 'aurora-amber',
          image:
            'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85',
        }}
      />
    </div>
  );
}

function GroupedDropdown({
  menu,
  onNavigate,
  onApplyClick,
}: {
  menu: 'placements' | 'student-work' | 'events';
  onNavigate: () => void;
  onApplyClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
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

      <SpotlightCard
        config={config.spotlight}
        onNavigate={onNavigate}
        onApplyClick={onApplyClick}
      />
    </div>
  );
}

function CampusDropdown({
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
              href={`#/programs/animation/in-${key}?level=bachelor`}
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

      <SpotlightCard
        onNavigate={onNavigate}
        onApplyClick={onApplyClick}
        config={{
          badge: '3 Cities',
          badgeIcon: 'sparkles',
          bannerTitle: '3 Cities.\n1 Creative Pulse.',
          bannerSub: 'Chennai • Blr • Hyd',
          tileStat: 'Labs',
          tileLabel: 'MoCap & XR',
          title: 'Tour Our Studios, Labs & Maker Spaces',
          ctaLabel: 'TOUR LIFE',
          ctaHref: '#campuses',
          theme: 'aurora-violet',
          image:
            'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=85',
        }}
      />
    </div>
  );
}

function ContactDropdown({
  onNavigate,
  onApplyClick,
}: {
  onNavigate: () => void;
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

      <SpotlightCard
        onNavigate={onNavigate}
        onApplyClick={onApplyClick}
        config={{
          badge: '1-on-1',
          badgeIcon: 'clock',
          bannerTitle: 'Your Story Starts\nwith Hello',
          bannerSub: 'Admissions Counselors',
          tileStat: '24h',
          tileLabel: 'Callback',
          title: 'Questions on Courses, Fees or Visits?',
          ctaLabel: 'CALLBACK',
          ctaHref: '#admissions-cta',
          opensApply: true,
          theme: 'aurora-indigo',
          image:
            'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=85',
        }}
      />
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
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1080 && mobileOpen) {
        setMobileOpen(false);
        setActiveMenu(null);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileOpen]);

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
    if (activeMenu === 'campus') {
      return <CampusDropdown onNavigate={closeAll} onApplyClick={handleApplyClick} />;
    }
    if (activeMenu === 'contact') {
      return <ContactDropdown onNavigate={closeAll} onApplyClick={handleApplyClick} />;
    }
    return (
      <GroupedDropdown menu={activeMenu} onNavigate={closeAll} onApplyClick={handleApplyClick} />
    );
  };

  const isNavActive = (id: MenuId): boolean => {
    if (activeMenu === id) return true;
    if (id === 'program' && activeHash.startsWith('#/programs/')) return true;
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
                      if (!mobileOpen && window.innerWidth > 1080) openMenu(item.id);
                    }}
                    onFocus={() => {
                      if (!mobileOpen && window.innerWidth > 1080) openMenu(item.id);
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
              Apply Now 2027
            </a>
          </nav>

          <a className="icat-apply-button" href="#admissions-cta" onClick={handleApplyClick}>
            Apply Now 2027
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
