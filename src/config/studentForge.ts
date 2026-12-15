export interface NavItem {
  label: string;
  mobileLabel?: string;
  href: string;
  external?: boolean;
  matchPath?: string;
}

export interface SecondaryTrackItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
  highlight?: boolean;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export const STUDENT_FORGE_CONFIG = {
  identity: {
    brandName: 'STUDENT FORGE',
    legalName: 'Student Forge Technologies Pvt. Ltd.',
    tagline: 'For Students. By Students. · Learn. Lead. Grow.',
    motto: 'The Place Where tranSFormation Begins.',
    oneLineDescription:
      'A student-first education and technology ecosystem built to guide, connect, support and empower students across India.',
    baseLocation: 'Hyderabad, Telangana, India',
    email: 'info@studentforge.in',
    copyright: '© 2026 Student Forge Technologies Pvt. Ltd. All rights reserved.',
  },
  startupForgeUrl: 'https://startupforge.studentforge.in',
  careersPlatformUrl: 'https://careers.studentforge.in',
  external: {
    studentPlatform: 'https://platform.studentforge.in/',
    startupForge: 'https://startupforge.studentforge.in',
    careersPlatform: 'https://careers.studentforge.in',
    eventsPortal: 'https://events.studentforge.in/',
    maps: 'https://maps.google.com/?q=Hyderabad,Telangana,India',
  },
  social: {
    linkedin: '/contact?type=general',
    instagram: '/contact?type=general',
    x: '/contact?type=general',
  },
  metrics: {
    studentsReached: '[Verified Student Reach]',
    eventsConducted: '[Verified Events]',
    workshopsDelivered: '[Verified Workshops]',
    internshipOpportunities: '[Verified Internships]',
    collegeCollaborations: '[Verified Collaborations]',
    startupInitiatives: '[Verified Startups]',
    industryConnections: '[Verified Connections]',
    citiesReached: '[Verified Cities]',
  },
} as const;

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '/', matchPath: '/' },
  { label: 'About Us', href: '/about', matchPath: '/about' },
  { label: 'Our Ecosystem', href: '/ecosystem', matchPath: '/ecosystem' },
  { label: 'Our Initiatives', href: '/#initiatives' },
  {
    label: 'Startups ↗',
    mobileLabel: 'Startups (Startup Forge)',
    href: STUDENT_FORGE_CONFIG.startupForgeUrl,
    external: true,
  },
  {
    label: 'Careers Platform ↗',
    mobileLabel: 'Careers Platform',
    href: STUDENT_FORGE_CONFIG.careersPlatformUrl,
    external: true,
  },
  { label: 'Events & Activities', href: '/events', matchPath: '/events' },
  { label: 'Contact Us', href: '/contact', matchPath: '/contact' },
];

export const HEADER_CTA = {
  label: 'Join Student Forge',
  href: '/contact?type=student',
} as const;

export const MOBILE_SECONDARY_TRACKS: readonly SecondaryTrackItem[] = [
  { label: 'What We Build', href: '/build' },
  { label: 'Work', href: '/work' },
  { label: 'Students Hub', href: '/students' },
  { label: 'Startup Track', href: '/startup' },
  { label: 'Institutions', href: '/institutions' },
  { label: 'Corporate', href: '/business' },
  { label: 'Careers (Internal)', href: '/careers' },
  {
    label: 'Student Platform ↗',
    href: STUDENT_FORGE_CONFIG.external.studentPlatform,
    external: true,
  },
];

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    heading: 'Studio & Work',
    links: [
      { label: 'Home', href: '/', highlight: true },
      { label: 'What We Build', href: '/build' },
      { label: 'Work', href: '/work' },
      { label: 'Case Study', href: '/work/case-study' },
      { label: 'Our Ecosystem', href: '/ecosystem' },
    ],
  },
  {
    heading: 'Audiences',
    links: [
      { label: 'Students Hub', href: '/students' },
      { label: 'Startup', href: '/startup' },
      { label: 'Institutions', href: '/institutions' },
      { label: 'Corporate', href: '/business' },
      { label: 'Events', href: '/events' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact Us', href: '/contact' },
      { label: STUDENT_FORGE_CONFIG.identity.email, href: `mailto:${STUDENT_FORGE_CONFIG.identity.email}` },
    ],
  },
  {
    heading: 'External Platforms',
    links: [
      {
        label: 'Student Platform ↗',
        href: STUDENT_FORGE_CONFIG.external.studentPlatform,
        external: true,
        highlight: true,
      },
      {
        label: 'Startup Forge ↗',
        href: STUDENT_FORGE_CONFIG.startupForgeUrl,
        external: true,
      },
      {
        label: 'Careers Platform ↗',
        href: STUDENT_FORGE_CONFIG.careersPlatformUrl,
        external: true,
      },
      {
        label: 'Events Portal ↗',
        href: STUDENT_FORGE_CONFIG.external.eventsPortal,
        external: true,
      },
    ],
  },
];

export const FOOTER_LEGAL_LINKS: readonly FooterLink[] = [
  { label: 'Privacy Policy', href: '/contact?type=privacy' },
  { label: 'Terms & Conditions', href: '/contact?type=terms' },
];

export const FOOTER_SOCIAL_LINKS: readonly FooterLink[] = [
  { label: 'LinkedIn ↗', href: STUDENT_FORGE_CONFIG.social.linkedin },
  { label: 'Instagram ↗', href: STUDENT_FORGE_CONFIG.social.instagram },
  { label: 'X ↗', href: STUDENT_FORGE_CONFIG.social.x },
];
