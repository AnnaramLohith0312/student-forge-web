import type { Metadata } from 'next';
import Link from 'next/link';
import { CapabilityAccordion } from '@/components/business/CapabilityAccordion';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  BUSINESS_CTA,
  BUSINESS_HERO,
  BUSINESS_VALUE,
  CAPABILITY_INDEX,
  RECRUITMENT_IMPACT_LEDGER,
} from '@/data/business';

export const metadata: Metadata = {
  title: 'Student Forge — Corporate (/business)',
  description:
    'Pillar 05 corporate and industry partnerships: structured talent sourcing, internship programmes, campus hiring, branded innovation hackathons, and CSR initiatives.',
};

function ArrowForwardIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="w-5 h-5 transition-transform duration-state-change group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path
        d="M4 10H16M16 10L11 5M16 10L11 15"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function BusinessPage() {
  return (
    <>
      {/* =====================================================================
           SECTION 1: RESTRAINED HIGH-AUTHORITY HERO (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end lg:min-h-[820px]">
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl lg:pr-8">
            <span className="font-label text-label-sm uppercase text-primary-ink border-b border-hairline-border pb-3 self-start">
              {BUSINESS_HERO.eyebrow}
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-headline-lg xl:text-display-xl tracking-tighter text-primary-ink text-balance">
              {BUSINESS_HERO.headlinePrefix}{' '}
              <em className="font-editorial italic font-normal text-editorial-serif-mobile md:text-[52px] md:leading-[56px] xl:text-editorial-serif">
                {BUSINESS_HERO.headlineEmphasis}
              </em>{' '}
              {BUSINESS_HERO.headlineSuffix}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              {BUSINESS_HERO.description}
            </p>
            <div className="flex flex-wrap items-center gap-6 lg:gap-gutter-xl pt-2">
              <Link
                href={BUSINESS_HERO.primaryCta.href}
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-sm bg-primary-ink text-pure-white font-label text-label-lg transition-colors duration-state-change hover:bg-forge-orange hover:text-on-forge-orange"
              >
                <span>{BUSINESS_HERO.primaryCta.label}</span>
                <ArrowForwardIcon />
              </Link>
              <Link
                href={BUSINESS_HERO.anchorCta.href}
                className="font-label text-label-lg text-primary-ink border-b border-primary-ink pb-1 hover:border-forge-orange transition-colors duration-state-change"
              >
                {BUSINESS_HERO.anchorCta.label}
              </Link>
              <Link
                href={BUSINESS_HERO.ecosystemCta.href}
                className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-primary-ink"
              >
                {BUSINESS_HERO.ecosystemCta.label}
              </Link>
            </div>
          </div>

          {/* Subtle Geometric System Diagram */}
          <div className="lg:col-span-4 border border-hairline-border bg-pure-white rounded-sm p-6 lg:p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-hairline-border pb-3">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {BUSINESS_HERO.architectureCard.eyebrow}
              </span>
              <span className="px-2 py-0.5 rounded-none bg-primary-ink text-pure-white font-label text-label-sm uppercase">
                {BUSINESS_HERO.architectureCard.badge}
              </span>
            </div>
            <svg
              viewBox="0 0 360 230"
              className="w-full h-auto"
              role="img"
              aria-label="Corporate Partnership System Diagram"
            >
              <rect x="24" y="20" width="312" height="44" rx="2" fill="#F5F2EC" stroke="#DDD8D0" />
              <text
                x="180"
                y="46"
                textAnchor="middle"
                fill="#151515"
                fontFamily="Manrope, sans-serif"
                fontSize="12"
                fontWeight="700"
              >
                CORPORATE PARTNER
              </text>

              <line x1="180" y1="64" x2="180" y2="96" stroke="#151515" strokeWidth="1.2" />
              <line x1="90" y1="96" x2="270" y2="96" stroke="#DDD8D0" strokeWidth="1.2" />
              <line x1="90" y1="96" x2="90" y2="116" stroke="#DDD8D0" strokeWidth="1.2" />
              <line x1="270" y1="96" x2="270" y2="116" stroke="#DDD8D0" strokeWidth="1.2" />

              <rect x="24" y="116" width="132" height="42" rx="2" fill="#FFFFFF" stroke="#DDD8D0" />
              <text
                x="90"
                y="141"
                textAnchor="middle"
                fill="#151515"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fontWeight="500"
              >
                CAMPUS NETWORKS
              </text>

              <rect x="204" y="116" width="132" height="42" rx="2" fill="#FFFFFF" stroke="#DDD8D0" />
              <text
                x="270"
                y="141"
                textAnchor="middle"
                fill="#151515"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fontWeight="500"
              >
                VENTURE BUILDERS
              </text>

              <line x1="90" y1="158" x2="90" y2="178" stroke="#DDD8D0" strokeWidth="1.2" />
              <line x1="270" y1="158" x2="270" y2="178" stroke="#DDD8D0" strokeWidth="1.2" />
              <line x1="90" y1="178" x2="270" y2="178" stroke="#151515" strokeWidth="1.2" />

              <rect x="24" y="178" width="312" height="38" rx="2" fill="#151515" />
              <text
                x="180"
                y="201"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fontWeight="600"
              >
                VERIFIED TALENT &amp; CSR OUTCOMES
              </text>
            </svg>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {BUSINESS_HERO.architectureCard.note}
            </p>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: PARTNERSHIP VALUE PROPOSITION (Pure White #FFFFFF)
           ===================================================================== */}
      <section className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 border-b border-hairline-border items-end">
            <div className="lg:col-span-6">
              <span className="inline-block px-2.5 py-1 rounded-none bg-warm-paper border border-hairline-border font-label text-label-sm uppercase text-primary-ink mb-4">
                {BUSINESS_VALUE.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink text-balance">
                {BUSINESS_VALUE.title}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-xl text-pretty">
                {BUSINESS_VALUE.description}
              </p>
            </div>
          </div>

          {/* Pillar 05 Purpose / Activities / Benefits */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-hairline-border bg-warm-paper">
            {BUSINESS_VALUE.strip.map((item, idx) => (
              <div
                key={item.label}
                className={`lg:col-span-4 p-8 flex flex-col gap-2 ${
                  idx < BUSINESS_VALUE.strip.length - 1
                    ? 'border-b lg:border-b-0 lg:border-r border-hairline-border'
                    : ''
                }`}
              >
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {item.label}
                </span>
                <p className="font-body text-body-md text-primary-ink">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-hairline-border">
            {/* Left Column: Traditional Campus Hiring */}
            <div className="lg:col-span-6 py-12 md:py-14 lg:pr-12 border-b lg:border-b-0 lg:border-r border-hairline-border flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {BUSINESS_VALUE.legacy.eyebrow}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {BUSINESS_VALUE.legacy.tag}
                </span>
              </div>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                {BUSINESS_VALUE.legacy.title}
              </h3>
              <ul className="flex flex-col border-t border-hairline-border">
                {BUSINESS_VALUE.legacy.bullets.map((bullet, idx) => (
                  <li
                    key={bullet}
                    className={`py-5 font-body text-body-lg text-light-on-surface-variant ${
                      idx < BUSINESS_VALUE.legacy.bullets.length - 1
                        ? 'border-b border-hairline-border'
                        : ''
                    }`}
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Student Forge Ecosystem Engagement */}
            <div className="lg:col-span-6 py-12 md:py-14 lg:pl-12 flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between gap-2">
                <StatusBadge label={BUSINESS_VALUE.modern.badge} variant="featured" />
                <span className="font-label text-label-sm text-primary-ink">
                  {BUSINESS_VALUE.modern.tag}
                </span>
              </div>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                {BUSINESS_VALUE.modern.title}
              </h3>
              <ul className="flex flex-col border-t border-hairline-border">
                {BUSINESS_VALUE.modern.bullets.map((bullet, idx) => (
                  <li
                    key={bullet}
                    className={`py-5 font-body text-body-lg text-primary-ink ${
                      idx < BUSINESS_VALUE.modern.bullets.length - 1
                        ? 'border-b border-hairline-border'
                        : ''
                    }`}
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 3: INTERACTIVE CAPABILITY INDEX (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section
        id="capability-index"
        className="scroll-mt-[96px] w-full bg-warm-paper text-primary-ink border-b border-hairline-border"
      >
        <SectionContainer className="py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 md:mb-16 items-end">
            <div className="lg:col-span-7">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-3">
                {CAPABILITY_INDEX.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {CAPABILITY_INDEX.title}
              </h2>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md lg:text-right">
                {CAPABILITY_INDEX.hint}
              </p>
            </div>
          </div>

          <CapabilityAccordion />
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 4: RECRUITMENT IMPACT LEDGER (Charcoal #202020)
           ===================================================================== */}
      <section className="w-full bg-charcoal text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-dark-border pb-6 mb-12">
            <span className="font-label text-label-sm uppercase text-forge-orange">
              {RECRUITMENT_IMPACT_LEDGER.eyebrow}
            </span>
            <span className="font-label text-label-sm uppercase text-muted-on-dark">
              {RECRUITMENT_IMPACT_LEDGER.notice}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 border-t border-l border-dark-border">
            {RECRUITMENT_IMPACT_LEDGER.cells.map((cell) => (
              <div
                key={cell.label}
                className="lg:col-span-3 p-8 border-r border-b border-dark-border flex flex-col gap-3"
              >
                <span className="font-label text-label-sm uppercase text-muted-on-dark">
                  {cell.label}
                </span>
                <span className="font-display text-headline-lg-mobile md:text-headline-lg tabular-nums text-pure-white">
                  {cell.value}
                </span>
                <span className="font-body text-body-md text-muted-on-dark">{cell.sublabel}</span>
              </div>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 5: EXECUTIVE PARTNERSHIP CTA (Primary Ink #151515)
           ===================================================================== */}
      <section className="w-full bg-primary-ink text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-8">
            <StatusBadge label={BUSINESS_CTA.badge} variant="featured" className="mb-4" />
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg text-pure-white text-balance">
              {BUSINESS_CTA.title}
            </h2>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href={BUSINESS_CTA.ctaHref}
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-sm bg-pure-white text-primary-ink font-label text-label-lg transition-colors duration-state-change hover:bg-forge-orange hover:text-on-forge-orange"
            >
              <span>{BUSINESS_CTA.ctaLabel}</span>
            </Link>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
