import {
  CampusId,
  ProgrammeDetail,
  QualificationId,
  findProgrammeBySlug,
} from './programDetails';

export interface CreationStageItem {
  num: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
  primaryTool: string;
  layerMode: 'wireframe' | 'sculpt' | 'rig' | 'render';
}

export interface CareerRoleItem {
  title: string;
  summary: string;
  focusTag: string;
}

export interface DisciplineJourneyConfig {
  slug: string;
  disciplineNoun: string;
  heroEyebrowSuffix: string;
  heroHeadline: string;
  heroSubcopy: string;
  transformHeadline: string;
  transformSubcopy: string;
  creationStages: [
    CreationStageItem,
    CreationStageItem,
    CreationStageItem,
    CreationStageItem,
  ];
  journeyHeadline: string;
  studioHeadline: string;
  showcaseSubcopy: string;
  careerRoles: CareerRoleItem[];
  toolPurposes: Record<string, string>;
}

const DEFAULT_CONFIG: DisciplineJourneyConfig = {
  slug: 'animation',
  disciplineNoun: 'animation',
  heroEyebrowSuffix: 'ANIMATION',
  heroHeadline: 'Bring the worlds in your imagination to life.',
  heroSubcopy:
    'Learn to create characters, build digital worlds and bring stories to the screen.',
  transformHeadline: 'Every great animation begins with an idea.',
  transformSubcopy:
    'Discover what goes into creating the worlds you love watching.',
  creationStages: [
    {
      num: '01',
      tag: '01 · Imagine',
      title: 'Character & concept development',
      subtitle: 'Gesture sketches, silhouettes & storyboards',
      description:
        'Explore expressive poses, visual storytelling beats, and character personality sheets before touching a 3D viewport.',
      deliverable: 'Character Turnaround & Storyboard Animatic',
      primaryTool: 'Adobe Creative Cloud',
      layerMode: 'wireframe',
    },
    {
      num: '02',
      tag: '02 · Build',
      title: 'Modelling & digital sculpting',
      subtitle: 'Topology-clean characters & worlds',
      description:
        'Sculpt high-detail anatomy, expressive facial blendshapes, and atmospheric environments built for real studio pipelines.',
      deliverable: 'Production-Ready 3D Character & Environment',
      primaryTool: 'Maya & ZBrush',
      layerMode: 'sculpt',
    },
    {
      num: '03',
      tag: '03 · Animate',
      title: 'Rigging, movement & performance',
      subtitle: 'Weight, timing & acting frame by frame',
      description:
        'Build responsive skeletal rigs and breathe believable emotion, weight, and acting performance into every shot.',
      deliverable: 'Character Acting & Dialogue Shot',
      primaryTool: 'Maya & Toon Boom',
      layerMode: 'rig',
    },
    {
      num: '04',
      tag: '04 · Bring to life',
      title: 'Lighting, rendering & final composition',
      subtitle: 'Cinematic mood, shaders & colour grade',
      description:
        'Shape dramatic studio lighting, surface shaders, and multi-pass compositing into a theatre-ready animated film.',
      deliverable: 'Final Graded Animated Short & Showreel',
      primaryTool: 'DaVinci Resolve & Blender',
      layerMode: 'render',
    },
  ],
  journeyHeadline: 'From learning the fundamentals to creating your own films.',
  studioHeadline: 'Not just learning animation. Experiencing the process of making it.',
  showcaseSubcopy:
    'Explore creative projects, characters, films and digital worlds developed by ICAT students.',
  careerRoles: [
    {
      title: '3D Animator',
      summary: 'Bring characters, creatures and cinematic sequences to life with believable acting.',
      focusTag: 'Performance & Motion',
    },
    {
      title: 'Character Artist',
      summary: 'Design, sculpt and detail memorable heroes and stylised protagonists for film and games.',
      focusTag: 'Anatomy & Sculpting',
    },
    {
      title: 'Modelling Artist',
      summary: 'Build clean, production-ready 3D environments, props and digital worlds.',
      focusTag: '3D World-Building',
    },
    {
      title: 'Lighting Artist',
      summary: 'Craft cinematic mood, depth and visual atmosphere across every shot.',
      focusTag: 'Look-Dev & Atmosphere',
    },
    {
      title: 'Texture Artist',
      summary: 'Paint realistic and stylised surface materials, shaders and weathering details.',
      focusTag: 'Surfacing & Shaders',
    },
    {
      title: 'Animation Film Maker',
      summary: 'Direct and produce original animated stories from storyboard to final grade.',
      focusTag: 'Direction & Storytelling',
    },
  ],
  toolPurposes: {
    Maya: 'Character rigging, keyframe performance and full 3D production pipelines',
    Blender: 'Rapid 3D look-development, grease-pencil storyboarding and real-time rendering',
    'Adobe Creative Cloud': 'Concept painting, texture authoring and editorial post-production',
    'Toon Boom': 'Frame-by-frame 2D character animation and expressive digital ink pipelines',
    ZBrush: 'High-resolution digital sculpting for characters, creatures and organic props',
    'DaVinci Resolve': 'Cinematic colour grading, finishing and final showreel mastering',
  },
};

export const DISCIPLINE_JOURNEYS: Record<string, DisciplineJourneyConfig> = {
  animation: DEFAULT_CONFIG,

  'visual-effects': {
    slug: 'visual-effects',
    disciplineNoun: 'visual effects',
    heroEyebrowSuffix: 'VISUAL EFFECTS',
    heroHeadline: 'Make the impossible look unmistakably real.',
    heroSubcopy:
      'Master digital compositing, dynamic simulations and film-grade VFX pipelines built for cinema.',
    transformHeadline: 'Every invisible VFX shot starts with a raw camera plate.',
    transformSubcopy:
      'See how live-action footage transforms into seamless cinematic spectacle.',
    creationStages: [
      {
        num: '01',
        tag: '01 · Imagine',
        title: 'Pre-vis, plate analysis & concept',
        subtitle: 'Camera lens math, lighting reference & storyboards',
        description:
          'Break down live-action plates, capture on-set HDRI lighting data, and plan invisible digital extensions.',
        deliverable: 'VFX Shot Breakdown & Pre-Vis Animatic',
        primaryTool: '3DEqualizer & Silhouette',
        layerMode: 'wireframe',
      },
      {
        num: '02',
        tag: '02 · Build',
        title: 'Roto, matchmove & CG set extensions',
        subtitle: 'Sub-pixel camera tracking & clean plates',
        description:
          'Reconstruct real-world camera motion in 3D space and isolate foreground actors with surgical precision.',
        deliverable: 'Tracked 3D Scene & Clean Plate Pass',
        primaryTool: '3DEqualizer & Maya',
        layerMode: 'sculpt',
      },
      {
        num: '03',
        tag: '03 · Simulate',
        title: 'Procedural FX, pyro & destruction',
        subtitle: 'Physics-driven particles, smoke, water & cloth',
        description:
          'Engineer believable procedural simulations and multi-pass CG renders that obey real-world physics.',
        deliverable: 'Multi-Pass FX Simulation Cache',
        primaryTool: 'Houdini',
        layerMode: 'rig',
      },
      {
        num: '04',
        tag: '04 · Bring to life',
        title: 'Node-based compositing & colour finish',
        subtitle: 'Deep compositing, grain match & final cinema grade',
        description:
          'Integrate CG layers, atmospheric depth, lens distortion, and colour grading into an undetectable final shot.',
        deliverable: 'Before/After VFX Breakdown Showreel',
        primaryTool: 'Nuke & DaVinci Resolve',
        layerMode: 'render',
      },
    ],
    journeyHeadline: 'From camera fundamentals to producing feature-grade VFX reels.',
    studioHeadline: 'Not just learning VFX tools. Working inside a real post-production pipeline.',
    showcaseSubcopy:
      'Explore compositing breakdowns, FX simulations and cinema-grade shots created by ICAT students.',
    careerRoles: [
      {
        title: 'VFX Compositor',
        summary: 'Seamlessly blend live-action plates with CG elements, matte paintings and FX passes.',
        focusTag: 'Node Compositing',
      },
      {
        title: 'FX Technical Director',
        summary: 'Simulate fire, water, rigid-body destruction and particle systems in Houdini.',
        focusTag: 'Procedural FX',
      },
      {
        title: 'Matchmove Artist',
        summary: 'Solve complex camera and object motion so 3D assets lock onto live footage.',
        focusTag: '3D Tracking',
      },
      {
        title: 'Lighting & Lookdev TD',
        summary: 'Match on-set illumination and physically accurate shaders for photoreal CG.',
        focusTag: 'Photoreal Lighting',
      },
      {
        title: 'Roto & Paint Artist',
        summary: 'Deliver frame-accurate mattes, wire removal and clean-plate restoration.',
        focusTag: 'Prep & Cleanup',
      },
      {
        title: 'Digital Matte Painter',
        summary: 'Create sweeping photorealistic worlds and architectural set extensions.',
        focusTag: 'Environment Extension',
      },
    ],
    toolPurposes: {
      Nuke: 'Industry-standard node-based compositing, keying and deep-image integration',
      Houdini: 'Procedural FX simulations for fire, fluids, particles and destruction',
      Maya: '3D asset layout, camera scene assembly and multi-pass rendering',
      Silhouette: 'Frame-accurate rotoscoping, planar tracking and digital paint cleanup',
      '3DEqualizer': 'Sub-pixel camera matchmoving and lens distortion calibration',
      'DaVinci Resolve': 'ACES colour management, shot matching and final showreel finishing',
    },
  },

  'game-art-and-design': {
    slug: 'game-art-and-design',
    disciplineNoun: 'game art',
    heroEyebrowSuffix: 'GAME ART & DESIGN',
    heroHeadline: 'Sculpt playable worlds players never want to leave.',
    heroSubcopy:
      'Design iconic characters, modular environments and real-time 3D worlds in Unreal Engine.',
    transformHeadline: 'Every playable world begins as a silhouette on paper.',
    transformSubcopy:
      'Follow how concept sketches evolve into real-time, engine-ready game art.',
    creationStages: [
      {
        num: '01',
        tag: '01 · Imagine',
        title: 'Concept art & visual world-building',
        subtitle: 'Silhouettes, colour keys & environmental storytelling',
        description:
          'Establish mood boards, hero character turnarounds, and architectural callouts that guide the entire art team.',
        deliverable: 'Game Art Bible & Concept Sheet',
        primaryTool: 'Photoshop',
        layerMode: 'wireframe',
      },
      {
        num: '02',
        tag: '02 · Build',
        title: 'High-poly sculpting & game topology',
        subtitle: 'ZBrush detailing & optimised real-time meshes',
        description:
          'Sculpt intricate armour, organic anatomy, and modular structures baked onto clean, frame-rate-friendly UVs.',
        deliverable: 'Optimised Hero Asset & LOD Mesh',
        primaryTool: 'ZBrush & Maya',
        layerMode: 'sculpt',
      },
      {
        num: '03',
        tag: '03 · Surface',
        title: 'PBR texturing & custom shaders',
        subtitle: 'Physically based materials, wear & surface story',
        description:
          'Author rich metallic, roughness, and normal maps in Substance 3D so every surface reacts naturally to light.',
        deliverable: '4K PBR Texture & Material Suite',
        primaryTool: 'Substance 3D',
        layerMode: 'rig',
      },
      {
        num: '04',
        tag: '04 · Bring to life',
        title: 'Real-time lighting & Unreal Engine scene',
        subtitle: 'Atmosphere, post-processing & playable showcase',
        description:
          'Assemble modular kits, dynamic Lumen lighting, and atmospheric fog inside Unreal Engine 5.',
        deliverable: 'Playable Real-Time Environment Showcase',
        primaryTool: 'Unreal Engine 5',
        layerMode: 'render',
      },
    ],
    journeyHeadline: 'From foundational anatomy to shipping playable Unreal Engine environments.',
    studioHeadline: 'Not just modelling assets. Building living, playable worlds.',
    showcaseSubcopy:
      'Explore hero characters, weapons, props and real-time environments created by ICAT students.',
    careerRoles: [
      {
        title: 'Environment Artist',
        summary: 'Construct immersive, modular game worlds and architectural landmarks in real time.',
        focusTag: 'World-Building',
      },
      {
        title: '3D Character Artist',
        summary: 'Sculpt, retopologise and texture playable heroes, creatures and NPCs.',
        focusTag: 'Character Sculpting',
      },
      {
        title: 'Concept Artist',
        summary: 'Visualise characters, environments and key art that define a game’s visual identity.',
        focusTag: 'Visual Development',
      },
      {
        title: 'Prop & Weapon Artist',
        summary: 'Craft hard-surface gear, vehicles and interactive hero props with crisp PBR detail.',
        focusTag: 'Hard-Surface Art',
      },
      {
        title: 'Texture & Material Artist',
        summary: 'Author procedural and hand-painted PBR shaders for realistic and stylised worlds.',
        focusTag: 'Surfacing & Shaders',
      },
      {
        title: 'Game Lighting Artist',
        summary: 'Guide player sightlines and emotional tone using real-time engine illumination.',
        focusTag: 'Real-Time Lighting',
      },
    ],
    toolPurposes: {
      'Unreal Engine 5': 'Real-time world assembly, Lumen lighting and playable environment presentation',
      ZBrush: 'High-detail digital sculpting for characters, creatures and organic surfaces',
      'Substance 3D': 'PBR texture painting, procedural materials and normal/roughness baking',
      Maya: 'Clean game-ready retopology, UV unwrapping and modular kit creation',
      Blender: 'Rapid blockouts, hard-surface modelling and look-dev previews',
      Photoshop: 'Concept illustrations, colour keys and custom texture detailing',
    },
  },

  'game-design-and-development': {
    slug: 'game-design-and-development',
    disciplineNoun: 'game design',
    heroEyebrowSuffix: 'GAME DESIGN & DEVELOPMENT',
    heroHeadline: 'Turn bold game ideas into playable experiences.',
    heroSubcopy:
      'Design core gameplay loops, greybox levels and ship playable prototypes across PC, console and mobile.',
    transformHeadline: 'Every unforgettable game begins with a single mechanic.',
    transformSubcopy:
      'See how paper rules evolve into balanced, playtested vertical slices.',
    creationStages: [
      {
        num: '01',
        tag: '01 · Imagine',
        title: 'Core loop & game design document',
        subtitle: 'Player motivation, rulesets & mechanics mapping',
        description:
          'Define the core gameplay loop, risk-reward tension, and system flowcharts before writing engine logic.',
        deliverable: 'Interactive GDD & Systems Flowchart',
        primaryTool: 'Miro & Figma',
        layerMode: 'wireframe',
      },
      {
        num: '02',
        tag: '02 · Build',
        title: 'Level greyboxing & spatial pacing',
        subtitle: 'Sightlines, combat arenas & traversal flow',
        description:
          'Block out playable 3D spaces in-engine to test jump distances, pacing, cover, and player curiosity.',
        deliverable: 'Playable Greybox Level Blockout',
        primaryTool: 'Unreal Engine 5 & Unity',
        layerMode: 'sculpt',
      },
      {
        num: '03',
        tag: '03 · Prototype',
        title: 'Gameplay scripting & economy tuning',
        subtitle: 'Blueprints, C# mechanics & difficulty curves',
        description:
          'Script responsive controls, AI encounters, UI feedback, and balanced progression economies.',
        deliverable: 'Feature-Complete Alpha Prototype',
        primaryTool: 'Blueprints & C#',
        layerMode: 'rig',
      },
      {
        num: '04',
        tag: '04 · Bring to life',
        title: 'Playtesting, juice & vertical slice',
        subtitle: 'Player telemetry, polish & shippable build',
        description:
          'Iterate on live playtester feedback, add audio-visual game feel, and ship a studio-ready vertical slice.',
        deliverable: 'Shippable Playable Vertical Slice',
        primaryTool: 'Unreal Engine 5 & Unity',
        layerMode: 'render',
      },
    ],
    journeyHeadline: 'From paper prototypes to shipping playable vertical slices.',
    studioHeadline: 'Not just playing games. Engineering fun through iterative playtesting.',
    showcaseSubcopy:
      'Explore playable level designs, indie prototypes and vertical slices built by ICAT students.',
    careerRoles: [
      {
        title: 'Game Designer',
        summary: 'Architect core gameplay mechanics, player progression and engaging game loops.',
        focusTag: 'Core Mechanics',
      },
      {
        title: 'Level Designer',
        summary: 'Craft memorable spatial journeys, pacing, encounters and environmental puzzles.',
        focusTag: 'Spatial Storytelling',
      },
      {
        title: 'Systems & Economy Designer',
        summary: 'Balance combat stats, rewards, progression curves and live-ops economies.',
        focusTag: 'Systems & Balancing',
      },
      {
        title: 'Narrative Designer',
        summary: 'Weave interactive world lore, branching dialogue and quest structures into play.',
        focusTag: 'Interactive Story',
      },
      {
        title: 'Technical Game Designer',
        summary: 'Bridge design and engineering with rapid Blueprint and C# gameplay prototypes.',
        focusTag: 'Engine Prototyping',
      },
      {
        title: 'Game Producer',
        summary: 'Lead sprint milestones, cross-discipline teams and playtest deliverables.',
        focusTag: 'Production & Agile',
      },
    ],
    toolPurposes: {
      'Unreal Engine 5': '3D level greyboxing, lighting and rapid Blueprint gameplay prototyping',
      Unity: 'Cross-platform mobile, PC and indie game prototyping and build deployment',
      Blueprints: 'Visual scripting for interactive mechanics, triggers and AI behaviours',
      'C#': 'Clean gameplay logic, UI state systems and custom designer tools',
      Figma: 'HUD wireframes, diegetic menus and interactive player onboarding flows',
      Miro: 'Core loop mapping, economy balancing trees and level pacing beats',
    },
  },

  'game-programming': {
    slug: 'game-programming',
    disciplineNoun: 'game programming',
    heroEyebrowSuffix: 'GAME PROGRAMMING',
    heroHeadline: 'Engineer the code, physics and engines behind modern games.',
    heroSubcopy:
      'Master C++, C#, AI systems, shaders and multiplayer architecture for interactive studios.',
    transformHeadline: 'Every responsive frame runs on clean real-time engineering.',
    transformSubcopy:
      'See how algorithms and engine architecture power seamless player experiences.',
    creationStages: [
      {
        num: '01',
        tag: '01 · Architect',
        title: 'Game math, vectors & system design',
        subtitle: '3D linear algebra, state machines & clean patterns',
        description:
          'Design decoupled gameplay architecture, deterministic physics math, and modular component systems.',
        deliverable: 'Technical Architecture & Math Sandbox',
        primaryTool: 'C++ & Visual Studio',
        layerMode: 'wireframe',
      },
      {
        num: '02',
        tag: '02 · Build',
        title: 'Core gameplay & AI behaviour',
        subtitle: 'Pathfinding, combat controllers & custom tools',
        description:
          'Program responsive character controllers, behaviour trees, and designer-friendly editor tools.',
        deliverable: 'Custom Gameplay & AI Framework',
        primaryTool: 'Unreal Engine (C++) & Unity',
        layerMode: 'sculpt',
      },
      {
        num: '03',
        tag: '03 · Render & Sync',
        title: 'Custom shaders & multiplayer networking',
        subtitle: 'HLSL graphics pipelines & low-latency replication',
        description:
          'Write GPU shaders for real-time visual effects and synchronise client-server multiplayer state.',
        deliverable: 'Networked Multiplayer & Shader Demo',
        primaryTool: 'HLSL & C#',
        layerMode: 'rig',
      },
      {
        num: '04',
        tag: '04 · Bring to life',
        title: 'Profiling, optimisation & release build',
        subtitle: '60+ FPS frame budgeting & cross-platform shipping',
        description:
          'Profile CPU/GPU bottlenecks, eliminate memory leaks, and ship a rock-solid playable game build.',
        deliverable: 'Optimised Shippable Game Build & Git Repo',
        primaryTool: 'Git & Engine Profilers',
        layerMode: 'render',
      },
    ],
    journeyHeadline: 'From foundational C++ & game math to shipping optimised multiplayer builds.',
    studioHeadline: 'Not just writing scripts. Engineering real-time interactive systems.',
    showcaseSubcopy:
      'Explore gameplay frameworks, AI prototypes, shaders and shipped builds engineered by ICAT students.',
    careerRoles: [
      {
        title: 'Gameplay Programmer',
        summary: 'Implement responsive player controls, combat systems, cameras and game rules.',
        focusTag: 'Core Gameplay Code',
      },
      {
        title: 'Unreal C++ Engineer',
        summary: 'Build high-performance Unreal Engine systems, plugins and replicated gameplay.',
        focusTag: 'C++ & Unreal',
      },
      {
        title: 'Unity Developer',
        summary: 'Architect cross-platform mobile, PC and interactive experiences in C#.',
        focusTag: 'C# & Unity',
      },
      {
        title: 'AI Programmer',
        summary: 'Develop navigation meshes, behaviour trees and tactical enemy decision systems.',
        focusTag: 'Game AI',
      },
      {
        title: 'Graphics & Shader Programmer',
        summary: 'Write custom HLSL shaders, post-processing effects and rendering optimisations.',
        focusTag: 'Real-Time Graphics',
      },
      {
        title: 'XR / AR Interactive Developer',
        summary: 'Build spatial computing, VR simulation and real-time 3D enterprise applications.',
        focusTag: 'Spatial & XR',
      },
    ],
    toolPurposes: {
      Unity: 'Rapid C# gameplay engineering, physics integration and multi-platform builds',
      'Unreal Engine (C++)': 'AAA-grade C++ engine architecture, replication and performance tuning',
      'C#': 'Object-oriented gameplay systems, editor scripting and UI logic',
      'Visual Studio': 'Debugging, memory profiling and structured software development',
      Git: 'Collaborative version control, branching workflows and code reviews',
      'HLSL / Shaders': 'Custom GPU surface shaders, lighting models and visual effects',
    },
  },

  'ui-ux-design': {
    slug: 'ui-ux-design',
    disciplineNoun: 'UI/UX design',
    heroEyebrowSuffix: 'UI/UX DESIGN',
    heroHeadline: 'Design digital products people intuitively love to use.',
    heroSubcopy:
      'Master user research, scalable design systems, interactive prototyping and front-end craft.',
    transformHeadline: 'Every seamless app begins with human empathy.',
    transformSubcopy:
      'See how raw user research evolves into polished, tested digital products.',
    creationStages: [
      {
        num: '01',
        tag: '01 · Discover',
        title: 'User research & problem framing',
        subtitle: 'Interviews, journey maps & information architecture',
        description:
          'Uncover real user pain points through field interviews, competitive audits, and clear task flows.',
        deliverable: 'UX Research Deck & User Journey Map',
        primaryTool: 'FigJam & Maze',
        layerMode: 'wireframe',
      },
      {
        num: '02',
        tag: '02 · Structure',
        title: 'Wireframing & interaction flows',
        subtitle: 'Low-fidelity architecture & rapid usability validation',
        description:
          'Structure intuitive navigation, clear hierarchy, and friction-free onboarding flows before visual styling.',
        deliverable: 'Interactive Low-Fi Wireframe Flow',
        primaryTool: 'Figma',
        layerMode: 'sculpt',
      },
      {
        num: '03',
        tag: '03 · Systematise',
        title: 'Visual UI & component design systems',
        subtitle: 'Typography scales, tokens, accessibility & dark/light modes',
        description:
          'Craft accessible colour tokens, auto-layout component libraries, and responsive multi-device interfaces.',
        deliverable: 'Tokenised Figma Design System',
        primaryTool: 'Figma & Adobe XD',
        layerMode: 'rig',
      },
      {
        num: '04',
        tag: '04 · Bring to life',
        title: 'Micro-interactions, testing & front-end',
        subtitle: 'Motion prototypes, user testing & live web builds',
        description:
          'Validate high-fidelity interactive prototypes with real users and ship responsive front-end experiences.',
        deliverable: 'Shipped Case Study & Live Prototype',
        primaryTool: 'Framer & HTML / CSS / React',
        layerMode: 'render',
      },
    ],
    journeyHeadline: 'From user empathy to shipping complete product design case studies.',
    studioHeadline: 'Not just drawing screens. Solving real human problems with design.',
    showcaseSubcopy:
      'Explore mobile apps, SaaS platforms, design systems and interactive prototypes built by ICAT students.',
    careerRoles: [
      {
        title: 'UI / UX Designer',
        summary: 'Design end-to-end mobile and web interfaces grounded in user research and craft.',
        focusTag: 'End-to-End Product',
      },
      {
        title: 'Product Designer',
        summary: 'Own product discovery, user flows, prototyping and iterative feature launches.',
        focusTag: 'Product Strategy',
      },
      {
        title: 'UX Researcher',
        summary: 'Lead user interviews, usability testing and behavioural insights that guide teams.',
        focusTag: 'Human Insights',
      },
      {
        title: 'Interaction & Motion Designer',
        summary: 'Choreograph tactile micro-interactions, transitions and responsive prototypes.',
        focusTag: 'Micro-Motion',
      },
      {
        title: 'Design Systems Lead',
        summary: 'Architect scalable multi-platform component libraries and UI tokens.',
        focusTag: 'Systems Architecture',
      },
      {
        title: 'UI Front-End Developer',
        summary: 'Translate Figma systems into accessible, responsive HTML, CSS and React interfaces.',
        focusTag: 'Design Engineering',
      },
    ],
    toolPurposes: {
      Figma: 'Collaborative wireframing, auto-layout UI components and interactive prototyping',
      Framer: 'High-craft interactive web publishing, spring physics and live responsive sites',
      'Adobe XD': 'Interface design, vector iconography and stakeholder review flows',
      'HTML / CSS / React': 'Front-end implementation literacy for seamless developer handoff',
      Maze: 'Unmoderated usability testing, heatmaps and task-completion validation',
      FigJam: 'Affinity mapping, user journey workshops and information architecture sprints',
    },
  },

  'graphic-design': {
    slug: 'graphic-design',
    disciplineNoun: 'graphic design',
    heroEyebrowSuffix: 'GRAPHIC DESIGN',
    heroHeadline: 'Shape iconic brands, typography and visual systems.',
    heroSubcopy:
      'Master visual identity, editorial craft, tactile packaging and art direction that command attention.',
    transformHeadline: 'Every memorable brand starts with a sharp visual idea.',
    transformSubcopy:
      'See how strategic positioning transforms into cohesive brand worlds.',
    creationStages: [
      {
        num: '01',
        tag: '01 · Imagine',
        title: 'Brand strategy, research & sketchbooks',
        subtitle: 'Visual semiotics, mood boards & conceptual directions',
        description:
          'Decode brand audiences and explore dozens of hand-drawn symbol, grid, and storytelling directions.',
        deliverable: 'Brand Strategy & Concept Moodboard',
        primaryTool: 'Illustrator',
        layerMode: 'wireframe',
      },
      {
        num: '02',
        tag: '02 · Construct',
        title: 'Typography, grids & logo systems',
        subtitle: 'Custom letterforms, geometric marks & modular grids',
        description:
          'Engineer optical balance, bespoke typographic hierarchies, and responsive brand marks.',
        deliverable: 'Master Logo & Typography System',
        primaryTool: 'Illustrator & InDesign',
        layerMode: 'sculpt',
      },
      {
        num: '03',
        tag: '03 · Materialise',
        title: 'Packaging, print craft & editorial',
        subtitle: 'Dielines, tactile substrates & multi-page publications',
        description:
          'Translate identity systems onto structural packaging, books, posters, and physical brand touchpoints.',
        deliverable: 'Structural Packaging & Editorial Spreads',
        primaryTool: 'InDesign & Dimension',
        layerMode: 'rig',
      },
      {
        num: '04',
        tag: '04 · Bring to life',
        title: 'Motion identity & campaign rollout',
        subtitle: 'Kinetic typography, digital campaigns & brand guidelines',
        description:
          'Animate brand systems for digital screens and compile an agency-grade visual identity manual.',
        deliverable: 'Complete Brand Identity & Campaign Book',
        primaryTool: 'Photoshop & After Effects',
        layerMode: 'render',
      },
    ],
    journeyHeadline: 'From foundational typography to directing complete brand & packaging systems.',
    studioHeadline: 'Not just making graphics. Building visual languages that move culture.',
    showcaseSubcopy:
      'Explore brand identities, packaging collections, editorial books and campaigns created by ICAT students.',
    careerRoles: [
      {
        title: 'Brand Identity Designer',
        summary: 'Create distinctive visual identities, logos and comprehensive brand guidelines.',
        focusTag: 'Brand Systems',
      },
      {
        title: 'Graphic Designer',
        summary: 'Craft compelling visual communication across print, digital, social and experiential media.',
        focusTag: 'Visual Communication',
      },
      {
        title: 'Art Director',
        summary: 'Lead campaign concepts, photo shoots and cohesive visual storytelling for agencies.',
        focusTag: 'Creative Direction',
      },
      {
        title: 'Packaging Designer',
        summary: 'Design structural forms, tactile finishes and shelf-defining retail packaging.',
        focusTag: 'Packaging Craft',
      },
      {
        title: 'Editorial & Publication Designer',
        summary: 'Choreograph grid systems, typography and imagery for magazines and books.',
        focusTag: 'Editorial & Print',
      },
      {
        title: 'Illustrator & Visual Artist',
        summary: 'Develop signature illustration styles for publishing, merchandise and campaigns.',
        focusTag: 'Illustration',
      },
    ],
    toolPurposes: {
      Illustrator: 'Precision vector identity marks, custom letterforms and packaging dielines',
      Photoshop: 'High-craft key visuals, photo manipulation and digital campaign artwork',
      InDesign: 'Multi-page editorial layouts, brand manuals and print-ready typography',
      Figma: 'Digital brand systems, social campaign templates and collaborative critiques',
      'After Effects': 'Kinetic typography and motion-led brand identity systems',
      Dimension: 'Photorealistic 3D packaging mockups and material finish visualisation',
    },
  },

  'interior-design': {
    slug: 'interior-design',
    disciplineNoun: 'interior design',
    heroEyebrowSuffix: 'INTERIOR DESIGN',
    heroHeadline: 'Transform physical spaces with light, form and material.',
    heroSubcopy:
      'Design residential, hospitality and commercial environments through spatial planning, BIM and 3D visualisation.',
    transformHeadline: 'Every inspiring space begins with how people move and feel.',
    transformSubcopy:
      'Follow a spatial concept from hand-drafted plans to photorealistic architectural walkthroughs.',
    creationStages: [
      {
        num: '01',
        tag: '01 · Envision',
        title: 'Spatial zoning & concept narratives',
        subtitle: 'Anthropometrics, circulation flow & mood boards',
        description:
          'Analyse site daylight, human movement, and functional zoning through sketches and physical scale models.',
        deliverable: 'Spatial Concept & Zoning Diagrams',
        primaryTool: 'SketchUp',
        layerMode: 'wireframe',
      },
      {
        num: '02',
        tag: '02 · Draft',
        title: 'CAD documentation & BIM detailing',
        subtitle: 'Working drawings, joinery details & Revit models',
        description:
          'Produce construction-ready floor plans, reflected ceiling plans, and custom furniture millwork drawings.',
        deliverable: 'Working Drawing Set & BIM Model',
        primaryTool: 'AutoCAD & Revit',
        layerMode: 'sculpt',
      },
      {
        num: '03',
        tag: '03 · Curate',
        title: 'Materials, lighting & bespoke furniture',
        subtitle: 'Tactile finishes, acoustic balance & artificial lighting',
        description:
          'Specify sustainable timber, stone, textiles, and layered lighting fixtures that define spatial atmosphere.',
        deliverable: 'Material Palette & Custom Furniture Spec',
        primaryTool: '3ds Max',
        layerMode: 'rig',
      },
      {
        num: '04',
        tag: '04 · Bring to life',
        title: 'Photorealistic 3D renders & walkthrough',
        subtitle: 'Ray-traced daylighting & immersive client presentation',
        description:
          'Render photorealistic interior perspectives and real-time walkthroughs ready for client sign-off.',
        deliverable: 'Photoreal 3D Walkthrough & Design Portfolio',
        primaryTool: 'V-Ray & Lumion',
        layerMode: 'render',
      },
    ],
    journeyHeadline: 'From spatial drafting to designing complete hospitality & commercial interiors.',
    studioHeadline: 'Not just decorating rooms. Engineering human-centric spatial experiences.',
    showcaseSubcopy:
      'Explore residential concepts, hospitality interiors, furniture prototypes and 3D walkthroughs by ICAT students.',
    careerRoles: [
      {
        title: 'Interior Designer',
        summary: 'Design residential, hospitality and workplace interiors from concept to site execution.',
        focusTag: 'Spatial Design',
      },
      {
        title: 'Spatial & Retail Designer',
        summary: 'Create experiential flagship stores, exhibitions and brand environments.',
        focusTag: 'Experiential Spaces',
      },
      {
        title: 'Furniture & Product Designer',
        summary: 'Prototype bespoke seating, lighting and modular furniture pieces.',
        focusTag: 'Furniture Craft',
      },
      {
        title: '3D Architectural Visualiser',
        summary: 'Produce photorealistic interior renders and real-time walkthroughs for studios.',
        focusTag: '3D Visualisation',
      },
      {
        title: 'Lighting & Material Consultant',
        summary: 'Curate architectural lighting schemes and sustainable material specifications.',
        focusTag: 'Lighting & Finishes',
      },
      {
        title: 'Set & Exhibition Designer',
        summary: 'Design immersive sets for film, theatre, museums and cultural festivals.',
        focusTag: 'Set & Scenography',
      },
    ],
    toolPurposes: {
      AutoCAD: 'Precision 2D floor plans, elevations, sections and construction working drawings',
      SketchUp: 'Rapid 3D spatial massing, daylight studies and interior layout exploration',
      Revit: 'Building Information Modelling (BIM) and coordinated architectural documentation',
      '3ds Max': 'Detailed interior furniture modelling and complex architectural geometry',
      'V-Ray': 'Physically accurate ray-traced lighting, materials and photorealistic renders',
      Lumion: 'Real-time architectural walkthroughs and atmospheric landscape integration',
    },
  },

  photography: {
    slug: 'photography',
    disciplineNoun: 'photography',
    heroEyebrowSuffix: 'PHOTOGRAPHY',
    heroHeadline: 'Master light, composition and commercial visual storytelling.',
    heroSubcopy:
      'Shoot in professional cyclorama studios and on location across fashion, product, architecture and documentary.',
    transformHeadline: 'Every iconic photograph is sculpted with light before the shutter clicks.',
    transformSubcopy:
      'See how lighting ratios, lens choice and colour craft turn a frame into an editorial story.',
    creationStages: [
      {
        num: '01',
        tag: '01 · Pre-Visualise',
        title: 'Visual treatment & lighting diagrams',
        subtitle: 'Storyboarding, casting, styling & location scouting',
        description:
          'Plan shoot treatments, lens focal lengths, and multi-strobe lighting plots tailored to the creative brief.',
        deliverable: 'Shoot Treatment & Lighting Plot',
        primaryTool: 'Full-Frame & Medium Format',
        layerMode: 'wireframe',
      },
      {
        num: '02',
        tag: '02 · Sculpt Light',
        title: 'Studio strobes & natural light control',
        subtitle: 'Modifiers, reflectors, specular highlights & shadow depth',
        description:
          'Shape key, fill, rim, and practical light in cyclorama studios for fashion portraits and tabletop products.',
        deliverable: 'Tethered RAW Studio Contact Sheet',
        primaryTool: 'Profoto Lighting',
        layerMode: 'sculpt',
      },
      {
        num: '03',
        tag: '03 · Capture',
        title: 'Direction, timing & tethered capture',
        subtitle: 'Subject performance, micro-composition & exposure precision',
        description:
          'Direct models, freeze high-speed motion, and review real-time tethered captures with art directors.',
        deliverable: 'Curated Hero Selects & Editorial Sequence',
        primaryTool: 'Capture One',
        layerMode: 'rig',
      },
      {
        num: '04',
        tag: '04 · Bring to life',
        title: 'Colour grading, retouching & exhibition print',
        subtitle: 'Non-destructive skin/product retouching & fine-art print',
        description:
          'Refine tonal curves, colour harmony, and archival print profiles for magazines, campaigns, and exhibitions.',
        deliverable: 'Exhibition Print Portfolio & Lookbook',
        primaryTool: 'Lightroom & Photoshop',
        layerMode: 'render',
      },
    ],
    journeyHeadline: 'From manual exposure mastery to shooting commercial campaigns & exhibitions.',
    studioHeadline: 'Not just taking pictures. Directing light, emotion and commercial campaigns.',
    showcaseSubcopy:
      'Explore fashion editorials, tabletop product shoots, architecture and documentary essays by ICAT students.',
    careerRoles: [
      {
        title: 'Commercial & Advertising Photographer',
        summary: 'Shoot high-impact brand campaigns for agencies, consumer brands and billboards.',
        focusTag: 'Commercial Campaigns',
      },
      {
        title: 'Fashion & Editorial Photographer',
        summary: 'Direct lookbooks, magazine spreads and designer runway narratives.',
        focusTag: 'Fashion & Portrait',
      },
      {
        title: 'Product & Tabletop Photographer',
        summary: 'Master precision studio lighting for luxury goods, food, tech and e-commerce.',
        focusTag: 'Studio Product',
      },
      {
        title: 'Documentary & Photojournalist',
        summary: 'Tell authentic human and cultural stories for publications and global media.',
        focusTag: 'Documentary Story',
      },
      {
        title: 'High-End Digital Retoucher',
        summary: 'Deliver colour-accurate post-production and compositing for global studios.',
        focusTag: 'Post & Colour',
      },
      {
        title: 'Architectural & Interior Photographer',
        summary: 'Capture spatial geometry and natural light for architects and hospitality brands.',
        focusTag: 'Architecture',
      },
    ],
    toolPurposes: {
      Lightroom: 'RAW catalogue management, colour grading and cohesive editorial series toning',
      Photoshop: 'High-end frequency separation retouching, compositing and print preparation',
      'Capture One': 'Tethered studio shooting, precision colour profiles and live client review',
      'Profoto Lighting': 'Studio strobe shaping, high-speed sync and commercial lighting setups',
      'Full-Frame & Medium Format': 'Optical mastery across prime lenses, tilt-shift and studio cameras',
    },
  },

  'visual-media': {
    slug: 'visual-media',
    disciplineNoun: 'visual media',
    heroEyebrowSuffix: 'VISUAL MEDIA & FILMMAKING',
    heroHeadline: 'Direct, shoot and edit stories built for the big screen.',
    heroSubcopy:
      'Master screenplay, cinematography, sound design and post-production inside hands-on film crews.',
    transformHeadline: 'Every unforgettable film begins on a blank script page.',
    transformSubcopy:
      'Follow a story from screenplay and shot list to cinema-graded sound and picture.',
    creationStages: [
      {
        num: '01',
        tag: '01 · Write & Plan',
        title: 'Screenplay, storyboards & shot lists',
        subtitle: 'Dramatic structure, visual grammar & director’s lookbook',
        description:
          'Develop original scripts, shot-by-shot storyboards, and production schedules with your crew.',
        deliverable: 'Shooting Script & Director’s Lookbook',
        primaryTool: 'Premiere Pro',
        layerMode: 'wireframe',
      },
      {
        num: '02',
        tag: '02 · Shoot',
        title: 'Cinematography, lighting & blocking',
        subtitle: 'Camera movement, lens language & on-set direction',
        description:
          'Operate cinema cameras, shape dramatic set lighting, and direct actors across studio and location shoots.',
        deliverable: 'RAW Cinema Footage & Sync Sound',
        primaryTool: 'Cinema Cameras',
        layerMode: 'sculpt',
      },
      {
        num: '03',
        tag: '03 · Cut & Score',
        title: 'Narrative editing & immersive sound design',
        subtitle: 'Pacing, rhythm, foley, dialogue mix & score',
        description:
          'Shape emotional rhythm in the edit suite and layer multi-track foley, ambience, and sound effects.',
        deliverable: 'Picture-Locked Cut & 5.1 Sound Mix',
        primaryTool: 'Premiere Pro & Pro Tools',
        layerMode: 'rig',
      },
      {
        num: '04',
        tag: '04 · Bring to life',
        title: 'DI colour grading & festival master',
        subtitle: 'Cinematic look creation, VFX cleanup & DCP delivery',
        description:
          'Grade skin tones and atmosphere in DaVinci Resolve to deliver a festival-ready capstone film.',
        deliverable: 'Capstone Short Film & Showreel',
        primaryTool: 'DaVinci Resolve & After Effects',
        layerMode: 'render',
      },
    ],
    journeyHeadline: 'From visual grammar to directing & grading your capstone short film.',
    studioHeadline: 'Not just studying cinema. Running real production crews from semester one.',
    showcaseSubcopy:
      'Explore narrative short films, documentaries, music videos and commercials produced by ICAT students.',
    careerRoles: [
      {
        title: 'Film & Commercial Director',
        summary: 'Lead creative vision, actor performance and visual storytelling from script to screen.',
        focusTag: 'Direction',
      },
      {
        title: 'Director of Photography (Cinematographer)',
        summary: 'Craft camera movement, lens choice and cinematic lighting on set.',
        focusTag: 'Cinematography',
      },
      {
        title: 'Narrative & Commercial Editor',
        summary: 'Shape pacing, emotion and story structure across films, OTT series and ads.',
        focusTag: 'Film Editing',
      },
      {
        title: 'DI Colourist',
        summary: 'Create signature visual looks and colour continuity for cinema and streaming.',
        focusTag: 'Colour Grading',
      },
      {
        title: 'Sound Designer & Audio Engineer',
        summary: 'Build immersive sonic worlds through foley, dialogue editing and spatial mixing.',
        focusTag: 'Sound Post',
      },
      {
        title: 'Creative Producer',
        summary: 'Manage budgets, crews, locations and post-production pipelines for media studios.',
        focusTag: 'Film Production',
      },
    ],
    toolPurposes: {
      'Premiere Pro': 'Multi-cam narrative editing, pacing cuts and broadcast delivery workflows',
      'DaVinci Resolve': 'Professional DI colour grading, node trees and cinema finishing',
      'After Effects': 'Title sequences, motion graphics and seamless invisible shot cleanup',
      'Pro Tools': 'Industry-standard dialogue editing, foley layering and surround mixing',
      'Cinema Cameras': 'Hands-on mastery of cinema sensors, prime lenses, rigs and lighting',
      Audition: 'Location audio cleanup, voiceover mastering and sound design',
    },
  },

  'multimedia-and-media-technology': {
    slug: 'multimedia-and-media-technology',
    disciplineNoun: 'media technology',
    heroEyebrowSuffix: 'MEDIA TECHNOLOGY & MULTIMEDIA',
    heroHeadline: 'Bridge graphic design, motion and interactive 3D media.',
    heroSubcopy:
      'Build a versatile studio portfolio spanning visual identity, motion graphics, UI and 3D content.',
    transformHeadline: 'Modern storytelling lives across screens, motion and 3D.',
    transformSubcopy:
      'See how a single brand or story comes alive across graphic, motion and interactive formats.',
    creationStages: [
      {
        num: '01',
        tag: '01 · Imagine',
        title: 'Cross-media concept & visual strategy',
        subtitle: 'Typography, visual systems & storyboarding',
        description:
          'Develop unified visual concepts designed to scale seamlessly from print and social to motion and web.',
        deliverable: 'Visual Direction & Styleframes',
        primaryTool: 'Adobe Creative Cloud',
        layerMode: 'wireframe',
      },
      {
        num: '02',
        tag: '02 · Design',
        title: 'Interactive UI & graphic systems',
        subtitle: 'Digital interfaces, editorial layouts & vector craft',
        description:
          'Design crisp digital product interfaces and bold graphic assets grounded in grid and colour theory.',
        deliverable: 'Interactive UI & Brand Asset Kit',
        primaryTool: 'Figma & Adobe Creative Cloud',
        layerMode: 'sculpt',
      },
      {
        num: '03',
        tag: '03 · Animate & 3D',
        title: 'Motion graphics & 3D content creation',
        subtitle: 'Kinetic typography, broadcast packages & 3D product scenes',
        description:
          'Combine 2D motion choreography with 3D lighting and camera moves for dynamic digital storytelling.',
        deliverable: 'Broadcast Motion & 3D Product Sequence',
        primaryTool: 'After Effects, Blender & Cinema 4D',
        layerMode: 'rig',
      },
      {
        num: '04',
        tag: '04 · Bring to life',
        title: 'Multi-platform campaign & showreel',
        subtitle: 'Audio-visual sync, finishing & cross-channel launch',
        description:
          'Deliver a cohesive multi-format campaign and versatile showreel built for modern creative agencies.',
        deliverable: 'Multi-Disciplinary Showreel & Case Study',
        primaryTool: 'Premiere Pro & After Effects',
        layerMode: 'render',
      },
    ],
    journeyHeadline: 'From visual fundamentals to directing multi-platform motion & digital campaigns.',
    studioHeadline: 'Not limited to one medium. Mastering the full digital creative toolkit.',
    showcaseSubcopy:
      'Explore motion graphics, 3D brand films, interactive UI and multimedia campaigns by ICAT students.',
    careerRoles: [
      {
        title: 'Motion Graphic Designer',
        summary: 'Design kinetic brand identities, broadcast graphics and social motion campaigns.',
        focusTag: 'Motion Design',
      },
      {
        title: 'Multimedia Specialist',
        summary: 'Deliver cross-disciplinary visual content spanning video, graphics, UI and 3D.',
        focusTag: 'Cross-Media Craft',
      },
      {
        title: '3D Generalist',
        summary: 'Model, texture, animate and render 3D product visuals and explainer films.',
        focusTag: '3D Content',
      },
      {
        title: 'Visual & Digital Designer',
        summary: 'Create high-impact digital campaigns, web experiences and brand storytelling.',
        focusTag: 'Digital Brand',
      },
      {
        title: 'Creative Technologist',
        summary: 'Blend interactive design, motion and emerging media for experiential brands.',
        focusTag: 'Interactive Media',
      },
      {
        title: 'Art Director (Digital)',
        summary: 'Lead multi-channel visual campaigns across streaming, web and social platforms.',
        focusTag: 'Campaign Direction',
      },
    ],
    toolPurposes: {
      'Adobe Creative Cloud': 'Integrated vector, raster, editorial and audio-visual production workflows',
      'After Effects': '2D/3D motion graphics, kinetic typography and broadcast compositing',
      Figma: 'Interactive web/app prototypes and collaborative digital design systems',
      Blender: '3D modelling, procedural shaders and real-time motion rendering',
      'Cinema 4D': 'Broadcast 3D motion graphics, mograph effectors and product animation',
      'Premiere Pro': 'Video storytelling, pacing edits and multi-format campaign exports',
    },
  },

  'fashion-design': {
    slug: 'fashion-design',
    disciplineNoun: 'fashion design',
    heroEyebrowSuffix: 'FASHION DESIGN',
    heroHeadline: 'Take original collections from sketch and drape to the runway.',
    heroSubcopy:
      'Master textile craft, pattern engineering, 3D garment simulation and editorial collection direction.',
    transformHeadline: 'Every runway silhouette begins with a line, a weave and a drape.',
    transformSubcopy:
      'Follow a fashion collection from textile research to constructed couture and lookbook.',
    creationStages: [
      {
        num: '01',
        tag: '01 · Imagine',
        title: 'Trend forecasting & fashion illustration',
        subtitle: 'Cultural research, silhouette exploration & colour stories',
        description:
          'Research global fashion movements, develop original croquis illustrations, and define your collection narrative.',
        deliverable: 'Collection Concept Board & Croquis Book',
        primaryTool: 'Illustrator & Photoshop',
        layerMode: 'wireframe',
      },
      {
        num: '02',
        tag: '02 · Drape & Draft',
        title: 'Pattern making, textiles & 3D draping',
        subtitle: 'Flat patterns, surface embellishment & virtual fit simulation',
        description:
          'Engineer precision patterns on dress forms and test fabric drape digitally in CLO 3D before cutting.',
        deliverable: 'Master Patterns, Swatches & CLO 3D Fit',
        primaryTool: 'CLO 3D & Draping Forms',
        layerMode: 'sculpt',
      },
      {
        num: '03',
        tag: '03 · Construct',
        title: 'Garment construction & couture finishing',
        subtitle: 'Industrial tailoring, seams, linings & artisanal detail',
        description:
          'Construct structured tailoring and fluid silhouettes on industrial machines with studio master tailors.',
        deliverable: 'Constructed Capsule Garments & Tech Pack',
        primaryTool: 'Industrial Juki Machines',
        layerMode: 'rig',
      },
      {
        num: '04',
        tag: '04 · Bring to life',
        title: 'Runway showcase & editorial lookbook',
        subtitle: 'Styling, model casting, studio photography & runway',
        description:
          'Direct your graduation runway presentation and shoot a publication-ready editorial lookbook.',
        deliverable: 'Graduation Runway Line & Lookbook',
        primaryTool: 'Photoshop & CLO 3D',
        layerMode: 'render',
      },
    ],
    journeyHeadline: 'From foundational draping & textiles to presenting your graduation runway line.',
    studioHeadline: 'Not just sketching clothes. Engineering, constructing and launching collections.',
    showcaseSubcopy:
      'Explore runway capsule collections, textile craft studies, 3D garments and lookbooks by ICAT students.',
    careerRoles: [
      {
        title: 'Fashion Designer',
        summary: 'Conceptualise and launch seasonal prêt-à-porter and couture apparel collections.',
        focusTag: 'Apparel Design',
      },
      {
        title: '3D Apparel & CLO Designer',
        summary: 'Create virtual garment prototypes and digital fashion assets for global brands.',
        focusTag: '3D Fashion',
      },
      {
        title: 'Textile & Surface Designer',
        summary: 'Develop original weaves, prints, embroidery and sustainable fabric treatments.',
        focusTag: 'Textiles & Craft',
      },
      {
        title: 'Fashion Stylist & Creative Director',
        summary: 'Curate editorial shoots, celebrity styling and brand campaign imagery.',
        focusTag: 'Styling & Editorial',
      },
      {
        title: 'Apparel Merchandiser & Buyer',
        summary: 'Bridge design studios, retail strategy and global supply-chain production.',
        focusTag: 'Fashion Business',
      },
      {
        title: 'Independent Label Founder',
        summary: 'Launch your own contemporary fashion label backed by technical production mastery.',
        focusTag: 'Entrepreneurship',
      },
    ],
    toolPurposes: {
      'CLO 3D': 'Real-time 3D garment simulation, virtual pattern fitting and digital runway renders',
      Illustrator: 'Precision technical flat sketches, CAD tech packs and repeat textile prints',
      Photoshop: 'Editorial lookbook retouching, fabric print development and mood boards',
      'Industrial Juki Machines': 'Professional garment construction, tailoring and couture finishing',
      'Draping Forms': 'Three-dimensional muslin draping and silhouette sculpting directly on form',
    },
  },
};

export function getDisciplineJourney(slug: string): DisciplineJourneyConfig {
  const canonical = findProgrammeBySlug(slug)?.slug || slug;
  return DISCIPLINE_JOURNEYS[canonical] || DEFAULT_CONFIG;
}

export interface StudioMentorItem {
  name: string;
  role: string;
  credit: string;
}

export const STUDIO_MENTORS: StudioMentorItem[] = [
  {
    name: 'Christian Rivers',
    role: 'Oscar & BAFTA Winning Animator',
    credit: 'King Kong · Lord of the Rings',
  },
  {
    name: 'Shelley Page',
    role: 'Head of International Outreach',
    credit: 'DreamWorks Animation',
  },
  {
    name: 'Ed Hooks',
    role: 'Author of Acting for Animators',
    credit: 'SAG-AFTRA · United States',
  },
  {
    name: 'Shesha Prasad',
    role: 'Vice President',
    credit: 'Rhythm & Hues Studios',
  },
  {
    name: 'Praveen Chrispug',
    role: 'Stop Motion Animation Consultant',
    credit: 'Birmingham City University, UK',
  },
  {
    name: 'Arjun Gupte',
    role: 'Animator & Visual Storyteller',
    credit: 'National Institute of Design (NID)',
  },
];

export const VERIFIED_RECRUITER_STRIP = [
  { name: 'TCS', slug: 'tcs' },
  { name: 'Amazon', slug: 'amazon' },
  { name: 'DNEG', slug: 'dneg' },
  { name: 'Zoho', slug: 'zoho' },
  { name: 'Accenture', slug: 'accenture' },
  { name: 'Tata Elxsi', slug: 'tata-elxsi' },
  { name: 'Rockstar Games', slug: 'rockstar-games' },
  { name: 'Studio 56', slug: 'studio-56' },
  { name: 'NVIDIA', slug: 'nvidia' },
];

export const ALUMNI_PRODUCTION_CREDITS = [
  'Spider-Man: Across the Spider-Verse',
  'The Lion King',
  'Pathaan',
  'Jawan',
  'Leo',
  'Ponniyin Selvan',
];

export interface YearCurriculumBlock {
  yearNumber: string;
  yearTitle: string;
  capabilityFocus: string;
  summary: string;
  semesterOne: string[];
  semesterTwo: string[];
  studentOutput: string;
}

export function buildYearWiseCurriculum(
  detail: ProgrammeDetail,
  level: QualificationId,
  durationStr: string
): YearCurriculumBlock[] {
  const t0 = detail.tools[0] || 'Industry Studio Tools';
  const t1 = detail.tools[1] || 'Production Pipeline';
  const t2 = detail.tools[2] || 'Specialist Tools';

  if (level === 'master') {
    return [
      {
        yearNumber: 'Year 01',
        yearTitle: 'Year 1 · Advanced Studio Foundations & Pipeline',
        capabilityFocus: 'Master specialist production workflows & research-led design',
        summary:
          'Deepen your technical fluency, visual storytelling craft, and collaborative studio production across two intensive semesters.',
        semesterOne: [
          detail.craft[0] || 'Advanced Visual Foundations',
          detail.craft[1] || 'Visual Storytelling & Research',
          `${t0} Advanced Studio Lab`,
          'Studio Critique & Design Seminar',
        ],
        semesterTwo: [
          detail.craft[2] || 'Specialist Production Techniques',
          detail.craft[3] || 'Advanced Pipeline Workflows',
          `${t1} Production Workshop`,
          'Mini Production Project',
        ],
        studentOutput: 'Specialist Studio Demo Reel & Visual Research Dossier',
      },
      {
        yearNumber: 'Year 02',
        yearTitle: 'Year 2 · Specialisation, Dissertation & Portfolio',
        capabilityFocus: 'Direct an independent capstone project & graduate recruiter-ready',
        summary:
          'Lead a full-scale capstone production, complete your Master’s dissertation, and present your portfolio at the Graduate Showcase.',
        semesterOne: [
          detail.craft[4] || 'Finishing & Look Development',
          'Capstone Pre-Production & Dissertation',
          'Cross-Department Studio Production',
          'Industry Mentor Portfolio Review',
        ],
        semesterTwo: [
          detail.craft[5] || 'Recruiter-Ready Portfolio & Showreel',
          'Master’s Capstone Production & Jury',
          'Mock Studio Interviews',
          'Annual Graduate Showcase',
        ],
        studentOutput: 'Master’s Capstone Film / Build & Final Recruiter Showreel',
      },
    ];
  }

  if (level === 'pg') {
    return [
      {
        yearNumber: 'Year 01',
        yearTitle: 'Year 1 · Intensive Studio Immersion (2 Semesters)',
        capabilityFocus: 'Fast-track from core foundations to a recruiter-facing portfolio',
        summary:
          'A focused 1-year studio programme designed to build industry-ready production craft and a polished showreel across two semesters.',
        semesterOne: [
          detail.craft[0] || 'Core Visual Foundations',
          detail.craft[2] || 'Studio Production Techniques',
          `${t0} & ${t1} Intensive Lab`,
          'Weekly Faculty Mentor Critiques',
        ],
        semesterTwo: [
          detail.craft[3] || 'Advanced Studio Production',
          detail.craft[5] || 'Portfolio & Showreel Finishing',
          'Live Industry Brief Simulation',
          'Placement Drives & Mock Interviews',
        ],
        studentOutput: 'Industry-Ready Showreel & Placement Portfolio',
      },
    ];
  }

  if (durationStr.startsWith('4')) {
    return [
      {
        yearNumber: 'Year 01',
        yearTitle: 'Year 1 · Foundation & Visual Fundamentals',
        capabilityFocus: 'See like an artist & master visual storytelling fundamentals',
        summary:
          'Build drawing, observation, visual communication, and digital design habits from scratch—no prior portfolio required.',
        semesterOne: [
          'Fundamentals of Art (Theory & Practical)',
          'Introduction to Visual Communication',
          detail.craft[0] || 'Visual Foundations',
          'General English & Value Education',
        ],
        semesterTwo: [
          'Design Study (Theory & Practical)',
          'Digital Design Techniques',
          detail.craft[1] || 'Concept & Visual Storytelling',
          'Mini Project & Studio Critique',
        ],
        studentOutput: 'Foundation Sketchbook, Visual Studies & Mini Project',
      },
      {
        yearNumber: 'Year 02',
        yearTitle: 'Year 2 · Digital Production & Studio Pipelines',
        capabilityFocus: 'Build technical fluency in studio tools & team production',
        summary:
          'Transition from foundational studies into industry-standard software, collaborative briefs, and structured production pipelines.',
        semesterOne: [
          detail.craft[2] || 'Core Production Techniques',
          `${t0} Studio Practice`,
          'Production Storyboarding & Layout',
          'Peer & Faculty Studio Reviews',
        ],
        semesterTwo: [
          detail.craft[3] || 'Advanced Studio Workflows',
          `${t1} Asset & Scene Pipeline`,
          'Cross-Department Studio Production',
          'Year 2 Demo Reel Review',
        ],
        studentOutput: 'Production Sequence & Multi-Pass Studio Assets',
      },
      {
        yearNumber: 'Year 03',
        yearTitle: 'Year 3 · Specialisation & Industry Internship',
        capabilityFocus: 'Choose your specialist track & gain real studio experience',
        summary:
          'Advance into specialist electives, collaborative team productions, and a real-world industry internship.',
        semesterOne: [
          detail.craft[4] || 'Finishing & Integration',
          `${t2} Specialist Lab`,
          'Collaborative Studio Brief',
          'Guest Masterclass Workshops',
        ],
        semesterTwo: [
          'Real-World Studio Internship',
          'Specialist Portfolio Development',
          'Industry Mentor Critique',
          'Honours Capstone Proposal',
        ],
        studentOutput: 'Industry Internship Case Study & Specialist Reel',
      },
      {
        yearNumber: 'Year 04',
        yearTitle: 'Year 4 · Honours Capstone, Thesis & Placements',
        capabilityFocus: 'Create your signature honours work & step into industry',
        summary:
          'Complete your honours dissertation and capstone project, refine your showreel, and present at the Graduate Showcase.',
        semesterOne: [
          'Honours Capstone Pre-Production',
          'Design Research & Honours Dissertation',
          'Pipeline Polish & Look-Dev',
          'Recruiter Portfolio Audit',
        ],
        semesterTwo: [
          detail.craft[5] || 'Final Showreel & Portfolio',
          'Honours Capstone Jury Presentation',
          'Mock Studio Interviews',
          'Annual Graduate Showcase & Placements',
        ],
        studentOutput: 'Honours Dissertation & Final Recruiter Showreel',
      },
    ];
  }

  // Standard 3-Year Bachelor's Degree
  return [
    {
      yearNumber: 'Year 01',
      yearTitle: 'Year 1 · Foundation & Fundamentals',
      capabilityFocus: 'Build core visual observation, storytelling & digital craft',
      summary:
        'Start from first principles—developing drawing, visual communication, design thinking, and digital foundations.',
      semesterOne: [
        'Fundamentals of Art (Theory & Practical)',
        'Introduction to Visual Communication',
        detail.craft[0] || 'Visual Foundations',
        'General English I & Value Education',
      ],
      semesterTwo: [
        'Design Study (Theory & Practical)',
        'Digital Design Techniques',
        detail.craft[1] || 'Concept & Storyboarding',
        'Internship / Mini Project',
      ],
      studentOutput: 'Foundation Art Book & First Studio Mini-Project',
    },
    {
      yearNumber: 'Year 02',
      yearTitle: 'Year 2 · Digital Production & Studio Craft',
      capabilityFocus: 'Master industry tools & collaborative production pipelines',
      summary:
        'Step into full production workflows—building assets, sequences, and team projects inside ICAT’s studios.',
      semesterOne: [
        detail.craft[2] || 'Core Production Techniques',
        `${t0} Studio Practice`,
        'Visual Storytelling & Cinematography',
        'Studio Critique & Production Lab',
      ],
      semesterTwo: [
        detail.craft[3] || 'Advanced Studio Workflows',
        `${t1} Production Workshop`,
        'Live Team Studio Brief',
        'Year 2 Demo Reel Presentation',
      ],
      studentOutput: 'Complete Studio Production Sequence & Demo Reel',
    },
    {
      yearNumber: 'Year 03',
      yearTitle: 'Year 3 · Specialisation, Internship & Final Film / Project',
      capabilityFocus: 'Advance into specialisations, internship & portfolio readiness',
      summary:
        'Specialise in your chosen craft, complete a real-world internship, and present your final project at the Graduate Showcase.',
      semesterOne: [
        detail.craft[4] || 'Finishing & Look Development',
        `${t2} Specialist Lab`,
        'Real-World Industry Internship',
        'Capstone Project Pre-Production',
      ],
      semesterTwo: [
        detail.craft[5] || 'Portfolio & Showreel Development',
        'Final Industry Capstone Project',
        'Mock Studio Interviews',
        'Annual Graduate Showcase & Placements',
      ],
      studentOutput: 'Recruiter-Ready Showreel, Capstone Project & Internship',
    },
  ];
}

export function getCampusLabel(c: CampusId): string {
  return c === 'chennai' ? 'Chennai' : c === 'bengaluru' ? 'Bengaluru' : 'Hyderabad';
}
