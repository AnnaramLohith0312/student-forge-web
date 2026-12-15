export interface BuildWorkflowStep {
  code: string;
  tabLabel: string;
  badge: string;
  title: string;
  receive: string;
  involvement: string;
}

export interface BuildFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUILD_HERO = {
  eyebrow: 'PRODUCT DEVELOPMENT STUDIO // /BUILD',
  headlinePrefix: 'Production software built with',
  headlineEmphasis: 'engineering discipline.',
  description:
    'Student Forge designs, engineers, and ships web applications, mobile applications, AI-powered workflows, and startup MVPs for organizations that value maintainable code and clear delivery milestones.',
  scopeCard: {
    eyebrow: 'ENGAGEMENT SCOPE',
    badge: 'STUDIO',
    items: [
      'Web Applications & Internal Platforms',
      'Cross-Platform & Native Mobile Apps',
      'AI-Powered Workflows & Prototypes',
      '0-to-1 Startup MVP Engineering',
    ],
    primaryCta: { label: 'Scope a Project →', href: '/contact?type=product' },
    secondaryCta: { label: 'Inspect Shipped Work ↓', href: '/work' },
  },
} as const;

export const BUILD_CAPABILITIES = {
  eyebrow: '01 // TECHNICAL CAPABILITIES LEDGER',
  title: 'Six core engineering disciplines.',
  notice: '[CONFIRM CORE STACK INTERNALLY]',
  rows: [
    {
      code: '01',
      title: 'Web Applications & Platforms',
      description:
        'Multi-role portals, SaaS dashboards, internal operations tools, and API-driven web platforms engineered for security and maintainability.',
      tags: ['TypeScript', 'React / Next.js', 'PostgreSQL'],
    },
    {
      code: '02',
      title: 'Mobile Applications',
      description:
        'Production iOS and Android applications with offline-capable state handling, push infrastructure, and clean native navigation patterns.',
      tags: ['Android / Mobile', 'React Native', 'REST / GraphQL'],
    },
    {
      code: '03',
      title: 'AI-Powered Workflows & Prototypes',
      description:
        'Document extraction pipelines, retrieval-augmented search, structured LLM tool-calling, and internal automation with deterministic fallbacks.',
      tags: ['Python', 'Node.js', 'Vector Search'],
    },
    {
      code: '04',
      title: 'Startup MVP Development',
      description:
        'Focused 0-to-1 scoping, core feature prioritization, and production deployment so founders can validate with real users immediately.',
      tags: ['Next.js', 'Node.js', 'PostgreSQL'],
    },
    {
      code: '05',
      title: 'Product UI/UX & Design Systems',
      description:
        'Information architecture, interactive prototypes, accessible component libraries, and token-driven design systems ready for engineering handoff.',
      tags: ['Design Tokens', 'WCAG AA', 'Tailwind CSS'],
    },
    {
      code: '06',
      title: 'Technical Consulting & Architecture',
      description:
        'System audits, database schema refactoring, API performance profiling, and build-vs-buy advisory before major engineering commitments.',
      tags: ['System Audit', 'SQL Tuning', 'CI/CD'],
    },
  ],
} as const;

export const BUILD_GOVERNANCE = {
  eyebrow: '02 // DELIVERY GOVERNANCE',
  title: 'Who actually builds your product.',
  notice: '[CONFIRM INTERNAL DELIVERY MODEL BEFORE PUBLISH]',
  layers: [
    {
      badge: 'LAYER 01 // SENIOR TECHNICAL LEAD',
      badgeVariant: 'featured' as const,
      title: 'Architecture Oversight & Code Ownership',
      description:
        'Client builds are never handed off to unsupervised learners. Every engagement is anchored by a Senior Technical Lead responsible for system architecture, security boundaries, and pull-request sign-off.',
      bullets: [
        'Direct client communication & milestone accountability',
        'Schema, API contract, and deployment review before release',
        'Structured code review gates on every sprint branch',
      ],
    },
    {
      badge: 'LAYER 02 // DEDICATED PRODUCT ENGINEERS',
      badgeVariant: 'steel-blue' as const,
      title: 'Execution Pods & QA Checkpoints',
      description:
        'Dedicated product engineers and UI/UX designers execute sprint deliverables under documented test plans, staging verification, and weekly demo reviews.',
      bullets: [
        'Dedicated staging environment for continuous inspection',
        'Functional, responsive, and edge-case QA checklists',
        'Clean repository handover with documentation',
      ],
    },
  ],
} as const;

export const BUILD_WORKFLOW = {
  eyebrow: '03 // TRANSPARENT 8-STEP WORKFLOW',
  title: 'From first call to production handover.',
  notice: '[PROPOSED WORKFLOW — CONFIRM INTERNALLY]',
  steps: [
    {
      code: '01',
      tabLabel: 'Discovery',
      badge: 'STAGE 01',
      title: 'Discovery',
      receive:
        'Structured technical discovery summary aligning on business goals, target users, constraints, and core risk areas.',
      involvement:
        '45-minute scoping call and sharing any existing product briefs, references, or technical constraints.',
    },
    {
      code: '02',
      tabLabel: 'Requirement Scoping',
      badge: 'STAGE 02',
      title: 'Requirement Scoping',
      receive:
        'Prioritized feature matrix, user role definitions, and system integration boundaries.',
      involvement:
        'Review and confirm must-have launch requirements vs. phase-two backlog items.',
    },
    {
      code: '03',
      tabLabel: 'Written Proposal',
      badge: 'STAGE 03',
      title: 'Written Proposal & Milestones',
      receive:
        'Clear milestone schedule, deliverable definitions, and commercial engagement terms.',
      involvement: 'Formal sign-off on scope, milestone gates, and project kickoff schedule.',
    },
    {
      code: '04',
      tabLabel: 'UI/UX Prototype',
      badge: 'STAGE 04',
      title: 'UI/UX Prototype',
      receive:
        'Interactive screen flows, design system tokens, and responsive layout specifications.',
      involvement: 'Design walkthrough and feedback approval before engineering sprints begin.',
    },
    {
      code: '05',
      tabLabel: 'Engineering Sprints',
      badge: 'STAGE 05',
      title: 'Iterative Engineering Sprints',
      receive: 'Weekly code commits, staging deployments, and sprint progress notes.',
      involvement: 'Weekly 20-minute sprint check-in and async feedback on staging builds.',
    },
    {
      code: '06',
      tabLabel: 'QA & Testing',
      badge: 'STAGE 06',
      title: 'QA & Testing',
      receive:
        'Functional test results, edge-case verification, and responsive/accessibility audit.',
      involvement:
        'User acceptance testing (UAT) on staging environment prior to production cutover.',
    },
    {
      code: '07',
      tabLabel: 'Code Transfer',
      badge: 'STAGE 07',
      title: 'Handover & Code Transfer',
      receive:
        'Production deployment, repository access, environment documentation, and walkthrough.',
      involvement: 'Final milestone sign-off and confirmation of production credentials.',
    },
    {
      code: '08',
      tabLabel: 'Post-Launch',
      badge: 'STAGE 08',
      title: 'Post-Launch Support (Optional)',
      receive: 'Scheduled maintenance, dependency updates, and scoped feature iterations.',
      involvement: 'Optional monthly or milestone-based retainer check-ins.',
    },
  ] satisfies readonly BuildWorkflowStep[],
} as const;

export const BUILD_SELECTED_WORK = {
  eyebrow: '04 // SELECTED WORK',
  title: 'Shipped engineering case studies.',
  archiveLink: { label: 'Explore Full Work Archive (/work) →', href: '/work' },
  primary: {
    imgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrBw9rjKKp7yGh51G8WFwuVoYKbmYOmAv7-LFlMNeAYbxLBbMzre1FiFGtUY5zFd1l-MYqHeKymYZhULkX_f5dbHEu4OkbdAb8BDYK0qy9mOgeaihUsNvobVoKQuACTxRqyaM1oXcsMtf3QqtJf22LCOHd6Y8gB4vr4JfPztGj6yFd8Tya-4djw22hBQiIttaxcbgOwRFfp6DIxl52GM7A28yrBqZBpnhmX7zYf7Q4mZrcAk1OWblo0BPDbN6axIPA',
    imgAlt: 'Shipped Web Platform Screenshot',
    badge: 'Client Build',
    title: 'Enterprise Operations & Reporting Platform',
    deliverables: 'DELIVERABLES: UI/UX · NEXT.JS APP · POSTGRESQL API',
    ctaLabel: 'Inspect →',
    href: '/work',
  },
  secondary: {
    imgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrAy8HHcL81t4Qwm4IlX462dGl1wofzLz1IUBcLMKsCw1cjCgNgnBlZVk4ofNAGoU7NrXjTjFZs93UVqMjj7eoZs7uPktJYUCCk1bsDNhgFOVNbaI_nEhzfPO4sBTsZTLESht3ENPeDpsqm1s_yYS-JDs9KukRh05fZ6vjg3-m9WqYlmEspDgrOH04PaGkQxp6eX9eRmvdEih26Yu90-icQv3Rfo0KDUqy7v7BrUZ3lFutTYsPZFQtUWm6JweO8',
    imgAlt: 'Startup MVP Screenshot',
    badge: 'Startup MVP',
    title: 'AI-Assisted Founder Mobile & Web MVP',
    deliverables: 'DELIVERABLES: PROTOTYPE · FLUTTER APP · PYTHON WORKFLOW',
    ctaLabel: 'View in /work →',
    href: '/work',
  },
} as const;

export const BUILD_FAQ = {
  eyebrow: '05 // COMMERCIAL TRANSPARENCY',
  title: 'Frequently asked questions.',
  notice: 'NO INVENTED PRICING OR UNVERIFIED SLAS',
  items: [
    {
      id: '1',
      question: 'How do I initiate a project and what happens after the first meeting?',
      answer:
        'Submit a brief through our Contact page. Within our discovery call, we review your product goals, technical constraints, and target timeline, then follow up with a written scope document and milestone breakdown for your sign-off.',
    },
    {
      id: '2',
      question: 'How are timelines, milestones, and revisions managed?',
      answer:
        'Work is structured into milestone-based engineering sprints with explicit acceptance criteria and scheduled staging reviews. [CONFIRM COMMERCIAL REVISION & CHANGE-ORDER POLICY INTERNALLY].',
    },
    {
      id: '3',
      question:
        'Who owns the source code, designs, and intellectual property upon delivery?',
      answer:
        'Full source code, design files, and repository ownership transfer terms are governed by the executed Master Services Agreement upon final milestone completion. [CONFIRM STANDARD IP CLAUSE WITH LEGAL].',
    },
    {
      id: '4',
      question: 'How are QA testing and communication updates handled?',
      answer:
        'You receive weekly sprint progress notes, live staging URLs for hands-on testing, and structured QA verification before any milestone is marked complete.',
    },
    {
      id: '5',
      question: 'Is post-launch maintenance available?',
      answer:
        'Yes—optional post-launch maintenance, feature iteration, and infrastructure monitoring retainers can be scoped separately after handover. [CONFIRM SLA & RETAINER TERMS INTERNALLY].',
    },
  ] satisfies readonly BuildFaqItem[],
} as const;

export const BUILD_CTA = {
  badge: '06 // START A BUILD',
  title: 'Ready to scope your next software build?',
  ctaLabel: 'Scope a Product Build →',
  ctaHref: '/contact?type=product',
} as const;
