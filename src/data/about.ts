import { STUDENT_FORGE_CONFIG } from '@/config/studentForge';

export interface TeamGroupCard {
  group: 'core' | 'operations' | 'ambassadors' | 'mentors';
  title: string;
  subtitle: string;
  imgSrc: string;
  imgAlt: string;
}

export const ABOUT_HERO = {
  eyebrow: 'OUR STORY · FOR STUDENTS. BY STUDENTS.',
  headlinePrefix: 'Built Around Student Reality, Driven by',
  headlineEmphasis: 'Practical Execution.',
  body: 'Student Forge Technologies Pvt. Ltd. was not born in a boardroom. It grew out of real conversations in college corridors—watching capable, ambitious students struggle not from a lack of talent, but from a lack of direction, exposure, and accessible guidance.',
  primaryCta: { label: 'Read Why We Started ↓', href: '#why-started' },
  secondaryCta: { label: 'Meet Our People', href: '#leadership' },
  image: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrA5BOrZbsihtqQ2Brh7csU-5UUblu6wFT_bMBmYcPB4c8u3yezdxbGrgAlEc8CMXn72KQRN4RnadqFwG_Eo9FwoLXocireHBoe5WEcvZupvO_IQoaqGEGbTd97jUNPWCZHYqE6eGOzWZUS6Tylav06Yhn7MpTug7dMmts5JHDc0QBp_p163MX5RyFC8sKgb-_f4CzSFChK5WyLFXhqpkmU_wA2vzDy9rtNDvOnKpl28XJj3XuCZVWQ30kLma5fwlyn6eNWBbw28ISZx2A',
    alt: 'Student Forge community mentorship roundtable',
    slotLabel: '[REAL STUDENT FORGE PHOTO]',
    caption:
      '"The Place Where tranSFormation Begins." — Guiding students from learning to leadership.',
  },
} as const;

export const WHY_STARTED = {
  eyebrow: '01 // WHY WE STARTED',
  title: 'Closing the Distance Between Potential and Opportunity.',
  paragraphs: [
    'Across India, thousands of students enter college with curiosity and drive, yet graduate without knowing how industries operate, how to build a credible portfolio, or where to turn for honest startup and career guidance.',
    'Student Forge started to replace fragmented, generic advice with a connected ecosystem—one that treats students as builders and future leaders from day one.',
  ],
  gapCards: [
    {
      code: '01 / REALITY',
      title: 'Classroom vs. Industry Reality',
      body: 'Academic syllabi rarely move at the speed of modern workplaces. We bring live workshops, hackathons, and industry practitioners directly to campus.',
    },
    {
      code: '02 / CLARITY',
      title: 'Unclear Career Pathways',
      body: 'Without structured mentorship, students chase trends blindly. We provide clear roadmaps, portfolio guidance, and personalized career support.',
    },
    {
      code: '03 / ACCESS',
      title: 'Geography-Locked Access',
      body: "Opportunities shouldn't belong only to metro campuses. Our digital platforms and college collaborations extend reach nationally.",
    },
    {
      code: '04 / VENTURES',
      title: 'Unstructured Founder Support',
      body: 'Student entrepreneurs need real validation and networks, not hype. Startup Forge connects early founders with mentors, incubators, and investors.',
    },
  ],
} as const;

export const ABOUT_MISSION_VISION = {
  mission: {
    eyebrow: '02 // OUR MISSION',
    badge: 'DAILY MANDATE',
    quote:
      '"To empower students through guidance, opportunities, experiences and technology, creating an ecosystem that supports their growth from learning to leadership."',
    footer: 'STUDENT FORGE TECHNOLOGIES PVT. LTD.',
  },
  vision: {
    eyebrow: '03 // OUR VISION',
    badge: 'LONG-HORIZON',
    quote:
      '"To build a nationally connected student ecosystem where every student can discover their potential, access opportunities, build meaningful careers and contribute to society."',
    footer: 'NATIONAL ECOSYSTEM',
  },
} as const;

export const ABOUT_PHILOSOPHY = {
  eyebrow: '04 // OUR PHILOSOPHY',
  title: '"For Students. By Students."',
  description:
    'Our torch-bearing identity represents a steady guide leading students toward knowledge, opportunities, and a stronger future. Every program we run is built with student voices at the table—and held to institutional standards of execution.',
  pillarsBox: {
    eyebrow: 'BRAND PILLARS',
    title: 'Learn. Lead. Grow.',
    body: '"The Place Where tranSFormation Begins." — We combine corporate reliability with student-first energy so both learners and institutional partners can rely on measurable outcomes.',
  },
  rows: [
    {
      code: '01 / STANDARD',
      title: 'Standardized Excellence',
      body: 'Every workshop, hackathon, and institutional program follows structured quality benchmarks that colleges and corporates can trust.',
    },
    {
      code: '02 / ASSISTANCE',
      title: 'Direct Assistance',
      body: 'No passive content libraries—we focus on hands-on mentorship, real-time guidance, and actionable connections.',
    },
    {
      code: '03 / SCALE',
      title: 'National Growth',
      body: 'Scaling a connected network of campuses, startups, and employers across cities so talent everywhere can thrive.',
    },
  ],
} as const;

export const ABOUT_JOURNEY = {
  eyebrow: '05 // OUR JOURNEY',
  title: 'Milestones on the Road to a National Ecosystem.',
  items: [
    {
      date: '[Milestone Date]',
      title: 'Foundation',
      body: 'The student-first vision takes shape around campus mentorship.',
      highlighted: false,
    },
    {
      date: '[Milestone Date]',
      title: 'Incorporation',
      body: 'Registered as Student Forge Technologies Pvt. Ltd.',
      highlighted: false,
    },
    {
      date: '[Milestone Date]',
      title: 'Campus Initiatives',
      body: 'Launch of career workshops, hackathons, and college partnerships.',
      highlighted: false,
    },
    {
      date: '[Milestone Date]',
      title: 'Digital Ecosystem',
      body: 'Development of Startup Forge and Student Forge Careers.',
      highlighted: false,
    },
    {
      date: 'NEXT HORIZON',
      title: 'National Scale',
      body: 'Connecting institutions, startups, and careers across India.',
      highlighted: true,
    },
  ],
} as const;

export const ABOUT_LEADERSHIP = {
  eyebrow: '06 // LEADERSHIP & TEAM',
  title: 'Driven by People. United by Purpose.',
  subtitle:
    'Student Forge is built through collective effort—combining founder leadership, operations, campus ambassadors, volunteers, and mentors.',
  founder: {
    label: 'Founder & Leadership',
    name: '[Founder Name]',
    role: 'Founder & Managing Director',
    note: '"[Founder & Leadership Note — Placeholder for verified leadership biography and vision statement managed via the Student Forge Admin CMS.]"',
    imgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrAy8HHcL81t4Qwm4IlX462dGl1wofzLz1IUBcLMKsCw1cjCgNgnBlZVk4ofNAGoU7NrXjTjFZs93UVqMjj7eoZs7uPktJYUCCk1bsDNhgFOVNbaI_nEhzfPO4sBTsZTLESht3ENPeDpsqm1s_yYS-JDs9KukRh05fZ6vjg3-m9WqYlmEspDgrOH04PaGkQxp6eX9eRmvdEih26Yu90-icQv3Rfo0KDUqy7v7BrUZ3lFutTYsPZFQtUWm6JweO8',
    imgAlt: 'Founder and Leadership portrait slot',
    slotLabel: '[REAL TEAM PHOTO — NO AI PORTRAITS]',
    connectLabel: 'Connect on LinkedIn →',
    connectHref: '/contact',
    connectHint: '(Placeholder channel until verified URL is supplied)',
  },
  tabs: [
    { key: 'all', label: 'All' },
    { key: 'core', label: 'Core Team' },
    { key: 'operations', label: 'Operations Team' },
    { key: 'ambassadors', label: 'Student Ambassadors' },
    { key: 'mentors', label: 'Mentors & Advisors' },
  ] as const,
  groups: [
    {
      group: 'core',
      title: '[Core Team]',
      subtitle: 'Product, Partnerships & Strategy',
      imgSrc:
        'https://lh3.googleusercontent.com/aida/ALJJyrBw9rjKKp7yGh51G8WFwuVoYKbmYOmAv7-LFlMNeAYbxLBbMzre1FiFGtUY5zFd1l-MYqHeKymYZhULkX_f5dbHEu4OkbdAb8BDYK0qy9mOgeaihUsNvobVoKQuACTxRqyaM1oXcsMtf3QqtJf22LCOHd6Y8gB4vr4JfPztGj6yFd8Tya-4djw22hBQiIttaxcbgOwRFfp6DIxl52GM7A28yrBqZBpnhmX7zYf7Q4mZrcAk1OWblo0BPDbN6axIPA',
      imgAlt: 'Core Team portrait slot',
    },
    {
      group: 'operations',
      title: '[Operations Team]',
      subtitle: 'Campus Programs & Event Execution',
      imgSrc:
        'https://lh3.googleusercontent.com/aida/ALJJyrA5BOrZbsihtqQ2Brh7csU-5UUblu6wFT_bMBmYcPB4c8u3yezdxbGrgAlEc8CMXn72KQRN4RnadqFwG_Eo9FwoLXocireHBoe5WEcvZupvO_IQoaqGEGbTd97jUNPWCZHYqE6eGOzWZUS6Tylav06Yhn7MpTug7dMmts5JHDc0QBp_p163MX5RyFC8sKgb-_f4CzSFChK5WyLFXhqpkmU_wA2vzDy9rtNDvOnKpl28XJj3XuCZVWQ30kLma5fwlyn6eNWBbw28ISZx2A',
      imgAlt: 'Operations Team portrait slot',
    },
    {
      group: 'ambassadors',
      title: '[Student Ambassadors]',
      subtitle: 'Campus Chapters & Volunteers',
      imgSrc:
        'https://lh3.googleusercontent.com/aida/ALJJyrApZWpjCHh0shGknuUQu_wNYS2GU18GRQ6bADaB8JxCh90cc-uPHYKBm90J4BScqKLS-dSu4uPToM66_hvtq9rHc79vtqy37Ewmrs5vlE2AIQEz0TmW9Yo9d_2dm1SG2hZFC7J6VmCyhJWgBGX7x1YoLnUwlcF11VSokcU0JG1A7s_5IMBj4cax5qrmnacPIhYtuIwZnBU-84olCRJNGQUAEzUow548NWI4mJouuo_WBTZT8AM8H4e0c73J2IXy9AU',
      imgAlt: 'Student Ambassadors portrait slot',
    },
    {
      group: 'mentors',
      title: '[Mentors & Advisors]',
      subtitle: 'Industry Leaders & Academic Guides',
      imgSrc:
        'https://lh3.googleusercontent.com/aida/ALJJyrCGnKHZ4HpAn4yAelPR5sqeuLStoudfhTcMB3fj9OAgVeZQ4L32oMjjoc37LgaD5dzvUvgsl_Bu2exEBi-7BN-0y745M9yF3SDrukMNyfBfO30lPkda8rg8VObb8SmSrtbeJIZAaSEls-0X_cr_0VWdL5AEj9QveHdCxAIMiT0QtM_wosI9kFN3YCYOJYY-_kC0EOBs6hB53oVOuuirZiKJ_tFbmtUka5q8sr35pdNkJ3n4Kwz05flOBX2v1w',
      imgAlt: 'Mentors & Advisors portrait slot',
    },
  ] satisfies readonly TeamGroupCard[],
} as const;

export const ABOUT_GOVERNANCE = {
  eyebrow: '07 // ORGANISATIONAL LEGITIMACY & GOVERNANCE LEDGER',
  badge: 'FACTUAL VERIFICATION',
  cells: [
    {
      label: 'REGISTERED BASE',
      value: STUDENT_FORGE_CONFIG.identity.baseLocation,
    },
    {
      label: 'LEGAL ENTITY / REGISTRATION',
      value: `${STUDENT_FORGE_CONFIG.identity.legalName} [CONFIRM REGISTRATION DETAILS]`,
    },
    {
      label: 'OFFICIAL AFFILIATIONS',
      value: '[VERIFIED AFFILIATIONS ONLY]',
    },
    {
      label: 'PUBLIC ACCOUNTABILITY',
      value: STUDENT_FORGE_CONFIG.identity.email,
    },
  ],
} as const;

export const ABOUT_FUTURE = {
  eyebrow: '08 // OUR FUTURE',
  title: 'Building a Nationally Connected Future for Every Student.',
  body: 'Whether you are a student ready to take the first step, or a college, startup, or company looking for a credible ecosystem partner, there is a place for you here.',
  primaryCta: { label: 'Join Student Forge →', href: '/contact?type=student' },
  secondaryCta: { label: 'Collaborate With Us →', href: '/contact' },
} as const;
