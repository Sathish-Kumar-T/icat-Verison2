export type CampusId = 'chennai' | 'bengaluru' | 'hyderabad';
export type QualificationId = 'bachelor' | 'pg' | 'master';

export interface CampusMeta {
  id: CampusId;
  label: string;
  address: string;
  phone: string;
  localImg: string;
  fallbackImg: string;
}

export interface ProgrammeOffering {
  title: string;
  campuses: CampusId[];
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
  offerings: Partial<Record<QualificationId, ProgrammeOffering>>;
  localImg: string;
  fallbackImg: string;
  localVideo?: string;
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

export const QUALIFICATIONS: { id: QualificationId; label: string }[] = [
  { id: 'bachelor', label: "Bachelor's" },
  { id: 'pg', label: 'PG Professional' },
  { id: 'master', label: "Master's" },
];

export const PROGRAM_CAMPUSES: Record<CampusId, CampusMeta> = {
  chennai: {
    id: 'chennai',
    label: 'Chennai',
    address: '153, Santhome High Road, Mylapore, Chennai 600 004.',
    phone: '044 4293 4293',
    localImg: '/assets/campuses/campus-chennai.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=85',
  },
  bengaluru: {
    id: 'bengaluru',
    label: 'Bengaluru',
    address: '424, Bommanahalli, Hosur Main Road, Bengaluru 560 068.',
    phone: '080 4110 7755',
    localImg: '/assets/campuses/campus-bengaluru.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85',
  },
  hyderabad: {
    id: 'hyderabad',
    label: 'Hyderabad',
    address: 'Bahadurguda, Saroornagar, L.B. Nagar, Hyderabad 500 074.',
    phone: '040 2447 7755',
    localImg: '/assets/campuses/campus-hyderabad.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85',
  },
};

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
    offerings: {
      bachelor: { title: "Bachelor's Degree in Animation", campuses: ['chennai', 'bengaluru', 'hyderabad'] },
      pg: { title: 'PG Professional Program in Animation', campuses: ['chennai', 'bengaluru'] },
    },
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
    offerings: {
      bachelor: { title: "Bachelor's Degree in Visual Effects", campuses: ['chennai', 'bengaluru', 'hyderabad'] },
      pg: { title: 'PG Professional Program in Visual Effects', campuses: ['chennai', 'bengaluru'] },
    },
    localImg: '/assets/programmes/visual-effects.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1200&q=85',
  },
  'visual-media': {
    slug: 'visual-media',
    title: 'Visual Media & Film Making',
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
    offerings: {
      bachelor: { title: "Bachelor's Degree in Visual Media", campuses: ['chennai'] },
    },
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
    offerings: {
      bachelor: { title: "Bachelor's Degree in Media Technology", campuses: ['chennai', 'bengaluru', 'hyderabad'] },
      pg: { title: 'PG Professional Program in Multimedia Technologies', campuses: ['chennai', 'bengaluru'] },
      master: { title: "Master's Degree in Multimedia", campuses: ['chennai', 'bengaluru', 'hyderabad'] },
    },
    localImg: '/assets/programmes/graphic-design.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85',
  },
  'game-art-and-design': {
    slug: 'game-art-and-design',
    title: 'Game Art and Design',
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
    offerings: {
      bachelor: { title: "Bachelor's Degree in Game Art and Design", campuses: ['chennai', 'bengaluru', 'hyderabad'] },
    },
    localImg: '/assets/programmes/game-art-design.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?auto=format&fit=crop&w=1200&q=85',
  },
  'game-design-and-development': {
    slug: 'game-design-and-development',
    title: 'Game Design and Development',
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
    offerings: {
      bachelor: { title: "Bachelor's Degree in Game Design and Development", campuses: ['chennai', 'bengaluru'] },
      pg: { title: 'PG Professional Program in Game Design', campuses: ['chennai', 'bengaluru'] },
      master: { title: "Master's Degree in Game Technology", campuses: ['chennai', 'bengaluru', 'hyderabad'] },
    },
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
    offerings: {
      bachelor: { title: "Bachelor's Degree in Game Programming", campuses: ['chennai', 'hyderabad'] },
      pg: { title: 'PG Professional Program in Game Programming', campuses: ['chennai', 'bengaluru', 'hyderabad'] },
    },
    localImg: '/assets/programmes/game-programming.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=1200&q=85',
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
    offerings: {
      bachelor: { title: "Bachelor's Degree in Graphic Design", campuses: ['chennai', 'bengaluru'] },
    },
    localImg: '/assets/programmes/graphic-design.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=85',
  },
  'advertising-design': {
    slug: 'advertising-design',
    title: 'Advertising Design',
    hero: 'Create campaigns and brand narratives that move audiences.',
    kicker: 'Brand strategy, art direction, copycraft and integrated campaigns',
    intro:
      'Learn how creative agencies conceive, art-direct and produce high-impact campaigns across digital, print, outdoor and film.',
    craft: [
      'Brand & consumer strategy',
      'Concept & copywriting',
      'Art direction & visual systems',
      'Digital & social campaigns',
      'Commercial storytelling',
      'Agency portfolio book',
    ],
    tools: ['Illustrator', 'Photoshop', 'InDesign', 'Figma', 'After Effects', 'Premiere Pro'],
    works: ['Integrated 360 campaign', 'Brand relaunch strategy', 'Commercial storyboard', 'Digital ad system'],
    careers: [
      'Art Director',
      'Creative Strategist',
      'Brand Designer',
      'Visualiser',
      'Campaign Designer',
      'Digital Art Director',
      'Creative Copywriter',
      'Creative Director',
    ],
    offerings: {
      bachelor: { title: "Bachelor's Degree in Advertising Design", campuses: ['chennai', 'bengaluru'] },
    },
    localImg: '/assets/programmes/advertising-design.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=85',
  },
  'ui-ux-design': {
    slug: 'ui-ux-design',
    title: 'UI / UX Design',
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
    offerings: {
      bachelor: { title: "Bachelor's Degree in UI Design and Development", campuses: ['chennai', 'bengaluru', 'hyderabad'] },
      pg: { title: 'PG Professional Program in UI / UX Design', campuses: ['chennai', 'bengaluru', 'hyderabad'] },
    },
    localImg: '/assets/programmes/ui-ux-design.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=85',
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
    tools: ['Lightroom', 'Photoshop', 'Capture One', 'Profoto Lighting', 'Medium Format / Full Frame'],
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
    offerings: {
      bachelor: { title: "Bachelor's Degree in Photography", campuses: ['chennai', 'bengaluru', 'hyderabad'] },
    },
    localImg: '/assets/programmes/photography.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=85',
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
    offerings: {
      bachelor: { title: "Bachelor's Degree in Interior Design", campuses: ['chennai', 'bengaluru'] },
      pg: { title: 'PG Professional Program in Interior Design', campuses: ['chennai'] },
    },
    localImg: '/assets/programmes/interior-design.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85',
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
    offerings: {
      bachelor: { title: "Bachelor's Degree in Fashion Design", campuses: ['chennai', 'bengaluru'] },
    },
    localImg: '/assets/programmes/fashion-design.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=85',
  },
};

export function findProgrammeBySlug(slug: string): ProgrammeDetail | undefined {
  return PROGRAM_DETAILS[slug];
}

export function isQualificationId(val: string | null | undefined): val is QualificationId {
  return val === 'bachelor' || val === 'pg' || val === 'master';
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
  if (programme.offerings.pg) return 'pg';
  return 'master';
}

export function getProgrammeWorkImages(slug: string, index: number): { localSrc: string; fallbackSrc: string } {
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

export function getCampusFacilitySlides(
  campusId: CampusId,
  campusLabel: string,
  programmeTitle: string
): FacilitySlide[] {
  return [
    {
      id: 'workstation',
      num: '01',
      tag: `Digital Production • ${campusLabel} Campus`,
      shortLabel: 'Workstation Lab',
      title: 'Production & Workstation Lab',
      caption: `Calibrated dual-display workstations and pen displays configured for ${programmeTitle.toLowerCase()} pipelines and daily studio critiques.`,
      localSrc: `/assets/facilities/${campusId}-workstation.jpg`,
      fallbackSrc:
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85',
    },
    {
      id: 'capture',
      num: '02',
      tag: `Studio Floor • ${campusLabel} Campus`,
      shortLabel: 'Capture Stage',
      title: 'Capture & Cyclorama Stage',
      caption: 'Dedicated chroma floor, strobe lighting rigs and reference capture space for live-action plates and portfolio shoots.',
      localSrc: `/assets/facilities/${campusId}-capture.jpg`,
      fallbackSrc:
        'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85',
    },
    {
      id: 'atelier',
      num: '03',
      tag: `Maker Space • ${campusLabel} Campus`,
      shortLabel: 'Design Atelier',
      title: 'Design & Concept Atelier',
      caption: 'Open drafting tables, pin-up critique walls and material libraries built for collaborative studio briefs.',
      localSrc: `/assets/facilities/${campusId}-atelier.jpg`,
      fallbackSrc:
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    },
    {
      id: 'theatre',
      num: '04',
      tag: `Screening • ${campusLabel} Campus`,
      shortLabel: 'Critique Theatre',
      title: 'Screening & Critique Theatre',
      caption: 'Colour-accurate projection auditorium for showreel reviews, industry masterclasses and Graduate Showcase screenings.',
      localSrc: `/assets/facilities/${campusId}-theatre.jpg`,
      fallbackSrc:
        'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1200&q=85',
    },
    {
      id: 'campus',
      num: '05',
      tag: `Campus Life • ${campusLabel}`,
      shortLabel: `${campusLabel} Campus`,
      title: `ICAT ${campusLabel} Campus`,
      caption: `Centrally located in ${campusLabel} with student lounges, library resources and direct access to creative studios.`,
      localSrc: PROGRAM_CAMPUSES[campusId].localImg,
      fallbackSrc: PROGRAM_CAMPUSES[campusId].fallbackImg,
    },
  ];
}
