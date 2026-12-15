import type { Metadata } from 'next';
import Link from 'next/link';
import { TeamDirectory } from '@/components/about/TeamDirectory';
import { ReferenceImage } from '@/components/ui/ReferenceImage';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  ABOUT_FUTURE,
  ABOUT_GOVERNANCE,
  ABOUT_HERO,
  ABOUT_JOURNEY,
  ABOUT_LEADERSHIP,
  ABOUT_MISSION_VISION,
  ABOUT_PHILOSOPHY,
  WHY_STARTED,
} from '@/data/about';

export const metadata: Metadata = {
  title: 'Student Forge — About (/about)',
  description:
    'Built around student reality, driven by practical execution. Learn about Student Forge Technologies Pvt. Ltd., our mission, vision, philosophy, milestones, and team.',
};

export default function AboutPage() {
  return (
    <>
      {/* =====================================================================
           SECTION 1: DOCUMENTARY HERO (id="top", Warm Paper #F5F2EC, 7/5 split)
           ===================================================================== */}
      <section id="top" className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end lg:min-h-[820px]">
          <div className="lg:col-span-7 flex flex-col gap-8 lg:pr-6">
            <span className="font-label text-label-sm uppercase text-primary-ink border-b border-hairline-border pb-3 self-start">
              {ABOUT_HERO.eyebrow}
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-headline-lg xl:text-display-xl tracking-tighter text-primary-ink text-balance">
              {ABOUT_HERO.headlinePrefix}{' '}
              <em className="font-editorial italic font-normal text-editorial-serif-mobile md:text-[52px] md:leading-[56px] xl:text-editorial-serif">
                {ABOUT_HERO.headlineEmphasis}
              </em>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              {ABOUT_HERO.body}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={ABOUT_HERO.primaryCta.href}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-sm bg-primary-ink text-pure-white font-label text-label-lg transition-colors duration-state-change hover:bg-forge-orange hover:text-on-forge-orange"
              >
                <span>{ABOUT_HERO.primaryCta.label}</span>
              </Link>
              <Link
                href={ABOUT_HERO.secondaryCta.href}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-sm border border-primary-ink bg-pure-white text-primary-ink font-label text-label-lg transition-colors duration-state-change hover:bg-warm-paper"
              >
                <span>{ABOUT_HERO.secondaryCta.label}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <figure className="border border-hairline-border bg-pure-white rounded-sm overflow-hidden">
              <ReferenceImage
                src={ABOUT_HERO.image.src}
                alt={ABOUT_HERO.image.alt}
                slotLabel={ABOUT_HERO.image.slotLabel}
                aspectClassName="aspect-[4/3]"
                className="border-0"
              />
              <figcaption className="bg-primary-ink text-pure-white p-5 font-body text-body-md">
                {ABOUT_HERO.image.caption}
              </figcaption>
            </figure>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: WHY WE STARTED & THE PROBLEM WE SOLVE (id="why-started", #FFFFFF)
           ===================================================================== */}
      <section
        id="why-started"
        className="scroll-mt-[96px] w-full bg-pure-white text-primary-ink border-b border-hairline-border"
      >
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-[116px] flex flex-col gap-5 lg:pr-8">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {WHY_STARTED.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink text-balance">
                {WHY_STARTED.title}
              </h2>
              {WHY_STARTED.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </aside>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_STARTED.gapCards.map((card) => (
              <article
                key={card.code}
                className="border border-hairline-border bg-warm-paper rounded-sm p-7 flex flex-col gap-3"
              >
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {card.code}
                </span>
                <h3 className="font-headline text-title-lg text-primary-ink">{card.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{card.body}</p>
              </article>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 3: MISSION & VISION DIPTYCH (#202020 vs #F5F2EC)
           ===================================================================== */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-hairline-border">
        <div className="lg:col-span-6 bg-charcoal text-pure-white px-5 md:px-10 xl:px-page-margin py-16 md:py-24 flex flex-col justify-between lg:min-h-[460px] border-b lg:border-b-0 lg:border-r border-dark-border">
          <div className="flex items-center justify-between border-b border-dark-border pb-4 gap-4">
            <span className="font-label text-label-sm uppercase text-forge-orange">
              {ABOUT_MISSION_VISION.mission.eyebrow}
            </span>
            <span className="font-label text-label-sm uppercase text-muted-on-dark">
              {ABOUT_MISSION_VISION.mission.badge}
            </span>
          </div>
          <p className="font-display text-headline-lg-mobile md:text-headline-lg text-pure-white text-pretty py-10">
            {ABOUT_MISSION_VISION.mission.quote}
          </p>
          <span className="font-label text-label-sm uppercase text-muted-on-dark">
            {ABOUT_MISSION_VISION.mission.footer}
          </span>
        </div>

        <div className="lg:col-span-6 bg-warm-paper text-primary-ink px-5 md:px-10 xl:px-page-margin py-16 md:py-24 flex flex-col justify-between lg:min-h-[460px]">
          <div className="flex items-center justify-between border-b border-hairline-border pb-4 gap-4">
            <StatusBadge
              label={ABOUT_MISSION_VISION.vision.eyebrow}
              variant="active-initiative"
            />
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {ABOUT_MISSION_VISION.vision.badge}
            </span>
          </div>
          <p className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink text-pretty py-10">
            {ABOUT_MISSION_VISION.vision.quote}
          </p>
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
            {ABOUT_MISSION_VISION.vision.footer}
          </span>
        </div>
      </section>

      {/* =====================================================================
           SECTION 4: OUR PHILOSOPHY & CORE VALUES (Pure White #FFFFFF)
           ===================================================================== */}
      <section className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center gap-4">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {ABOUT_PHILOSOPHY.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {ABOUT_PHILOSOPHY.title}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {ABOUT_PHILOSOPHY.description}
              </p>
            </div>
            <div className="lg:col-span-6 border border-hairline-border bg-warm-paper p-8 flex flex-col justify-center gap-4">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {ABOUT_PHILOSOPHY.pillarsBox.eyebrow}
              </span>
              <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                {ABOUT_PHILOSOPHY.pillarsBox.title}
              </h3>
              <p className="font-body text-body-lg text-primary-ink text-pretty">
                {ABOUT_PHILOSOPHY.pillarsBox.body}
              </p>
            </div>
          </div>

          <div className="border-t border-hairline-border">
            {ABOUT_PHILOSOPHY.rows.map((row) => (
              <div
                key={row.code}
                className="py-8 md:py-10 border-b border-hairline-border grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <span className="md:col-span-2 font-label text-label-lg tabular-nums text-primary-ink">
                  {row.code}
                </span>
                <h3 className="md:col-span-4 font-headline text-headline-md text-primary-ink">
                  {row.title}
                </h3>
                <p className="md:col-span-6 font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {row.body}
                </p>
              </div>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 5: OUR JOURNEY MILESTONES (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-2 border-b border-hairline-border pb-6">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {ABOUT_JOURNEY.eyebrow}
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
              {ABOUT_JOURNEY.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ABOUT_JOURNEY.items.map((item) => (
              <article
                key={item.title}
                className={
                  item.highlighted
                    ? 'border border-primary-ink bg-primary-ink text-pure-white p-6 flex flex-col justify-between gap-6'
                    : 'border border-hairline-border bg-pure-white p-6 flex flex-col justify-between gap-6'
                }
              >
                <span
                  className={
                    item.highlighted
                      ? 'font-label text-label-sm uppercase text-forge-orange'
                      : 'font-label text-label-sm uppercase text-light-on-surface-variant'
                  }
                >
                  {item.date}
                </span>
                <div className="flex flex-col gap-2">
                  <h3
                    className={
                      item.highlighted
                        ? 'font-headline text-title-lg text-pure-white'
                        : 'font-headline text-title-lg text-primary-ink'
                    }
                  >
                    {item.title}
                  </h3>
                  <p
                    className={
                      item.highlighted
                        ? 'font-body text-body-md text-muted-on-dark'
                        : 'font-body text-body-md text-light-on-surface-variant'
                    }
                  >
                    {item.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 6: LEADERSHIP & TEAM (id="leadership", Pure White #FFFFFF)
           ===================================================================== */}
      <section
        id="leadership"
        className="scroll-mt-[96px] w-full bg-pure-white text-primary-ink border-b border-hairline-border"
      >
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {ABOUT_LEADERSHIP.eyebrow}
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
              {ABOUT_LEADERSHIP.title}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-3xl">
              {ABOUT_LEADERSHIP.subtitle}
            </p>
          </div>

          {/* Founder & Leadership Highlight Card (4/8 split) */}
          <div className="border border-hairline-border bg-warm-paper grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-hairline-border p-6">
              <div className="relative aspect-[4/5] border border-hairline-border bg-pure-white overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ABOUT_LEADERSHIP.founder.imgSrc}
                  alt={ABOUT_LEADERSHIP.founder.imgAlt}
                  className="w-full h-full object-cover opacity-80"
                />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-primary-ink text-pure-white font-label text-label-sm">
                  {ABOUT_LEADERSHIP.founder.slotLabel}
                </span>
              </div>
            </div>
            <div className="lg:col-span-8 p-6 md:p-10 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {ABOUT_LEADERSHIP.founder.label}
                </span>
                <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                  {ABOUT_LEADERSHIP.founder.name}
                </h3>
                <span className="font-label text-label-lg text-primary-ink">
                  {ABOUT_LEADERSHIP.founder.role}
                </span>
                <p className="font-body text-body-lg text-light-on-surface-variant pt-4 border-t border-hairline-border">
                  {ABOUT_LEADERSHIP.founder.note}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={ABOUT_LEADERSHIP.founder.connectHref}
                  className="font-label text-label-lg text-primary-ink border-b border-primary-ink pb-0.5 hover:text-forge-orange hover:border-forge-orange transition-colors duration-state-change"
                >
                  {ABOUT_LEADERSHIP.founder.connectLabel}
                </Link>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {ABOUT_LEADERSHIP.founder.connectHint}
                </span>
              </div>
            </div>
          </div>

          <TeamDirectory />
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 7: ORGANISATIONAL LEGITIMACY & GOVERNANCE LEDGER (#F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline-border pb-4 mb-8">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {ABOUT_GOVERNANCE.eyebrow}
            </span>
            <span className="font-label text-label-sm uppercase text-primary-ink">
              {ABOUT_GOVERNANCE.badge}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline-border bg-pure-white">
            {ABOUT_GOVERNANCE.cells.map((cell) => (
              <div
                key={cell.label}
                className="p-6 md:p-8 border-r border-b border-hairline-border flex flex-col gap-2"
              >
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {cell.label}
                </span>
                <span className="font-headline text-title-lg text-primary-ink break-words">
                  {cell.value}
                </span>
              </div>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 8: OUR FUTURE / CLOSING CTA (id="our-future", #151515)
           ===================================================================== */}
      <section
        id="our-future"
        className="scroll-mt-[96px] w-full bg-primary-ink text-pure-white border-b border-dark-border"
      >
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-sm uppercase text-forge-orange">
              {ABOUT_FUTURE.eyebrow}
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg text-pure-white text-balance">
              {ABOUT_FUTURE.title}
            </h2>
            <p className="font-body text-body-lg text-muted-on-dark max-w-2xl">
              {ABOUT_FUTURE.body}
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-4">
            <Link
              href={ABOUT_FUTURE.primaryCta.href}
              className="px-7 py-4 bg-forge-orange text-on-forge-orange font-label text-label-lg hover:bg-pure-white hover:text-primary-ink transition-colors duration-state-change"
            >
              {ABOUT_FUTURE.primaryCta.label}
            </Link>
            <Link
              href={ABOUT_FUTURE.secondaryCta.href}
              className="px-7 py-4 border border-dark-border bg-charcoal text-pure-white font-label text-label-lg hover:border-forge-orange transition-colors duration-state-change"
            >
              {ABOUT_FUTURE.secondaryCta.label}
            </Link>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
