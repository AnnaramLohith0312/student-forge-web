import { STUDENT_FORGE_CONFIG } from '@/config/studentForge';

export interface StartupStage {
  id: 'ideate' | 'build' | 'scale' | 'connect';
  tabLabel: string;
  stageName: string;
  stageSubtitle: string;
  tag: string;
  title: string;
  desc: string;
  deliverables: readonly string[];
}

export const STARTUP_HERO = {
  eyebrow: 'PILLAR 03 // STARTUP & INNOVATION SUPPORT',
  headlinePrefix: 'From raw founder concept to',
  headlineEmphasis: 'working execution.',
  description:
    'Student Forge gives early-stage founders and student-led ventures direct access to vetted engineering talent, structured MVP sprints, and practitioner mentorship—paired with our dedicated Startup Forge ecosystem.',
  primaryCta: { label: 'Apply for Startup Support', href: '/contact?type=startup' },
  externalCta: {
    label: 'Explore Startup Forge ↗',
    href: STUDENT_FORGE_CONFIG.startupForgeUrl,
  },
  anchorCta: { label: 'Explore 4-Stage Journey ↓', href: '#journey' },
  architectureCard: {
    eyebrow: 'VENTURE ARCHITECTURE',
    badge: 'PILLAR 03',
    note: 'Built without fabricated metrics—focused purely on real product shipping and founder execution.',
  },
} as const;

export const STARTUP_PORTAL_CALLOUT = {
  badge: 'DEDICATED VENTURE PORTAL',
  domain: 'STARTUPFORGE.STUDENTFORGE.IN',
  title: 'Startup Forge — From Idea to Impact.',
  description:
    'A dedicated startup ecosystem connecting aspiring founders, existing startups, mentors, experts, investors, incubators and opportunities.',
  primaryCta: {
    label: 'Explore Startup Forge ↗',
    href: STUDENT_FORGE_CONFIG.startupForgeUrl,
  },
  secondaryCta: {
    label: 'View Pillar 03 in Ecosystem →',
    href: '/ecosystem#pillar-3',
  },
} as const;

export const STARTUP_THESIS = {
  eyebrow: '01 / Founder Thesis',
  title: 'Why Student Forge Supports Founders.',
  paragraphs: [
    'Early-stage founders rarely fail from a lack of ambition; they stall when execution bandwidth, technical talent, and honest product feedback are out of reach.',
    'We connect emerging ventures directly with vetted student engineers, designers, and domain mentors so prototypes become real products faster.',
  ],
  figure: {
    imgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrAy8HHcL81t4Qwm4IlX462dGl1wofzLz1IUBcLMKsCw1cjCgNgnBlZVk4ofNAGoU7NrXjTjFZs93UVqMjj7eoZs7uPktJYUCCk1bsDNhgFOVNbaI_nEhzfPO4sBTsZTLESht3ENPeDpsqm1s_yYS-JDs9KukRh05fZ6vjg3-m9WqYlmEspDgrOH04PaGkQxp6eX9eRmvdEih26Yu90-icQv3Rfo0KDUqy7v7BrUZ3lFutTYsPZFQtUWm6JweO8',
    imgAlt: 'Founder presenting product architecture',
    slotLabel: '[REAL STUDENT FORGE PHOTO]',
    caption: 'Founder Demo & Technical Architecture Review',
    trackLabel: 'STARTUP TRACK',
  },
} as const;

export const STARTUP_JOURNEY = {
  eyebrow: '02 / Startup Journey Timeline',
  title: 'Ideate → Build → Scale → Connect',
  hint: 'CLICK ANY STAGE TO INSPECT DELIVERABLES',
  stages: [
    {
      id: 'ideate',
      tabLabel: 'STAGE 01',
      stageName: 'Ideate',
      stageSubtitle: 'Validation',
      tag: 'STAGE 01 · VALIDATION',
      title: 'Problem & Market Validation',
      desc: 'Stress-test your core hypothesis with experienced practitioners before writing production code.',
      deliverables: ['Problem Framing', 'User Discovery', 'Scope Blueprint'],
    },
    {
      id: 'build',
      tabLabel: 'STAGE 02',
      stageName: 'Build',
      stageSubtitle: 'MVP Development',
      tag: 'STAGE 02 · MVP DEVELOPMENT',
      title: 'Rapid MVP & Engineering Sprints',
      desc: 'Assemble vetted student engineers and designers to ship a working, testable product.',
      deliverables: ['System Architecture', 'Core Build Sprint', 'QA & Usability'],
    },
    {
      id: 'scale',
      tabLabel: 'STAGE 03',
      stageName: 'Scale',
      stageSubtitle: 'Branding & Growth',
      tag: 'STAGE 03 · BRANDING & GROWTH',
      title: 'Product Positioning & Brand',
      desc: 'Craft sharp brand identity, launch assets, and campus distribution channels.',
      deliverables: ['Brand Identity', 'Launch Web Presence', 'Campus Rollout'],
    },
    {
      id: 'connect',
      tabLabel: 'STAGE 04',
      stageName: 'Connect',
      stageSubtitle: 'Funding & Networks',
      tag: 'STAGE 04 · FUNDING & NETWORKS',
      title: 'Demo Days & Ecosystem Access',
      desc: 'Present shipped work to industry partners, angel networks, and institutional juries.',
      deliverables: ['Pitch Readiness', 'Industry Intros', 'Partner Network'],
    },
  ] satisfies readonly StartupStage[],
} as const;

export const STARTUP_SUPPORT_ARCHITECTURE = {
  eyebrow: '03 / Support Architecture · Pillar 03 Mandate',
  title: 'Purpose, activities & founder outcomes.',
  ecosystemLink: { label: 'View Pillar 03 in Ecosystem →', href: '/ecosystem#pillar-3' },
  cards: [
    {
      tag: '01 // PURPOSE',
      tagStyle: 'badge-orange' as const,
      title: 'Mentorship & Founder Network',
      body: 'To nurture student entrepreneurs and early-stage ventures by connecting ideas with mentorship, resources, and practical execution support.',
    },
    {
      tag: '02 // ACTIVITIES',
      tagStyle: 'text-violet' as const,
      title: 'Talent & Validation Sprints',
      body: 'Idea validation clinics, founding team matching with vetted student builders, MVP engineering sprints, and investor/incubator introductions.',
    },
    {
      tag: '03 // OUTCOMES',
      tagStyle: 'text-ink' as const,
      title: 'Shipped Products & Traction',
      body: 'Working prototypes, launch-ready brand presence, and direct readiness for accelerators, angel networks, and real customer adoption.',
    },
  ],
  launchpad: {
    badge: 'Active Initiative',
    trackLabel: 'FLAGSHIP TRACK // PILLAR 03',
    title: 'Student Founder Launchpad',
    description:
      'Help campus innovators validate problem statements, form founding teams, and connect with Startup Forge mentors.',
    ctaLabel: 'Start a Sprint',
    ctaHref: '/contact?type=startup',
  },
} as const;

export const STARTUP_CTA = {
  eyebrow: '04 / Startup Partnership',
  title: 'Building an early-stage venture?',
  primaryCta: { label: 'Request Startup Support →', href: '/contact?type=startup' },
  secondaryCta: {
    label: 'Startup Forge ↗',
    href: STUDENT_FORGE_CONFIG.startupForgeUrl,
  },
} as const;
