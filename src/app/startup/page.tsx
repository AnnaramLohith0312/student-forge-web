import type { Metadata } from 'next';
import Link from 'next/link';
import { StartupStageStepper } from '@/components/startup/StartupStageStepper';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  STARTUP_CTA,
  STARTUP_HERO,
  STARTUP_JOURNEY,
  STARTUP_PORTAL_CALLOUT,
  STARTUP_SUPPORT_ARCHITECTURE,
  STARTUP_THESIS,
} from '@/data/startup';

export const metadata: Metadata = {
  title: 'Student Forge — Startup (/startup)',
  description:
    'Pillar 03 startup and innovation support: Ideate, Build, Scale, and Connect—giving early-stage founders vetted student engineering talent, MVP sprints, and mentor networks.',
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

export default function StartupPage() {
  return (
    <>
      {/* =====================================================================
           SECTION 1: ASYMMETRIC BOLD TYPOGRAPHY HERO (#151515)
           ===================================================================== */}
      <section className="w-full bg-primary-ink text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end lg:min-h-[820px]">
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
            <span className="font-label text-label-sm uppercase text-forge-orange border-b border-dark-border pb-3 self-start">
              {STARTUP_HERO.eyebrow}
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-headline-lg xl:text-display-xl tracking-tighter text-pure-white text-balance">
              {STARTUP_HERO.headlinePrefix}{' '}
              <em className="font-editorial italic font-normal text-editorial-serif-mobile md:text-[52px] md:leading-[56px] xl:text-editorial-serif text-forge-orange">
                {STARTUP_HERO.headlineEmphasis}
              </em>
            </h1>
            <p className="font-body text-body-lg text-muted-on-dark max-w-2xl text-pretty">
              {STARTUP_HERO.description}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-lg pt-2">
              <Link
                href={STARTUP_HERO.primaryCta.href}
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-sm bg-forge-orange text-on-forge-orange font-label text-label-lg transition-colors duration-state-change hover:bg-pure-white hover:text-primary-ink"
              >
                <span>{STARTUP_HERO.primaryCta.label}</span>
                <ArrowForwardIcon />
              </Link>
              <a
                href={STARTUP_HERO.externalCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-sm border border-dark-border bg-charcoal text-pure-white font-label text-label-lg transition-colors duration-state-change hover:border-forge-orange"
              >
                {STARTUP_HERO.externalCta.label}
              </a>
              <Link
                href={STARTUP_HERO.anchorCta.href}
                className="font-label text-label-lg text-pure-white border-b border-dark-border pb-1 hover:border-forge-orange transition-colors duration-state-change"
              >
                {STARTUP_HERO.anchorCta.label}
              </Link>
            </div>
          </div>

          {/* Right Column: Architectural Ecosystem Node Schematic */}
          <div className="lg:col-span-4 border border-dark-border bg-charcoal rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-dark-border pb-3">
              <span className="font-label text-label-sm uppercase text-muted-on-dark">
                {STARTUP_HERO.architectureCard.eyebrow}
              </span>
              <span className="px-2 py-0.5 rounded-none bg-violet text-on-violet font-label text-label-sm uppercase">
                {STARTUP_HERO.architectureCard.badge}
              </span>
            </div>
            <svg viewBox="0 0 360 220" className="w-full h-auto" role="img" aria-label="Startup Ecosystem Node Diagram">
              <line x1="60" y1="50" x2="180" y2="110" stroke="#6554C0" strokeWidth="1.5" />
              <line x1="300" y1="50" x2="180" y2="110" stroke="#6554C0" strokeWidth="1.5" />
              <line x1="180" y1="110" x2="180" y2="180" stroke="#E87535" strokeWidth="2" />
              <rect x="20" y="26" width="90" height="36" rx="0" fill="#151515" stroke="#2E2E2E" />
              <text x="65" y="48" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="11">
                TALENT
              </text>
              <rect x="250" y="26" width="90" height="36" rx="0" fill="#151515" stroke="#2E2E2E" />
              <text x="295" y="48" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="11">
                MENTORS
              </text>
              <rect x="115" y="92" width="130" height="40" rx="0" fill="#151515" stroke="#6554C0" strokeWidth="1.5" />
              <text
                x="180"
                y="116"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Manrope, sans-serif"
                fontSize="12"
                fontWeight="700"
              >
                YOUR STARTUP
              </text>
              <rect x="115" y="168" width="130" height="36" rx="0" fill="#E87535" />
              <text
                x="180"
                y="190"
                textAnchor="middle"
                fill="#151515"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fontWeight="600"
              >
                SHIPPED MVP
              </text>
            </svg>
            <p className="font-body text-body-md text-muted-on-dark">
              {STARTUP_HERO.architectureCard.note}
            </p>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 1B: STARTUP FORGE EXTERNAL PLATFORM CALLOUT (#202020)
           ===================================================================== */}
      <section className="w-full bg-charcoal text-pure-white border-b border-dark-border">
        <SectionContainer className="py-12 md:py-16">
          <div className="border border-dark-border bg-primary-ink rounded-sm p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge label={STARTUP_PORTAL_CALLOUT.badge} variant="featured" />
                <span className="font-label text-label-sm uppercase text-muted-on-dark">
                  {STARTUP_PORTAL_CALLOUT.domain}
                </span>
              </div>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-pure-white">
                {STARTUP_PORTAL_CALLOUT.title}
              </h2>
              <p className="font-body text-body-lg text-muted-on-dark max-w-3xl">
                {STARTUP_PORTAL_CALLOUT.description}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col lg:items-end gap-3">
              <a
                href={STARTUP_PORTAL_CALLOUT.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start lg:self-end px-6 py-3.5 rounded-sm bg-forge-orange text-on-forge-orange font-label text-label-lg hover:bg-pure-white hover:text-primary-ink transition-colors duration-state-change"
              >
                {STARTUP_PORTAL_CALLOUT.primaryCta.label}
              </a>
              <Link
                href={STARTUP_PORTAL_CALLOUT.secondaryCta.href}
                className="self-start lg:self-end font-label text-label-sm uppercase text-pure-white hover:text-forge-orange border-b border-dark-border pb-0.5"
              >
                {STARTUP_PORTAL_CALLOUT.secondaryCta.label}
              </Link>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: WHY STUDENT FORGE SUPPORTS FOUNDERS (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg lg:pr-8">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant border-b border-hairline-border pb-3">
              {STARTUP_THESIS.eyebrow}
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink text-balance">
              {STARTUP_THESIS.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xl pt-4">
              <p className="font-body text-body-lg text-primary-ink text-pretty">
                {STARTUP_THESIS.paragraphs[0]}
              </p>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {STARTUP_THESIS.paragraphs[1]}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="border border-hairline-border bg-pure-white rounded-sm p-gutter-md">
              <div className="relative overflow-hidden rounded-none border border-hairline-border aspect-[16/9]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={STARTUP_THESIS.figure.imgSrc}
                  alt={STARTUP_THESIS.figure.imgAlt}
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-none bg-primary-ink text-pure-white font-label text-label-sm">
                  {STARTUP_THESIS.figure.slotLabel}
                </span>
              </div>
              <figcaption className="pt-4 flex flex-wrap items-center justify-between gap-4">
                <span className="font-editorial italic text-title-lg text-primary-ink">
                  {STARTUP_THESIS.figure.caption}
                </span>
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant shrink-0">
                  {STARTUP_THESIS.figure.trackLabel}
                </span>
              </figcaption>
            </figure>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 3: INTERACTIVE 4-STAGE STARTUP JOURNEY TIMELINE (#202020)
           ===================================================================== */}
      <section
        id="journey"
        className="scroll-mt-[96px] w-full bg-charcoal text-pure-white border-b border-dark-border"
      >
        <SectionContainer className="py-16 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-dark-border pb-8 mb-12">
            <div>
              <span className="block font-label text-label-sm uppercase text-forge-orange mb-3">
                {STARTUP_JOURNEY.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg tracking-tighter text-pure-white">
                {STARTUP_JOURNEY.title}
              </h2>
            </div>
            <span className="font-label text-label-sm uppercase text-muted-on-dark">
              {STARTUP_JOURNEY.hint}
            </span>
          </div>

          <StartupStageStepper />
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 4: SUPPORT ARCHITECTURE BENTO GRID (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hairline-border pb-6 mb-12">
            <div>
              <span className="block font-label text-label-sm uppercase text-light-on-surface-variant mb-3">
                {STARTUP_SUPPORT_ARCHITECTURE.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {STARTUP_SUPPORT_ARCHITECTURE.title}
              </h2>
            </div>
            <Link
              href={STARTUP_SUPPORT_ARCHITECTURE.ecosystemLink.href}
              className="self-start md:self-auto font-label text-label-sm uppercase text-primary-ink border-b border-primary-ink pb-0.5 hover:text-forge-orange hover:border-forge-orange"
            >
              {STARTUP_SUPPORT_ARCHITECTURE.ecosystemLink.label}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            {STARTUP_SUPPORT_ARCHITECTURE.cards.map((card) => (
              <div
                key={card.tag}
                className="lg:col-span-4 border border-hairline-border bg-pure-white rounded-sm p-8 flex flex-col justify-between gap-6 lg:min-h-[280px]"
              >
                {card.tagStyle === 'badge-orange' ? (
                  <StatusBadge label={card.tag} variant="featured" className="self-start" />
                ) : (
                  <span
                    className={
                      card.tagStyle === 'text-violet'
                        ? 'font-label text-label-sm uppercase text-violet'
                        : 'font-label text-label-sm uppercase text-primary-ink'
                    }
                  >
                    {card.tag}
                  </span>
                )}
                <div>
                  <h3 className="font-headline text-headline-md text-primary-ink mb-3">
                    {card.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {card.body}
                  </p>
                </div>
              </div>
            ))}

            {/* Active Initiative: Student Founder Launchpad */}
            <div className="lg:col-span-12 border border-hairline-border bg-pure-white rounded-sm p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <StatusBadge
                    label={STARTUP_SUPPORT_ARCHITECTURE.launchpad.badge}
                    variant="featured"
                  />
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    {STARTUP_SUPPORT_ARCHITECTURE.launchpad.trackLabel}
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-primary-ink mb-2">
                  {STARTUP_SUPPORT_ARCHITECTURE.launchpad.title}
                </h3>
                <p className="font-body text-body-lg text-light-on-surface-variant max-w-3xl">
                  {STARTUP_SUPPORT_ARCHITECTURE.launchpad.description}
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end gap-3">
                <Link
                  href={STARTUP_SUPPORT_ARCHITECTURE.launchpad.ctaHref}
                  className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-sm bg-primary-ink text-pure-white font-label text-label-lg transition-colors duration-state-change hover:bg-forge-orange hover:text-on-forge-orange"
                >
                  <span>{STARTUP_SUPPORT_ARCHITECTURE.launchpad.ctaLabel}</span>
                  <ArrowForwardIcon />
                </Link>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 5: PARTNERSHIP CTA (#151515)
           ===================================================================== */}
      <section className="w-full bg-primary-ink text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-7">
            <span className="block font-label text-label-sm uppercase text-forge-orange mb-3">
              {STARTUP_CTA.eyebrow}
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg text-pure-white text-balance">
              {STARTUP_CTA.title}
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-4">
            <Link
              href={STARTUP_CTA.primaryCta.href}
              className="inline-flex items-center gap-3 px-7 py-4 rounded-sm bg-forge-orange text-on-forge-orange font-label text-label-lg transition-colors duration-state-change hover:bg-pure-white hover:text-primary-ink"
            >
              <span>{STARTUP_CTA.primaryCta.label}</span>
            </Link>
            <a
              href={STARTUP_CTA.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-sm border border-dark-border bg-charcoal text-pure-white font-label text-label-lg hover:border-forge-orange transition-colors duration-state-change"
            >
              <span>{STARTUP_CTA.secondaryCta.label}</span>
            </a>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
