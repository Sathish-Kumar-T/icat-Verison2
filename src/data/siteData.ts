export type DisciplineKey = 'all' | 'animation' | 'games' | 'design' | 'space';
export type WorkFilterKey = 'all' | 'animation-vfx' | 'games' | 'uiux-design' | '3d';
export type CampusKey = 'chennai' | 'bengaluru' | 'hyderabad';

export interface ProgrammeItem {
  slug: string;
  cat: Exclude<DisciplineKey, 'all'>;
  title: string;
  degree: string;
  localImg: string;
  fallbackImg: string;
}

export interface OutcomeCardItem {
  number: string;
  badge: string;
  title: string;
  description: string;
  tags: string[];
  gradientClass: string;
  stickyTopClass: string;
  zIndexClass: string;
  localImg: string;
  fallbackImg: string;
  alt: string;
}

export interface AlumniStoryItem {
  name: string;
  designation: string;
  company: string;
  packageLpa: string;
  localImg: string;
  fallbackImg: string;
  logoKey: 'happyfox' | 'tcs' | 'illumine' | 'xiaomi' | 'bebetta' | 'nextgen' | 'amazon' | 'cognizant';
}

export interface StudentWorkItem {
  id: string;
  filter: Exclude<WorkFilterKey, 'all'>;
  title: string;
  discipline: string;
  student: string;
  span: string;
  localImg: string;
  fallbackImg: string;
}

export interface CampusItem {
  name: string;
  badge: string;
  localImg: string;
  fallbackImg: string;
  tags: string[];
  quote: string;
  person: string;
  prog: string;
  studio: string;
  localAvatar: string;
  fallbackAvatar: string;
}

export const HERO_ASSET = {
  localImg: '/assets/hero/hero-studio.jpg',
  fallbackImg: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2400&q=85',
  alt: 'ICAT digital media and 3D creative studio'
};

export const TRUST_STATS = [
  { target: 22, suffix: '+', suffixClass: 'text-icat-red', label: 'Years of Excellence' },
  { target: 100, suffix: '%', suffixClass: 'text-icat-blue', label: 'Placement Assistance' },
  { target: 12, suffix: '', suffixClass: '', label: 'Creative Programmes' },
  { target: 3, suffix: '', suffixClass: '', label: 'Metro Campuses' },
  { target: 200, suffix: '+', suffixClass: 'text-icat-violet', label: 'Studio Partners' }
];

export const PROGRAMMES: ProgrammeItem[] = [
  // Animation & Screen
  {
    slug: 'animation',
    cat: 'animation',
    title: '3D Animation',
    degree: 'B.Sc. / PG',
    localImg: '/assets/programmes/3d-animation.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=85'
  },
  {
    slug: 'visual-effects',
    cat: 'animation',
    title: 'Visual Effects',
    degree: 'B.Sc. / PG',
    localImg: '/assets/programmes/visual-effects.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=85'
  },
  {
    slug: 'visual-media',
    cat: 'animation',
    title: 'Film Making',
    degree: 'B.Sc. (Hons.)',
    localImg: '/assets/programmes/film-making.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=85'
  },
  // Games
  {
    slug: 'game-art-and-design',
    cat: 'games',
    title: 'Game Art & Design',
    degree: 'B.Sc. / PG',
    localImg: '/assets/programmes/game-art-design.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?auto=format&fit=crop&w=800&q=85'
  },
  {
    slug: 'game-design-and-development',
    cat: 'games',
    title: 'Game Design & Development',
    degree: 'B.Sc. / B.Des.',
    localImg: '/assets/programmes/game-design-dev.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=85'
  },
  {
    slug: 'game-programming',
    cat: 'games',
    title: 'Game Programming',
    degree: 'B.Sc. (Hons.)',
    localImg: '/assets/programmes/game-programming.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=800&q=85'
  },
  // Design & Communication
  {
    slug: 'ui-ux-design',
    cat: 'design',
    title: 'UI/UX Design',
    degree: 'B.Des. / PG',
    localImg: '/assets/programmes/ui-ux-design.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=85'
  },
  {
    slug: 'graphic-design',
    cat: 'design',
    title: 'Graphic Design',
    degree: 'B.Des. / B.Sc.',
    localImg: '/assets/programmes/graphic-design.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=85'
  },
  {
    slug: 'advertising-design',
    cat: 'design',
    title: 'Advertising Design',
    degree: 'B.Sc. (Hons.)',
    localImg: '/assets/programmes/advertising-design.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=85'
  },
  // Space & Lifestyle
  {
    slug: 'interior-design',
    cat: 'space',
    title: 'Interior Design',
    degree: 'B.Des. / B.Sc.',
    localImg: '/assets/programmes/interior-design.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=85'
  },
  {
    slug: 'fashion-design',
    cat: 'space',
    title: 'Fashion Design',
    degree: 'B.Des. / B.Sc.',
    localImg: '/assets/programmes/fashion-design.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=85'
  },
  {
    slug: 'photography',
    cat: 'space',
    title: 'Photography',
    degree: 'B.Sc. / Diploma',
    localImg: '/assets/programmes/photography.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=85'
  }
];

export const OUTCOME_CARDS: OutcomeCardItem[] = [
  {
    number: '01',
    badge: 'GLOBAL REACH',
    title: 'Top Global Recruiters',
    description: '200+ AAA game studios, VFX houses, and global tech leaders hire directly from ICAT.',
    tags: ['AAA Studios', 'VFX Leaders', 'Product Tech'],
    gradientClass: 'from-[#1746A2] via-[#13367F] to-[#102B5C]',
    stickyTopClass: 'lg:top-[104px]',
    zIndexClass: 'z-10',
    localImg: '/assets/outcomes/global-recruiters.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=800&q=85',
    alt: 'AAA Game and Media Studios'
  },
  {
    number: '02',
    badge: 'CRAFT FIRST',
    title: 'Studio-Grade Portfolios',
    description: 'Graduate with production-tested showreels shaped by real pipelines and mentor critiques.',
    tags: ['Live Pipelines', 'Art Reviews', 'Demo Reels'],
    gradientClass: 'from-[#2B58C8] via-[#2343A3] to-[#1D2D78]',
    stickyTopClass: 'lg:top-[126px]',
    zIndexClass: 'z-20',
    localImg: '/assets/outcomes/studio-portfolios.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=85',
    alt: 'Studio-grade design portfolio review'
  },
  {
    number: '03',
    badge: 'CREATIVE NETWORK',
    title: 'Alumni Across 6+ Industries',
    description: 'ICAT creators lead teams across Gaming, VFX, UI/UX, Animation, Film, and Spatial Design.',
    tags: ['Gaming & VFX', 'UI/UX & Film', 'Spatial Design'],
    gradientClass: 'from-[#4F46E5] via-[#3F38B8] to-[#26237A]',
    stickyTopClass: 'lg:top-[148px]',
    zIndexClass: 'z-30',
    localImg: '/assets/outcomes/alumni-network.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=85',
    alt: 'ICAT alumni working across creative industries'
  },
  {
    number: '04',
    badge: 'CAREER LAUNCH',
    title: '100% Placement Assistance',
    description: 'Dedicated campus drives, mock studio interviews, and lifelong career mentorship.',
    tags: ['Campus Drives', 'Interview Prep', 'Career Cell'],
    gradientClass: 'from-[#6D28D9] via-[#5B21B6] to-[#3B1D8C]',
    stickyTopClass: 'lg:top-[170px]',
    zIndexClass: 'z-40',
    localImg: '/assets/outcomes/placement-assistance.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=85',
    alt: 'ICAT campus placement interviews and studio mentorship'
  }
];

export const RECRUITERS: string[] = [
  'Tata Elxsi', 'Accenture', 'Electronic Arts', 'Zoho', 'RRD',
  'Rockstar Games', 'TCS', 'Amazon', 'Cognizant', 'Deloitte',
  'DNEG', 'HCLTech', 'NVIDIA', 'Phantom FX', 'Tech Mahindra'
];

// Verified ICAT placement records cross-referenced from icat.ac.in
export const ALUMNI_STORIES: AlumniStoryItem[] = [
  {
    name: 'Mohammed Nafees',
    designation: 'UI/UX Designer',
    company: 'HappyFox',
    packageLpa: '10 LPA',
    localImg: '/assets/alumni/mohammed-nafees.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=640&q=85',
    logoKey: 'happyfox'
  },
  {
    name: 'Thanga Vignesh D',
    designation: 'Multimedia Designer',
    company: 'TCS',
    packageLpa: '7 LPA',
    localImg: '/assets/alumni/thanga-vignesh.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=640&q=85',
    logoKey: 'tcs'
  },
  {
    name: 'Anu Murugan',
    designation: 'UI/UX Designer',
    company: 'Illumine',
    packageLpa: '7 LPA',
    localImg: '/assets/alumni/anu-murugan.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=640&q=85',
    logoKey: 'illumine'
  },
  {
    name: 'Williams Antony P J',
    designation: 'Graphic Designer',
    company: 'Xiaomi India',
    packageLpa: '6 LPA',
    localImg: '/assets/alumni/williams-antony.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=640&q=85',
    logoKey: 'xiaomi'
  },
  {
    name: 'Jatin Agarwal',
    designation: 'Game Artist',
    company: 'BeBetta',
    packageLpa: '6 LPA',
    localImg: '/assets/alumni/jatin-agarwal.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=640&q=85',
    logoKey: 'bebetta'
  },
  {
    name: 'Prasanta Bhattacharya',
    designation: 'Game Designer',
    company: 'NextGen Software UK',
    packageLpa: '5 LPA',
    localImg: '/assets/alumni/prasanta-bhattacharya.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=640&q=85',
    logoKey: 'nextgen'
  },
  {
    name: 'Sandesh S',
    designation: '3D Animator',
    company: 'Amazon',
    packageLpa: '4.8 LPA',
    localImg: '/assets/alumni/sandesh-s.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=640&q=85',
    logoKey: 'amazon'
  },
  {
    name: 'Shruti Sonthalia',
    designation: 'Multimedia Designer',
    company: 'Cognizant',
    packageLpa: '4 LPA',
    localImg: '/assets/alumni/shruti-sonthalia.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=640&q=85',
    logoKey: 'cognizant'
  }
];

export const STUDENT_WORKS: StudentWorkItem[] = [
  // Animation & VFX (3 Projects)
  {
    id: 'w-anim-1',
    filter: 'animation-vfx',
    title: 'Monsoon Protocol',
    discipline: 'Animation & VFX',
    student: 'Siddharth R. • B.Sc. VFX',
    span: 'md:col-span-4 aspect-[4/5]',
    localImg: '/assets/works/monsoon-protocol.jpg',
    fallbackImg: '/assets/programmes/visual-effects.jpg'
  },
  {
    id: 'w-anim-2',
    filter: 'animation-vfx',
    title: 'The Clockmaker',
    discipline: 'Animation & VFX',
    student: 'Aarav P. • B.Sc. 3D Animation',
    span: 'md:col-span-4 aspect-[4/5]',
    localImg: '/assets/works/the-clockmaker.jpg',
    fallbackImg: '/assets/programmes/3d-animation.jpg'
  },
  {
    id: 'w-anim-3',
    filter: 'animation-vfx',
    title: 'Chronos Character Reel',
    discipline: 'Animation & VFX',
    student: 'Karthik M. • B.Sc. Animation',
    span: 'md:col-span-4 aspect-[4/5]',
    localImg: '/assets/programmes/3d-animation.jpg',
    fallbackImg: '/assets/works/the-clockmaker.jpg'
  },

  // Games (3 Projects)
  {
    id: 'w-game-1',
    filter: 'games',
    title: 'Sunken Citadel',
    discipline: 'Games • Unreal Engine 5',
    student: 'Vikram R. • B.Sc. Game Art',
    span: 'md:col-span-7 aspect-[16/10]',
    localImg: '/assets/works/sunken-citadel.jpg',
    fallbackImg: '/assets/programmes/game-art-design.jpg'
  },
  {
    id: 'w-game-2',
    filter: 'games',
    title: 'Aether Arena Prototype',
    discipline: 'Games • Level & Systems Design',
    student: 'Rohan S. • B.Sc. Game Design & Dev',
    span: 'md:col-span-5 aspect-[16/10]',
    localImg: '/assets/programmes/game-design-dev.jpg',
    fallbackImg: '/assets/works/sunken-citadel.jpg'
  },
  {
    id: 'w-game-3',
    filter: 'games',
    title: 'Vanguard Engine Build',
    discipline: 'Games • C++ & Shaders',
    student: 'Nikhil K. • B.Sc. Game Programming',
    span: 'md:col-span-6 aspect-[16/10]',
    localImg: '/assets/programmes/game-programming.jpg',
    fallbackImg: '/assets/outcomes/global-recruiters.jpg'
  },

  // UI/UX & Design (3 Projects)
  {
    id: 'w-ui-1',
    filter: 'uiux-design',
    title: 'PulseOS Telemetry',
    discipline: 'UI/UX & Design',
    student: 'Divya C. • B.Des. UI/UX',
    span: 'md:col-span-5 aspect-[16/10]',
    localImg: '/assets/works/pulseos-telemetry.jpg',
    fallbackImg: '/assets/programmes/ui-ux-design.jpg'
  },
  {
    id: 'w-ui-2',
    filter: 'uiux-design',
    title: 'Solstice Biennale',
    discipline: 'UI/UX & Design',
    student: 'Rhea G. • B.Des. Graphic Design',
    span: 'md:col-span-7 aspect-[16/10]',
    localImg: '/assets/works/solstice-biennale.jpg',
    fallbackImg: '/assets/programmes/graphic-design.jpg'
  },
  {
    id: 'w-ui-3',
    filter: 'uiux-design',
    title: 'FinFlow Mobile Design System',
    discipline: 'UI/UX & Design',
    student: 'Meera N. • B.Sc. UI Design & Dev',
    span: 'md:col-span-6 aspect-[16/10]',
    localImg: '/assets/programmes/ui-ux-design.jpg',
    fallbackImg: '/assets/works/pulseos-telemetry.jpg'
  },

  // 3D (3 Projects)
  {
    id: 'w-3d-1',
    filter: '3d',
    title: 'Kala Pavilion',
    discipline: '3D & Spatial',
    student: 'Neha V. • B.Des. Interior Design',
    span: 'md:col-span-4 aspect-[4/5]',
    localImg: '/assets/works/kala-pavilion.jpg',
    fallbackImg: '/assets/programmes/interior-design.jpg'
  },
  {
    id: 'w-3d-2',
    filter: '3d',
    title: 'Obsidian Mech Sculpt',
    discipline: '3D Character & Hard-Surface',
    student: 'Harish T. • B.Sc. Game Art & Design',
    span: 'md:col-span-4 aspect-[4/5]',
    localImg: '/assets/programmes/game-art-design.jpg',
    fallbackImg: '/assets/works/kala-pavilion.jpg'
  },
  {
    id: 'w-3d-3',
    filter: '3d',
    title: 'Atrium Light & Material Study',
    discipline: '3D Architectural Visualisation',
    student: 'Ananya P. • B.Sc. Interior Design',
    span: 'md:col-span-4 aspect-[4/5]',
    localImg: '/assets/programmes/interior-design.jpg',
    fallbackImg: '/assets/works/kala-pavilion.jpg'
  }
];

export const CAMPUSES: Record<CampusKey, CampusItem> = {
  chennai: {
    name: 'ICAT Chennai',
    badge: 'Mylapore, Chennai',
    localImg: '/assets/campuses/campus-chennai.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1400&q=85',
    tags: ['Motion Capture Lab', 'Cintiq Studio', 'Chroma Floor'],
    quote: '"ICAT Chennai felt like a real AAA studio. Weekly portfolio critiques helped me land my environment art role right out of college."',
    person: 'Praveen Rajendran',
    prog: 'B.Sc. Game Art & Design',
    studio: 'Environment Artist, Rockstar Games',
    localAvatar: '/assets/campuses/avatar-praveen.jpg',
    fallbackAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80'
  },
  bengaluru: {
    name: 'ICAT Bengaluru',
    badge: 'Bommanahalli, Bengaluru',
    localImg: '/assets/campuses/campus-bengaluru.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85',
    tags: ['Game Testing Arena', 'UX Research Lab', 'XR Prototyping'],
    quote: '"Game directors regularly reviewed our playable builds on campus. I shipped three prototypes before graduating."',
    person: 'Aditya Kulkarni',
    prog: 'B.Sc. Game Programming',
    studio: 'Gameplay Programmer, Electronic Arts',
    localAvatar: '/assets/campuses/avatar-aditya.jpg',
    fallbackAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80'
  },
  hyderabad: {
    name: 'ICAT Hyderabad',
    badge: 'Kothapet, Hyderabad',
    localImg: '/assets/campuses/campus-hyderabad.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85',
    tags: ['Houdini & Nuke Suites', 'Grading Theatre', '3D Render Farm'],
    quote: '"Our VFX turnovers mirrored real feature-film pipelines. By placement week, my showreel was already studio-ready."',
    person: 'Sai Kiran Reddy',
    prog: 'B.Sc. Visual Effects',
    studio: 'Compositing Artist, DNEG',
    localAvatar: '/assets/campuses/avatar-saikiran.jpg',
    fallbackAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  }
};
