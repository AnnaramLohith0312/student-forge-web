import type { Metadata } from 'next';
import Link from 'next/link';
import { CareersBoard } from '@/components/careers/CareersBoard';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  CAREERS_CTA,
  CAREERS_EXTERNAL_CALLOUT,
  CAREERS_HERO,
  CAREERS_LIFE,
  CAREERS_VALUES,
} from '@/data/careers';

export const metadata: Metadata = {
  title: 'Student Forge — Careers (/careers)',
  description:
    'Internal team careers at Student Forge Technologies Pvt. Ltd. Build the ecosystem across engineering, campus programs, and partnerships.',
};

export default function CareersPage() {
  return (
    <>
      {/* =====================================================================
           SECTION 1: WARM EDITORIAL HERO (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end lg:min-h-[760px]">
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl lg:pr-8">
            <span className="font-label text-label-sm uppercase text-primary-ink border-b border-hairline-border pb-3 self-start">
              {CAREERS_HERO.eyebrow}
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-headline-lg xl:text-display-xl tracking-tighter text-primary-ink text-balance">
              {CAREERS_HERO.headlinePrefix}{' '}
              <em className="font-editorial italic font-normal text-editorial-serif-mobile md:text-[52px] md:leading-[56px] xl:text-editorial-serif">
                {CAREERS_HERO.headlineEmphasis}
              </em>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              {CAREERS_HERO.description}
            </p>
            <div className="flex flex-wrap items-center gap-6 lg:gap-gutter-xl pt-2">
              <Link
                href={CAREERS_HERO.primaryCta.href}
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-sm bg-primary-ink text-pure-white font-label text-label-lg transition-colors duration-state-change hover:bg-forge-orange hover:text-on-forge-orange"
              >
                <span>{CAREERS_HERO.primaryCta.label}</span>
              </Link>
              <Link
                href={CAREERS_HERO.secondaryCta.href}
                className="font-label text-label-lg text-primary-ink border-b border-primary-ink pb-1 hover:border-forge-orange transition-colors duration-state-change"
              >
                {CAREERS_HERO.secondaryCta.label}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 border border-hairline-border bg-pure-white rounded-sm p-6 lg:p-gutter-xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {CAREERS_HERO.sideCard.eyebrow}
            </span>
            <h2 className="font-headline text-headline-md text-primary-ink">
              {CAREERS_HERO.sideCard.title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {CAREERS_HERO.sideCard.body}
            </p>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 1B: EXTERNAL CAREERS PLATFORM BOUNDARY CALLOUT (#151515)
           ===================================================================== */}
      <section className="w-full bg-primary-ink text-pure-white border-b border-dark-border">
        <SectionContainer className="py-12 md:py-14">
          <div className="border border-dark-border bg-charcoal p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <StatusBadge
                label={CAREERS_EXTERNAL_CALLOUT.badge}
                variant="featured"
                className="self-start"
              />
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-pure-white">
                {CAREERS_EXTERNAL_CALLOUT.title}
              </h2>
              <p className="font-body text-body-lg text-muted-on-dark max-w-3xl">
                {CAREERS_EXTERNAL_CALLOUT.description}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={CAREERS_EXTERNAL_CALLOUT.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 rounded-sm bg-pure-white text-primary-ink font-label text-label-lg hover:bg-forge-orange hover:text-on-forge-orange transition-colors duration-state-change"
              >
                {CAREERS_EXTERNAL_CALLOUT.ctaLabel}
              </a>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: CULTURE & VALUES (Pure White #FFFFFF)
           ===================================================================== */}
      <section className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 md:mb-16 items-end">
            <div className="lg:col-span-7">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-3">
                {CAREERS_VALUES.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {CAREERS_VALUES.title}
              </h2>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md lg:text-right">
                {CAREERS_VALUES.subtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-l border-hairline-border">
            {CAREERS_VALUES.items.map((item) => (
              <div
                key={item.code}
                className="lg:col-span-6 p-6 md:p-10 border-r border-b border-hairline-border flex flex-col gap-4"
              >
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {item.code}
                </span>
                <h3 className="font-headline text-headline-md text-primary-ink">{item.title}</h3>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 3: LIFE AT STUDENT FORGE PHOTO STRIP (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hairline-border pb-6 mb-12">
            <div>
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-2">
                {CAREERS_LIFE.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                {CAREERS_LIFE.title}
              </h2>
            </div>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {CAREERS_LIFE.slotLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            {CAREERS_LIFE.photos.map((photo) => (
              <figure
                key={photo.caption}
                className={`${photo.colSpanClass} border border-hairline-border bg-pure-white p-3 rounded-sm`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-[260px] sm:h-[340px] lg:h-[420px] object-cover rounded-none"
                />
                <figcaption className="pt-3 flex flex-wrap items-center justify-between gap-2 font-label text-label-sm text-light-on-surface-variant">
                  <span>{CAREERS_LIFE.slotLabel}</span>
                  <span className="font-editorial italic text-body-md text-primary-ink">
                    {photo.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 4: CURRENT OPPORTUNITIES INTERACTIVE TABLE (Pure White #FFFFFF)
           ===================================================================== */}
      <section
        id="open-roles"
        className="scroll-mt-[96px] w-full bg-pure-white text-primary-ink border-b border-hairline-border"
      >
        <SectionContainer className="py-16 md:py-24">
          <CareersBoard />
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 5: GENERAL RESUME SUBMISSION CTA (#151515)
           ===================================================================== */}
      <section className="w-full bg-primary-ink text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-8">
            <StatusBadge label={CAREERS_CTA.badge} variant="featured" className="mb-4" />
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg text-pure-white text-balance">
              {CAREERS_CTA.title}
            </h2>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href={CAREERS_CTA.ctaHref}
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-sm bg-pure-white text-primary-ink font-label text-label-lg transition-colors duration-state-change hover:bg-forge-orange hover:text-on-forge-orange"
            >
              <span>{CAREERS_CTA.ctaLabel}</span>
            </Link>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
