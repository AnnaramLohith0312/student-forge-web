import { STUDENT_FORGE_CONFIG } from '@/config/studentForge';

export type TrackKey = 'summits' | 'hackathons' | 'bootcamps';
export type GalleryCategory = 'all' | 'summits' | 'hackathons' | 'bootcamps';

export interface ProgrammeTrack {
  key: TrackKey;
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  details: readonly { label: string; value: string }[];
}

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  src: string;
  alt: string;
  caption: string;
  spanClass: string;
  heightClass: string;
  showInspect?: boolean;
}

export const EVENTS_HERO = {
  bgImgSrc:
    'https://lh3.googleusercontent.com/aida/ALJJyrCGnKHZ4HpAn4yAelPR5sqeuLStoudfhTcMB3fj9OAgVeZQ4L32oMjjoc37LgaD5dzvUvgsl_Bu2exEBi-7BN-0y745M9yF3SDrukMNyfBfO30lPkda8rg8VObb8SmSrtbeJIZAaSEls-0X_cr_0VWdL5AEj9QveHdCxAIMiT0QtM_wosI9kFN3YCYOJYY-_kC0EOBs6hB53oVOuuirZiKJ_tFbmtUka5q8sr35pdNkJ3n4Kwz05flOBX2v1w',
  bgImgAlt: 'Student Forge documentary event photography',
  topLeft: 'PILLAR 07 // EVENTS, HACKATHONS & SUMMITS · /EVENTS',
  topCenter: '[VERIFIED EVENT DATE / FORMAT]',
  topRight: 'HACKATHONS · WORKSHOPS · CONFERENCES',
  purposeBadge:
    'PILLAR 07 PURPOSE // CREATE HIGH-ENERGY EXPERIENTIAL ENVIRONMENTS WHERE LEARNING MEETS REAL TEAMWORK',
  headlinePrefix: 'Where Learning Meets',
  headlineEmphasis: 'Experience.',
  description:
    'Hackathons, workshops, seminars, conferences, entrepreneurship summits, and career development programs across campuses.',
  primaryCta: {
    label: 'Browse Live Events Portal ↗',
    href: STUDENT_FORGE_CONFIG.external.eventsPortal,
  },
  anchorCta: { label: 'View Documentary Archive ↓', href: '#gallery' },
  ecosystemCta: { label: 'View Pillar 07 in Ecosystem →', href: '/ecosystem#pillar-7' },
  sideCardTag: '[VERIFIED EVENT PHOTO & CAPTION]',
  sideCardBody:
    'Live schedules, registrations, and city editions are published directly on the Student Forge Events Portal.',
} as const;

export const EVENTS_FORMATS = {
  label: 'OFFICIAL ACTIVITY FORMATS',
  standard: [
    'Hackathons',
    'Workshops',
    'Seminars',
    'Conferences',
    'Startup Clinics',
    'Networking Mixers',
  ],
  highlighted: 'Inter-college innovation challenges',
} as const;

export const EVENTS_HIGHLIGHTS = {
  eyebrow: '01 // FEATURED HIGHLIGHTS',
  title: 'Inside the room.',
  dateNotice: '[VERIFIED EVENT DATE / FORMAT]',
  cards: [
    {
      colSpanClass: 'lg:col-span-7',
      imgSrc:
        'https://lh3.googleusercontent.com/aida/ALJJyrAy8HHcL81t4Qwm4IlX462dGl1wofzLz1IUBcLMKsCw1cjCgNgnBlZVk4ofNAGoU7NrXjTjFZs93UVqMjj7eoZs7uPktJYUCCk1bsDNhgFOVNbaI_nEhzfPO4sBTsZTLESht3ENPeDpsqm1s_yYS-JDs9KukRh05fZ6vjg3-m9WqYlmEspDgrOH04PaGkQxp6eX9eRmvdEih26Yu90-icQv3Rfo0KDUqy7v7BrUZ3lFutTYsPZFQtUWm6JweO8',
      imgAlt: 'Student Forge builders presenting live product demo',
      eyebrow: 'FEATURED EVENT · [VERIFIED EVENT PHOTO & CAPTION]',
      title: 'Student Forge Campus Hack & Build',
      description:
        '24-hour collaborative product sprints bringing student engineers, designers, and founders together with industry mentors.',
      format: 'FORMAT // HACKATHON',
    },
    {
      colSpanClass: 'lg:col-span-5',
      imgSrc:
        'https://lh3.googleusercontent.com/aida/ALJJyrBw9rjKKp7yGh51G8WFwuVoYKbmYOmAv7-LFlMNeAYbxLBbMzre1FiFGtUY5zFd1l-MYqHeKymYZhULkX_f5dbHEu4OkbdAb8BDYK0qy9mOgeaihUsNvobVoKQuACTxRqyaM1oXcsMtf3QqtJf22LCOHd6Y8gB4vr4JfPztGj6yFd8Tya-4djw22hBQiIttaxcbgOwRFfp6DIxl52GM7A28yrBqZBpnhmX7zYf7Q4mZrcAk1OWblo0BPDbN6axIPA',
      imgAlt: 'Hands-on engineering workshop session at Student Forge',
      eyebrow: 'UPCOMING HIGHLIGHT · [VERIFIED EVENT PHOTO & CAPTION]',
      title: 'Campus-to-Career Leadership Conclave',
      description: 'Seminars, panel discussions, and networking with corporate leaders.',
      format: 'FORMAT // CONCLAVE',
    },
  ],
} as const;

export const EVENTS_TRACKS = {
  eyebrow: '02 // PROGRAMME TRACKS',
  title: 'Three flagship event formats.',
  items: [
    {
      key: 'summits',
      tabLabel: 'Leadership Summits',
      badge: 'TRACK 01 // LEADERSHIP SUMMITS',
      title: 'Direct dialogue between founders, CTOs, and campus builders.',
      description:
        'Unscripted engineering panels, founder post-mortems, and closed-door roundtables that unpack how real products are built, funded, and scaled.',
      details: [
        { label: 'Duration', value: 'Full-Day / Multi-Session' },
        { label: 'Core Components', value: 'Keynotes · Fireside Q&A · Roundtables' },
        { label: 'Audience', value: 'Students · Founders · Industry Leads' },
      ],
    },
    {
      key: 'hackathons',
      tabLabel: 'Technical Hackathons',
      badge: 'TRACK 02 // TECHNICAL HACKATHONS',
      title: 'Problem-first build sprints judged on shipped code.',
      description:
        'Teams tackle real industry and startup problem statements with active mentor checkpoints, culminating in live functional demos before engineering juries.',
      details: [
        { label: 'Duration', value: '24-Hour to 48-Hour Sprint' },
        { label: 'Core Components', value: 'Mentor Checkpoints · Repo Review · Demo Day' },
        { label: 'Outcomes', value: 'Working Prototypes · Hiring Shortlists' },
      ],
    },
    {
      key: 'bootcamps',
      tabLabel: 'Placement Bootcamps',
      badge: 'TRACK 03 // PLACEMENT BOOTCAMPS',
      title: 'Applied interview readiness and portfolio calibration.',
      description:
        'Intensive campus cohorts covering system design, live coding evaluations, and portfolio critiques led by practicing hiring managers.',
      details: [
        { label: 'Duration', value: 'Multi-Day Intensive' },
        { label: 'Core Components', value: 'Mock Interviews · Code Audits · Career Clinics' },
        { label: 'Audience', value: 'Final-Year & Pre-Final Students' },
      ],
    },
  ] satisfies readonly ProgrammeTrack[],
} as const;

export const EVENTS_GALLERY = {
  eyebrow: '03 // DOCUMENTARY ARCHIVE',
  title: 'Past event gallery.',
  filters: [
    { key: 'all', label: 'All' },
    { key: 'summits', label: 'Summits' },
    { key: 'hackathons', label: 'Hackathons' },
    { key: 'bootcamps', label: 'Bootcamps' },
  ] as const,
  items: [
    {
      id: 'gal-1',
      category: 'summits',
      categoryLabel: 'SUMMITS · INSPECT ↗',
      src: 'https://lh3.googleusercontent.com/aida/ALJJyrCGnKHZ4HpAn4yAelPR5sqeuLStoudfhTcMB3fj9OAgVeZQ4L32oMjjoc37LgaD5dzvUvgsl_Bu2exEBi-7BN-0y745M9yF3SDrukMNyfBfO30lPkda8rg8VObb8SmSrtbeJIZAaSEls-0X_cr_0VWdL5AEj9QveHdCxAIMiT0QtM_wosI9kFN3YCYOJYY-_kC0EOBs6hB53oVOuuirZiKJ_tFbmtUka5q8sr35pdNkJ3n4Kwz05flOBX2v1w',
      alt: 'Verified event documentary photo',
      caption: '[VERIFIED EVENT PHOTO & CAPTION] — Leadership Summit Main Stage',
      spanClass: 'md:col-span-6',
      heightClass: 'h-[260px] md:h-[380px]',
    },
    {
      id: 'gal-2',
      category: 'hackathons',
      categoryLabel: 'HACKATHONS · INSPECT ↗',
      src: 'https://lh3.googleusercontent.com/aida/ALJJyrAy8HHcL81t4Qwm4IlX462dGl1wofzLz1IUBcLMKsCw1cjCgNgnBlZVk4ofNAGoU7NrXjTjFZs93UVqMjj7eoZs7uPktJYUCCk1bsDNhgFOVNbaI_nEhzfPO4sBTsZTLESht3ENPeDpsqm1s_yYS-JDs9KukRh05fZ6vjg3-m9WqYlmEspDgrOH04PaGkQxp6eX9eRmvdEih26Yu90-icQv3Rfo0KDUqy7v7BrUZ3lFutTYsPZFQtUWm6JweO8',
      alt: 'Verified event documentary photo',
      caption: '[VERIFIED EVENT PHOTO & CAPTION] — Hackathon Prototype Pitch',
      spanClass: 'md:col-span-6',
      heightClass: 'h-[260px] md:h-[380px]',
    },
    {
      id: 'gal-3',
      category: 'bootcamps',
      categoryLabel: 'BOOTCAMPS',
      src: 'https://lh3.googleusercontent.com/aida/ALJJyrBw9rjKKp7yGh51G8WFwuVoYKbmYOmAv7-LFlMNeAYbxLBbMzre1FiFGtUY5zFd1l-MYqHeKymYZhULkX_f5dbHEu4OkbdAb8BDYK0qy9mOgeaihUsNvobVoKQuACTxRqyaM1oXcsMtf3QqtJf22LCOHd6Y8gB4vr4JfPztGj6yFd8Tya-4djw22hBQiIttaxcbgOwRFfp6DIxl52GM7A28yrBqZBpnhmX7zYf7Q4mZrcAk1OWblo0BPDbN6axIPA',
      alt: 'Verified event documentary photo',
      caption: '[VERIFIED EVENT PHOTO & CAPTION] — Placement Bootcamp Session',
      spanClass: 'md:col-span-4',
      heightClass: 'h-[240px] md:h-[320px]',
    },
    {
      id: 'gal-4',
      category: 'summits',
      categoryLabel: 'SUMMITS',
      src: 'https://lh3.googleusercontent.com/aida/ALJJyrA5BOrZbsihtqQ2Brh7csU-5UUblu6wFT_bMBmYcPB4c8u3yezdxbGrgAlEc8CMXn72KQRN4RnadqFwG_Eo9FwoLXocireHBoe5WEcvZupvO_IQoaqGEGbTd97jUNPWCZHYqE6eGOzWZUS6Tylav06Yhn7MpTug7dMmts5JHDc0QBp_p163MX5RyFC8sKgb-_f4CzSFChK5WyLFXhqpkmU_wA2vzDy9rtNDvOnKpl28XJj3XuCZVWQ30kLma5fwlyn6eNWBbw28ISZx2A',
      alt: 'Verified event documentary photo',
      caption: '[VERIFIED EVENT PHOTO & CAPTION] — Mentorship Roundtable',
      spanClass: 'md:col-span-4',
      heightClass: 'h-[240px] md:h-[320px]',
    },
    {
      id: 'gal-5',
      category: 'hackathons',
      categoryLabel: 'HACKATHONS',
      src: 'https://lh3.googleusercontent.com/aida/ALJJyrApZWpjCHh0shGknuUQu_wNYS2GU18GRQ6bADaB8JxCh90cc-uPHYKBm90J4BScqKLS-dSu4uPToM66_hvtq9rHc79vtqy37Ewmrs5vlE2AIQEz0TmW9Yo9d_2dm1SG2hZFC7J6VmCyhJWgBGX7x1YoLnUwlcF11VSokcU0JG1A7s_5IMBj4cax5qrmnacPIhYtuIwZnBU-84olCRJNGQUAEzUow548NWI4mJouuo_WBTZT8AM8H4e0c73J2IXy9AU',
      alt: 'Verified event documentary photo',
      caption: '[VERIFIED EVENT PHOTO & CAPTION] — Campus Build Sprint',
      spanClass: 'md:col-span-4',
      heightClass: 'h-[240px] md:h-[320px]',
    },
  ] satisfies readonly GalleryItem[],
} as const;

export const EVENTS_CTA = {
  badge: '04 // EVENT PARTNERSHIPS',
  title: 'Host an Event With Student Forge.',
  primaryCta: { label: 'Plan an Event →', href: '/contact?type=events' },
  secondaryCta: {
    label: 'Events Portal ↗',
    href: STUDENT_FORGE_CONFIG.external.eventsPortal,
  },
} as const;
