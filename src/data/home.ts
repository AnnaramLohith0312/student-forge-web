import { STUDENT_FORGE_CONFIG } from '@/config/studentForge';

export interface ProofArchiveCard {
  id: string;
  tag: string;
  title: string;
  note: string;
  imgSrc: string;
  imgAlt: string;
  slotLabel: string;
  colSpanClass: string;
}

export interface EcosystemPillar {
  code: string;
  title: string;
  desc: string;
}

export interface JourneyStage {
  code: string;
  name: string;
  desc: string;
}

export interface InitiativeItem {
  category: string;
  badge: string;
  badgeVariant: 'active-initiative' | 'upcoming-planned';
  title: string;
  purpose: string;
  href: string;
}

export const HOME_HERO = {
  eyebrow:
    'STUDENT FORGE TECHNOLOGIES PVT. LTD. // FOR STUDENTS. BY STUDENTS. · LEARN. LEAD. GROW.',
  headlinePrefix: 'Building a Future Where Every Student Gets the',
  headlineEmphasis: 'Opportunity to Grow.',
  leadBody:
    'Student Forge is a student-first education and technology ecosystem connecting students with knowledge, guidance, opportunities, industries and experiences to help them learn, lead and grow.',
  subBody: 'Guiding students from campus classrooms to real-world leadership and careers.',
  primaryCta: { label: 'Explore Our Ecosystem →', href: '#ecosystem' },
  secondaryCta: { label: 'Join Student Forge →', href: '#contact-cta' },
  motto: 'The Place Where tranSFormation Begins.',
  archiveHint: 'SELECT ANY PRINT TO INSPECT — 3 PROOF ARCHIVES',
  pillarsLine: 'Standardized Excellence · Direct Assistance · National Growth',
  noteCta: { label: 'Explore Events →', href: '/events' },
} as const;

export const HERO_PROOF_CARDS: readonly ProofArchiveCard[] = [
  {
    id: 'archive-02',
    tag: 'ARCHIVE_02 // MENTORSHIP',
    title: 'Founder & Practitioner Roundtables',
    note: 'Direct guidance, portfolio reviews, and career conversations connecting students with experienced practitioners and founders.',
    imgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrA5BOrZbsihtqQ2Brh7csU-5UUblu6wFT_bMBmYcPB4c8u3yezdxbGrgAlEc8CMXn72KQRN4RnadqFwG_Eo9FwoLXocireHBoe5WEcvZupvO_IQoaqGEGbTd97jUNPWCZHYqE6eGOzWZUS6Tylav06Yhn7MpTug7dMmts5JHDc0QBp_p163MX5RyFC8sKgb-_f4CzSFChK5WyLFXhqpkmU_wA2vzDy9rtNDvOnKpl28XJj3XuCZVWQ30kLma5fwlyn6eNWBbw28ISZx2A',
    imgAlt: 'Mentorship roundtable session',
    slotLabel: '[REAL STUDENT FORGE PHOTO]',
    colSpanClass: 'sm:col-span-6',
  },
  {
    id: 'archive-03',
    tag: 'ARCHIVE_03 // CAMPUS',
    title: 'National Campus Innovation Nodes',
    note: 'College collaborations, campus chapters, and student-led summits bridging academic coursework with industry expectations.',
    imgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrApZWpjCHh0shGknuUQu_wNYS2GU18GRQ6bADaB8JxCh90cc-uPHYKBm90J4BScqKLS-dSu4uPToM66_hvtq9rHc79vtqy37Ewmrs5vlE2AIQEz0TmW9Yo9d_2dm1SG2hZFC7J6VmCyhJWgBGX7x1YoLnUwlcF11VSokcU0JG1A7s_5IMBj4cax5qrmnacPIhYtuIwZnBU-84olCRJNGQUAEzUow548NWI4mJouuo_WBTZT8AM8H4e0c73J2IXy9AU',
    imgAlt: 'Campus collaboration',
    slotLabel: '[REAL STUDENT FORGE PHOTO]',
    colSpanClass: 'sm:col-span-6',
  },
  {
    id: 'archive-01',
    tag: 'ARCHIVE_01 // HACKATHON',
    title: 'Applied Build Sprints & Hackathons',
    note: 'Collaborative hackathons and hands-on workshops where students build real prototypes, gain practical exposure, and connect with mentors.',
    imgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrBw9rjKKp7yGh51G8WFwuVoYKbmYOmAv7-LFlMNeAYbxLBbMzre1FiFGtUY5zFd1l-MYqHeKymYZhULkX_f5dbHEu4OkbdAb8BDYK0qy9mOgeaihUsNvobVoKQuACTxRqyaM1oXcsMtf3QqtJf22LCOHd6Y8gB4vr4JfPztGj6yFd8Tya-4djw22hBQiIttaxcbgOwRFfp6DIxl52GM7A28yrBqZBpnhmX7zYf7Q4mZrcAk1OWblo0BPDbN6axIPA',
    imgAlt: 'Student Forge hackathon sprint',
    slotLabel: '[REAL STUDENT FORGE PHOTO]',
    colSpanClass: 'md:col-span-7',
  },
];

export const WHO_WE_ARE = {
  eyebrow: '01 // WHO WE ARE',
  title: 'More Than an Organization. A Growing Ecosystem for Students.',
  description:
    'Student Forge Technologies Pvt. Ltd. is building a connected ecosystem that supports students beyond classrooms through career guidance, startup support, skill development, industry connections, events, opportunities and technology.',
  cards: [
    {
      eyebrow: '01 · BELIEF',
      title: 'What We Believe',
      body: 'Every student holds potential when given structured direction, honest mentorship, and real access.',
    },
    {
      eyebrow: '02 · APPROACH',
      title: 'Our Approach',
      body: 'Standardized Excellence paired with Direct Assistance—connecting campuses, mentors, and industries.',
    },
    {
      eyebrow: '03 · PHILOSOPHY',
      title: 'Our Philosophy',
      body: '"For Students. By Students." Built alongside student leaders to drive National Growth.',
    },
  ],
  cta: { label: 'Discover Our Story →', href: '/about' },
  image: {
    eyebrow: 'DOCUMENTARY // ECOSYSTEM',
    slotLabel: '[REAL STUDENT FORGE PHOTO]',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCGnKHZ4HpAn4yAelPR5sqeuLStoudfhTcMB3fj9OAgVeZQ4L32oMjjoc37LgaD5dzvUvgsl_Bu2exEBi-7BN-0y745M9yF3SDrukMNyfBfO30lPkda8rg8VObb8SmSrtbeJIZAaSEls-0X_cr_0VWdL5AEj9QveHdCxAIMiT0QtM_wosI9kFN3YCYOJYY-_kC0EOBs6hB53oVOuuirZiKJ_tFbmtUka5q8sr35pdNkJ3n4Kwz05flOBX2v1w',
    alt: 'Student Forge community event',
  },
} as const;

export const WHY_STUDENT_FORGE = {
  eyebrow: '02 // WHY STUDENT FORGE?',
  title: 'Because Every Student Deserves a Direction, an Opportunity and a Platform to Grow.',
  description:
    'Millions of capable students graduate without clear exposure to how industries work. We exist to close the structural gaps between academic classrooms and meaningful careers.',
  bridges: [
    {
      eyebrow: 'THE GAP · 01',
      title: 'Lack of Practical Exposure',
      gap: 'Theory-heavy coursework leaves students without hands-on execution experience.',
      bridge: 'Student Forge Bridge: Applied hackathons, live projects, and skill workshops.',
    },
    {
      eyebrow: 'THE GAP · 02',
      title: 'Limited Industry Connections',
      gap: 'Students outside metro hubs rarely get direct access to industry practitioners.',
      bridge:
        'Student Forge Bridge: Curated corporate connects, mentor sessions, and campus seminars.',
    },
    {
      eyebrow: 'THE GAP · 03',
      title: 'Unclear Career Direction',
      gap: 'Conflicting advice makes it difficult to choose and prepare for the right path.',
      bridge: 'Student Forge Bridge: Personalized guidance through Student Forge Careers.',
    },
    {
      eyebrow: 'THE GAP · 04',
      title: 'Difficulty Finding Opportunities',
      gap: 'Fragmented portals make verified internships and roles hard to discover.',
      bridge: 'Student Forge Bridge: Verified internship, job, and campus-to-career pipelines.',
    },
    {
      eyebrow: 'THE GAP · 05',
      title: 'Limited Startup Guidance',
      gap: 'Student founders lack structured mentorship, validation, and incubator access.',
      bridge:
        'Student Forge Bridge: Dedicated Startup Forge founder, mentor, and investor network.',
    },
    {
      eyebrow: 'THE GAP · 06',
      title: 'Academic–Industry Disconnect',
      gap: 'Syllabus milestones rarely align with modern workplace expectations.',
      bridge:
        'Student Forge Bridge: Institutional partnerships aligning colleges with real industry needs.',
    },
  ],
} as const;

export const MISSION_VISION = {
  mission: {
    eyebrow: '03 // OUR MISSION',
    body: 'To empower students through guidance, opportunities, experiences and technology, creating an ecosystem that supports their growth from learning to leadership.',
  },
  vision: {
    eyebrow: '04 // OUR VISION',
    body: 'To build a nationally connected student ecosystem where every student can discover their potential, access opportunities, build meaningful careers and contribute to society.',
  },
} as const;

export const ECOSYSTEM_PILLARS: readonly EcosystemPillar[] = [
  {
    code: '01',
    title: 'Career Guidance & Mentorship',
    desc: 'Personalized mentorship, career roadmaps, and structured 1-on-1 guidance helping students make informed academic and professional choices.',
  },
  {
    code: '02',
    title: 'Skill Development & Learning',
    desc: 'Practical workshops, technical bootcamps, and applied learning modules that build industry-relevant capabilities beyond textbooks.',
  },
  {
    code: '03',
    title: 'Startup Support & Entrepreneurship',
    desc: 'Ideation clinics, founder mentorship, and incubation pathways powered by the dedicated Startup Forge platform.',
  },
  {
    code: '04',
    title: 'College & Institutional Support',
    desc: 'Structured MoUs, campus chapters, and academic-industry programs empowering colleges to elevate student outcomes.',
  },
  {
    code: '05',
    title: 'Industry & Corporate Connections',
    desc: 'Direct bridges between campuses and employers through industry talks, corporate challenges, and leadership roundtables.',
  },
  {
    code: '06',
    title: 'Internships & Job Opportunities',
    desc: 'Verified internships, apprenticeships, and early-career placements accessible through the Student Forge Careers platform.',
  },
  {
    code: '07',
    title: 'Events, Hackathons & Workshops',
    desc: 'High-energy campus hackathons, conferences, and hands-on seminars where learning meets real-world experience.',
  },
  {
    code: '08',
    title: 'Student Community & Networking',
    desc: 'Peer-led campus ambassadors, regional chapters, and collaborative student networks across India.',
  },
  {
    code: '09',
    title: 'Technology & Digital Solutions',
    desc: 'Dedicated digital platforms—Startup Forge and Student Forge Careers—built to scale opportunity access nationally.',
  },
];

export const JOURNEY_STAGES: readonly JourneyStage[] = [
  {
    code: '01',
    name: 'DISCOVER',
    desc: 'Discover career possibilities, emerging industries, and personal strengths through guided orientation.',
  },
  {
    code: '02',
    name: 'LEARN',
    desc: 'Learn practical technical, communication, and problem-solving skills through structured workshops.',
  },
  {
    code: '03',
    name: 'EXPLORE',
    desc: 'Explore real industry domains, corporate expectations, and startup ecosystems firsthand.',
  },
  {
    code: '04',
    name: 'BUILD',
    desc: 'Build real-world projects, portfolios, and early-stage startup prototypes in hackathons and labs.',
  },
  {
    code: '05',
    name: 'CONNECT',
    desc: 'Connect directly with mentors, alumni, startup founders, and hiring organizations.',
  },
  {
    code: '06',
    name: 'GROW',
    desc: 'Grow through verified internships, live industry exposure, and continuous feedback.',
  },
  {
    code: '07',
    name: 'LEAD',
    desc: 'Lead campus communities, mentor peers, and contribute to national student growth.',
  },
];

export const INITIATIVES_SECTION = {
  eyebrow: '07 // OUR INITIATIVES',
  title: 'Turning Ideas Into Initiatives. Initiatives Into Impact.',
  note: 'Launched programs are marked as active; upcoming national rollouts are transparently labelled as planned.',
  items: [
    {
      category: 'Career Development',
      badge: 'Active Initiative',
      badgeVariant: 'active-initiative',
      title: 'Campus Career Readiness Series',
      purpose:
        'Purpose: Equip pre-final and final-year students with portfolio clarity, interview readiness, and direct mentor feedback.',
      href: '/contact',
    },
    {
      category: 'Entrepreneurship',
      badge: 'Active Initiative',
      badgeVariant: 'active-initiative',
      title: 'Student Founder Launchpad',
      purpose:
        'Purpose: Help campus innovators validate problem statements, form founding teams, and connect with Startup Forge mentors.',
      href: '/contact',
    },
    {
      category: 'Institutional & Industry',
      badge: 'Upcoming / Planned',
      badgeVariant: 'upcoming-planned',
      title: 'National Campus Innovation League',
      purpose:
        'Purpose: Multi-college industry challenge connecting student builders with real corporate problem statements.',
      href: '/contact',
    },
  ] satisfies readonly InitiativeItem[],
  tracks: [
    'Campus Engagement',
    'Industry Connect',
    'Skill Development Workshops',
    'Student Leadership',
    'Educational Outreach',
  ],
} as const;

export const IMPACT_SECTION = {
  eyebrow: '08 // OUR IMPACT',
  title: 'Every Number Represents a Student, an Experience or an Opportunity.',
  note: 'Impact indicators are connected to the Student Forge Admin CMS and display verified figures only.',
  metrics: [
    {
      key: 'studentsReached',
      value: STUDENT_FORGE_CONFIG.metrics.studentsReached,
      label: 'Students Reached',
    },
    {
      key: 'eventsConducted',
      value: STUDENT_FORGE_CONFIG.metrics.eventsConducted,
      label: 'Events Conducted',
    },
    {
      key: 'workshopsDelivered',
      value: STUDENT_FORGE_CONFIG.metrics.workshopsDelivered,
      label: 'Workshops Delivered',
    },
    {
      key: 'internshipOpportunities',
      value: STUDENT_FORGE_CONFIG.metrics.internshipOpportunities,
      label: 'Internship Opportunities',
    },
    {
      key: 'collegeCollaborations',
      value: STUDENT_FORGE_CONFIG.metrics.collegeCollaborations,
      label: 'College Collaborations',
    },
    {
      key: 'startupInitiatives',
      value: STUDENT_FORGE_CONFIG.metrics.startupInitiatives,
      label: 'Startup Initiatives',
    },
    {
      key: 'industryConnections',
      value: STUDENT_FORGE_CONFIG.metrics.industryConnections,
      label: 'Industry Connections',
    },
    {
      key: 'citiesReached',
      value: STUDENT_FORGE_CONFIG.metrics.citiesReached,
      label: 'Cities Reached',
    },
  ],
} as const;

export const EVENTS_PREVIEW = {
  eyebrow: '09 // EVENTS & ACTIVITIES',
  title: 'Where Learning Meets Experience.',
  description:
    'Hackathons, workshops, seminars, conferences, entrepreneurship summits, and career development programs across campuses.',
  exploreHref: '/events',
  portalHref: STUDENT_FORGE_CONFIG.external.eventsPortal,
  featured: {
    badge: 'Featured Event',
    category: 'Hackathons & Innovation',
    title: 'Student Forge Campus Hack & Build',
    description:
      '24-hour collaborative product sprints bringing student engineers, designers, and founders together with industry mentors.',
    imgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrAy8HHcL81t4Qwm4IlX462dGl1wofzLz1IUBcLMKsCw1cjCgNgnBlZVk4ofNAGoU7NrXjTjFZs93UVqMjj7eoZs7uPktJYUCCk1bsDNhgFOVNbaI_nEhzfPO4sBTsZTLESht3ENPeDpsqm1s_yYS-JDs9KukRh05fZ6vjg3-m9WqYlmEspDgrOH04PaGkQxp6eX9eRmvdEih26Yu90-icQv3Rfo0KDUqy7v7BrUZ3lFutTYsPZFQtUWm6JweO8',
    imgAlt: 'Campus Hack & Build',
    slotLabel: '[REAL STUDENT FORGE PHOTO]',
  },
  upcoming: {
    badge: 'Upcoming',
    title: 'Campus-to-Career Leadership Conclave',
    description: 'Seminars, panel discussions, and networking with corporate leaders.',
  },
  formats: [
    'Hackathons',
    'Workshops',
    'Seminars',
    'Conferences',
    'Startup Clinics',
    'Networking Mixers',
  ],
} as const;

export const JOURNEY_MILESTONES = {
  eyebrow: '10 // OUR JOURNEY',
  title: 'From an Idea to a Growing Student Ecosystem.',
  items: [
    {
      date: '[Milestone Date]',
      title: 'Foundation & Incorporation',
      description:
        'Student Forge Technologies Pvt. Ltd. established with a student-first mandate.',
      highlighted: false,
    },
    {
      date: '[Milestone Date]',
      title: 'First Student Initiatives',
      description: 'Launch of early career guidance sessions and campus workshops.',
      highlighted: false,
    },
    {
      date: '[Milestone Date]',
      title: 'College & Institutional Ties',
      description: 'Building partnerships with colleges, hackathons, and industry mentors.',
      highlighted: false,
    },
    {
      date: '[Milestone Date]',
      title: 'Digital Platforms',
      description: 'Development of Startup Forge and Student Forge Careers platforms.',
      highlighted: false,
    },
    {
      date: 'NEXT HORIZON',
      title: 'National Expansion',
      description: 'Scaling a connected student ecosystem across institutions nationwide.',
      highlighted: true,
    },
  ],
} as const;

export const SOCIAL_PROOF_AND_TEAM = {
  voices: {
    title: 'Real Experiences. Real Growth. Real Stories.',
    subtitle:
      'Verified testimonial slots for students, workshop attendees, student ambassadors, and college collaborators.',
    items: [
      {
        quote:
          '"[Verified Student Testimonial — Placeholder for authentic student experience from career guidance or workshop participation.]"',
        attribution: '[Student Name] · [College Name] · Workshop Attendee',
      },
      {
        quote:
          '"[Verified Ambassador Testimonial — Placeholder for authentic reflection from a Student Forge campus ambassador.]"',
        attribution: '[Ambassador Name] · [University] · Student Ambassador',
      },
      {
        quote:
          '"[Verified Partner Testimonial — Placeholder for authentic feedback from a college faculty or institutional collaborator.]"',
        attribution: '[Collaborator Name] · [Institution] · College Collaborator',
      },
    ],
  },
  partners: {
    title: 'Growing Together Through Collaboration.',
    subtitle:
      'Authorized partner logos appear here once approved. Explore collaboration categories below.',
    cta: { label: 'Partner With Student Forge →', href: '/contact' },
    slots: [
      'Colleges & Universities',
      'Government & Institutional',
      'Companies & Industry',
      'Startup Ecosystem Partners',
      'Communities & Tech Groups',
      'Knowledge Partners',
    ],
  },
  team: {
    title: 'Driven by People. United by Purpose.',
    subtitle:
      'Student Forge is built through collective effort—bringing together founders, core operators, student ambassadors, volunteers, and mentors.',
    items: [
      {
        slot: '[Founder & Leadership]',
        title: 'Founder & Managing Director',
        href: '/about#leadership',
      },
      {
        slot: '[Core & Operations]',
        title: 'Programs & Ecosystem Operations',
        href: '/about#leadership',
      },
      {
        slot: '[Student Ambassadors]',
        title: 'Campus Chapters & Volunteers',
        href: '/contact',
      },
      {
        slot: '[Mentors & Advisors]',
        title: 'Industry & Academic Advisors',
        href: '/about#leadership',
      },
    ],
  },
} as const;

export const DIGITAL_ECOSYSTEM = {
  eyebrow: '11 // DIGITAL PRODUCTS',
  title: 'Explore the Student Forge Digital Ecosystem.',
  cards: [
    {
      eyebrow: 'From Idea to Impact.',
      title: 'Startup Forge',
      description:
        'A dedicated startup ecosystem connecting aspiring founders, existing startups, mentors, experts, investors, incubators and opportunities.',
      ctaLabel: 'Explore Startup Forge ↗',
      href: STUDENT_FORGE_CONFIG.startupForgeUrl,
      buttonVariant: 'orange' as const,
    },
    {
      eyebrow: 'Campus to Career.',
      title: 'Student Forge Careers',
      description:
        'A personalized career development platform helping students discover their career paths, develop skills, build professional portfolios and connect with jobs, internships and opportunities.',
      ctaLabel: 'Explore Careers Platform ↗',
      href: STUDENT_FORGE_CONFIG.careersPlatformUrl,
      buttonVariant: 'white' as const,
    },
    {
      eyebrow: 'platform.studentforge.in',
      title: 'Student Platform',
      description:
        'Dedicated student portal for structured knowledge tracks, mentorship scheduling, and verified cohort submissions.',
      ctaLabel: 'Open Student Platform ↗',
      href: STUDENT_FORGE_CONFIG.external.studentPlatform,
      buttonVariant: 'bordered' as const,
    },
  ],
} as const;

export const FUTURE_VISION_AND_CTA = {
  visionEyebrow: '12 // FUTURE VISION',
  visionTitle: 'We Are Building More Than What Exists Today.',
  visionBody:
    'Our ambition is to weave together education, entrepreneurship, technology, industry connections, and institutional collaborations into a single national student ecosystem—where geography never limits opportunity.',
  closingTitle: 'The Future Is Built by Those Who Take the First Step.',
  closingBody:
    'Be a part of a growing ecosystem that believes in student potential and creates opportunities for students to learn, lead and grow.',
  primaryCta: { label: 'Join Student Forge →', href: '/contact?type=student' },
  secondaryCta: { label: 'Collaborate With Us →', href: '/contact' },
} as const;
