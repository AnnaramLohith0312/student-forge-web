import Link from 'next/link';
import { EcosystemSelector } from '@/components/home/EcosystemSelector';
import { HeroProofWorkbench } from '@/components/home/HeroProofWorkbench';
import { JourneyStepper } from '@/components/home/JourneyStepper';
import { ReferenceImage } from '@/components/ui/ReferenceImage';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  DIGITAL_ECOSYSTEM,
  EVENTS_PREVIEW,
  FUTURE_VISION_AND_CTA,
  HOME_HERO,
  IMPACT_SECTION,
  INITIATIVES_SECTION,
  JOURNEY_MILESTONES,
  MISSION_VISION,
  SOCIAL_PROOF_AND_TEAM,
  WHO_WE_ARE,
  WHY_STUDENT_FORGE,
} from '@/data/home';

export default function HomePage() {
  return (
    <>
      {/* =====================================================================
           SECTION 1: HERO WORKBENCH (id="top", Warm Paper #F5F2EC)
           ===================================================================== */}
      <section
        id="top"
        className="relative w-full lg:min-h-[1004px] flex flex-col justify-center bg-warm-paper border-b border-hairline-border overflow-hidden"
      >
        {/* Faint 1px #DDD8D0 Vertical Architectural Drafting Grid */}
        <div
          className="pointer-events-none absolute inset-0 max-w-[1920px] mx-auto px-5 md:px-10 xl:px-page-margin hidden lg:grid grid-cols-12 gap-gutter-lg z-0"
          aria-hidden="true"
        >
          <div className="border-x border-hairline-border h-full" />
          <div className="border-r border-hairline-border h-full" />
          <div className="border-r border-hairline-border h-full" />
          <div className="border-r border-hairline-border h-full" />
          <div className="border-r border-hairline-border h-full" />
          <div className="border-r border-hairline-border h-full" />
          <div className="border-r border-hairline-border h-full" />
          <div className="border-r border-hairline-border h-full" />
          <div className="border-r border-hairline-border h-full" />
          <div className="border-r border-hairline-border h-full" />
          <div className="border-r border-hairline-border h-full" />
          <div className="border-r border-hairline-border h-full" />
        </div>

        <SectionContainer className="relative z-10 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column (5 cols): Editorial Typography + Dual CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:pr-4">
            <div className="flex flex-col gap-5">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {HOME_HERO.eyebrow}
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink text-balance">
                {HOME_HERO.headlinePrefix}{' '}
                <em className="font-editorial italic font-normal text-editorial-serif-mobile md:text-[52px] md:leading-[56px] xl:text-editorial-serif text-primary-ink">
                  {HOME_HERO.headlineEmphasis}
                </em>
              </h1>
              <p className="font-body text-body-lg text-primary-ink max-w-xl text-pretty">
                {HOME_HERO.leadBody}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xl text-pretty">
                {HOME_HERO.subBody}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={HOME_HERO.primaryCta.href}
                  className="inline-flex items-center gap-3 px-6 py-4 rounded-none bg-primary-ink text-pure-white font-label text-label-lg transition-colors duration-state-change hover:bg-forge-orange hover:text-on-forge-orange"
                >
                  <span>{HOME_HERO.primaryCta.label}</span>
                </Link>
                <Link
                  href={HOME_HERO.secondaryCta.href}
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-none border border-primary-ink bg-pure-white text-primary-ink font-label text-label-lg transition-colors duration-state-change hover:bg-warm-paper"
                >
                  <span>{HOME_HERO.secondaryCta.label}</span>
                </Link>
              </div>
            </div>

            <div className="border-t border-primary-ink pt-5 flex flex-col gap-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                <span className="font-editorial italic text-title-lg text-primary-ink">
                  {HOME_HERO.motto}
                </span>
                <span className="font-label text-label-sm uppercase text-primary-ink tabular-nums shrink-0">
                  {HOME_HERO.archiveHint}
                </span>
              </div>
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {HOME_HERO.pillarsLine}
              </span>
            </div>
          </div>

          {/* Right Area (7 cols): Non-Overlapping 3-Card Exhibition Proof Grid + Dark Editorial Note Card */}
          <HeroProofWorkbench />
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: WHO WE ARE (id="who-we-are", Pure White #FFFFFF)
           ===================================================================== */}
      <section id="who-we-are" className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {WHO_WE_ARE.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink text-balance">
                {WHO_WE_ARE.title}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
                {WHO_WE_ARE.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {WHO_WE_ARE.cards.map((card) => (
                <div
                  key={card.eyebrow}
                  className="border border-hairline-border rounded-sm bg-warm-paper p-6 flex flex-col gap-3"
                >
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    {card.eyebrow}
                  </span>
                  <h3 className="font-headline text-title-lg text-primary-ink">{card.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{card.body}</p>
                </div>
              ))}
            </div>

            <div>
              <Link
                href={WHO_WE_ARE.cta.href}
                className="inline-flex items-center gap-3 px-6 py-4 rounded-none bg-primary-ink text-pure-white font-label text-label-lg transition-colors duration-state-change hover:bg-forge-orange hover:text-on-forge-orange"
              >
                <span>{WHO_WE_ARE.cta.label}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 border border-hairline-border bg-warm-paper p-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-hairline-border mb-3">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {WHO_WE_ARE.image.eyebrow}
              </span>
              <span className="font-label text-label-sm uppercase text-primary-ink">
                {WHO_WE_ARE.image.slotLabel}
              </span>
            </div>
            <ReferenceImage
              src={WHO_WE_ARE.image.src}
              alt={WHO_WE_ARE.image.alt}
              slotLabel=""
              aspectClassName="aspect-[4/3]"
            />
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 3: WHY STUDENT FORGE? PROBLEM-TO-SOLUTION MATRIX (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-hairline-border pb-8">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {WHY_STUDENT_FORGE.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink text-balance">
                {WHY_STUDENT_FORGE.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {WHY_STUDENT_FORGE.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {WHY_STUDENT_FORGE.bridges.map((item) => (
              <article
                key={item.eyebrow}
                className="lg:col-span-4 border border-hairline-border bg-pure-white rounded-sm p-7 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    {item.eyebrow}
                  </span>
                  <h3 className="font-headline text-title-lg text-primary-ink">{item.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{item.gap}</p>
                </div>
                <div className="border-t border-hairline-border pt-4">
                  <span className="block font-label text-label-sm uppercase text-primary-ink mb-1">
                    BRIDGE
                  </span>
                  <p className="font-body text-body-md text-primary-ink">{item.bridge}</p>
                </div>
              </article>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 4: MISSION & VISION DIPTYCH (#151515 & #202020)
           ===================================================================== */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-dark-border">
        <div className="lg:col-span-6 bg-primary-ink text-pure-white px-5 md:px-10 xl:px-page-margin py-16 md:py-20 border-b lg:border-b-0 lg:border-r border-dark-border flex flex-col gap-6">
          <span className="font-label text-label-sm uppercase text-forge-orange">
            {MISSION_VISION.mission.eyebrow}
          </span>
          <p className="font-display text-headline-lg-mobile md:text-headline-lg text-pure-white text-pretty">
            {MISSION_VISION.mission.body}
          </p>
        </div>
        <div className="lg:col-span-6 bg-charcoal text-pure-white px-5 md:px-10 xl:px-page-margin py-16 md:py-20 flex flex-col gap-6">
          <span className="font-label text-label-sm uppercase text-forge-orange">
            {MISSION_VISION.vision.eyebrow}
          </span>
          <p className="font-display text-headline-lg-mobile md:text-headline-lg text-pure-white text-pretty">
            {MISSION_VISION.vision.body}
          </p>
        </div>
      </section>

      {/* =====================================================================
           SECTION 5: INTERACTIVE STUDENT-CENTERED ECOSYSTEM HUB (id="ecosystem", #202020)
           ===================================================================== */}
      <section id="ecosystem" className="w-full bg-charcoal text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-dark-border pb-8">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-forge-orange">
                05 // OUR ECOSYSTEM
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-pure-white text-balance">
                An Ecosystem Built Around Students.
              </h2>
              <p className="font-body text-body-lg text-muted-on-dark max-w-2xl text-pretty">
                Every Student Forge initiative, partnership, and digital platform orbits a single
                center: the student. Select any pillar below to see how it connects to student
                growth.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/ecosystem"
                className="inline-flex items-center gap-3 px-6 py-4 rounded-none bg-forge-orange text-on-forge-orange font-label text-label-lg transition-colors duration-state-change hover:bg-pure-white hover:text-primary-ink"
              >
                <span>Explore Full Ecosystem (/ecosystem) →</span>
              </Link>
            </div>
          </div>

          <EcosystemSelector />
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 6: HOW WE SUPPORT STUDENTS — 7-STAGE JOURNEY (Pure White #FFFFFF)
           ===================================================================== */}
      <section className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-10">
          <div className="flex flex-col gap-3 border-b border-hairline-border pb-6">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              06 // HOW WE SUPPORT STUDENTS
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
              From First Discovery to Confident Leadership.
            </h2>
          </div>

          <JourneyStepper />
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 7: OUR INITIATIVES (id="initiatives", Warm Paper #F5F2EC)
           ===================================================================== */}
      <section id="initiatives" className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-hairline-border pb-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {INITIATIVES_SECTION.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {INITIATIVES_SECTION.title}
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md lg:text-right">
              {INITIATIVES_SECTION.note}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {INITIATIVES_SECTION.items.map((item) => (
              <article
                key={item.title}
                className="lg:col-span-4 border border-hairline-border bg-pure-white rounded-sm p-8 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      {item.category}
                    </span>
                    <StatusBadge label={item.badge} variant={item.badgeVariant} />
                  </div>
                  <h3 className="font-headline text-title-lg text-primary-ink">{item.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.purpose}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="font-label text-label-lg text-primary-ink border-b border-primary-ink self-start pb-1 hover:text-forge-orange hover:border-forge-orange transition-colors duration-state-change"
                >
                  Learn More →
                </Link>
              </article>
            ))}
          </div>

          <div className="border border-hairline-border bg-pure-white px-6 md:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              All Initiative Tracks:
            </span>
            <div className="flex flex-wrap items-center gap-4 md:gap-6 font-label text-label-lg text-primary-ink">
              {INITIATIVES_SECTION.tracks.map((track, idx) => (
                <span key={track} className="inline-flex items-center gap-4 md:gap-6">
                  <span>{track}</span>
                  {idx < INITIATIVES_SECTION.tracks.length - 1 ? (
                    <span className="text-hairline-border" aria-hidden="true">
                      |
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 8: OUR IMPACT (Primary Ink #151515 — ZERO HARDCODED METRICS)
           ===================================================================== */}
      <section className="w-full bg-primary-ink text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-dark-border pb-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-forge-orange">
                {IMPACT_SECTION.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-pure-white max-w-3xl">
                {IMPACT_SECTION.title}
              </h2>
            </div>
            <span className="font-label text-label-sm text-muted-on-dark max-w-sm lg:text-right">
              {IMPACT_SECTION.note}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {IMPACT_SECTION.metrics.map((metric) => (
              <div
                key={metric.key}
                className="border border-dark-border bg-charcoal p-6 flex flex-col gap-2"
              >
                <span
                  data-metric-key={metric.key}
                  className="font-headline text-title-lg text-forge-orange"
                >
                  {metric.value}
                </span>
                <span className="font-label text-label-lg text-pure-white">{metric.label}</span>
              </div>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 9: EVENTS & ACTIVITIES (id="events", Pure White #FFFFFF)
           ===================================================================== */}
      <section id="events" className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between border-b border-hairline-border pb-6 gap-8">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {EVENTS_PREVIEW.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {EVENTS_PREVIEW.title}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
                {EVENTS_PREVIEW.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                href={EVENTS_PREVIEW.exploreHref}
                className="px-5 py-3 border border-primary-ink bg-pure-white text-primary-ink font-label text-label-lg hover:bg-warm-paper transition-colors duration-state-change"
              >
                Explore All Events (/events) →
              </Link>
              <a
                href={EVENTS_PREVIEW.portalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-primary-ink text-pure-white font-label text-label-lg hover:bg-forge-orange hover:text-on-forge-orange transition-colors duration-state-change"
              >
                Live Events Portal ↗
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Featured Event Card (7 cols) */}
            <article className="lg:col-span-7 border border-hairline-border bg-warm-paper p-6 md:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <StatusBadge label={EVENTS_PREVIEW.featured.badge} variant="featured" />
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    {EVENTS_PREVIEW.featured.category}
                  </span>
                </div>
                <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                  {EVENTS_PREVIEW.featured.title}
                </h3>
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  {EVENTS_PREVIEW.featured.description}
                </p>
              </div>
              <ReferenceImage
                src={EVENTS_PREVIEW.featured.imgSrc}
                alt={EVENTS_PREVIEW.featured.imgAlt}
                slotLabel={EVENTS_PREVIEW.featured.slotLabel}
                aspectClassName="aspect-[16/9]"
              />
            </article>

            {/* Secondary Card + Activity Formats (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <article className="border border-hairline-border bg-pure-white p-6 md:p-8 flex flex-col gap-4">
                <StatusBadge
                  label={EVENTS_PREVIEW.upcoming.badge}
                  variant="upcoming"
                  className="self-start"
                />
                <h3 className="font-headline text-title-lg text-primary-ink">
                  {EVENTS_PREVIEW.upcoming.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {EVENTS_PREVIEW.upcoming.description}
                </p>
              </article>

              <div className="flex-1 border border-hairline-border bg-primary-ink text-pure-white p-6 md:p-8 flex flex-col justify-between gap-6">
                <span className="font-label text-label-sm uppercase text-forge-orange">
                  ACTIVITY FORMATS
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {EVENTS_PREVIEW.formats.map((format) => (
                    <div
                      key={format}
                      className="border border-dark-border p-3 font-label text-label-lg text-pure-white"
                    >
                      {format}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 10: OUR JOURNEY MILESTONES (id="journey", Warm Paper #F5F2EC)
           ===================================================================== */}
      <section id="journey" className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-2 border-b border-hairline-border pb-6">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {JOURNEY_MILESTONES.eyebrow}
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
              {JOURNEY_MILESTONES.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {JOURNEY_MILESTONES.items.map((item) => (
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
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 11: STUDENT VOICES, PARTNERS & TEAM (Pure White #FFFFFF)
           ===================================================================== */}
      <section className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-16">
          {/* Student Voices */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2 border-b border-hairline-border pb-6">
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                {SOCIAL_PROOF_AND_TEAM.voices.title}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {SOCIAL_PROOF_AND_TEAM.voices.subtitle}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SOCIAL_PROOF_AND_TEAM.voices.items.map((voice) => (
                <blockquote
                  key={voice.attribution}
                  className="border border-hairline-border bg-warm-paper p-7 flex flex-col justify-between gap-6"
                >
                  <p className="font-body text-body-md text-primary-ink">{voice.quote}</p>
                  <footer className="font-label text-label-sm text-light-on-surface-variant border-t border-hairline-border pt-4">
                    {voice.attribution}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Partners & Collaborations */}
          <div className="border-t border-hairline-border pt-16 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex flex-col gap-2">
                <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                  {SOCIAL_PROOF_AND_TEAM.partners.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {SOCIAL_PROOF_AND_TEAM.partners.subtitle}
                </p>
              </div>
              <Link
                href={SOCIAL_PROOF_AND_TEAM.partners.cta.href}
                className="self-start md:self-auto px-5 py-3 bg-primary-ink text-pure-white font-label text-label-lg hover:bg-forge-orange hover:text-on-forge-orange transition-colors duration-state-change shrink-0"
              >
                {SOCIAL_PROOF_AND_TEAM.partners.cta.label}
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {SOCIAL_PROOF_AND_TEAM.partners.slots.map((slot) => (
                <div
                  key={slot}
                  className="border border-hairline-border bg-warm-paper p-5 flex flex-col gap-2"
                >
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    [Partner Slot]
                  </span>
                  <span className="font-headline text-label-lg text-primary-ink">{slot}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Our Team (Strict Placeholders) */}
          <div className="border-t border-hairline-border pt-16 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                {SOCIAL_PROOF_AND_TEAM.team.title}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-3xl">
                {SOCIAL_PROOF_AND_TEAM.team.subtitle}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SOCIAL_PROOF_AND_TEAM.team.items.map((member) => (
                <Link
                  key={member.title}
                  href={member.href}
                  className="border border-hairline-border bg-warm-paper p-6 flex flex-col gap-2 hover:border-primary-ink transition-colors duration-state-change"
                >
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    {member.slot}
                  </span>
                  <span className="font-headline text-title-lg text-primary-ink">{member.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 12: DIGITAL ECOSYSTEM (id="digital-ecosystem", Primary Ink #151515)
           ===================================================================== */}
      <section
        id="digital-ecosystem"
        className="w-full bg-primary-ink text-pure-white border-b border-dark-border"
      >
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-2 border-b border-dark-border pb-6">
            <span className="font-label text-label-sm uppercase text-forge-orange">
              {DIGITAL_ECOSYSTEM.eyebrow}
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-pure-white">
              {DIGITAL_ECOSYSTEM.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {DIGITAL_ECOSYSTEM.cards.map((card) => {
              const ctaClass =
                card.buttonVariant === 'orange'
                  ? 'inline-flex items-center justify-center px-5 py-3 bg-forge-orange text-on-forge-orange font-label text-label-lg hover:bg-pure-white hover:text-primary-ink transition-colors duration-state-change'
                  : card.buttonVariant === 'white'
                    ? 'inline-flex items-center justify-center px-5 py-3 bg-pure-white text-primary-ink font-label text-label-lg hover:bg-forge-orange hover:text-on-forge-orange transition-colors duration-state-change'
                    : 'inline-flex items-center justify-center px-5 py-3 border border-dark-border bg-primary-ink text-pure-white font-label text-label-lg hover:border-forge-orange hover:text-forge-orange transition-colors duration-state-change';

              return (
                <article
                  key={card.title}
                  className="border border-dark-border bg-charcoal p-8 flex flex-col justify-between gap-8"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm uppercase text-forge-orange">
                        {card.eyebrow}
                      </span>
                      <StatusBadge label="EXTERNAL ↗" variant="external" />
                    </div>
                    <h3 className="font-display text-headline-md text-pure-white">{card.title}</h3>
                    <p className="font-body text-body-md text-muted-on-dark">{card.description}</p>
                  </div>
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={ctaClass}
                  >
                    {card.ctaLabel}
                  </a>
                </article>
              );
            })}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 13: FUTURE VISION & CLOSING CTA (id="contact-cta", Charcoal #202020)
           ===================================================================== */}
      <section id="contact-cta" className="w-full bg-charcoal text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-16">
          <div className="border-b border-dark-border pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <span className="font-label text-label-sm uppercase text-forge-orange">
                {FUTURE_VISION_AND_CTA.visionEyebrow}
              </span>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-4">
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-pure-white">
                {FUTURE_VISION_AND_CTA.visionTitle}
              </h2>
              <p className="font-body text-body-lg text-muted-on-dark max-w-3xl">
                {FUTURE_VISION_AND_CTA.visionBody}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg text-pure-white text-balance">
                {FUTURE_VISION_AND_CTA.closingTitle}
              </h2>
              <p className="font-body text-body-lg text-muted-on-dark max-w-2xl">
                {FUTURE_VISION_AND_CTA.closingBody}
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-4">
              <Link
                href={FUTURE_VISION_AND_CTA.primaryCta.href}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-none bg-forge-orange text-on-forge-orange font-label text-label-lg transition-colors duration-state-change hover:bg-pure-white hover:text-primary-ink"
              >
                <span>{FUTURE_VISION_AND_CTA.primaryCta.label}</span>
              </Link>
              <Link
                href={FUTURE_VISION_AND_CTA.secondaryCta.href}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-none border border-dark-border bg-primary-ink text-pure-white font-label text-label-lg transition-colors duration-state-change hover:border-forge-orange"
              >
                <span>{FUTURE_VISION_AND_CTA.secondaryCta.label}</span>
              </Link>
            </div>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
