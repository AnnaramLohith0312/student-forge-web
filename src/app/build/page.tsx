import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BuildFaqAccordion,
  BuildWorkflowRail,
} from '@/components/build/BuildWorkflowSection';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  BUILD_CAPABILITIES,
  BUILD_CTA,
  BUILD_FAQ,
  BUILD_GOVERNANCE,
  BUILD_HERO,
  BUILD_SELECTED_WORK,
  BUILD_WORKFLOW,
} from '@/data/build';

export const metadata: Metadata = {
  title: 'Student Forge — Product Development (/build)',
  description:
    'Product Development Studio: web applications, mobile apps, AI-powered workflows, startup MVPs, delivery governance, and transparent 8-step engineering workflow.',
};

export default function BuildPage() {
  return (
    <>
      {/* =====================================================================
           SECTION 1: EXECUTIVE TECHNICAL HERO (Warm Paper #F5F2EC — 8/4 Split)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end lg:min-h-[820px]">
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl lg:pr-8">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant border-b border-hairline-border pb-3 self-start">
              {BUILD_HERO.eyebrow}
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-headline-lg xl:text-display-xl tracking-tighter text-primary-ink text-balance">
              {BUILD_HERO.headlinePrefix}{' '}
              <em className="font-editorial italic font-normal text-editorial-serif-mobile md:text-[52px] md:leading-[56px] xl:text-editorial-serif">
                {BUILD_HERO.headlineEmphasis}
              </em>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              {BUILD_HERO.description}
            </p>
          </div>

          {/* Right Specification Panel */}
          <div className="lg:col-span-4 border border-hairline-border bg-pure-white rounded-none p-6 md:p-8 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-hairline-border pb-3">
              <span className="font-label text-label-sm uppercase text-primary-ink">
                {BUILD_HERO.scopeCard.eyebrow}
              </span>
              <StatusBadge label={BUILD_HERO.scopeCard.badge} variant="featured" />
            </div>

            <ul className="flex flex-col border-t border-hairline-border">
              {BUILD_HERO.scopeCard.items.map((item, idx) => (
                <li
                  key={item}
                  className={`py-3 font-body text-body-md text-primary-ink ${
                    idx < BUILD_HERO.scopeCard.items.length - 1
                      ? 'border-b border-hairline-border'
                      : ''
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 pt-2">
              <Link
                href={BUILD_HERO.scopeCard.primaryCta.href}
                className="w-full inline-flex items-center justify-center px-6 py-4 rounded-none bg-primary-ink text-pure-white font-label text-label-lg transition-colors duration-state-change hover:bg-forge-orange hover:text-on-forge-orange"
              >
                {BUILD_HERO.scopeCard.primaryCta.label}
              </Link>
              <Link
                href={BUILD_HERO.scopeCard.secondaryCta.href}
                className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-none border border-hairline-border bg-warm-paper text-primary-ink font-label text-label-lg transition-colors duration-state-change hover:border-primary-ink"
              >
                {BUILD_HERO.scopeCard.secondaryCta.label}
              </Link>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: TECHNICAL CAPABILITIES LEDGER (Pure White #FFFFFF)
           ===================================================================== */}
      <section className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 md:mb-14 items-end">
            <div className="lg:col-span-7">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-3">
                {BUILD_CAPABILITIES.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {BUILD_CAPABILITIES.title}
              </h2>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {BUILD_CAPABILITIES.notice}
              </span>
            </div>
          </div>

          <div className="border-t border-hairline-border">
            {BUILD_CAPABILITIES.rows.map((row) => (
              <div
                key={row.code}
                className="py-7 md:py-8 border-b border-hairline-border grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
              >
                <span className="lg:col-span-1 font-label text-label-lg tabular-nums text-primary-ink">
                  {row.code}
                </span>
                <h3 className="lg:col-span-3 font-headline text-title-lg text-primary-ink">
                  {row.title}
                </h3>
                <p className="lg:col-span-5 font-body text-body-md text-light-on-surface-variant text-pretty">
                  {row.description}
                </p>
                <div className="lg:col-span-3 flex flex-wrap gap-2 lg:justify-end">
                  {row.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 border border-hairline-border bg-warm-paper font-label text-label-sm text-primary-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 3: DELIVERY TEAM & OVERSIGHT MODEL (Charcoal #202020)
           ===================================================================== */}
      <section className="w-full bg-charcoal text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-dark-border pb-6 mb-12">
            <div>
              <span className="font-label text-label-sm uppercase text-forge-orange block mb-2">
                {BUILD_GOVERNANCE.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-pure-white">
                {BUILD_GOVERNANCE.title}
              </h2>
            </div>
            <span className="font-label text-label-sm uppercase text-muted-on-dark">
              {BUILD_GOVERNANCE.notice}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-dark-border bg-primary-ink">
            {BUILD_GOVERNANCE.layers.map((layer, idx) => (
              <div
                key={layer.badge}
                className={`lg:col-span-6 p-8 md:p-12 flex flex-col gap-6 ${
                  idx === 0 ? 'border-b lg:border-b-0 lg:border-r border-dark-border' : ''
                }`}
              >
                <StatusBadge
                  label={layer.badge}
                  variant={layer.badgeVariant}
                  className="self-start rounded-none"
                />
                <h3 className="font-headline text-headline-md text-pure-white">{layer.title}</h3>
                <p className="font-body text-body-lg text-muted-on-dark text-pretty">
                  {layer.description}
                </p>
                <ul className="flex flex-col border-t border-dark-border pt-4 gap-3 font-body text-body-md text-pure-white">
                  {layer.bullets.map((bullet, bIdx) => (
                    <li
                      key={bullet}
                      className={
                        bIdx < layer.bullets.length - 1 ? 'border-b border-dark-border pb-3' : ''
                      }
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 4: TRANSPARENT 8-STEP PRODUCT WORKFLOW (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-2">
                {BUILD_WORKFLOW.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {BUILD_WORKFLOW.title}
              </h2>
            </div>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {BUILD_WORKFLOW.notice}
            </span>
          </div>

          <BuildWorkflowRail />
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 5: SELECTED WORK STRIP (Primary Ink #151515)
           ===================================================================== */}
      <section className="w-full bg-primary-ink text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-dark-border pb-6 mb-12">
            <div>
              <span className="font-label text-label-sm uppercase text-forge-orange block mb-2">
                {BUILD_SELECTED_WORK.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-pure-white">
                {BUILD_SELECTED_WORK.title}
              </h2>
            </div>
            <Link
              href={BUILD_SELECTED_WORK.archiveLink.href}
              className="self-start md:self-auto font-label text-label-lg text-pure-white border-b border-forge-orange pb-1 hover:text-forge-orange transition-colors duration-state-change"
            >
              {BUILD_SELECTED_WORK.archiveLink.label}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <article className="lg:col-span-7 border border-dark-border bg-charcoal rounded-none p-5 flex flex-col justify-between gap-5">
              <div className="relative aspect-[16/9] border border-dark-border bg-primary-ink overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={BUILD_SELECTED_WORK.primary.imgSrc}
                  alt={BUILD_SELECTED_WORK.primary.imgAlt}
                  className="w-full h-full object-cover opacity-85"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-primary-ink text-pure-white font-label text-label-sm">
                  [REAL PRODUCT SCREENSHOT]
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-dark-border">
                <div>
                  <span className="inline-block px-2 py-0.5 bg-forge-orange text-on-forge-orange font-label text-label-sm uppercase mb-2">
                    {BUILD_SELECTED_WORK.primary.badge}
                  </span>
                  <h3 className="font-headline text-title-lg text-pure-white">
                    {BUILD_SELECTED_WORK.primary.title}
                  </h3>
                  <span className="font-label text-label-sm text-muted-on-dark">
                    {BUILD_SELECTED_WORK.primary.deliverables}
                  </span>
                </div>
                <Link
                  href={BUILD_SELECTED_WORK.primary.href}
                  className="self-start sm:self-auto px-5 py-3 border border-dark-border bg-primary-ink text-pure-white font-label text-label-lg hover:border-forge-orange shrink-0"
                >
                  {BUILD_SELECTED_WORK.primary.ctaLabel}
                </Link>
              </div>
            </article>

            <article className="lg:col-span-5 border border-dark-border bg-charcoal rounded-none p-5 flex flex-col justify-between gap-5">
              <div className="relative aspect-[16/10] border border-dark-border bg-primary-ink overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={BUILD_SELECTED_WORK.secondary.imgSrc}
                  alt={BUILD_SELECTED_WORK.secondary.imgAlt}
                  className="w-full h-full object-cover opacity-85"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-primary-ink text-pure-white font-label text-label-sm">
                  [REAL PRODUCT SCREENSHOT]
                </span>
              </div>
              <div className="flex flex-col gap-3 pt-2 border-t border-dark-border">
                <StatusBadge
                  label={BUILD_SELECTED_WORK.secondary.badge}
                  variant="steel-blue"
                  className="self-start rounded-none px-2 py-0.5"
                />
                <h3 className="font-headline text-title-lg text-pure-white">
                  {BUILD_SELECTED_WORK.secondary.title}
                </h3>
                <span className="font-label text-label-sm text-muted-on-dark">
                  {BUILD_SELECTED_WORK.secondary.deliverables}
                </span>
                <Link
                  href={BUILD_SELECTED_WORK.secondary.href}
                  className="self-start font-label text-label-lg text-pure-white border-b border-forge-orange pb-1 hover:text-forge-orange"
                >
                  {BUILD_SELECTED_WORK.secondary.ctaLabel}
                </Link>
              </div>
            </article>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 6: COMMERCIAL TRANSPARENCY FAQ ACCORDION (Pure White #FFFFFF)
           ===================================================================== */}
      <section className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-end">
            <div className="lg:col-span-7">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-3">
                {BUILD_FAQ.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {BUILD_FAQ.title}
              </h2>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {BUILD_FAQ.notice}
              </span>
            </div>
          </div>

          <BuildFaqAccordion />
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 7: SCOPED PRODUCT ENQUIRY CTA (Primary Ink #151515)
           ===================================================================== */}
      <section className="w-full bg-primary-ink text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-8">
            <StatusBadge label={BUILD_CTA.badge} variant="featured" className="mb-4" />
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg text-pure-white text-balance">
              {BUILD_CTA.title}
            </h2>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href={BUILD_CTA.ctaHref}
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-none bg-forge-orange text-on-forge-orange font-label text-label-lg transition-colors duration-state-change hover:bg-pure-white hover:text-primary-ink"
            >
              <span>{BUILD_CTA.ctaLabel}</span>
            </Link>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
