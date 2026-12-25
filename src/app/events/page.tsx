import type { Metadata } from 'next';
import Link from 'next/link';
import { EventsExplorer } from '@/components/events/EventsExplorer';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  EVENTS_CTA,
  EVENTS_FORMATS,
  EVENTS_HERO,
  EVENTS_HIGHLIGHTS,
} from '@/data/events';

export const metadata: Metadata = {
  title: 'Student Forge — Events (/events)',
  description:
    'Pillar 07 events, hackathons, workshops, seminars, conferences, and summits—where learning meets experience across campuses.',
};

export default function EventsPage() {
  return (
    <>
      {/* =====================================================================
           SECTION 1: CINEMATIC FULL-BLEED PHOTO HERO (#151515)
           ===================================================================== */}
      <section className="relative w-full bg-warm-paper text-primary-ink border-b border-hairline-border overflow-hidden lg:min-h-[860px] flex flex-col justify-between">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={EVENTS_HERO.bgImgSrc}
          alt={EVENTS_HERO.bgImgAlt}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-warm-paper/75" />

        {/* Top Editorial Date / Format Metadata Bar */}
        <SectionContainer className="relative z-10 pt-10">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline-border pb-4">
            <span className="font-label text-label-sm uppercase text-primary-ink">
              {EVENTS_HERO.topLeft}
            </span>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {EVENTS_HERO.topCenter}
            </span>
            <span className="font-label text-label-sm uppercase text-primary-ink underline decoration-forge-orange decoration-2 underline-offset-4">
              {EVENTS_HERO.topRight}
            </span>
          </div>
        </SectionContainer>

        {/* Bottom Hero Headline & Portal CTA */}
        <SectionContainer className="relative z-10 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
            <StatusBadge
              label={EVENTS_HERO.purposeBadge}
              variant="upcoming-planned"
              className="w-fit"
            />
            <h1 className="font-display text-display-xl-mobile md:text-headline-lg xl:text-display-xl tracking-tighter text-primary-ink text-balance">
              {EVENTS_HERO.headlinePrefix}{' '}
              <em className="font-editorial italic font-normal text-editorial-serif-mobile md:text-[52px] md:leading-[56px] xl:text-editorial-serif text-primary-ink">
                {EVENTS_HERO.headlineEmphasis}
              </em>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              {EVENTS_HERO.description}
            </p>
            <div className="flex flex-wrap items-center gap-6 lg:gap-gutter-xl pt-2">
              <a
                href={EVENTS_HERO.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-sm bg-forge-orange text-on-forge-orange font-label text-label-lg transition-colors duration-state-change hover:bg-primary-ink hover:text-pure-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-ink"
              >
                <span>{EVENTS_HERO.primaryCta.label}</span>
              </a>
              <Link
                href={EVENTS_HERO.anchorCta.href}
                className="font-label text-label-lg text-primary-ink border-b border-primary-ink pb-1 hover:border-forge-orange transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge-orange"
              >
                {EVENTS_HERO.anchorCta.label}
              </Link>
              <Link
                href={EVENTS_HERO.ecosystemCta.href}
                className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-primary-ink hover:underline decoration-forge-orange underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge-orange"
              >
                {EVENTS_HERO.ecosystemCta.label}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 border border-hairline-border bg-pure-white rounded-sm p-gutter-lg flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {EVENTS_HERO.sideCardTag}
            </span>
            <p className="font-body text-body-md text-primary-ink">{EVENTS_HERO.sideCardBody}</p>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 1B: ACTIVITY FORMATS STRIP (#151515)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-8 flex flex-wrap items-center justify-between gap-4">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
            {EVENTS_FORMATS.label}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {EVENTS_FORMATS.standard.map((format) => (
              <span
                key={format}
                className="px-3 py-1.5 border border-hairline-border bg-pure-white font-label text-label-sm text-primary-ink"
              >
                {format}
              </span>
            ))}
            <span className="px-3 py-1.5 border border-forge-orange bg-pure-white font-label text-label-sm text-primary-ink">
              {EVENTS_FORMATS.highlighted}
            </span>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: FEATURED EVENT HIGHLIGHTS (Charcoal #202020)
           ===================================================================== */}
      <section className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hairline-border pb-6 mb-12">
            <div>
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-2">
                {EVENTS_HIGHLIGHTS.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {EVENTS_HIGHLIGHTS.title}
              </h2>
            </div>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {EVENTS_HIGHLIGHTS.dateNotice}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            {EVENTS_HIGHLIGHTS.cards.map((card) => (
              <figure
                key={card.title}
                className={`${card.colSpanClass} border border-hairline-border bg-warm-paper rounded-sm p-4 flex flex-col justify-between`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.imgSrc}
                  alt={card.imgAlt}
                  className="w-full h-[260px] sm:h-[360px] lg:h-[460px] object-cover rounded-none"
                />
                <figcaption className="pt-5 flex flex-col sm:flex-row items-start justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-light-on-surface-variant block">
                      {card.eyebrow}
                    </span>
                    <span className="font-headline text-title-lg text-primary-ink">
                      {card.title}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface-variant">{card.description}</p>
                  </div>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant shrink-0">
                    {card.format}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTIONS 3 & 4: INTERACTIVE TRACKS + GALLERY + LIGHTBOX
           ===================================================================== */}
      <EventsExplorer />

      {/* =====================================================================
           SECTION 5: HOST AN EVENT CTA (#151515)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-7">
            <StatusBadge label={EVENTS_CTA.badge} variant="featured" className="mb-4" />
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg text-primary-ink text-balance">
              {EVENTS_CTA.title}
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-4">
            <Link
              href={EVENTS_CTA.primaryCta.href}
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-sm bg-forge-orange text-on-forge-orange font-label text-label-lg transition-colors duration-state-change hover:bg-primary-ink hover:text-pure-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-ink"
            >
              <span>{EVENTS_CTA.primaryCta.label}</span>
            </Link>
            <a
              href={EVENTS_CTA.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-sm border border-primary-ink bg-pure-white text-primary-ink font-label text-label-lg hover:border-forge-orange hover:bg-warm-paper transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge-orange"
            >
              {EVENTS_CTA.secondaryCta.label}
            </a>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
