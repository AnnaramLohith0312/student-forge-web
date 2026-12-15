import { STUDENT_FORGE_CONFIG } from '@/config/studentForge';

export type WorkCategory = 'all' | 'commercial' | 'mvp' | 'internal' | 'student';

export interface WorkEntry {
  id: string;
  category: Exclude<WorkCategory, 'all'>;
  layout: 'image-left' | 'spec-left';
  slotLabel: string;
  frameTag: string;
  badge: string;
  badgeVariant: 'upcoming-planned' | 'violet' | 'steel-blue' | 'active-initiative';
  caseLabel?: string;
  externalDomainLabel?: string;
  externalUrl?: string;
  title: string;
  summary: string;
  stack: readonly string[];
  deliverables: string;
  imgSrc: string;
  imgAlt: string;
  hasBottomBorder: boolean;
}

export const WORK_HERO = {
  eyebrow: 'SELECTED WORK & CASE STUDIES // /WORK',
  headlinePrefix: 'Proof over',
  headlineEmphasis: 'promises.',
  description:
    'Every entry in this ledger documents real problems, architecture choices, and tangible deliverables—without invented metrics or fictional client logos.',
  filters: [
    { key: 'all', label: 'All Work' },
    { key: 'commercial', label: 'Commercial Products' },
    { key: 'mvp', label: 'Startup MVPs' },
    { key: 'internal', label: 'Internal Platforms' },
    { key: 'student', label: 'Student Cohort Builds' },
  ] as const,
} as const;

export const WORK_ENTRIES: readonly WorkEntry[] = [
  {
    id: 'slot-01',
    category: 'commercial',
    layout: 'image-left',
    slotLabel: 'SLOT 01 // BROWSER FRAME',
    frameTag: '16:9 UI CAPTURE',
    badge: 'Commercial Product',
    badgeVariant: 'upcoming-planned',
    caseLabel: 'CASE // 01',
    title: '[REAL CLIENT OR FLAGSHIP PRODUCT — INSERT]',
    summary:
      'Problem: Fragmented manual operations across teams. Solution: Unified web platform with role-based permissions and real-time reporting.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL'],
    deliverables: 'Product UI/UX · Full-Stack Web App · Staging & Production Deployment',
    imgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrBw9rjKKp7yGh51G8WFwuVoYKbmYOmAv7-LFlMNeAYbxLBbMzre1FiFGtUY5zFd1l-MYqHeKymYZhULkX_f5dbHEu4OkbdAb8BDYK0qy9mOgeaihUsNvobVoKQuACTxRqyaM1oXcsMtf3QqtJf22LCOHd6Y8gB4vr4JfPztGj6yFd8Tya-4djw22hBQiIttaxcbgOwRFfp6DIxl52GM7A28yrBqZBpnhmX7zYf7Q4mZrcAk1OWblo0BPDbN6axIPA',
    imgAlt: 'Commercial Product browser frame',
    hasBottomBorder: true,
  },
  {
    id: 'slot-02',
    category: 'internal',
    layout: 'spec-left',
    slotLabel: 'SLOT 02 // BROWSER FRAME',
    frameTag: 'EXTERNAL DEMO ↗',
    badge: 'Internal Platform',
    badgeVariant: 'violet',
    externalDomainLabel: 'platform.studentforge.in ↗',
    externalUrl: STUDENT_FORGE_CONFIG.external.studentPlatform,
    title: 'Student Forge Platform',
    summary:
      'Problem: Disconnected mentorship and project tracking across campuses. Solution: Dedicated portal centralizing learning tracks, mentor sessions, and internships.',
    stack: ['React', 'Node.js', 'Cloud Auth'],
    deliverables: 'Architecture · Student & Mentor Portals · Production Hosting',
    imgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrA5BOrZbsihtqQ2Brh7csU-5UUblu6wFT_bMBmYcPB4c8u3yezdxbGrgAlEc8CMXn72KQRN4RnadqFwG_Eo9FwoLXocireHBoe5WEcvZupvO_IQoaqGEGbTd97jUNPWCZHYqE6eGOzWZUS6Tylav06Yhn7MpTug7dMmts5JHDc0QBp_p163MX5RyFC8sKgb-_f4CzSFChK5WyLFXhqpkmU_wA2vzDy9rtNDvOnKpl28XJj3XuCZVWQ30kLma5fwlyn6eNWBbw28ISZx2A',
    imgAlt: 'Student Forge Platform browser frame',
    hasBottomBorder: true,
  },
  {
    id: 'slot-03',
    category: 'mvp',
    layout: 'image-left',
    slotLabel: 'SLOT 03 // BROWSER FRAME',
    frameTag: '16:9 UI CAPTURE',
    badge: 'Startup MVP',
    badgeVariant: 'steel-blue',
    caseLabel: 'CASE // 03',
    title: '[REAL STARTUP MVP COLLABORATION — INSERT]',
    summary:
      'Problem: Early founder needed a pilot-ready product without overbuilding. Solution: Scoped core workflow MVP shipped with clean API foundations.',
    stack: ['Flutter', 'Python', 'LLM API'],
    deliverables: 'Interactive Prototype · Mobile & Web MVP · Handover Docs',
    imgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrAy8HHcL81t4Qwm4IlX462dGl1wofzLz1IUBcLMKsCw1cjCgNgnBlZVk4ofNAGoU7NrXjTjFZs93UVqMjj7eoZs7uPktJYUCCk1bsDNhgFOVNbaI_nEhzfPO4sBTsZTLESht3ENPeDpsqm1s_yYS-JDs9KukRh05fZ6vjg3-m9WqYlmEspDgrOH04PaGkQxp6eX9eRmvdEih26Yu90-icQv3Rfo0KDUqy7v7BrUZ3lFutTYsPZFQtUWm6JweO8',
    imgAlt: 'Startup MVP browser frame',
    hasBottomBorder: true,
  },
  {
    id: 'slot-04',
    category: 'student',
    layout: 'spec-left',
    slotLabel: 'SLOT 04 // BROWSER FRAME',
    frameTag: '16:9 UI CAPTURE',
    badge: 'Student Build',
    badgeVariant: 'active-initiative',
    caseLabel: 'CASE // 04',
    title: '[REAL STUDENT-BUILT TECHNICAL PROJECT — INSERT]',
    summary:
      'Problem: Student cohort tackling a real campus/industry workflow challenge. Solution: Mentor-reviewed production repository and live demo deployment.',
    stack: ['TypeScript', 'Express', 'Tailwind'],
    deliverables: 'Architecture Review · Shipped Web App · Cohort Demo',
    imgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrApZWpjCHh0shGknuUQu_wNYS2GU18GRQ6bADaB8JxCh90cc-uPHYKBm90J4BScqKLS-dSu4uPToM66_hvtq9rHc79vtqy37Ewmrs5vlE2AIQEz0TmW9Yo9d_2dm1SG2hZFC7J6VmCyhJWgBGX7x1YoLnUwlcF11VSokcU0JG1A7s_5IMBj4cax5qrmnacPIhYtuIwZnBU-84olCRJNGQUAEzUow548NWI4mJouuo_WBTZT8AM8H4e0c73J2IXy9AU',
    imgAlt: 'Student cohort build browser frame',
    hasBottomBorder: false,
  },
] as const;

export const WORK_CTA = {
  badge: 'START A BUILD',
  title: 'Have a product or platform to ship?',
  ctaLabel: 'Scope a Project →',
  ctaHref: '/contact?type=product',
} as const;

export const CASE_STUDY_DETAIL = {
  backLink: { label: '← Back to Work /work', href: '/work' },
  badge: 'COMMERCIAL PRODUCT',
  title: '[REAL PROJECT TITLE — INSERT]',
  summary:
    'One-line architectural summary describing the system built, its core users, and its primary operational objective.',
  metadata: [
    { label: 'CLIENT / OWNERSHIP', value: '[VERIFY CLIENT OR INTERNAL]' },
    { label: 'DOMAIN', value: 'Operations & Web Platform' },
    { label: 'DELIVERABLES', value: 'UI/UX · Full-Stack · QA' },
  ],
  liveLink: {
    label: 'Inspect Live Build ↗',
    href: STUDENT_FORGE_CONFIG.external.studentPlatform,
  },
  heroFrame: {
    eyebrow: 'ARCHITECTURAL BROWSER FRAME // 16:9',
    slotLabel: '[REAL PRODUCT INTERFACE SCREENSHOT — NO MOCKUP CLUTTER]',
    imgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrBw9rjKKp7yGh51G8WFwuVoYKbmYOmAv7-LFlMNeAYbxLBbMzre1FiFGtUY5zFd1l-MYqHeKymYZhULkX_f5dbHEu4OkbdAb8BDYK0qy9mOgeaihUsNvobVoKQuACTxRqyaM1oXcsMtf3QqtJf22LCOHd6Y8gB4vr4JfPztGj6yFd8Tya-4djw22hBQiIttaxcbgOwRFfp6DIxl52GM7A28yrBqZBpnhmX7zYf7Q4mZrcAk1OWblo0BPDbN6axIPA',
    imgAlt: 'Real product interface screenshot',
  },
  chapters: [
    { href: '#sec-01', label: '01 · Problem Statement' },
    { href: '#sec-02', label: '02 · Architecture & Solution' },
    { href: '#sec-03', label: '03 · Key Technical Decisions' },
    { href: '#sec-04', label: '04 · Deliverables' },
    { href: '#sec-05', label: '05 · Verified Outcomes' },
  ],
  techStack: ['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL'],
  sections: {
    sec01: {
      id: 'sec-01',
      eyebrow: '01 // PROBLEM STATEMENT',
      title: 'Replacing fragmented spreadsheets and manual handoffs.',
      body: 'Teams previously coordinated approvals, cohort records, and status updates across disconnected files, creating version conflicts and zero audit visibility.',
    },
    sec02: {
      id: 'sec-02',
      eyebrow: '02 // ARCHITECTURE & SOLUTION',
      title: 'Role-based web application backed by a relational core.',
      body: 'We designed and engineered a unified web interface with strict role boundaries, server-validated API endpoints, and a normalized PostgreSQL schema.',
    },
    screens: [
      {
        colSpanClass: 'md:col-span-7',
        aspectClass: 'aspect-[16/10]',
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrA5BOrZbsihtqQ2Brh7csU-5UUblu6wFT_bMBmYcPB4c8u3yezdxbGrgAlEc8CMXn72KQRN4RnadqFwG_Eo9FwoLXocireHBoe5WEcvZupvO_IQoaqGEGbTd97jUNPWCZHYqE6eGOzWZUS6Tylav06Yhn7MpTug7dMmts5JHDc0QBp_p163MX5RyFC8sKgb-_f4CzSFChK5WyLFXhqpkmU_wA2vzDy9rtNDvOnKpl28XJj3XuCZVWQ30kLma5fwlyn6eNWBbw28ISZx2A',
        alt: 'Desktop interface screen',
        slotLabel: '[DESKTOP & MOBILE INTERFACE SCREENS]',
      },
      {
        colSpanClass: 'md:col-span-5',
        aspectClass: 'aspect-[4/3]',
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrAy8HHcL81t4Qwm4IlX462dGl1wofzLz1IUBcLMKsCw1cjCgNgnBlZVk4ofNAGoU7NrXjTjFZs93UVqMjj7eoZs7uPktJYUCCk1bsDNhgFOVNbaI_nEhzfPO4sBTsZTLESht3ENPeDpsqm1s_yYS-JDs9KukRh05fZ6vjg3-m9WqYlmEspDgrOH04PaGkQxp6eX9eRmvdEih26Yu90-icQv3Rfo0KDUqy7v7BrUZ3lFutTYsPZFQtUWm6JweO8',
        alt: 'Mobile interface screen',
        slotLabel: '[MOBILE VIEW]',
      },
    ],
    sec03: {
      id: 'sec-03',
      eyebrow: '03 // KEY TECHNICAL DECISIONS',
      title: 'Type-safe contracts and predictable state.',
      body: 'Shared TypeScript validation schemas between client and server eliminated payload drift, while server-rendered routes kept initial page loads lean.',
    },
    sec04: {
      id: 'sec-04',
      eyebrow: '04 // DELIVERABLES',
      items: [
        'Design system tokens & responsive UI component library',
        'Full-stack Next.js & PostgreSQL production application',
        'Automated CI checks, staging environment, and handover docs',
      ],
    },
    sec05: {
      id: 'sec-05',
      badge: '05 // VERIFIED OUTCOME',
      notice: '[INSERT ONLY MEASURABLE, VERIFIED RESULTS]',
      body: 'Document only audited post-launch metrics, adoption figures, or cycle-time improvements verified with the project stakeholder.',
    },
  },
  cta: {
    eyebrow: 'NEXT CASE STUDY & INQUIRY',
    title: 'Want to build something similar?',
    secondaryCta: { label: 'All Case Studies (/work)', href: '/work' },
    primaryCta: { label: 'Build Something Similar →', href: '/contact?type=product' },
  },
} as const;
