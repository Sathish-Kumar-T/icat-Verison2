import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { CAMPUSES as SITE_CAMPUSES, CampusKey } from '../../data/siteData';
import { HOME_PROGRAMME_CARDS, QualificationId } from '../../data/programDetails';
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
  { id: 'pg', heading: 'PG Professional' },
  { id: 'master', heading: 'Master’s Degree' },
];

function getNavProgrammesByLevel(level: QualificationId) {
  return HOME_PROGRAMME_CARDS.filter((item) => item.level === level);
}

function buildProgrammeHref(
  slug: string,
  level: QualificationId,
  degreeParam?: string,
  campus?: string
): string {
  const params = new URLSearchParams({ level });
  if (degreeParam) params.set('degree', degreeParam);
  if (campus) params.set('campus', campus);
  return `#/programs/${slug}?${params.toString()}`;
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

const NAV_ITEMS: { id: MenuId; label: string; hint: string }[] = [
  { id: 'program', label: 'Program', hint: '12 disciplines' },
  { id: 'admission', label: 'Admission', hint: '2027–28 intake' },
  { id: 'placements', label: 'Placements', hint: '200+ recruiters' },
  { id: 'campus', label: 'Campus Life', hint: '3 cities' },
  { id: 'student-work', label: 'Student work', hint: 'Portfolios' },
  { id: 'events', label: 'Events', hint: 'Fests & showcases' },
  { id: 'contact', label: 'Contact Us', hint: 'Admissions offices' },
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
  const [openSubmenuId, setOpenSubmenuId] = useState<string | null>(null);

  return (
    <div className="icat-dropdown-inner">
      <div>
        <div className="icat-dd-section-header">
          <h2 className="icat-dd-section-title">Academic Programs</h2>
          <p className="icat-dd-section-sub">
            Hover a programme to select your degree &amp; campus
          </p>
        </div>
        <div className="icat-programme-columns">
          {QUALIFICATIONS.map((qual) => {
            const programs = getNavProgrammesByLevel(qual.id);

            return (
              <div className="icat-dropdown-column" key={qual.id}>
                <p className="icat-dd-eyebrow">
                  {qual.heading}
                  <span className="icat-dd-count">{programs.length}</span>
                </p>
                <div className="icat-dd-link-stack">
                  {programs.map((prog) => {
                    const hasSubmenu = prog.degreeLinks.length > 1;
                    const isOpen = openSubmenuId === prog.id;
                    const firstDeg = prog.degreeLinks[0];
                    const defaultHref = buildProgrammeHref(
                      prog.slug,
                      prog.level,
                      firstDeg?.degreeParam,
                      firstDeg?.campus
                    );

                    return (
                      <div
                        key={prog.id}
                        className={`icat-dd-prog-item${isOpen ? ' is-open' : ''}`}
                        onMouseEnter={() => setOpenSubmenuId(hasSubmenu ? prog.id : null)}
                        onMouseLeave={() => setOpenSubmenuId(null)}
                      >
                        <a
                          className={`icat-dd-link icat-dd-prog-trigger${isOpen ? ' is-active-sub' : ''}`}
                          href={defaultHref}
                          aria-haspopup={hasSubmenu ? 'menu' : undefined}
                          aria-expanded={hasSubmenu ? isOpen : undefined}
                          onFocus={() => setOpenSubmenuId(hasSubmenu ? prog.id : null)}
                          onClick={onNavigate}
                        >
                          <span>{prog.title}</span>
                          {hasSubmenu && (
                            <ChevronRight
                              size={14}
                              className="icat-dd-sub-caret"
                              aria-hidden="true"
                            />
                          )}
                        </a>

                        {hasSubmenu && isOpen && (
                          <div className="icat-dd-flyout" role="menu" aria-label={prog.title}>
                            <span className="icat-dd-flyout-label">Select Degree &amp; Campus</span>
                            <div className="icat-dd-flyout-list">
                              {prog.degreeLinks.map((deg, idx) => (
                                <a
                                  key={`${prog.id}-${deg.degreeParam}-${deg.campus || idx}`}
                                  role="menuitem"
                                  href={buildProgrammeHref(
                                    prog.slug,
                                    prog.level,
                                    deg.degreeParam,
                                    deg.campus
                                  )}
                                  className="icat-dd-flyout-link"
                                  onClick={onNavigate}
                                >
                                  <span>{deg.label}</span>
                                  <ArrowRight size={13} aria-hidden="true" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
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
          tileLabel: 'Disciplines',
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

function MobileDrawer({
  isOpen,
  onClose,
  onApplyClick,
  isNavActive,
}: {
  isOpen: boolean;
  onClose: () => void;
  onApplyClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  isNavActive: (id: MenuId) => boolean;
}) {
  const [drawerView, setDrawerView] = useState<MenuId | null>(null);
  const [programLevel, setProgramLevel] = useState<QualificationId>('bachelor');
  const [expandedProgId, setExpandedProgId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      const timer = window.setTimeout(() => {
        setDrawerView(null);
        setDragOffset(0);
      }, 260);
      return () => window.clearTimeout(timer);
    }
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 120);
    return () => window.clearTimeout(focusTimer);
  }, [isOpen]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [drawerView]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.touches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    if (dx > 12 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      setDragOffset(Math.min(dx, 260));
    }
  };

  const handleTouchEnd = () => {
    if (dragOffset > 80) {
      setDragOffset(0);
      onClose();
    } else {
      setDragOffset(0);
    }
    touchStartRef.current = null;
  };

  const activeNavItem = NAV_ITEMS.find((item) => item.id === drawerView);

  const renderSubView = () => {
    if (!drawerView) return null;

    if (drawerView === 'program') {
      const programs = getNavProgrammesByLevel(programLevel);
      return (
        <div className="icat-drawer-subcontent">
          <div className="icat-drawer-level-tabs" role="tablist" aria-label="Degree level">
            {QUALIFICATIONS.map((qual) => {
              const selected = programLevel === qual.id;
              return (
                <button
                  key={qual.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`icat-drawer-level-tab${selected ? ' is-active' : ''}`}
                  onClick={() => setProgramLevel(qual.id)}
                >
                  {qual.id === 'bachelor'
                    ? 'Bachelor’s'
                    : qual.id === 'pg'
                      ? 'PG Pro'
                      : 'Master’s'}
                </button>
              );
            })}
          </div>

          <p className="icat-drawer-group-label">
            {QUALIFICATIONS.find((q) => q.id === programLevel)?.heading} · {programs.length}
          </p>

          <div className="icat-drawer-link-list">
            {programs.map((prog) => {
              const hasMultiple = prog.degreeLinks.length > 1;
              const isExpanded = expandedProgId === prog.id;
              const firstDeg = prog.degreeLinks[0];
              const directHref = buildProgrammeHref(
                prog.slug,
                prog.level,
                firstDeg?.degreeParam,
                firstDeg?.campus
              );

              if (!hasMultiple) {
                return (
                  <a
                    key={prog.id}
                    className="icat-drawer-sublink"
                    href={directHref}
                    onClick={onClose}
                  >
                    <span>{prog.title}</span>
                    <ArrowRight size={15} className="icat-drawer-sublink-icon" aria-hidden="true" />
                  </a>
                );
              }

              return (
                <div key={prog.id} className="icat-drawer-prog-group">
                  <button
                    type="button"
                    className={`icat-drawer-sublink icat-drawer-prog-toggle${isExpanded ? ' is-open' : ''}`}
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedProgId(isExpanded ? null : prog.id)}
                  >
                    <span>{prog.title}</span>
                    <ChevronDown
                      size={16}
                      className="icat-drawer-sublink-icon"
                      aria-hidden="true"
                      style={{
                        transform: isExpanded ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>

                  {isExpanded && (
                    <div className="icat-drawer-prog-variants">
                      {prog.degreeLinks.map((deg, idx) => (
                        <a
                          key={`${prog.id}-d-${deg.degreeParam}-${idx}`}
                          href={buildProgrammeHref(
                            prog.slug,
                            prog.level,
                            deg.degreeParam,
                            deg.campus
                          )}
                          className="icat-drawer-variant-link"
                          onClick={onClose}
                        >
                          <span>{deg.label}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (drawerView === 'admission') {
      return (
        <div className="icat-drawer-subcontent">
          <p className="icat-drawer-group-label">Admissions 2027–28</p>
          <div className="icat-drawer-card-stack">
            {ADMISSION_ITEMS.map((item) => (
              <a
                key={item.label}
                className="icat-drawer-rich-row"
                href={item.href}
                onClick={item.opensApply ? onApplyClick : onClose}
              >
                <div className="icat-drawer-rich-row-top">
                  <span>{item.label}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </div>
                {item.desc && <p className="icat-drawer-rich-row-desc">{item.desc}</p>}
              </a>
            ))}
          </div>
        </div>
      );
    }

    if (drawerView === 'campus') {
      return (
        <div className="icat-drawer-subcontent">
          <p className="icat-drawer-group-label">South India Campuses · 3 Cities</p>
          <div className="icat-drawer-campus-list">
            {(Object.keys(CAMPUS_INFO) as CampusKey[]).map((key) => {
              const info = CAMPUS_INFO[key];
              return (
                <a
                  key={key}
                  className="icat-drawer-campus-row"
                  href="#campuses"
                  onClick={onClose}
                >
                  <div className="icat-drawer-campus-thumb">
                    <img
                      src={info.image}
                      alt={info.label}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="icat-drawer-campus-info">
                    <span className="icat-drawer-campus-title">{info.label}</span>
                    <span className="icat-drawer-campus-addr">{info.address}</span>
                  </div>
                  <ChevronRight size={16} className="icat-drawer-chevron" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      );
    }

    if (drawerView === 'contact') {
      const cityContacts = (Object.keys(CAMPUS_INFO) as CampusKey[]).map((key) => ({
        name: key.charAt(0).toUpperCase() + key.slice(1),
        address: CAMPUS_INFO[key].address,
        phones: CAMPUS_INFO[key].phones,
      }));

      return (
        <div className="icat-drawer-subcontent">
          <p className="icat-drawer-group-label">Campus Admissions Offices</p>
          <div className="icat-drawer-contact-list">
            {cityContacts.map((city) => (
              <div className="icat-drawer-contact-card" key={city.name}>
                <span className="icat-drawer-contact-city">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{city.name}</span>
                </span>
                <p className="icat-drawer-contact-addr">{city.address}</p>
                <div className="icat-drawer-contact-phones">
                  {city.phones.map((phone) => (
                    <a
                      key={phone}
                      className="icat-drawer-phone-link"
                      href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                    >
                      <Phone size={13} aria-hidden="true" />
                      <span>{phone}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    const config = GROUPED_MENUS[drawerView];
    return (
      <div className="icat-drawer-subcontent">
        {config.groups.map((group) => (
          <div className="icat-drawer-group" key={group.heading}>
            <p className="icat-drawer-group-label">{group.heading}</p>
            <div className="icat-drawer-link-list">
              {group.items.map((item) => (
                <a
                  key={item.label}
                  className="icat-drawer-sublink"
                  href={item.href}
                  onClick={onClose}
                >
                  <span>{item.label}</span>
                  <ArrowRight size={15} className="icat-drawer-sublink-icon" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <div
        className={`icat-drawer-backdrop${isOpen ? ' is-open' : ''}`}
        aria-hidden="true"
        onClick={onClose}
      />

      <aside
        className={`icat-mobile-drawer${isOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        style={
          dragOffset > 0
            ? { transform: `translateX(${dragOffset}px)`, transition: 'none' }
            : undefined
        }
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Sticky Drawer Header */}
        <div className="icat-drawer-header">
          {drawerView ? (
            <button
              type="button"
              className="icat-drawer-back"
              onClick={() => setDrawerView(null)}
            >
              <ChevronLeft size={18} aria-hidden="true" />
              <span>{activeNavItem?.label ?? 'Menu'}</span>
            </button>
          ) : (
            <a
              className="icat-drawer-brand"
              href="#hero"
              aria-label="ICAT home"
              onClick={onClose}
            >
              <img
                src="/assets/icat-logo.svg"
                alt="ICAT College of Design and Media"
                className="icat-drawer-logo"
              />
            </a>
          )}

          <button
            ref={closeBtnRef}
            type="button"
            className="icat-drawer-close"
            aria-label="Close menu"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Two-Level Sliding Drawer Body */}
        <div className="icat-drawer-body" ref={bodyRef}>
          <div className={`icat-drawer-panels${drawerView ? ' is-drilled' : ''}`}>
            {/* Level 1: Root Navigation List */}
            <nav className="icat-drawer-panel icat-drawer-panel--root" aria-label="Mobile sections">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`icat-drawer-row${isNavActive(item.id) ? ' is-active' : ''}`}
                  onClick={() => setDrawerView(item.id)}
                >
                  <span className="icat-drawer-row-text">
                    <span className="icat-drawer-row-label">{item.label}</span>
                    <span className="icat-drawer-row-hint">{item.hint}</span>
                  </span>
                  <ChevronRight size={18} className="icat-drawer-chevron" aria-hidden="true" />
                </button>
              ))}
            </nav>

            {/* Level 2: Drilled-In Section Details */}
            <div className="icat-drawer-panel icat-drawer-panel--sub">
              {renderSubView()}
            </div>
          </div>
        </div>

        {/* Sticky Thumb-Zone Footer CTA */}
        <div className="icat-drawer-footer">
          <a
            className="icat-drawer-apply"
            href="#admissions-cta"
            onClick={onApplyClick}
          >
            <span>Apply Now 2027</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a className="icat-drawer-helpline" href="tel:04442934293">
            <Phone size={13} aria-hidden="true" />
            <span>Admissions Helpline · 044 4293 4293</span>
          </a>
        </div>
      </aside>
    </>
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
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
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

          <nav className="icat-main-navigation" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isOpen = activeMenu === item.id;
              return (
                <div className="icat-nav-item" key={item.id}>
                  <button
                    className={`icat-nav-trigger${isNavActive(item.id) ? ' active' : ''}${isOpen ? ' open' : ''}`}
                    type="button"
                    aria-expanded={isOpen}
                    onMouseEnter={() => {
                      if (window.innerWidth > 1080) openMenu(item.id);
                    }}
                    onFocus={() => {
                      if (window.innerWidth > 1080) openMenu(item.id);
                    }}
                    onClick={() => setActiveMenu(isOpen ? null : item.id)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={14} className="icat-nav-chevron" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </nav>

          <div className="icat-nav-right-actions">
            <a
              className="icat-btn icat-btn--sm icat-nav-apply-btn"
              href="#admissions-cta"
              onClick={handleApplyClick}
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
        </div>

        <div
          className={`icat-navbar-dropdown${activeMenu ? ' visible' : ''}`}
          onMouseEnter={cancelScheduledClose}
        >
          {renderDropdown()}
        </div>
      </header>

      <MobileDrawer
        isOpen={mobileOpen}
        onClose={closeAll}
        onApplyClick={handleApplyClick}
        isNavActive={isNavActive}
      />
    </div>
  );
}

export default Navbar;
