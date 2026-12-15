import { STUDENT_FORGE_CONFIG } from '@/config/studentForge';

export const ECOSYSTEM_HERO = {
  badge: '00 // 9 CONNECTED PILLARS · STUDENT AT THE CENTER',
  headlinePrefix: 'An Ecosystem',
  headlineEmphasis: 'Built Around Students.',
  description:
    'Every Student Forge pillar works together—not as isolated services, but as an integrated support system guiding students from discovery and skill building to internships, startups, and leadership.',
  quickJumpLabel: 'QUICK JUMP TO PILLAR (01–09)',
  quickJumps: [
    { href: '#pillar-1', label: '1. Career Guidance' },
    { href: '#pillar-2', label: '2. Skill Development' },
    { href: '#pillar-3', label: '3. Startup Support' },
    { href: '#pillar-4', label: '4. College Support' },
    { href: '#pillar-5', label: '5. Industry Connect' },
    { href: '#pillar-6', label: '6. Internships & Jobs' },
    { href: '#pillar-7', label: '7. Events & Hackathons' },
    { href: '#pillar-8', label: '8. Student Community' },
    { href: '#pillar-9', label: '9. Digital Solutions' },
  ],
} as const;

export const PILLAR_ONE = {
  id: 'pillar-1',
  badge: 'PILLAR 01',
  title: 'Career Guidance & Mentorship',
  imgSrc:
    'https://lh3.googleusercontent.com/aida/ALJJyrA5BOrZbsihtqQ2Brh7csU-5UUblu6wFT_bMBmYcPB4c8u3yezdxbGrgAlEc8CMXn72KQRN4RnadqFwG_Eo9FwoLXocireHBoe5WEcvZupvO_IQoaqGEGbTd97jUNPWCZHYqE6eGOzWZUS6Tylav06Yhn7MpTug7dMmts5JHDc0QBp_p163MX5RyFC8sKgb-_f4CzSFChK5WyLFXhqpkmU_wA2vzDy9rtNDvOnKpl28XJj3XuCZVWQ30kLma5fwlyn6eNWBbw28ISZx2A',
  imgAlt: 'Career guidance and mentorship roundtable',
  cells: [
    {
      label: 'PURPOSE',
      body: 'Give students structured, honest career direction before graduation.',
    },
    {
      label: 'PROBLEM ADDRESSED',
      body: 'Confusion from conflicting advice and lack of domain-specific mentorship.',
    },
    {
      label: 'HOW WE CONTRIBUTE',
      body: 'Curated 1-on-1 mentor sessions, role roadmaps, and portfolio reviews.',
    },
    {
      label: 'OUTCOMES & BENEFITS',
      body: 'Clear career targets, stronger resumes, and confident interview readiness.',
    },
  ],
  relatedText: 'Related: Campus Career Readiness Series',
  relatedBadge: 'Active Initiative',
  ctaLabel: 'Explore Careers Platform ↗',
  ctaHref: STUDENT_FORGE_CONFIG.careersPlatformUrl,
} as const;

export const PILLAR_TWO = {
  id: 'pillar-2',
  badge: 'PILLAR 02',
  title: 'Skill Development & Learning',
  imgSrc:
    'https://lh3.googleusercontent.com/aida/ALJJyrBw9rjKKp7yGh51G8WFwuVoYKbmYOmAv7-LFlMNeAYbxLBbMzre1FiFGtUY5zFd1l-MYqHeKymYZhULkX_f5dbHEu4OkbdAb8BDYK0qy9mOgeaihUsNvobVoKQuACTxRqyaM1oXcsMtf3QqtJf22LCOHd6Y8gB4vr4JfPztGj6yFd8Tya-4djw22hBQiIttaxcbgOwRFfp6DIxl52GM7A28yrBqZBpnhmX7zYf7Q4mZrcAk1OWblo0BPDbN6axIPA',
  imgAlt: 'Hands-on skill development workshop',
  cells: [
    {
      label: 'PURPOSE',
      body: 'Bridge theory with practical, job-ready technical and professional skills.',
    },
    {
      label: 'PROBLEM ADDRESSED',
      body: 'Graduates lacking applied project experience and modern tool fluency.',
    },
    {
      label: 'ACTIVITIES & SERVICES',
      body: 'Hands-on workshops, technical bootcamps, and project-based sprints.',
    },
    {
      label: 'OUTCOMES & BENEFITS',
      body: 'Demonstrable project portfolios and practical workplace confidence.',
    },
  ],
  relatedText: 'Related: Skill Development Workshops',
  ctaLabel: 'View Initiatives →',
  ctaHref: '/#initiatives',
} as const;

export const PILLAR_THREE = {
  id: 'pillar-3',
  badge: 'PILLAR 03',
  title: 'Startup Support & Entrepreneurship',
  imgSrc:
    'https://lh3.googleusercontent.com/aida/ALJJyrAy8HHcL81t4Qwm4IlX462dGl1wofzLz1IUBcLMKsCw1cjCgNgnBlZVk4ofNAGoU7NrXjTjFZs93UVqMjj7eoZs7uPktJYUCCk1bsDNhgFOVNbaI_nEhzfPO4sBTsZTLESht3ENPeDpsqm1s_yYS-JDs9KukRh05fZ6vjg3-m9WqYlmEspDgrOH04PaGkQxp6eX9eRmvdEih26Yu90-icQv3Rfo0KDUqy7v7BrUZ3lFutTYsPZFQtUWm6JweO8',
  imgAlt: 'Student founder startup pitch',
  cells: [
    {
      label: 'PURPOSE',
      body: 'Nurture campus innovators from early idea validation to launchable ventures.',
    },
    {
      label: 'PROBLEM ADDRESSED',
      body: 'Limited founder mentorship, co-founder discovery, and incubator access.',
    },
    {
      label: 'ACTIVITIES & SERVICES',
      body: 'Startup clinics, pitch days, mentor matching, and Startup Forge access.',
    },
    {
      label: 'OUTCOMES & BENEFITS',
      body: 'Validated MVPs, investor readiness, and resilient student-led startups.',
    },
  ],
  relatedText: 'Related: Student Founder Launchpad',
  relatedBadge: 'Active Initiative',
  externalCtaLabel: 'Explore Startup Forge ↗',
  externalCtaHref: STUDENT_FORGE_CONFIG.startupForgeUrl,
  internalCtaLabel: 'Startup Support Overview (/startup) →',
  internalCtaHref: '/startup',
} as const;

export const MATRIX_HEADER = {
  eyebrow: 'INSTITUTIONAL, INDUSTRY & DIGITAL PILLARS',
  title: 'Connecting Campuses, Corporates, Events & Technology.',
} as const;

export const PILLAR_FOUR_TO_EIGHT = {
  pillar4: {
    id: 'pillar-4',
    badge: 'PILLAR 04',
    title: 'College & Institutional Support',
    purpose:
      'Partner with colleges and universities to bring structured career, startup, and skill programs onto campus.',
    activities:
      'Institutional MoUs, faculty-student coordination, campus chapters, and outcome reporting.',
    benefits:
      'Higher student employability, active innovation culture, and credible industry engagement.',
    ctaLabel: 'Institutional Partnerships (/institutions) →',
    ctaHref: '/institutions',
  },
  pillar5: {
    id: 'pillar-5',
    badge: 'PILLAR 05',
    title: 'Industry & Corporate Connections',
    purpose: 'Build direct bridges between companies and emerging student talent.',
    activities:
      'Corporate problem-statement challenges, leadership talks, and hiring partner roundtables.',
    benefits:
      'Students learn real workplace expectations while companies discover motivated early talent.',
    ctaLabel: 'Corporate Partnerships (/business) →',
    ctaHref: '/business',
  },
  pillar6: {
    id: 'pillar-6',
    badge: 'PILLAR 06',
    title: 'Internships & Job Opportunities',
    purpose:
      'Turn preparation into real career openings through verified internships and entry-level roles.',
    activities:
      'Curated opportunity boards, portfolio matching, and campus-to-career placement pipelines.',
    ctaLabel: 'Open Careers Platform ↗',
    ctaHref: STUDENT_FORGE_CONFIG.careersPlatformUrl,
  },
  pillar7: {
    id: 'pillar-7',
    badge: 'PILLAR 07',
    title: 'Events, Hackathons & Workshops',
    purpose:
      'Create high-energy experiential environments where learning meets real teamwork.',
    activities:
      'Hackathons, seminars, conferences, and inter-college innovation challenges.',
    internalCtaLabel: 'Explore Events & Activities (/events) →',
    internalCtaHref: '/events',
    externalCtaLabel: 'Live Events Portal ↗',
    externalCtaHref: STUDENT_FORGE_CONFIG.external.eventsPortal,
  },
  pillar8: {
    id: 'pillar-8',
    badge: 'PILLAR 08',
    title: 'Student Community & Networking',
    purpose:
      'Build peer-led campus communities where ambitious students support and inspire each other.',
    activities:
      'Student ambassador cohorts, volunteer leadership, and cross-campus peer circles.',
    benefits: 'Lifelong peer networks, leadership ownership, and collaborative growth.',
    ctaLabel: 'Student Technical Hub (/students) →',
    ctaHref: '/students',
  },
  pillar9: {
    id: 'pillar-9',
    badge: 'PILLAR 09 // DIGITAL ECOSYSTEM',
    title: 'Technology & Digital Solutions',
    purpose:
      'Scale guidance, startup support, and career access nationally through dedicated digital products.',
    platforms:
      'Startup Forge (From Idea to Impact) and Student Forge Careers (Campus to Career).',
    links: [
      {
        label: 'Startup Forge ↗',
        href: STUDENT_FORGE_CONFIG.startupForgeUrl,
        variant: 'orange' as const,
      },
      {
        label: 'Careers Platform ↗',
        href: STUDENT_FORGE_CONFIG.careersPlatformUrl,
        variant: 'white' as const,
      },
      {
        label: 'Student Platform ↗',
        href: STUDENT_FORGE_CONFIG.external.studentPlatform,
        variant: 'bordered' as const,
      },
    ],
  },
} as const;

export const ECOSYSTEM_FINAL_CTA = {
  title: 'Step Into the Student Forge Ecosystem.',
  subtitle: 'Join as a student, collaborate as a college, or partner as an industry leader.',
  primaryCta: { label: 'Join Student Forge →', href: '/contact?type=student' },
  secondaryCta: { label: 'Partner With Us →', href: '/contact' },
} as const;
