import { STUDENT_FORGE_CONFIG } from '@/config/studentForge';

export type CareerTeamFilter = 'all' | 'Engineering' | 'Programs' | 'Partnerships';

export interface OpenRole {
  id: string;
  title: string;
  team: Exclude<CareerTeamFilter, 'all'>;
  location: string;
  status: string;
  isLiveListing: boolean;
  summary: string;
  requirements: string;
}

export const CAREERS_HERO = {
  eyebrow: 'CAREERS AT STUDENT FORGE TECHNOLOGIES PVT. LTD. // INTERNAL TEAM',
  headlinePrefix: 'Build an ecosystem from the',
  headlineEmphasis: 'ground up.',
  description:
    'Join the internal company team at Student Forge Technologies Pvt. Ltd. We are a lean team of builders, operators, and community architects shaping how students, founders, and institutions work together across India.',
  primaryCta: { label: 'Explore Open Roles ↓', href: '#open-roles' },
  secondaryCta: { label: 'Send General Application →', href: '/contact?type=careers' },
  sideCard: {
    eyebrow: 'INTERNAL EMPLOYMENT',
    title: 'High ownership. Zero corporate theatre.',
    body: 'Every person on the internal team works directly with student founders, campus leaders, and engineering partners.',
  },
} as const;

export const CAREERS_EXTERNAL_CALLOUT = {
  badge: 'LOOKING FOR STUDENT INTERNSHIPS & JOBS?',
  title: 'Student Forge Careers — Campus to Career.',
  description:
    'A personalized career development platform helping students discover their career paths, develop skills, build professional portfolios and connect with jobs, internships and opportunities.',
  ctaLabel: 'Explore Careers Platform ↗',
  ctaHref: STUDENT_FORGE_CONFIG.careersPlatformUrl,
} as const;

export const CAREERS_VALUES = {
  eyebrow: '01 // CULTURE & VALUES',
  title: 'How we work together.',
  subtitle: 'Four editorial principles that define day-to-day execution inside Student Forge.',
  items: [
    {
      code: '01 / PURPOSE',
      title: 'Impact-Driven Work',
      body: 'Every program you ship directly unlocks opportunities for students, early founders, and regional campuses—measurable in real projects and careers launched.',
    },
    {
      code: '02 / TRAJECTORY',
      title: 'Professional Growth',
      body: 'Direct exposure to startup operators, university leadership, and enterprise engineering teams accelerates your range faster than siloed corporate roles.',
    },
    {
      code: '03 / TEAMWORK',
      title: 'Collaboration',
      body: 'Design, engineering, operations, and partnerships sit in the same working loop—with crisp feedback and shared responsibility for outcomes.',
    },
    {
      code: '04 / AUTONOMY',
      title: 'Flexible Working Environment',
      body: 'We care about shipped quality and reliability over clock-watching, combining focused remote execution with in-person campus and studio sprints.',
    },
  ],
} as const;

export const CAREERS_LIFE = {
  eyebrow: '02 // LIFE AT STUDENT FORGE',
  title: 'Behind the ecosystem.',
  slotLabel: '[VERIFIED TEAM/COMMUNITY PHOTO]',
  photos: [
    {
      colSpanClass: 'lg:col-span-7',
      src: 'https://lh3.googleusercontent.com/aida/ALJJyrApZWpjCHh0shGknuUQu_wNYS2GU18GRQ6bADaB8JxCh90cc-uPHYKBm90J4BScqKLS-dSu4uPToM66_hvtq9rHc79vtqy37Ewmrs5vlE2AIQEz0TmW9Yo9d_2dm1SG2hZFC7J6VmCyhJWgBGX7x1YoLnUwlcF11VSokcU0JG1A7s_5IMBj4cax5qrmnacPIhYtuIwZnBU-84olCRJNGQUAEzUow548NWI4mJouuo_WBTZT8AM8H4e0c73J2IXy9AU',
      alt: 'Student Forge team and campus builders collaborating',
      caption: 'Studio & Campus Collaboration',
    },
    {
      colSpanClass: 'lg:col-span-5',
      src: 'https://lh3.googleusercontent.com/aida/ALJJyrA5BOrZbsihtqQ2Brh7csU-5UUblu6wFT_bMBmYcPB4c8u3yezdxbGrgAlEc8CMXn72KQRN4RnadqFwG_Eo9FwoLXocireHBoe5WEcvZupvO_IQoaqGEGbTd97jUNPWCZHYqE6eGOzWZUS6Tylav06Yhn7MpTug7dMmts5JHDc0QBp_p163MX5RyFC8sKgb-_f4CzSFChK5WyLFXhqpkmU_wA2vzDy9rtNDvOnKpl28XJj3XuCZVWQ30kLma5fwlyn6eNWBbw28ISZx2A',
      alt: 'Team mentorship and planning roundtable',
      caption: 'Program Design Session',
    },
  ],
} as const;

export const CAREERS_ROLES = {
  eyebrow: '03 // CURRENT OPPORTUNITIES',
  title: 'Open roles.',
  filters: [
    { key: 'all', label: 'All Teams' },
    { key: 'Engineering', label: 'Engineering' },
    { key: 'Programs', label: 'Programs' },
    { key: 'Partnerships', label: 'Partnerships' },
  ] as const,
  items: [
    {
      id: 'role-1',
      title: 'Full-Stack Product Engineer',
      team: 'Engineering',
      location: 'Hyderabad / Hybrid',
      status: 'Verified Live Listing',
      isLiveListing: true,
      summary:
        'Build and maintain Student Forge web platforms, event tooling, and partner portals with clean TypeScript and modern web standards.',
      requirements:
        'Strong fundamentals in TypeScript, React/Next.js, REST APIs, and relational databases; portfolio of shipped web products.',
    },
    {
      id: 'role-2',
      title: 'Campus Programs Lead',
      team: 'Programs',
      location: 'Hyderabad / Travel',
      status: 'Confirm Availability',
      isLiveListing: false,
      summary:
        'Coordinate technical hackathons, innovation cell launches, and bootcamp logistics across partner universities.',
      requirements:
        'Experience running campus communities, hackathons, or academic operations; strong written and verbal communication.',
    },
    {
      id: 'role-3',
      title: 'Corporate & Institutional Partnerships Associate',
      team: 'Partnerships',
      location: 'Hyderabad / Remote',
      status: 'Confirm Availability',
      isLiveListing: false,
      summary:
        'Structure hiring sprints, CSR skilling mandates, and MoU engagements with corporate leaders and university deans.',
      requirements:
        'Track record in B2B partnerships, institutional outreach, or technical recruitment operations.',
    },
  ] satisfies readonly OpenRole[],
} as const;

export const CAREERS_CTA = {
  badge: '04 // OPEN APPLICATION',
  title: 'Don’t see your exact role? Pitch us how you’d contribute.',
  ctaLabel: 'Submit General Resume →',
  ctaHref: '/contact?type=careers',
} as const;
