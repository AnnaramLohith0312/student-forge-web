import { STUDENT_FORGE_CONFIG } from '@/config/studentForge';

export interface EnquiryCategory {
  type:
    | 'general'
    | 'student'
    | 'startup'
    | 'institutions'
    | 'corporate'
    | 'events'
    | 'careers'
    | 'product';
  label: string;
}

export const CONTACT_HERO = {
  eyebrow: 'CONTACT // /CONTACT · STUDENT FORGE TECHNOLOGIES PVT. LTD.',
  headlinePrefix: 'Start a',
  headlineEmphasis: 'Conversation.',
  description: 'Select an enquiry route below to reach the right Student Forge team directly.',
} as const;

export const ENQUIRY_CATEGORIES: readonly EnquiryCategory[] = [
  { type: 'general', label: 'General Enquiry' },
  { type: 'student', label: 'Join Student Forge / Student & Ambassador' },
  { type: 'startup', label: 'Startup Support' },
  { type: 'institutions', label: 'Institutional Collaboration' },
  { type: 'corporate', label: 'Corporate Partnership' },
  { type: 'events', label: 'Events & Hackathons' },
  { type: 'careers', label: 'Careers & Applications' },
  { type: 'product', label: 'Product Development Build' },
] as const;

export const CONTACT_DETAILS = {
  directChannelsEyebrow: '02 // DIRECT CHANNELS',
  confirmNotice: '[CONFIRM LIVE CONTACT DETAILS]',
  email: STUDENT_FORGE_CONFIG.identity.email,
  phone: '[CONFIRM PHONE]',
  officeEyebrow: '03 // HYDERABAD OFFICE',
  officeRegion: 'TELANGANA, IN',
  companyName: STUDENT_FORGE_CONFIG.identity.legalName,
  location: STUDENT_FORGE_CONFIG.identity.baseLocation,
  streetPlaceholder: '[CONFIRM STREET ADDRESS & PIN]',
  mapsLabel: 'Open in Google Maps ↗',
  mapsUrl: STUDENT_FORGE_CONFIG.external.maps,
  socialHeading: 'OFFICIAL CHANNELS',
  socialLinks: [
    { label: 'LinkedIn ↗', href: STUDENT_FORGE_CONFIG.social.linkedin },
    { label: 'Instagram ↗', href: STUDENT_FORGE_CONFIG.social.instagram },
    { label: 'X ↗', href: STUDENT_FORGE_CONFIG.social.x },
  ],
} as const;
