import type { Metadata } from 'next';
import Link from 'next/link';
import { ProgramDirectory } from '@/components/institutions/ProgramDirectory';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  CAMPUS_HIGHLIGHTS,
  INSTITUTIONAL_LOGO_LEDGER,
  INSTITUTIONS_CTA,
  INSTITUTIONS_HERO,
  INSTITUTIONS_MANDATE,
  INSTITUTIONS_PROGRAMS,
} from '@/data/institutions';

export const metadata: Metadata = {
  title: 'Student Forge — Institutions (/institutions)',
  description:
    'Pillar 04 academic and institutional collaborations: hackathons, workshops, innovation cells, placement training, and custom campus programs.',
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

export default function InstitutionsPage() {
  return (
    <>
      {/* =====================================================================
           SECTION 1: EDITORIAL CAMPUS HERO (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-12 md:py-16 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-end">
            <div className="lg:col-span-8">
              <span className="block font-label text-label-sm uppercase text-steel-blue mb-3">
                {INSTITUTIONS_HERO.eyebrow}
              </span>
              <h1 className="font-display text-display-xl-mobile md:text-headline-lg xl:text-display-xl tracking-tighter text-primary-ink text-balance">
                {INSTITUTIONS_HERO.headlinePrefix}{' '}
                <em className="font-editorial italic font-normal text-editorial-serif-mobile md:text-[52px] md:leading-[56px] xl:text-editorial-serif text-steel-blue">
                  {INSTITUTIONS_HERO.headlineEmphasis}
                </em>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:border-l border-hairline-border lg:pl-8 pb-2 flex flex-col gap-4">
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {INSTITUTIONS_HERO.description}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={INSTITUTIONS_HERO.primaryCta.href}
                  className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-sm bg-steel-blue text-on-steel-blue font-label text-label-lg self-start transition-colors duration-state-change hover:bg-primary-ink hover:text-pure-white"
                >
                  <span>{INSTITUTIONS_HERO.primaryCta.label}</span>
                  <ArrowForwardIcon />
                </Link>
                <Link
                  href={INSTITUTIONS_HERO.ecosystemCta.href}
                  className="font-label text-label-sm uppercase text-primary-ink border-b border-primary-ink pb-0.5 hover:text-steel-blue hover:border-steel-blue"
                >
                  {INSTITUTIONS_HERO.ecosystemCta.label}
                </Link>
              </div>
            </div>
          </div>

          <figure className="border border-hairline-border bg-pure-white rounded-sm p-3">
            <div className="relative w-full h-[260px] sm:h-[360px] lg:h-[460px] overflow-hidden border border-hairline-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={INSTITUTIONS_HERO.image.src}
                alt={INSTITUTIONS_HERO.image.alt}
                className="w-full h-full object-cover object-center"
              />
              <span className="absolute top-4 left-4 px-3 py-1 bg-primary-ink text-pure-white font-label text-label-sm">
                {INSTITUTIONS_HERO.image.slotLabel}
              </span>
            </div>
          </figure>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: WHY INSTITUTIONS PARTNER WITH STUDENT FORGE (#FFFFFF)
           ===================================================================== */}
      <section className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <span className="font-label text-label-sm uppercase text-steel-blue border-b border-hairline-border pb-3">
                {INSTITUTIONS_MANDATE.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink text-balance">
                {INSTITUTIONS_MANDATE.title}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {INSTITUTIONS_MANDATE.description}
              </p>
            </div>

            <div className="lg:col-span-6 border border-hairline-border bg-warm-paper rounded-sm p-6 md:p-8">
              <svg
                viewBox="0 0 600 220"
                className="w-full h-auto"
                role="img"
                aria-label="Campus to Industry Connection Diagram"
              >
                <line x1="170" y1="110" x2="250" y2="110" stroke="#426B9A" strokeWidth="2" />
                <line x1="350" y1="110" x2="430" y2="110" stroke="#426B9A" strokeWidth="2" />
                <rect x="20" y="65" width="150" height="90" rx="2" fill="#FFFFFF" stroke="#DDD8D0" />
                <text
                  x="95"
                  y="106"
                  textAnchor="middle"
                  fill="#151515"
                  fontFamily="Manrope, sans-serif"
                  fontSize="14"
                  fontWeight="700"
                >
                  CAMPUS NODE
                </text>
                <text
                  x="95"
                  y="128"
                  textAnchor="middle"
                  fill="#5C5852"
                  fontFamily="Inter, sans-serif"
                  fontSize="11"
                >
                  Students &amp; Faculty
                </text>

                <rect x="250" y="65" width="100" height="90" rx="2" fill="#426B9A" />
                <text
                  x="300"
                  y="106"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily="Manrope, sans-serif"
                  fontSize="13"
                  fontWeight="700"
                >
                  STUDENT
                </text>
                <text
                  x="300"
                  y="124"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily="Manrope, sans-serif"
                  fontSize="13"
                  fontWeight="700"
                >
                  FORGE
                </text>

                <rect x="430" y="65" width="150" height="90" rx="2" fill="#FFFFFF" stroke="#DDD8D0" />
                <text
                  x="505"
                  y="106"
                  textAnchor="middle"
                  fill="#151515"
                  fontFamily="Manrope, sans-serif"
                  fontSize="14"
                  fontWeight="700"
                >
                  INDUSTRY
                </text>
                <text
                  x="505"
                  y="128"
                  textAnchor="middle"
                  fill="#5C5852"
                  fontFamily="Inter, sans-serif"
                  fontSize="11"
                >
                  Startups &amp; Hiring
                </text>
              </svg>
            </div>
          </div>

          {/* Pillar 04 Purpose / Activities / Benefits Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-l border-hairline-border bg-warm-paper">
            {INSTITUTIONS_MANDATE.strip.map((item) => (
              <div
                key={item.label}
                className="lg:col-span-4 p-8 border-r border-b border-hairline-border flex flex-col gap-3"
              >
                <span className="font-label text-label-sm uppercase text-steel-blue">
                  {item.label}
                </span>
                <h3 className="font-headline text-title-lg text-primary-ink">{item.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{item.body}</p>
              </div>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 3: INTERACTIVE PROGRAM DIRECTORY (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hairline-border pb-6 mb-10">
            <div>
              <span className="block font-label text-label-sm uppercase text-steel-blue mb-2">
                {INSTITUTIONS_PROGRAMS.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg tracking-tighter text-primary-ink">
                {INSTITUTIONS_PROGRAMS.title}
              </h2>
            </div>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {INSTITUTIONS_PROGRAMS.hint}
            </span>
          </div>

          <ProgramDirectory />
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 4: CAMPUS HIGHLIGHTS DOCUMENTARY STRIP (#FFFFFF)
           ===================================================================== */}
      <section className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <span className="font-label text-label-sm uppercase text-steel-blue">
              {CAMPUS_HIGHLIGHTS.eyebrow}
            </span>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {CAMPUS_HIGHLIGHTS.slotLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            {CAMPUS_HIGHLIGHTS.items.map((item) => (
              <figure
                key={item.tag}
                className="border border-hairline-border bg-warm-paper rounded-sm p-3"
              >
                <div className="aspect-[4/3] overflow-hidden border border-hairline-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="pt-3 flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm uppercase text-primary-ink">
                    {CAMPUS_HIGHLIGHTS.slotLabel}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {item.tag}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 5: INSTITUTIONAL NETWORK LOGO WALL (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="font-headline text-headline-md text-primary-ink">
              {INSTITUTIONAL_LOGO_LEDGER.title}
            </h2>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {INSTITUTIONAL_LOGO_LEDGER.subtitle}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline-border">
            {INSTITUTIONAL_LOGO_LEDGER.slots.map((slot, idx) => (
              <div
                key={idx}
                className="border-r border-b border-hairline-border bg-pure-white h-28 flex items-center justify-center p-6"
              >
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant text-center">
                  {slot}
                </span>
              </div>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 6: INSTITUTIONAL PARTNERSHIP CTA (#202020)
           ===================================================================== */}
      <section className="w-full bg-charcoal text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-8">
            <StatusBadge label={INSTITUTIONS_CTA.badge} variant="steel-blue" className="rounded-none mb-4" />
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg text-pure-white text-balance">
              {INSTITUTIONS_CTA.title}
            </h2>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end gap-4">
            <Link
              href={INSTITUTIONS_CTA.ctaHref}
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-sm bg-steel-blue text-on-steel-blue font-label text-label-lg transition-colors duration-state-change hover:bg-pure-white hover:text-primary-ink"
            >
              <span>{INSTITUTIONS_CTA.ctaLabel}</span>
            </Link>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
