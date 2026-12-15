import { STUDENT_FORGE_CONFIG } from '@/config/studentForge';

export type StudentProgramCategory =
  | 'all'
  | 'mentorship'
  | 'cohorts'
  | 'hackathons'
  | 'placement';

export interface StudentProgramRow {
  category: Exclude<StudentProgramCategory, 'all'>;
  title: string;
  description: string;
  accessModel: string;
  duration: string;
  prerequisites: string;
  outcome: string;
}

export const STUDENTS_HERO = {
  badge: 'STUDENT TECHNICAL HUB // /STUDENTS',
  tagline: 'FOR STUDENTS. BY STUDENTS. · LEARN. LEAD. GROW.',
  headlinePrefix: 'Move beyond classroom theory into',
  headlineEmphasis: 'shipped work.',
  description:
    'The Place Where tranSFormation Begins. Join practitioner-led mentorship cohorts, applied engineering sprints, and hackathons built around real codebases, live code reviews, and verifiable portfolios.',
  primaryCta: {
    label: 'Open Student Platform ↗',
    href: STUDENT_FORGE_CONFIG.external.studentPlatform,
  },
  anchorCta: { label: 'See How Programs Work ↓', href: '#programs-matrix' },
  ecosystemCta: { label: 'Explore All 9 Ecosystem Pillars →', href: '/ecosystem' },
  boundaries: [
    {
      eyebrow: 'PORTAL BOUNDARY 01 // LEARNING & COHORTS',
      title: 'platform.studentforge.in',
      description:
        'All active student tracks, cohort schedules, and mentor office hours live on our dedicated Student Platform.',
      ctaLabel: 'Open Student Platform ↗',
      href: STUDENT_FORGE_CONFIG.external.studentPlatform,
    },
    {
      eyebrow: 'PORTAL BOUNDARY 02 // CAREERS',
      title: 'Student Forge Careers — Campus to Career.',
      description:
        'A personalized career development platform helping students discover their career paths, develop skills, build professional portfolios and connect with jobs, internships and opportunities.',
      ctaLabel: 'Explore Careers Platform ↗',
      href: STUDENT_FORGE_CONFIG.careersPlatformUrl,
    },
  ],
} as const;

export const STUDENTS_PROGRAMS = {
  eyebrow: '01 // TRANSPARENT PROGRAMS & ELIGIBILITY',
  title: 'Program formats & access terms.',
  filters: [
    { key: 'all', label: 'All' },
    { key: 'mentorship', label: 'Technical Mentorship' },
    { key: 'cohorts', label: 'Applied Project Cohorts' },
    { key: 'hackathons', label: 'Hackathons & Sprints' },
    { key: 'placement', label: 'Placement Workshops' },
  ] as const,
  rows: [
    {
      category: 'mentorship',
      title: 'Technical Mentorship',
      description:
        '1-on-1 architecture reviews, debugging clinics, and career calibration with practicing engineers.',
      accessModel: '[CONFIRM: Free / Paid / Application-Based]',
      duration: '4–8 Weeks / Scheduled',
      prerequisites: 'Git basics + active repo',
      outcome: 'Reviewed PRs + Mentor Sign-Off',
    },
    {
      category: 'cohorts',
      title: 'Applied Project Cohorts',
      description:
        'Cross-functional student teams building production-grade web, mobile, or AI applications.',
      accessModel: '[CONFIRM: Free / Paid / Application-Based]',
      duration: '6–10 Week Sprint',
      prerequisites: 'Foundational JS/Python',
      outcome: 'Shipped Repo + Live Demo',
    },
    {
      category: 'hackathons',
      title: 'Hackathons & Sprints',
      description:
        'High-intensity 24–48 hour build challenges judged on working software and technical rigor.',
      accessModel: '[CONFIRM: Free / Open Campus]',
      duration: '24–48 Hours',
      prerequisites: 'Team of 2–4 Builders',
      outcome: 'Prototype + Jury Critique',
    },
    {
      category: 'placement',
      title: 'Placement Workshops',
      description:
        'Mock technical interviews, system design drills, and portfolio audits for hiring readiness.',
      accessModel: '[CONFIRM: Campus / Paid]',
      duration: 'Weekend Intensive',
      prerequisites: 'Final / Pre-Final Year',
      outcome: 'Calibrated Portfolio + Feedback',
    },
  ] satisfies readonly StudentProgramRow[],
  callouts: [
    {
      badge: 'Active Initiative',
      badgeVariant: 'featured' as const,
      eyebrow: 'CAREER READINESS',
      title: 'Campus Career Readiness Series',
      description:
        'Structured career discovery, portfolio calibration, and mock evaluation sessions connecting students directly to Student Forge Careers.',
    },
    {
      badge: 'COMMUNITY TRACK',
      badgeVariant: 'active-initiative' as const,
      eyebrow: 'STUDENT LEADERSHIP',
      title: 'Campus Ambassadors & Peer Circles',
      description:
        'Student ambassador cohorts, volunteer leadership, and cross-campus peer circles.',
    },
  ],
} as const;

export const STUDENT_ARTIFACTS = {
  eyebrow: '02 // STUDENT ARTIFACTS',
  title: 'Real student-built projects.',
  slotLabel: '[REAL STUDENT PROJECT DEMO / REPO]',
  items: [
    {
      imgSrc:
        'https://lh3.googleusercontent.com/aida/ALJJyrBw9rjKKp7yGh51G8WFwuVoYKbmYOmAv7-LFlMNeAYbxLBbMzre1FiFGtUY5zFd1l-MYqHeKymYZhULkX_f5dbHEu4OkbdAb8BDYK0qy9mOgeaihUsNvobVoKQuACTxRqyaM1oXcsMtf3QqtJf22LCOHd6Y8gB4vr4JfPztGj6yFd8Tya-4djw22hBQiIttaxcbgOwRFfp6DIxl52GM7A28yrBqZBpnhmX7zYf7Q4mZrcAk1OWblo0BPDbN6axIPA',
      builder: 'BUILDER: [INSERT VERIFIED STUDENT NAME]',
      title: 'Campus Lab Scheduling & Resource Tool',
      stack: 'REACT · TYPESCRIPT · POSTGRESQL',
    },
    {
      imgSrc:
        'https://lh3.googleusercontent.com/aida/ALJJyrAy8HHcL81t4Qwm4IlX462dGl1wofzLz1IUBcLMKsCw1cjCgNgnBlZVk4ofNAGoU7NrXjTjFZs93UVqMjj7eoZs7uPktJYUCCk1bsDNhgFOVNbaI_nEhzfPO4sBTsZTLESht3ENPeDpsqm1s_yYS-JDs9KukRh05fZ6vjg3-m9WqYlmEspDgrOH04PaGkQxp6eX9eRmvdEih26Yu90-icQv3Rfo0KDUqy7v7BrUZ3lFutTYsPZFQtUWm6JweO8',
      builder: 'BUILDER: [INSERT VERIFIED STUDENT NAME]',
      title: 'Document Q&A Indexing Prototype',
      stack: 'PYTHON · FASTAPI · VECTOR DB',
    },
    {
      imgSrc:
        'https://lh3.googleusercontent.com/aida/ALJJyrApZWpjCHh0shGknuUQu_wNYS2GU18GRQ6bADaB8JxCh90cc-uPHYKBm90J4BScqKLS-dSu4uPToM66_hvtq9rHc79vtqy37Ewmrs5vlE2AIQEz0TmW9Yo9d_2dm1SG2hZFC7J6VmCyhJWgBGX7x1YoLnUwlcF11VSokcU0JG1A7s_5IMBj4cax5qrmnacPIhYtuIwZnBU-84olCRJNGQUAEzUow548NWI4mJouuo_WBTZT8AM8H4e0c73J2IXy9AU',
      builder: 'BUILDER: [INSERT VERIFIED STUDENT NAME]',
      title: 'Open-Source Event Check-In CLI & Web',
      stack: 'NODE.JS · NEXT.JS · SQLITE',
    },
  ],
} as const;

export const STUDENT_MENTORS = {
  eyebrow: '03 // MEET YOUR MENTORS',
  title: 'Practitioners who review your code.',
  slotNotice: '[INSERT VERIFIED MENTOR PROFILES]',
  items: [
    {
      name: '[INSERT VERIFIED NAME]',
      track: 'Full-Stack & Distributed Systems',
      status: '[VERIFIED LINKEDIN PENDING]',
    },
    {
      name: '[INSERT VERIFIED NAME]',
      track: 'Applied AI & Backend Engineering',
      status: '[VERIFIED LINKEDIN PENDING]',
    },
    {
      name: '[INSERT VERIFIED NAME]',
      track: 'Product Design & Frontend Architecture',
      status: '[VERIFIED LINKEDIN PENDING]',
    },
  ],
} as const;

export const STUDENT_PATHWAY_AND_FAQ = {
  pathwayEyebrow: '04 // STUDENT PATHWAY',
  pathwayTitle: 'Four steps from learner to builder.',
  steps: [
    {
      badge: '01 // DISCOVER',
      badgeVariant: 'steel-blue' as const,
      title: 'Explore Tracks',
      description:
        'Browse open cohorts, hackathons, and mentorship tracks on the Student Platform.',
    },
    {
      badge: '02 // APPLY / JOIN',
      badgeVariant: 'steel-blue' as const,
      title: 'Submit Interest',
      description:
        'Share your GitHub, background, and track preference—no inflated resume requirements.',
    },
    {
      badge: '03 // BUILD WITH REVIEWS',
      badgeVariant: 'featured' as const,
      title: 'Ship Real Code',
      description:
        'Work through weekly milestones with direct pull-request feedback from mentors.',
    },
    {
      badge: '04 // SHOWCASE',
      badgeVariant: 'active-initiative' as const,
      title: 'Demo & Internships',
      description:
        'Present working projects at demo days and connect with startup and corporate hiring teams via Student Forge Careers.',
    },
  ],
  faqEyebrow: '05 // STUDENT FAQ',
  faqTitle: 'Honest answers before you join.',
  faqs: [
    {
      q: 'What does it cost to participate?',
      a: 'Access varies by track—open hackathons and community sessions are free, while specialized cohorts carry transparent eligibility terms published on platform.studentforge.in before you apply.',
    },
    {
      q: 'What is the weekly time commitment?',
      a: 'Applied project cohorts are structured around university schedules, typically requiring focused evening or weekend sprint hours plus one mentor review session per week.',
    },
    {
      q: 'Do I get a certificate or a real portfolio?',
      a: 'Our focus is verifiable proof of work: deployed applications, clean GitHub repositories, and documented architecture reviews that hiring managers can actually inspect.',
    },
  ],
} as const;

export const STUDENTS_CTA = {
  badge: '06 // JOIN THE HUB',
  title: 'Ready to build something real?',
  primaryCta: {
    label: 'Open Student Platform ↗',
    href: STUDENT_FORGE_CONFIG.external.studentPlatform,
  },
  secondaryCta: {
    label: 'Explore Careers Platform ↗',
    href: STUDENT_FORGE_CONFIG.careersPlatformUrl,
  },
  tertiaryCta: {
    label: 'Ask a Question →',
    href: '/contact?type=student',
  },
} as const;
