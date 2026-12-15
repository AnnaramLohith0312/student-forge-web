export interface CapabilityItem {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string;
  nestedLeague?: {
    title: string;
    badge: string;
    description: string;
  };
}

export const BUSINESS_HERO = {
  eyebrow: 'PILLAR 05 // CORPORATE & INDUSTRY PARTNERSHIPS · /BUSINESS',
  headlinePrefix: 'Direct access to',
  headlineEmphasis: 'execution-tested',
  headlineSuffix: 'emerging talent.',
  description:
    'Built for hiring leaders, engineering directors, and CSR teams who require structured pipelines into campuses and early-stage builders—without traditional recruitment noise.',
  primaryCta: { label: 'Start a Corporate Partnership', href: '/contact?type=corporate' },
  anchorCta: { label: 'View Capability Index ↓', href: '#capability-index' },
  ecosystemCta: { label: 'View Pillar 05 in Ecosystem →', href: '/ecosystem#pillar-5' },
  architectureCard: {
    eyebrow: 'ENTERPRISE ARCHITECTURE',
    badge: 'PILLAR 05',
    note: 'One structured interface connecting enterprise hiring, employer branding, and CSR mandates across campuses.',
  },
} as const;

export const BUSINESS_VALUE = {
  eyebrow: '01 // PILLAR 05 VALUE ARCHITECTURE',
  title: 'Beyond transactional campus drives.',
  description:
    'Conventional campus recruitment relies on resume volume and brief interviews. Student Forge embeds your technical standards directly into how students build, compete, and ship.',
  strip: [
    {
      label: 'PILLAR 05 // PURPOSE',
      body: 'Connect enterprises with emerging student talent, campus ecosystems, and real-world innovation pipelines.',
    },
    {
      label: 'PILLAR 05 // ACTIVITIES',
      body: 'Talent sourcing, internship programs, campus hiring, branded innovation challenges, and audited CSR skilling tracks.',
    },
    {
      label: 'PILLAR 05 // BENEFITS',
      body: 'Lower screening noise, stronger employer recall inside builder communities, and measurable regional skilling impact.',
    },
  ],
  legacy: {
    eyebrow: 'LEGACY MODEL',
    tag: 'HIGH FRICTION',
    title: 'Traditional Campus Hiring',
    bullets: [
      'Unfiltered resume screening across disconnected institutions',
      'Theoretical aptitude tests with weak signal on real product execution',
      'High onboarding overhead and extended ramp-up cycles for new graduates',
      'Isolated annual visits with minimal year-round employer recall',
    ],
  },
  modern: {
    badge: 'STUDENT FORGE MODEL',
    tag: 'CONTINUOUS SIGNAL',
    title: 'Ecosystem Engagement',
    bullets: [
      'Pre-vetted cohorts evaluated through live build sprints and hackathons',
      'Custom assessment tracks aligned to your engineering and product stack',
      'Structured internship-to-hire pathways with mentored project deliverables',
      'Sustained campus presence across technical workshops, challenges, and CSR initiatives',
    ],
  },
} as const;

export const CAPABILITY_INDEX = {
  eyebrow: '02 // CAPABILITY INDEX',
  title: 'Six structured corporate engagements.',
  hint: 'Select any capability row below to inspect engagement scope, deliverables, and deployment format.',
  items: [
    {
      code: '01',
      title: 'Talent Sourcing',
      subtitle: 'Curated engineering, design & product cohorts',
      description:
        'Direct access to high-agency student builders who have demonstrated execution across Student Forge hackathons, studio sprints, and campus innovation cells.',
      deliverables: 'Role-matched shortlists · Verified project portfolios · Technical screening summaries',
    },
    {
      code: '02',
      title: 'Internship Programmes',
      subtitle: 'Mentored sprint-to-hire pathways',
      description:
        'End-to-end management of summer and semester-long internship cohorts, including pre-internship readiness bootcamps and structured mentor check-ins.',
      deliverables: 'Cohort onboarding · Milestone tracking · Conversion-ready performance reviews',
    },
    {
      code: '03',
      title: 'Campus Hiring',
      subtitle: 'Multi-institution placement drives',
      description:
        'Coordinated hiring drives across partner universities and engineering campuses, managed through unified scheduling, evaluation rubrics, and placement cell alignment.',
      deliverables: 'Campus coordination · Standardized assessments · Offer acceptance support',
    },
    {
      code: '04',
      title: 'Event Sponsorships & Employer Branding',
      subtitle: 'Authentic presence inside builder communities',
      description:
        'Position your engineering culture and product leadership directly in front of ambitious students through flagship technical summits, demo days, and builder roundtables.',
      deliverables: 'Keynote & jury slots · Branded problem tracks · Post-event talent opt-ins',
    },
    {
      code: '05',
      title: 'Custom Recruitment Architecture & Innovation Hackathons',
      subtitle: 'Challenge-led hiring & R&D sprints',
      description:
        'Bespoke 48-hour to 4-week innovation challenges built around your real domain problems—testing architecture, teamwork, and code quality under realistic constraints.',
      deliverables: 'Custom problem statements · Jury & evaluation portal · Working prototype IP review',
      nestedLeague: {
        title: 'National Campus Innovation League',
        badge: 'Upcoming / Planned',
        description:
          'Multi-college industry challenge connecting student builders with real corporate problem statements.',
      },
    },
    {
      code: '06',
      title: 'CSR Initiatives',
      subtitle: 'Measurable skilling & regional campus uplift',
      description:
        'Compliant, high-impact CSR programs focused on technical literacy, entrepreneurship cells, and employability training across tier-2 and tier-3 academic institutions.',
      deliverables: 'Program governance · Audited attendance & outcome reports · Campus workshop execution',
    },
  ] satisfies readonly CapabilityItem[],
} as const;

export const RECRUITMENT_IMPACT_LEDGER = {
  eyebrow: '03 // RECRUITMENT IMPACT LEDGER',
  notice: '[CONFIRM CORPORATE FIGURES: STUDENTS TRAINED / PARTNERS / INTERNSHIPS / PLACEMENTS]',
  cells: [
    {
      label: 'STUDENTS TRAINED',
      value: '[CONFIRM FIGURE]',
      sublabel: 'Across technical & product cohorts',
    },
    {
      label: 'CORPORATE PARTNERS',
      value: '[CONFIRM FIGURE]',
      sublabel: 'Hiring, sponsoring & CSR teams',
    },
    {
      label: 'INTERNSHIPS FACILITATED',
      value: '[CONFIRM FIGURE]',
      sublabel: 'Mentored sprint-to-hire tracks',
    },
    {
      label: 'FULL-TIME PLACEMENTS',
      value: '[CONFIRM FIGURE]',
      sublabel: 'Verified graduate & builder roles',
    },
  ],
} as const;

export const BUSINESS_CTA = {
  badge: '04 // EXECUTIVE INQUIRY',
  title: 'Build your next talent or CSR mandate with Student Forge.',
  ctaLabel: 'Start a Corporate Partnership →',
  ctaHref: '/contact?type=corporate',
} as const;
