export type CampusId = 'chennai' | 'bengaluru' | 'hyderabad';
export type QualificationId = 'bachelor' | 'pg' | 'master';
export type HomeProgrammeTab = 'bachelor' | 'master' | 'pg';

export interface CampusMeta {
  id: CampusId;
  label: string;
  shortLabel: string;
  address: string;
  phone: string;
  localImg: string;
  fallbackImg: string;
}

export interface FacilitySlide {
  id: string;
  num: string;
  tag: string;
  shortLabel: string;
  title: string;
  caption: string;
  localSrc: string;
  fallbackSrc: string;
}

export interface DegreeAwardLink {
  label: string;
  degreeParam: string;
  campus?: CampusId;
}

/**
 * Granular campus-level qualification & awarding university record.
 * Strictly synced with "Which courses will run in which campus.xlsx".
 */
export interface CampusQualificationRecord {
  degreeParam: string;
  programmeName: string;
  level: "Bachelor's" | "Master's" | 'PG Professional (Diploma)';
  campus: string;
  campusIds: CampusId[];
  awardingUniversity: string;
  duration: string;
  eligibility?: string;
  verificationNote?: string;
}

export interface ProgrammeOffering {
  level: QualificationId;
  title: string;
  categoryNote?: string;
  awards: DegreeAwardLink[];
  campuses: CampusId[];
  records: CampusQualificationRecord[];
  duration: string;
  studyMode: string;
  eligibility: string;
}

export interface ProgrammeDetail {
  slug: string;
  title: string;
  hero: string;
  kicker: string;
  intro: string;
  craft: string[];
  tools: string[];
  works: string[];
  careers: string[];
  industryExposure: string[];
  offerings: Partial<Record<QualificationId, ProgrammeOffering>>;
  localVideo: string;
  localImg: string;
  fallbackImg: string;
}

export interface HomeProgrammeCardItem {
  id: string;
  slug: string;
  level: QualificationId;
  title: string;
  campuses: CampusId[];
  campusNote?: string;
  degreeLinks: DegreeAwardLink[];
  directLabel?: string;
  localImg: string;
  fallbackImg: string;
}

export const QUALIFICATIONS: { id: QualificationId; label: string }[] = [
  { id: 'bachelor', label: "Bachelor's Degree" },
  { id: 'master', label: "Master's Degree" },
  { id: 'pg', label: 'PG Professional (PGPP)' },
];

export const PROGRAM_CAMPUSES: Record<CampusId, CampusMeta> = {
  chennai: {
    id: 'chennai',
    label: 'Chennai',
    shortLabel: 'Chennai',
    address: '153, Santhome High Road, Mylapore, Chennai 600 004.',
    phone: '044 4293 4293',
    localImg: '/assets/campuses/campus-chennai.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=85',
  },
  bengaluru: {
    id: 'bengaluru',
    label: 'Bengaluru',
    shortLabel: 'Bengaluru',
    address: '424, Bommanahalli, Hosur Main Road, Bengaluru 560 068.',
    phone: '080 4110 7755',
    localImg: '/assets/campuses/campus-bengaluru.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85',
  },
  hyderabad: {
    id: 'hyderabad',
    label: 'Hyderabad',
    shortLabel: 'Hyderabad',
    address: 'Bahadurguda, Saroornagar, L.B. Nagar, Hyderabad 500 074.',
    phone: '040 2447 7755',
    localImg: '/assets/campuses/campus-hyderabad.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85',
  },
};

const SHARED_EXPOSURE = [
  'Practitioner faculty bringing active studio briefs and critiques',
  'Annual Graduate Showcase presented directly to hiring studios',
  'Central placement cell connecting Chennai, Bengaluru & Hyderabad to 800+ recruiters',
];

const PGP_CATEGORY_NOTE =
  '1-Year intensive Postgraduate Professional Programme (PGPP) focused on studio production and portfolio readiness.';

export const PROGRAM_DETAILS: Record<string, ProgrammeDetail> = {
  animation: {
    slug: 'animation',
    title: 'Animation',
    hero: 'Bring stories to life through movement, performance and craft.',
    kicker: 'Build worlds, move characters and tell stories frame by frame',
    intro:
      'Learn 2D and 3D animation through the way studios work: story, design, performance, production and a showreel built for recruiters.',
    craft: [
      'Visual foundations',
      'Story and storyboard',
      '2D animation',
      '3D production',
      'Compositing',
      'Showreel development',
    ],
    tools: ['Maya', 'Blender', 'Adobe Creative Cloud', 'Toon Boom', 'ZBrush', 'DaVinci Resolve'],
    works: ['Character performance', 'Animated short film', '3D environment', 'Showreel breakdown'],
    careers: [
      '2D Animator',
      '3D Animator',
      'Character Designer',
      'Storyboard Artist',
      '3D Modeller',
      'Lighting Artist',
      'Rigging Artist',
      'Compositor',
    ],
    industryExposure: SHARED_EXPOSURE,
    offerings: {
      bachelor: {
        level: 'bachelor',
        title: "Bachelor's Degree in Animation",
        awards: [
          { label: 'B.Sc Animation (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
          { label: 'BVA - Animation & Multimedia Design (Bengaluru)', degreeParam: 'bva', campus: 'bengaluru' },
          { label: 'B.A (Hons) Animation & VFX (Hyderabad)', degreeParam: 'ba-hons', campus: 'hyderabad' },
        ],
        campuses: ['chennai', 'bengaluru', 'hyderabad'],
        records: [
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Animation',
            level: "Bachelor's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'bva',
            programmeName: 'BVA - Animation & Multimedia Design',
            level: "Bachelor's",
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'Bangalore University',
            duration: '4 Years',
          },
          {
            degreeParam: 'ba-hons',
            programmeName: 'B.A (Hons) Animation & VFX',
            level: "Bachelor's",
            campus: 'Hyderabad',
            campusIds: ['hyderabad'],
            awardingUniversity: 'JNAFA University',
            duration: '3 Years',
          },
        ],
        duration: '3–4 Years (varies by campus)',
        studyMode: 'Full Time',
        eligibility: 'Plus Two (10+2) or equivalent in any stream',
      },
      pg: {
        level: 'pg',
        title: 'PGPP in Animation',
        categoryNote: PGP_CATEGORY_NOTE,
        awards: [
          { label: 'PGPP in Animation (Chennai)', degreeParam: 'pgpp', campus: 'chennai' },
          { label: 'PGPP in Animation (Bengaluru)', degreeParam: 'pgpp', campus: 'bengaluru' },
        ],
        campuses: ['chennai', 'bengaluru'],
        records: [
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in Animation',
            level: 'PG Professional (Diploma)',
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in Animation',
            level: 'PG Professional (Diploma)',
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
        ],
        duration: '1 Year',
        studyMode: 'Full Time',
        eligibility: 'Undergraduate degree or equivalent',
      },
    },
    localVideo: '/assets/videos/programs/animation.mp4',
    localImg: '/assets/programmes/3d-animation.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=85',
  },

  'visual-effects': {
    slug: 'visual-effects',
    title: 'Visual Effects',
    hero: 'Craft seamless worlds where live action meets digital cinema.',
    kicker: 'Master compositing, FX simulation and film-grade pipelines',
    intro:
      'Train on real studio VFX workflows from rotoscopy and matchmove to Houdini dynamics, lighting and final Nuke compositing.',
    craft: [
      'Cinematography & plates',
      'Roto, paint & prep',
      'Matchmove & tracking',
      '3D FX & simulations',
      'Node-based compositing',
      'VFX breakdown reel',
    ],
    tools: ['Nuke', 'Houdini', 'Maya', 'Silhouette', '3DEqualizer', 'DaVinci Resolve'],
    works: ['CG set extension', 'FX destruction shot', 'Seamless cleanup reel', 'Compositing breakdown'],
    careers: [
      'VFX Compositor',
      'FX Technical Director',
      'Matchmove Artist',
      'Lighting TD',
      'Roto & Prep Artist',
      'Matte Painter',
      'Lookdev Artist',
      'VFX Pipeline TD',
    ],
    industryExposure: SHARED_EXPOSURE,
    offerings: {
      bachelor: {
        level: 'bachelor',
        title: "Bachelor's Degree in Visual Effects",
        awards: [
          { label: 'B.Sc Visual Effects (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
          { label: 'B.Sc Visual Effects (Bengaluru)', degreeParam: 'bsc', campus: 'bengaluru' },
          { label: 'B.A (Hons) Animation & VFX (Hyderabad)', degreeParam: 'ba-hons', campus: 'hyderabad' },
        ],
        campuses: ['chennai', 'bengaluru', 'hyderabad'],
        records: [
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Visual Effects',
            level: "Bachelor's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Visual Effects',
            level: "Bachelor's",
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'ba-hons',
            programmeName: 'B.A (Hons) Animation & VFX',
            level: "Bachelor's",
            campus: 'Hyderabad',
            campusIds: ['hyderabad'],
            awardingUniversity: 'JNAFA University',
            duration: '3 Years',
          },
        ],
        duration: '3 Years',
        studyMode: 'Full Time',
        eligibility: 'Plus Two (10+2) or equivalent in any stream',
      },
      pg: {
        level: 'pg',
        title: 'PGPP in Visual Effects',
        categoryNote: PGP_CATEGORY_NOTE,
        awards: [
          { label: 'PGPP in Visual Effects (Chennai)', degreeParam: 'pgpp', campus: 'chennai' },
          { label: 'PGPP in Visual Effects (Bengaluru)', degreeParam: 'pgpp', campus: 'bengaluru' },
        ],
        campuses: ['chennai', 'bengaluru'],
        records: [
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in Visual Effects',
            level: 'PG Professional (Diploma)',
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in Visual Effects',
            level: 'PG Professional (Diploma)',
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
        ],
        duration: '1 Year',
        studyMode: 'Full Time',
        eligibility: 'Undergraduate degree or equivalent',
      },
    },
    localVideo: '/assets/videos/programs/visual-effects.mp4',
    localImg: '/assets/programmes/visual-effects.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1200&q=85',
  },

  'game-art-and-design': {
    slug: 'game-art-and-design',
    title: 'Game Art & Design',
    hero: 'Design playable worlds, characters and unforgettable game art.',
    kicker: 'Concept art, real-time 3D assets and engine-ready environments',
    intro:
      'Build game-ready characters, props and environments while learning real-time shaders, level art and AAA production pipelines.',
    craft: [
      'Concept art & anatomy',
      'Hard-surface & props',
      'Character sculpting',
      'PBR texturing & shaders',
      'Real-time environment art',
      'Playable art portfolio',
    ],
    tools: ['Unreal Engine 5', 'ZBrush', 'Substance 3D', 'Maya', 'Blender', 'Photoshop'],
    works: ['AAA game environment', 'Hero game character', 'Weapon & prop pack', 'Concept art book'],
    careers: [
      'Environment Artist',
      'Character Artist',
      'Concept Artist',
      'Prop & Weapon Artist',
      'Texture Artist',
      'Lighting Artist',
      'Technical Artist',
      'Game Art Lead',
    ],
    industryExposure: SHARED_EXPOSURE,
    offerings: {
      bachelor: {
        level: 'bachelor',
        title: "Bachelor's Degree in Game Art & Design",
        awards: [
          { label: 'B.Sc Game Art & Design (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
          { label: 'B.Sc Game Art & Design (Bengaluru)', degreeParam: 'bsc', campus: 'bengaluru' },
          { label: 'B.A (Hons) Game Art & Design (Hyderabad)', degreeParam: 'ba-hons', campus: 'hyderabad' },
        ],
        campuses: ['chennai', 'bengaluru', 'hyderabad'],
        records: [
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Game Art & Design',
            level: "Bachelor's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Game Art & Design',
            level: "Bachelor's",
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'ba-hons',
            programmeName: 'B.A (Hons) Game Art & Design',
            level: "Bachelor's",
            campus: 'Hyderabad',
            campusIds: ['hyderabad'],
            awardingUniversity: 'JNAFA University',
            duration: '4 Years',
          },
        ],
        duration: '3–4 Years (varies by campus)',
        studyMode: 'Full Time',
        eligibility: 'Plus Two (10+2) or equivalent in any stream',
      },
    },
    localVideo: '/assets/videos/programs/game-art-and-design.mp4',
    localImg: '/assets/programmes/game-art-design.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?auto=format&fit=crop&w=1200&q=85',
  },

  'game-design-and-development': {
    slug: 'game-design-and-development',
    title: 'Game Design & Development',
    hero: 'Turn game mechanics into playable, shippable experiences.',
    kicker: 'Systems design, level architecture and rapid engine prototyping',
    intro:
      'Design core loops, balance economies, greybox levels and ship playable prototypes across PC, console and mobile platforms.',
    craft: [
      'Core game mechanics',
      'Level design & greyboxing',
      'Narrative & systems',
      'Engine prototyping',
      'Playtesting & balancing',
      'Shippable vertical slice',
    ],
    tools: ['Unreal Engine 5', 'Unity', 'Blueprints', 'C#', 'Figma', 'Miro'],
    works: ['Playable vertical slice', 'Level design showcase', 'Systems & GDD bible', 'Mobile game build'],
    careers: [
      'Game Designer',
      'Level Designer',
      'Systems Designer',
      'Narrative Designer',
      'Gameplay Scripter',
      'Game Producer',
      'Monetisation Designer',
      'UX Designer (Games)',
    ],
    industryExposure: SHARED_EXPOSURE,
    offerings: {
      bachelor: {
        level: 'bachelor',
        title: "Bachelor's Degree in Game Design & Development",
        awards: [
          { label: 'B.Sc Game Design & Development (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
          { label: 'B.Sc Game Design & Development (Bengaluru)', degreeParam: 'bsc', campus: 'bengaluru' },
        ],
        campuses: ['chennai', 'bengaluru'],
        records: [
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Game Design & Development',
            level: "Bachelor's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Game Design & Development',
            level: "Bachelor's",
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
        ],
        duration: '3 Years',
        studyMode: 'Full Time',
        eligibility: 'Plus Two (10+2) or equivalent in any stream',
      },
      master: {
        level: 'master',
        title: 'M.Sc Game Technology',
        awards: [
          { label: 'M.Sc Game Technology (Chennai)', degreeParam: 'msc', campus: 'chennai' },
          { label: 'M.Sc Game Technology (Bengaluru)', degreeParam: 'msc', campus: 'bengaluru' },
        ],
        campuses: ['chennai', 'bengaluru'],
        records: [
          {
            degreeParam: 'msc',
            programmeName: 'M.Sc Game Technology',
            level: "Master's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '2 Years',
          },
          {
            degreeParam: 'msc',
            programmeName: 'M.Sc Game Technology',
            level: "Master's",
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'Alagappa University',
            duration: '2 Years',
          },
        ],
        duration: '2 Years',
        studyMode: 'Full Time',
        eligibility: 'Undergraduate degree or equivalent',
      },
      pg: {
        level: 'pg',
        title: 'PGPP in Game Design',
        categoryNote: PGP_CATEGORY_NOTE,
        awards: [
          { label: 'PGPP in Game Design (Chennai)', degreeParam: 'pgpp', campus: 'chennai' },
          { label: 'PGPP in Game Design (Bengaluru)', degreeParam: 'pgpp', campus: 'bengaluru' },
          { label: 'PGPP in Game Design (Hyderabad)', degreeParam: 'pgpp', campus: 'hyderabad' },
        ],
        campuses: ['chennai', 'bengaluru', 'hyderabad'],
        records: [
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in Game Design',
            level: 'PG Professional (Diploma)',
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in Game Design',
            level: 'PG Professional (Diploma)',
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in Game Design',
            level: 'PG Professional (Diploma)',
            campus: 'Hyderabad',
            campusIds: ['hyderabad'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
        ],
        duration: '1 Year',
        studyMode: 'Full Time',
        eligibility: 'Undergraduate degree or equivalent',
      },
    },
    localVideo: '/assets/videos/programs/game-design-and-development.mp4',
    localImg: '/assets/programmes/game-design-dev.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=85',
  },

  'game-programming': {
    slug: 'game-programming',
    title: 'Game Programming',
    hero: 'Engineer the code, physics and systems behind modern games.',
    kicker: 'C++, C#, gameplay architecture and real-time graphics programming',
    intro:
      'Master gameplay programming, AI behaviour, physics, multiplayer networking and engine optimisation for studios worldwide.',
    craft: [
      'C++ & C# foundations',
      'Data structures & math',
      'Gameplay architecture',
      'Physics, AI & shaders',
      'Multiplayer & optimisation',
      'Published game build',
    ],
    tools: ['Unity', 'Unreal Engine (C++)', 'C#', 'Visual Studio', 'Git', 'HLSL / Shaders'],
    works: ['Custom gameplay framework', 'AI & combat prototype', 'Multiplayer demo', 'Optimised game build'],
    careers: [
      'Gameplay Programmer',
      'Unity Developer',
      'Unreal C++ Engineer',
      'Graphics Programmer',
      'AI Programmer',
      'Tools Engineer',
      'XR / AR Developer',
      'Technical Designer',
    ],
    industryExposure: SHARED_EXPOSURE,
    offerings: {
      bachelor: {
        level: 'bachelor',
        title: "Bachelor's Degree in Game Programming",
        awards: [
          { label: 'B.Sc Game Programming (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
          { label: 'B.Sc (Hons) CS & Game Development (Hyderabad)', degreeParam: 'bsc-hons', campus: 'hyderabad' },
        ],
        campuses: ['chennai', 'hyderabad'],
        records: [
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Game Programming',
            level: "Bachelor's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'bsc-hons',
            programmeName: 'B.Sc (Hons) Computer Science & Game Development',
            level: "Bachelor's",
            campus: 'Hyderabad',
            campusIds: ['hyderabad'],
            awardingUniversity: 'JNAFA University',
            duration: '4 Years',
          },
        ],
        duration: '3–4 Years (varies by campus)',
        studyMode: 'Full Time',
        eligibility: 'Plus Two (10+2) or equivalent in any stream',
      },
      pg: {
        level: 'pg',
        title: 'PGPP in Game Development',
        categoryNote: PGP_CATEGORY_NOTE,
        awards: [
          { label: 'PGPP in Game Development (Chennai)', degreeParam: 'pgpp', campus: 'chennai' },
          { label: 'PGPP in Game Development (Hyderabad)', degreeParam: 'pgpp', campus: 'hyderabad' },
        ],
        campuses: ['chennai', 'hyderabad'],
        records: [
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in Game Development',
            level: 'PG Professional (Diploma)',
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in Game Development',
            level: 'PG Professional (Diploma)',
            campus: 'Hyderabad',
            campusIds: ['hyderabad'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
        ],
        duration: '1 Year',
        studyMode: 'Full Time',
        eligibility: 'Undergraduate degree or equivalent',
      },
    },
    localVideo: '/assets/videos/programs/game-programming.mp4',
    localImg: '/assets/programmes/game-programming.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=1200&q=85',
  },

  'ui-ux-design': {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    hero: 'Design intuitive digital products people love to use.',
    kicker: 'User research, design systems, prototyping and front-end craft',
    intro:
      'Learn end-to-end product design from user research and wireframing to interactive Figma prototypes, usability testing and handoff.',
    craft: [
      'User research & strategy',
      'Information architecture',
      'Interaction & UI systems',
      'Prototyping & micro-motion',
      'Usability testing',
      'Product case studies',
    ],
    tools: ['Figma', 'Framer', 'Adobe XD', 'HTML / CSS / React', 'Maze', 'FigJam'],
    works: ['Mobile product case study', 'Enterprise design system', 'Interactive web app', 'Usability audit'],
    careers: [
      'UI / UX Designer',
      'Product Designer',
      'UX Researcher',
      'Interaction Designer',
      'Design Systems Lead',
      'UI Developer',
      'Service Designer',
      'Product Strategist',
    ],
    industryExposure: SHARED_EXPOSURE,
    offerings: {
      bachelor: {
        level: 'bachelor',
        title: "Bachelor's Degree in UI Design & Development",
        awards: [
          { label: 'B.Sc UI Design & Development (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
          { label: 'B.Sc UI Design & Development (Bengaluru)', degreeParam: 'bsc', campus: 'bengaluru' },
        ],
        campuses: ['chennai', 'bengaluru'],
        records: [
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc UI Design & Development',
            level: "Bachelor's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc UI Design & Development',
            level: "Bachelor's",
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
        ],
        duration: '3 Years',
        studyMode: 'Full Time',
        eligibility: 'Plus Two (10+2) or equivalent in any stream',
      },
      pg: {
        level: 'pg',
        title: 'PGPP in UI Design & Development',
        categoryNote: PGP_CATEGORY_NOTE,
        awards: [
          { label: 'PGPP in UI Design & Development (Chennai)', degreeParam: 'pgpp', campus: 'chennai' },
          { label: 'PGPP in UI Design & Development (Bengaluru)', degreeParam: 'pgpp', campus: 'bengaluru' },
          { label: 'PGPP in UI Design & Development (Hyderabad)', degreeParam: 'pgpp', campus: 'hyderabad' },
        ],
        campuses: ['chennai', 'bengaluru', 'hyderabad'],
        records: [
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in UI Design & Development',
            level: 'PG Professional (Diploma)',
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in UI Design & Development',
            level: 'PG Professional (Diploma)',
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in UI Design & Development',
            level: 'PG Professional (Diploma)',
            campus: 'Hyderabad',
            campusIds: ['hyderabad'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
        ],
        duration: '1 Year',
        studyMode: 'Full Time',
        eligibility: 'Undergraduate degree or equivalent',
      },
    },
    localVideo: '/assets/videos/programs/ui-ux-design.mp4',
    localImg: '/assets/programmes/ui-ux-design.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=85',
  },

  'graphic-design': {
    slug: 'graphic-design',
    title: 'Graphic Design',
    hero: 'Shape brands, typography and visual systems that stand out.',
    kicker: 'Visual identity, editorial craft, packaging and campaign design',
    intro:
      'Develop sharp visual thinking across typography, branding, packaging, illustration and art direction through studio critiques.',
    craft: [
      'Typography & grids',
      'Brand identity systems',
      'Illustration & visual art',
      'Packaging & print craft',
      'Editorial & campaign design',
      'Agency-ready design book',
    ],
    tools: ['Illustrator', 'Photoshop', 'InDesign', 'Figma', 'After Effects', 'Dimension'],
    works: ['Complete brand identity', 'Packaging collection', 'Editorial magazine', 'Advertising campaign'],
    careers: [
      'Brand Designer',
      'Graphic Designer',
      'Art Director',
      'Packaging Designer',
      'Illustrator',
      'Editorial Designer',
      'Visual Strategist',
      'Creative Director',
    ],
    industryExposure: SHARED_EXPOSURE,
    offerings: {
      bachelor: {
        level: 'bachelor',
        title: "Bachelor's Degree in Graphic Design",
        awards: [
          { label: 'B.Sc Graphic Design (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
          { label: 'BVA - Graphic Design (Bengaluru)', degreeParam: 'bva', campus: 'bengaluru' },
        ],
        campuses: ['chennai', 'bengaluru'],
        records: [
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Graphic Design',
            level: "Bachelor's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'bva',
            programmeName: 'BVA - Graphic Design',
            level: "Bachelor's",
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'Bangalore University',
            duration: '4 Years',
          },
        ],
        duration: '3–4 Years (varies by campus)',
        studyMode: 'Full Time',
        eligibility: 'Plus Two (10+2) or equivalent in any stream',
      },
    },
    localVideo: '/assets/videos/programs/graphic-design.mp4',
    localImg: '/assets/programmes/graphic-design.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=85',
  },

  'interior-design': {
    slug: 'interior-design',
    title: 'Interior Design',
    hero: 'Transform physical spaces with architecture, light and material.',
    kicker: 'Spatial planning, furniture craft, BIM and sustainable interiors',
    intro:
      'Design residential, hospitality and commercial environments through scale models, CAD documentation and photorealistic 3D visuals.',
    craft: [
      'Spatial planning & drafting',
      'Materials & lighting',
      'Furniture & artefact design',
      '3D architectural visualisation',
      'Sustainable & retail spaces',
      'Full spatial portfolio',
    ],
    tools: ['AutoCAD', 'SketchUp', 'Revit', '3ds Max', 'V-Ray', 'Lumion'],
    works: ['Hospitality concept', 'Residential interior', 'Custom furniture prototype', '3D walkthrough'],
    careers: [
      'Interior Designer',
      'Spatial Designer',
      'Furniture Designer',
      'Lighting Consultant',
      '3D Visualiser',
      'Exhibition Designer',
      'Retail Experience Designer',
      'Design Entrepreneur',
    ],
    industryExposure: SHARED_EXPOSURE,
    offerings: {
      bachelor: {
        level: 'bachelor',
        title: 'B.Sc Interior Design',
        awards: [{ label: 'B.Sc Interior Design (Chennai)', degreeParam: 'bsc', campus: 'chennai' }],
        campuses: ['chennai'],
        records: [
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Interior Design',
            level: "Bachelor's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
        ],
        duration: '3 Years',
        studyMode: 'Full Time',
        eligibility: 'Plus Two (10+2) or equivalent in any stream',
      },
      pg: {
        level: 'pg',
        title: 'PGPP in Interior Design',
        categoryNote: PGP_CATEGORY_NOTE,
        awards: [{ label: 'PGPP in Interior Design (Chennai)', degreeParam: 'pgpp', campus: 'chennai' }],
        campuses: ['chennai'],
        records: [
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in Interior Design',
            level: 'PG Professional (Diploma)',
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
        ],
        duration: '1 Year',
        studyMode: 'Full Time',
        eligibility: 'Undergraduate degree or equivalent',
      },
    },
    localVideo: '/assets/videos/programs/interior-design.mp4',
    localImg: '/assets/programmes/interior-design.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85',
  },

  photography: {
    slug: 'photography',
    title: 'Photography',
    hero: 'Master light, composition and commercial visual narratives.',
    kicker: 'Studio lighting, fashion, product, documentary and retouching',
    intro:
      'Shoot daily in cyclorama studios and on location across fashion, tabletop product, architecture and photojournalism.',
    craft: [
      'Camera craft & optics',
      'Studio & strobe lighting',
      'Fashion & portraiture',
      'Product & commercial',
      'Documentary storytelling',
      'Exhibition print portfolio',
    ],
    tools: ['Lightroom', 'Photoshop', 'Capture One', 'Profoto Lighting', 'Full-Frame & Medium Format'],
    works: ['Fashion editorial series', 'Commercial product shoot', 'Documentary photo essay', 'Fine-art print book'],
    careers: [
      'Commercial Photographer',
      'Fashion Photographer',
      'Product Photographer',
      'Photojournalist',
      'Digital Retoucher',
      'Studio Director',
      'Architectural Photographer',
      'Visual Content Creator',
    ],
    industryExposure: SHARED_EXPOSURE,
    offerings: {
      bachelor: {
        level: 'bachelor',
        title: "Bachelor's Degree in Photography",
        awards: [
          { label: 'B.Sc Photography (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
          { label: 'B.Sc Photography (Bengaluru)', degreeParam: 'bsc', campus: 'bengaluru' },
          { label: 'B.A (Hons) Photography & Digital Imaging (Hyderabad)', degreeParam: 'ba-hons', campus: 'hyderabad' },
        ],
        campuses: ['chennai', 'bengaluru', 'hyderabad'],
        records: [
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Photography',
            level: "Bachelor's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Photography',
            level: "Bachelor's",
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'ba-hons',
            programmeName: 'B.A (Hons) Photography & Digital Imaging',
            level: "Bachelor's",
            campus: 'Hyderabad',
            campusIds: ['hyderabad'],
            awardingUniversity: 'JNAFA University',
            duration: '3 Years',
          },
        ],
        duration: '3 Years',
        studyMode: 'Full Time',
        eligibility: 'Plus Two (10+2) or equivalent in any stream',
      },
    },
    localVideo: '/assets/videos/programs/photography.mp4',
    localImg: '/assets/programmes/photography.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=85',
  },

  'visual-media': {
    slug: 'visual-media',
    title: 'Visual Media',
    hero: 'Direct, shoot and edit stories built for modern screens.',
    kicker: 'From script and camera to broadcast-ready visual storytelling',
    intro:
      'Combine filmmaking, cinematography, sound design and post-production inside hands-on production crews from semester one.',
    craft: [
      'Visual storytelling',
      'Camera & lighting',
      'Direction & screenplay',
      'Sound & audio post',
      'Editing & colour grading',
      'Capstone short film',
    ],
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Pro Tools', 'Cinema Cameras', 'Audition'],
    works: ['Narrative short film', 'Documentary featurette', 'Brand commercial', 'Music video'],
    careers: [
      'Film Director',
      'Cinematographer',
      'Video Editor',
      'Colourist',
      'Sound Designer',
      'Creative Producer',
      'Broadcast Designer',
      'Content Director',
    ],
    industryExposure: SHARED_EXPOSURE,
    offerings: {
      bachelor: {
        level: 'bachelor',
        title: 'B.Sc Visual Media',
        awards: [{ label: 'B.Sc Visual Media (Chennai)', degreeParam: 'bsc', campus: 'chennai' }],
        campuses: ['chennai'],
        records: [
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Visual Media',
            level: "Bachelor's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
        ],
        duration: '3 Years',
        studyMode: 'Full Time',
        eligibility: 'Plus Two (10+2) or equivalent in any stream',
      },
    },
    localVideo: '/assets/videos/programs/visual-media.mp4',
    localImg: '/assets/programmes/film-making.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=85',
  },

  'multimedia-and-media-technology': {
    slug: 'multimedia-and-media-technology',
    title: 'Media Technology (Multimedia)',
    hero: 'Bridge design, motion and interactive digital media.',
    kicker: 'A versatile studio track across graphics, web, motion and 3D',
    intro:
      'Develop cross-disciplinary production skills across visual design, motion graphics, UI prototyping and 3D content creation.',
    craft: [
      'Design fundamentals',
      'Digital imaging & layout',
      'Motion graphics',
      'Interactive web & UI',
      '3D visual content',
      'Multi-format portfolio',
    ],
    tools: ['Adobe Creative Cloud', 'After Effects', 'Figma', 'Blender', 'Cinema 4D', 'Premiere Pro'],
    works: ['Brand motion system', 'Interactive campaign', '3D product film', 'Editorial publication'],
    careers: [
      'Motion Graphic Designer',
      'Multimedia Specialist',
      'Visual Designer',
      'CG Generalist',
      'Digital Content Lead',
      'UI Designer',
      'Art Director',
      'Creative Technologist',
    ],
    industryExposure: SHARED_EXPOSURE,
    offerings: {
      bachelor: {
        level: 'bachelor',
        title: "Bachelor's Degree in Media Technology / Multimedia",
        awards: [
          { label: 'B.Sc Media Technology (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
          { label: 'B.Sc Media Technology (Bengaluru)', degreeParam: 'bsc', campus: 'bengaluru' },
          { label: 'B.A (Hons) Multimedia (Hyderabad)', degreeParam: 'ba-hons', campus: 'hyderabad' },
        ],
        campuses: ['chennai', 'bengaluru', 'hyderabad'],
        records: [
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Media Technology',
            level: "Bachelor's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Media Technology',
            level: "Bachelor's",
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'ba-hons',
            programmeName: 'B.A (Hons) Multimedia',
            level: "Bachelor's",
            campus: 'Hyderabad',
            campusIds: ['hyderabad'],
            awardingUniversity: 'JNAFA University',
            duration: '4 Years',
          },
        ],
        duration: '3–4 Years (varies by campus)',
        studyMode: 'Full Time',
        eligibility: 'Plus Two (10+2) or equivalent in any stream',
      },
      master: {
        level: 'master',
        title: "Master's Degree in Multimedia",
        awards: [
          { label: 'M.Sc Multimedia (Chennai)', degreeParam: 'msc', campus: 'chennai' },
          { label: 'M.Sc Multimedia (Bengaluru)', degreeParam: 'msc', campus: 'bengaluru' },
          { label: 'M.A Multimedia (Hyderabad)', degreeParam: 'ma', campus: 'hyderabad' },
        ],
        campuses: ['chennai', 'bengaluru', 'hyderabad'],
        records: [
          {
            degreeParam: 'msc',
            programmeName: 'M.Sc Multimedia',
            level: "Master's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '2 Years',
          },
          {
            degreeParam: 'msc',
            programmeName: 'M.Sc Multimedia',
            level: "Master's",
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'Alagappa University',
            duration: '2 Years',
          },
          {
            degreeParam: 'ma',
            programmeName: 'M.A Multimedia',
            level: "Master's",
            campus: 'Hyderabad',
            campusIds: ['hyderabad'],
            awardingUniversity: 'JNAFA University',
            duration: '2 Years',
          },
        ],
        duration: '2 Years',
        studyMode: 'Full Time',
        eligibility: 'Undergraduate degree or equivalent',
      },
      pg: {
        level: 'pg',
        title: 'PGPP in Multimedia Technologies',
        categoryNote: PGP_CATEGORY_NOTE,
        awards: [
          { label: 'PGPP in Multimedia Technologies (Chennai)', degreeParam: 'pgpp', campus: 'chennai' },
          { label: 'PGPP in Multimedia Technologies (Bengaluru)', degreeParam: 'pgpp', campus: 'bengaluru' },
        ],
        campuses: ['chennai', 'bengaluru'],
        records: [
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in Multimedia Technologies',
            level: 'PG Professional (Diploma)',
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
          {
            degreeParam: 'pgpp',
            programmeName: 'PGPP in Multimedia Technologies',
            level: 'PG Professional (Diploma)',
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'ICAT College of Design & Media',
            duration: '1 Year',
          },
        ],
        duration: '1 Year',
        studyMode: 'Full Time',
        eligibility: 'Undergraduate degree or equivalent',
      },
    },
    localVideo: '/assets/videos/programs/multimedia-and-media-technology.mp4',
    localImg: '/assets/programmes/advertising-design.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85',
  },

  'fashion-design': {
    slug: 'fashion-design',
    title: 'Fashion Design',
    hero: 'Take original collections from sketch and drape to the runway.',
    kicker: 'Pattern making, textiles, garment construction and styling',
    intro:
      'Create market-ready and couture collections through studio draping, textile exploration, CAD tech packs and annual runway showcases.',
    craft: [
      'Fashion illustration',
      'Textiles & surface design',
      'Pattern making & draping',
      'Garment construction',
      'Styling & lookbooks',
      'Graduation runway line',
    ],
    tools: ['CLO 3D', 'Illustrator', 'Photoshop', 'Industrial Juki Machines', 'Draping Forms'],
    works: ['Runway capsule collection', 'Textile craft study', 'Technical design pack', 'Editorial lookbook'],
    careers: [
      'Fashion Designer',
      'Apparel Merchandiser',
      'Fashion Stylist',
      'Textile Designer',
      'Costume Designer',
      'Technical Designer',
      'Trend Forecaster',
      'Independent Label Founder',
    ],
    industryExposure: SHARED_EXPOSURE,
    offerings: {
      bachelor: {
        level: 'bachelor',
        title: "Bachelor's Degree in Fashion Design",
        awards: [
          { label: 'B.Sc Fashion Design (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
          { label: 'B.Sc Fashion & Apparel Design (Bengaluru)', degreeParam: 'bsc-apparel', campus: 'bengaluru' },
        ],
        campuses: ['chennai', 'bengaluru'],
        records: [
          {
            degreeParam: 'bsc',
            programmeName: 'B.Sc Fashion Design',
            level: "Bachelor's",
            campus: 'Chennai',
            campusIds: ['chennai'],
            awardingUniversity: 'Alagappa University',
            duration: '3 Years',
          },
          {
            degreeParam: 'bsc-apparel',
            programmeName: 'B.Sc Fashion & Apparel Design',
            level: "Bachelor's",
            campus: 'Bengaluru',
            campusIds: ['bengaluru'],
            awardingUniversity: 'Bangalore University',
            duration: '3 Years',
          },
        ],
        duration: '3 Years',
        studyMode: 'Full Time',
        eligibility: 'Plus Two (10+2) or equivalent in any stream',
      },
    },
    localVideo: '/assets/videos/programs/fashion-design.mp4',
    localImg: '/assets/programmes/fashion-design.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=85',
  },
};

/**
 * Verified Homepage & Navbar Programme Cards strictly synced with
 * "Which courses will run in which campus.xlsx".
 */
export const HOME_PROGRAMME_CARDS: HomeProgrammeCardItem[] = [
  // ---- Bachelor's Degree (12 Disciplines) ----
  {
    id: 'ug-animation',
    slug: 'animation',
    level: 'bachelor',
    title: 'Animation',
    campuses: ['chennai', 'bengaluru', 'hyderabad'],
    degreeLinks: [
      { label: 'B.Sc Animation (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
      { label: 'BVA - Animation & Multimedia Design (Bengaluru)', degreeParam: 'bva', campus: 'bengaluru' },
      { label: 'B.A (Hons) Animation & VFX (Hyderabad)', degreeParam: 'ba-hons', campus: 'hyderabad' },
    ],
    localImg: PROGRAM_DETAILS.animation.localImg,
    fallbackImg: PROGRAM_DETAILS.animation.fallbackImg,
  },
  {
    id: 'ug-vfx',
    slug: 'visual-effects',
    level: 'bachelor',
    title: 'Visual Effects',
    campuses: ['chennai', 'bengaluru', 'hyderabad'],
    degreeLinks: [
      { label: 'B.Sc Visual Effects (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
      { label: 'B.Sc Visual Effects (Bengaluru)', degreeParam: 'bsc', campus: 'bengaluru' },
      { label: 'B.A (Hons) Animation & VFX (Hyderabad)', degreeParam: 'ba-hons', campus: 'hyderabad' },
    ],
    localImg: PROGRAM_DETAILS['visual-effects'].localImg,
    fallbackImg: PROGRAM_DETAILS['visual-effects'].fallbackImg,
  },
  {
    id: 'ug-game-art',
    slug: 'game-art-and-design',
    level: 'bachelor',
    title: 'Game Art & Design',
    campuses: ['chennai', 'bengaluru', 'hyderabad'],
    degreeLinks: [
      { label: 'B.Sc Game Art & Design (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
      { label: 'B.Sc Game Art & Design (Bengaluru)', degreeParam: 'bsc', campus: 'bengaluru' },
      { label: 'B.A (Hons) Game Art & Design (Hyderabad)', degreeParam: 'ba-hons', campus: 'hyderabad' },
    ],
    localImg: PROGRAM_DETAILS['game-art-and-design'].localImg,
    fallbackImg: PROGRAM_DETAILS['game-art-and-design'].fallbackImg,
  },
  {
    id: 'ug-game-design-dev',
    slug: 'game-design-and-development',
    level: 'bachelor',
    title: 'Game Design & Development',
    campuses: ['chennai', 'bengaluru'],
    degreeLinks: [
      { label: 'B.Sc Game Design & Dev. (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
      { label: 'B.Sc Game Design & Dev. (Bengaluru)', degreeParam: 'bsc', campus: 'bengaluru' },
    ],
    localImg: PROGRAM_DETAILS['game-design-and-development'].localImg,
    fallbackImg: PROGRAM_DETAILS['game-design-and-development'].fallbackImg,
  },
  {
    id: 'ug-game-prog',
    slug: 'game-programming',
    level: 'bachelor',
    title: 'Game Programming',
    campuses: ['chennai', 'hyderabad'],
    degreeLinks: [
      { label: 'B.Sc Game Programming (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
      { label: 'B.Sc (Hons) CS & Game Dev. (Hyderabad)', degreeParam: 'bsc-hons', campus: 'hyderabad' },
    ],
    localImg: PROGRAM_DETAILS['game-programming'].localImg,
    fallbackImg: PROGRAM_DETAILS['game-programming'].fallbackImg,
  },
  {
    id: 'ug-ui-ux',
    slug: 'ui-ux-design',
    level: 'bachelor',
    title: 'UI/UX Design',
    campuses: ['chennai', 'bengaluru'],
    degreeLinks: [
      { label: 'B.Sc UI Design & Dev. (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
      { label: 'B.Sc UI Design & Dev. (Bengaluru)', degreeParam: 'bsc', campus: 'bengaluru' },
    ],
    localImg: PROGRAM_DETAILS['ui-ux-design'].localImg,
    fallbackImg: PROGRAM_DETAILS['ui-ux-design'].fallbackImg,
  },
  {
    id: 'ug-graphic',
    slug: 'graphic-design',
    level: 'bachelor',
    title: 'Graphic Design',
    campuses: ['chennai', 'bengaluru'],
    degreeLinks: [
      { label: 'B.Sc Graphic Design (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
      { label: 'BVA - Graphic Design (Bengaluru)', degreeParam: 'bva', campus: 'bengaluru' },
    ],
    localImg: PROGRAM_DETAILS['graphic-design'].localImg,
    fallbackImg: PROGRAM_DETAILS['graphic-design'].fallbackImg,
  },
  {
    id: 'ug-interior',
    slug: 'interior-design',
    level: 'bachelor',
    title: 'Interior Design',
    campuses: ['chennai'],
    degreeLinks: [
      { label: 'B.Sc Interior Design (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
    ],
    localImg: PROGRAM_DETAILS['interior-design'].localImg,
    fallbackImg: PROGRAM_DETAILS['interior-design'].fallbackImg,
  },
  {
    id: 'ug-photography',
    slug: 'photography',
    level: 'bachelor',
    title: 'Photography',
    campuses: ['chennai', 'bengaluru', 'hyderabad'],
    degreeLinks: [
      { label: 'B.Sc Photography (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
      { label: 'B.Sc Photography (Bengaluru)', degreeParam: 'bsc', campus: 'bengaluru' },
      { label: 'B.A (Hons) Photography & Digital Imaging (Hyderabad)', degreeParam: 'ba-hons', campus: 'hyderabad' },
    ],
    localImg: PROGRAM_DETAILS.photography.localImg,
    fallbackImg: PROGRAM_DETAILS.photography.fallbackImg,
  },
  {
    id: 'ug-visual-media',
    slug: 'visual-media',
    level: 'bachelor',
    title: 'Visual Media',
    campuses: ['chennai'],
    degreeLinks: [
      { label: 'B.Sc Visual Media (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
    ],
    localImg: PROGRAM_DETAILS['visual-media'].localImg,
    fallbackImg: PROGRAM_DETAILS['visual-media'].fallbackImg,
  },
  {
    id: 'ug-media-tech',
    slug: 'multimedia-and-media-technology',
    level: 'bachelor',
    title: 'Media Technology (Multimedia)',
    campuses: ['chennai', 'bengaluru', 'hyderabad'],
    degreeLinks: [
      { label: 'B.Sc Media Technology (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
      { label: 'B.Sc Media Technology (Bengaluru)', degreeParam: 'bsc', campus: 'bengaluru' },
      { label: 'B.A (Hons) Multimedia (Hyderabad)', degreeParam: 'ba-hons', campus: 'hyderabad' },
    ],
    localImg: PROGRAM_DETAILS['multimedia-and-media-technology'].localImg,
    fallbackImg: PROGRAM_DETAILS['multimedia-and-media-technology'].fallbackImg,
  },
  {
    id: 'ug-fashion',
    slug: 'fashion-design',
    level: 'bachelor',
    title: 'Fashion Design',
    campuses: ['chennai', 'bengaluru'],
    degreeLinks: [
      { label: 'B.Sc Fashion Design (Chennai)', degreeParam: 'bsc', campus: 'chennai' },
      { label: 'B.Sc Fashion & Apparel Design (Bengaluru)', degreeParam: 'bsc-apparel', campus: 'bengaluru' },
    ],
    localImg: PROGRAM_DETAILS['fashion-design'].localImg,
    fallbackImg: PROGRAM_DETAILS['fashion-design'].fallbackImg,
  },

  // ---- Master's Degree (2 Disciplines) ----
  {
    id: 'ms-game-tech',
    slug: 'game-design-and-development',
    level: 'master',
    title: 'Game Technology',
    campuses: ['chennai', 'bengaluru'],
    degreeLinks: [
      { label: 'M.Sc Game Technology (Chennai)', degreeParam: 'msc', campus: 'chennai' },
      { label: 'M.Sc Game Technology (Bengaluru)', degreeParam: 'msc', campus: 'bengaluru' },
    ],
    localImg: PROGRAM_DETAILS['game-design-and-development'].localImg,
    fallbackImg: PROGRAM_DETAILS['game-design-and-development'].fallbackImg,
  },
  {
    id: 'ms-multimedia',
    slug: 'multimedia-and-media-technology',
    level: 'master',
    title: 'Multimedia',
    campuses: ['chennai', 'bengaluru', 'hyderabad'],
    degreeLinks: [
      { label: 'M.Sc Multimedia (Chennai)', degreeParam: 'msc', campus: 'chennai' },
      { label: 'M.Sc Multimedia (Bengaluru)', degreeParam: 'msc', campus: 'bengaluru' },
      { label: 'M.A Multimedia (Hyderabad)', degreeParam: 'ma', campus: 'hyderabad' },
    ],
    localImg: PROGRAM_DETAILS['multimedia-and-media-technology'].localImg,
    fallbackImg: PROGRAM_DETAILS['multimedia-and-media-technology'].fallbackImg,
  },

  // ---- PG Professional Programmes (7 Active 1-Year PGPP Tracks) ----
  {
    id: 'pg-animation',
    slug: 'animation',
    level: 'pg',
    title: 'PGPP in Animation',
    campuses: ['chennai', 'bengaluru'],
    degreeLinks: [
      { label: 'PGPP in Animation (Chennai)', degreeParam: 'pgpp', campus: 'chennai' },
      { label: 'PGPP in Animation (Bengaluru)', degreeParam: 'pgpp', campus: 'bengaluru' },
    ],
    localImg: PROGRAM_DETAILS.animation.localImg,
    fallbackImg: PROGRAM_DETAILS.animation.fallbackImg,
  },
  {
    id: 'pg-vfx',
    slug: 'visual-effects',
    level: 'pg',
    title: 'PGPP in Visual Effects',
    campuses: ['chennai', 'bengaluru'],
    degreeLinks: [
      { label: 'PGPP in Visual Effects (Chennai)', degreeParam: 'pgpp', campus: 'chennai' },
      { label: 'PGPP in Visual Effects (Bengaluru)', degreeParam: 'pgpp', campus: 'bengaluru' },
    ],
    localImg: PROGRAM_DETAILS['visual-effects'].localImg,
    fallbackImg: PROGRAM_DETAILS['visual-effects'].fallbackImg,
  },
  {
    id: 'pg-game-design',
    slug: 'game-design-and-development',
    level: 'pg',
    title: 'PGPP in Game Design',
    campuses: ['chennai', 'bengaluru', 'hyderabad'],
    degreeLinks: [
      { label: 'PGPP in Game Design (Chennai)', degreeParam: 'pgpp', campus: 'chennai' },
      { label: 'PGPP in Game Design (Bengaluru)', degreeParam: 'pgpp', campus: 'bengaluru' },
      { label: 'PGPP in Game Design (Hyderabad)', degreeParam: 'pgpp', campus: 'hyderabad' },
    ],
    localImg: PROGRAM_DETAILS['game-design-and-development'].localImg,
    fallbackImg: PROGRAM_DETAILS['game-design-and-development'].fallbackImg,
  },
  {
    id: 'pg-game-dev',
    slug: 'game-programming',
    level: 'pg',
    title: 'PGPP in Game Development',
    campuses: ['chennai', 'hyderabad'],
    degreeLinks: [
      { label: 'PGPP in Game Development (Chennai)', degreeParam: 'pgpp', campus: 'chennai' },
      { label: 'PGPP in Game Development (Hyderabad)', degreeParam: 'pgpp', campus: 'hyderabad' },
    ],
    localImg: PROGRAM_DETAILS['game-programming'].localImg,
    fallbackImg: PROGRAM_DETAILS['game-programming'].fallbackImg,
  },
  {
    id: 'pg-multimedia',
    slug: 'multimedia-and-media-technology',
    level: 'pg',
    title: 'PGPP in Multimedia Technologies',
    campuses: ['chennai', 'bengaluru'],
    degreeLinks: [
      { label: 'PGPP in Multimedia Technologies (Chennai)', degreeParam: 'pgpp', campus: 'chennai' },
      { label: 'PGPP in Multimedia Technologies (Bengaluru)', degreeParam: 'pgpp', campus: 'bengaluru' },
    ],
    localImg: PROGRAM_DETAILS['multimedia-and-media-technology'].localImg,
    fallbackImg: PROGRAM_DETAILS['multimedia-and-media-technology'].fallbackImg,
  },
  {
    id: 'pg-ui-ux',
    slug: 'ui-ux-design',
    level: 'pg',
    title: 'PGPP in UI Design & Development',
    campuses: ['chennai', 'bengaluru', 'hyderabad'],
    degreeLinks: [
      { label: 'PGPP in UI Design & Dev. (Chennai)', degreeParam: 'pgpp', campus: 'chennai' },
      { label: 'PGPP in UI Design & Dev. (Bengaluru)', degreeParam: 'pgpp', campus: 'bengaluru' },
      { label: 'PGPP in UI Design & Dev. (Hyderabad)', degreeParam: 'pgpp', campus: 'hyderabad' },
    ],
    localImg: PROGRAM_DETAILS['ui-ux-design'].localImg,
    fallbackImg: PROGRAM_DETAILS['ui-ux-design'].fallbackImg,
  },
  {
    id: 'pg-interior',
    slug: 'interior-design',
    level: 'pg',
    title: 'PGPP in Interior Design',
    campuses: ['chennai'],
    degreeLinks: [
      { label: 'PGPP in Interior Design (Chennai)', degreeParam: 'pgpp', campus: 'chennai' },
    ],
    localImg: PROGRAM_DETAILS['interior-design'].localImg,
    fallbackImg: PROGRAM_DETAILS['interior-design'].fallbackImg,
  },
];

export function formatCampusLine(campuses: CampusId[]): string {
  return campuses.map((c) => PROGRAM_CAMPUSES[c].shortLabel).join(' - ');
}

export function findProgrammeBySlug(slug: string): ProgrammeDetail | undefined {
  if (slug === '3d-animation') return PROGRAM_DETAILS.animation;
  if (slug === 'film-making') return PROGRAM_DETAILS['visual-media'];
  if (slug === 'advertising-design') return PROGRAM_DETAILS['graphic-design'];
  if (slug === 'game-technology') return PROGRAM_DETAILS['game-design-and-development'];
  if (slug === 'multimedia') return PROGRAM_DETAILS['multimedia-and-media-technology'];
  return PROGRAM_DETAILS[slug];
}

export function isQualificationId(val: string | null | undefined): val is QualificationId {
  return val === 'bachelor' || val === 'pg' || val === 'master';
}

export function isCampusId(val: string | null | undefined): val is CampusId {
  return val === 'chennai' || val === 'bengaluru' || val === 'hyderabad';
}

export function isCampusAvailable(
  programme: ProgrammeDetail,
  level: QualificationId,
  campus: string | null | undefined
): campus is CampusId {
  if (!campus) return false;
  const offering = programme.offerings[level];
  return Boolean(offering && offering.campuses.includes(campus as CampusId));
}

export function getFirstAvailableLevel(programme: ProgrammeDetail): QualificationId {
  if (programme.offerings.bachelor) return 'bachelor';
  if (programme.offerings.master) return 'master';
  return 'pg';
}

/**
 * Resolves the EXACT single CampusQualificationRecord matching the user's
 * selected level, degreeParam, and campus.
 */
export function resolveSelectedRecord(
  programme: ProgrammeDetail,
  level: QualificationId,
  degreeParam?: string | null,
  campusId?: CampusId
): CampusQualificationRecord {
  const offering =
    programme.offerings[level] ?? programme.offerings[getFirstAvailableLevel(programme)]!;
  const records = offering.records;

  // 1. Exact match on both degreeParam AND campusId
  if (degreeParam && campusId) {
    const exact = records.find(
      (r) => r.degreeParam === degreeParam && r.campusIds.includes(campusId)
    );
    if (exact) return exact;
  }

  // 2. Match on campusId first if user explicitly chose a campus
  if (campusId) {
    const byCampus = records.find((r) => r.campusIds.includes(campusId));
    if (byCampus) return byCampus;
  }

  // 3. Match on degreeParam
  if (degreeParam) {
    const byDegree = records.find((r) => r.degreeParam === degreeParam);
    if (byDegree) return byDegree;
  }

  // 4. Default to the first verified record for this level
  return records[0];
}

export function getProgrammeWorkImages(
  slug: string,
  index: number
): { localSrc: string; fallbackSrc: string } {
  const fallbacks = [
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85',
  ];
  return {
    localSrc: `/assets/programs/works/${slug}-0${index + 1}.jpg`,
    fallbackSrc: fallbacks[index % fallbacks.length],
  };
}
