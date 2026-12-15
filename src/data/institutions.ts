export interface InstitutionProgram {
  id: 'hackathons' | 'workshops' | 'ecells' | 'placement' | 'clubs';
  tabLabel: string;
  tag: string;
  title: string;
  desc: string;
  outcomes: readonly string[];
}

export const INSTITUTIONS_HERO = {
  eyebrow: 'PILLAR 04 // ACADEMIC & INSTITUTIONAL COLLABORATIONS',
  headlinePrefix: 'Turn every campus into an',
  headlineEmphasis: 'active innovation node.',
  description:
    'Institutional partnerships aligning colleges with real industry needs—bridging academic curricula with live sprints, hackathons, and placement readiness.',
  primaryCta: { label: 'Partner as an Institution', href: '/contact?type=institutions' },
  ecosystemCta: { label: 'View Pillar 04 in Ecosystem →', href: '/ecosystem#pillar-4' },
  image: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrApZWpjCHh0shGknuUQu_wNYS2GU18GRQ6bADaB8JxCh90cc-uPHYKBm90J4BScqKLS-dSu4uPToM66_hvtq9rHc79vtqy37Ewmrs5vlE2AIQEz0TmW9Yo9d_2dm1SG2hZFC7J6VmCyhJWgBGX7x1YoLnUwlcF11VSokcU0JG1A7s_5IMBj4cax5qrmnacPIhYtuIwZnBU-84olCRJNGQUAEzUow548NWI4mJouuo_WBTZT8AM8H4e0c73J2IXy9AU',
    alt: 'Campus workshop and mentor collaboration',
    slotLabel: '[VERIFIED CAMPUS PHOTO]',
  },
} as const;

export const INSTITUTIONS_MANDATE = {
  eyebrow: '01 / Pillar 04 Mandate & Value Architecture',
  title: 'Why Institutions Partner With Student Forge.',
  description:
    'Standardizing excellence across campuses means students gain direct industry exposure, structured E-Cell support, and applied project portfolios regardless of geography.',
  strip: [
    {
      label: 'PURPOSE',
      title: 'Academic-Industry Alignment',
      body: 'Align college curricula and campus student energy with practical industry standards, emerging technologies, and career outcomes.',
    },
    {
      label: 'ACTIVITIES',
      title: 'Campus Programs & MoUs',
      body: 'Hands-on workshops, campus hackathons, innovation cell support, faculty-aligned skill bootcamps, and placement readiness tracks.',
    },
    {
      label: 'BENEFITS',
      title: 'Verified Student Readiness',
      body: 'Stronger student project portfolios, active campus builder culture, and direct visibility with hiring partners and startup networks.',
    },
  ],
} as const;

export const INSTITUTIONS_PROGRAMS = {
  eyebrow: '02 / Program Directory',
  title: 'Institutional Programs & Formats',
  hint: 'FILTER BY FORMAT',
  items: [
    {
      id: 'hackathons',
      tabLabel: 'Hackathons & Tech Events',
      tag: 'FORMAT 01 // COMPETITIVE BUILD SPRINTS',
      title: 'Hackathons & Tech Events',
      desc: 'End-to-end hackathon execution, industry problem statements, technical jury panels, and campus-wide builder engagement.',
      outcomes: [
        'Industry Jury & Knowledge Partnership',
        'Real-World Problem Statements',
        'Post-Event Mentorship & Internship Routing',
      ],
    },
    {
      id: 'workshops',
      tabLabel: 'Workshops & Bootcamps',
      tag: 'FORMAT 02 // APPLIED TECHNICAL TRAINING',
      title: 'Workshops & Bootcamps',
      desc: 'Hands-on practitioner-led bootcamps covering modern software engineering, product design, and rapid prototyping.',
      outcomes: [
        'Practitioner-Led Sessions',
        'Shipped Project Portfolios',
        'Verified Completion Tracks',
      ],
    },
    {
      id: 'ecells',
      tabLabel: 'Innovation Cells',
      tag: 'FORMAT 03 // CAMPUS ENTREPRENEURSHIP',
      title: 'Innovation Cells',
      desc: 'Structured support for university E-Cells and innovation centers to foster student-led startups and founder culture.',
      outcomes: [
        'E-Cell Summit Collaboration',
        'Founder Speaker Series',
        'Early-Stage Idea Incubation',
      ],
    },
    {
      id: 'placement',
      tabLabel: 'Placement & Skill Training',
      tag: 'FORMAT 04 // CAREER READINESS',
      title: 'Placement & Skill Training',
      desc: 'Bridging academic foundations with real technical assessments, portfolio reviews, and startup internship pipelines.',
      outcomes: [
        'Technical Portfolio Reviews',
        'Mock Architecture Interviews',
        'Startup Internship Matching',
      ],
    },
    {
      id: 'clubs',
      tabLabel: 'Student Clubs & Custom Programs',
      tag: 'FORMAT 05 // CUSTOM CAMPUS NODES',
      title: 'Student Clubs & Custom Programs',
      desc: 'Tailored semester-long tracks co-designed with faculty and student chapters to fit your institution’s academic calendar.',
      outcomes: [
        'Custom Curriculum Alignment',
        'Campus Node Leadership',
        'Cross-University Collaborations',
      ],
    },
  ] satisfies readonly InstitutionProgram[],
} as const;

export const CAMPUS_HIGHLIGHTS = {
  eyebrow: '03 / Campus Highlights Documentary Strip',
  slotLabel: '[VERIFIED CAMPUS PHOTO]',
  items: [
    {
      src: 'https://lh3.googleusercontent.com/aida/ALJJyrCGnKHZ4HpAn4yAelPR5sqeuLStoudfhTcMB3fj9OAgVeZQ4L32oMjjoc37LgaD5dzvUvgsl_Bu2exEBi-7BN-0y745M9yF3SDrukMNyfBfO30lPkda8rg8VObb8SmSrtbeJIZAaSEls-0X_cr_0VWdL5AEj9QveHdCxAIMiT0QtM_wosI9kFN3YCYOJYY-_kC0EOBs6hB53oVOuuirZiKJ_tFbmtUka5q8sr35pdNkJ3n4Kwz05flOBX2v1w',
      alt: 'Campus hackathon evening',
      tag: 'HACKATHON',
    },
    {
      src: 'https://lh3.googleusercontent.com/aida/ALJJyrA5BOrZbsihtqQ2Brh7csU-5UUblu6wFT_bMBmYcPB4c8u3yezdxbGrgAlEc8CMXn72KQRN4RnadqFwG_Eo9FwoLXocireHBoe5WEcvZupvO_IQoaqGEGbTd97jUNPWCZHYqE6eGOzWZUS6Tylav06Yhn7MpTug7dMmts5JHDc0QBp_p163MX5RyFC8sKgb-_f4CzSFChK5WyLFXhqpkmU_wA2vzDy9rtNDvOnKpl28XJj3XuCZVWQ30kLma5fwlyn6eNWBbw28ISZx2A',
      alt: 'Mentorship workshop',
      tag: 'WORKSHOP',
    },
    {
      src: 'https://lh3.googleusercontent.com/aida/ALJJyrBw9rjKKp7yGh51G8WFwuVoYKbmYOmAv7-LFlMNeAYbxLBbMzre1FiFGtUY5zFd1l-MYqHeKymYZhULkX_f5dbHEu4OkbdAb8BDYK0qy9mOgeaihUsNvobVoKQuACTxRqyaM1oXcsMtf3QqtJf22LCOHd6Y8gB4vr4JfPztGj6yFd8Tya-4djw22hBQiIttaxcbgOwRFfp6DIxl52GM7A28yrBqZBpnhmX7zYf7Q4mZrcAk1OWblo0BPDbN6axIPA',
      alt: 'Hardware prototyping lab',
      tag: 'HARDWARE LAB',
    },
  ],
} as const;

export const INSTITUTIONAL_LOGO_LEDGER = {
  title: 'Campus Engagements & Collaborations',
  subtitle: 'MONOCHROME PARTNER LEDGER',
  slots: [
    '[VERIFIED INSTITUTION LOGO]',
    '[VERIFIED INSTITUTION LOGO]',
    '[VERIFIED INSTITUTION LOGO]',
    '[VERIFIED INSTITUTION LOGO]',
  ],
} as const;

export const INSTITUTIONS_CTA = {
  badge: '05 / Campus Collaboration',
  title: 'Bring Student Forge to your campus.',
  ctaLabel: 'Connect With Our Team →',
  ctaHref: '/contact?type=institutions',
} as const;
