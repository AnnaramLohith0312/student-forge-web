import type { Metadata } from 'next';
import Link from 'next/link';
import { ReferenceImage } from '@/components/ui/ReferenceImage';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  ECOSYSTEM_FINAL_CTA,
  ECOSYSTEM_HERO,
  MATRIX_HEADER,
  PILLAR_FOUR_TO_EIGHT,
  PILLAR_ONE,
  PILLAR_THREE,
  PILLAR_TWO,
} from '@/data/ecosystem';

export const metadata: Metadata = {
  title: 'Student Forge — Our Ecosystem (/ecosystem)',
  description:
    'Explore all 9 connected pillars of the Student Forge ecosystem built around students—spanning career guidance, skill development, startup support, institutions, industry, events, and digital platforms.',
};

export default function EcosystemPage() {
  const { pillar4, pillar5, pillar6, pillar7, pillar8, pillar9 } = PILLAR_FOUR_TO_EIGHT;

  return (
    <>
      {/* =====================================================================
           SECTION 1: ECOSYSTEM EDITORIAL HERO (id="top", Primary Ink #151515)
           ===================================================================== */}
      <section id="top" className="w-full bg-primary-ink text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <StatusBadge label={ECOSYSTEM_HERO.badge} variant="violet" className="self-start px-3" />
              <h1 className="font-display text-display-xl-mobile md:text-headline-lg xl:text-display-xl tracking-tighter text-pure-white text-balance">
                {ECOSYSTEM_HERO.headlinePrefix}{' '}
                <em className="font-editorial italic font-normal text-editorial-serif-mobile md:text-[52px] md:leading-[56px] xl:text-editorial-serif text-pure-white">
                  {ECOSYSTEM_HERO.headlineEmphasis}
                </em>
              </h1>
            </div>
            <div className="lg:col-span-4 pb-2">
              <p className="font-body text-body-lg text-muted-on-dark text-pretty">
                {ECOSYSTEM_HERO.description}
              </p>
            </div>
          </div>

          {/* Quick Jump Anchor Bar (#pillar-1 to #pillar-9) */}
          <nav
            aria-label="Ecosystem Pillar Quick Jump"
            className="border-t border-dark-border pt-8 flex flex-col gap-3"
          >
            <span className="font-label text-label-sm uppercase text-muted-on-dark">
              {ECOSYSTEM_HERO.quickJumpLabel}
            </span>
            <div className="flex flex-wrap gap-2.5">
              {ECOSYSTEM_HERO.quickJumps.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2.5 rounded-sm border border-dark-border bg-charcoal text-pure-white font-label text-label-sm hover:border-forge-orange transition-colors duration-state-change"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: FEATURED PILLAR 01 (id="pillar-1", Pure White #FFFFFF, 5/7)
           ===================================================================== */}
      <section
        id={PILLAR_ONE.id}
        className="scroll-mt-[96px] w-full bg-pure-white text-primary-ink border-b border-hairline-border"
      >
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 border border-hairline-border bg-warm-paper p-3 rounded-sm">
            <ReferenceImage
              src={PILLAR_ONE.imgSrc}
              alt={PILLAR_ONE.imgAlt}
              aspectClassName="aspect-[4/3]"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <StatusBadge label={PILLAR_ONE.badge} variant="active-initiative" className="self-start" />
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {PILLAR_ONE.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-hairline-border">
              {PILLAR_ONE.cells.map((cell) => (
                <div
                  key={cell.label}
                  className="p-6 border-r border-b border-hairline-border flex flex-col gap-2"
                >
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    {cell.label}
                  </span>
                  <p className="font-body text-body-md text-primary-ink">{cell.body}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-hairline-border pt-6 flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {PILLAR_ONE.relatedText}
                </span>
                <StatusBadge label={PILLAR_ONE.relatedBadge} variant="active-initiative" />
              </div>
              <a
                href={PILLAR_ONE.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-primary-ink text-pure-white font-label text-label-lg hover:bg-forge-orange hover:text-on-forge-orange transition-colors duration-state-change"
              >
                {PILLAR_ONE.ctaLabel}
              </a>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 3: FEATURED PILLAR 02 (id="pillar-2", Warm Paper #F5F2EC, 7/5)
           ===================================================================== */}
      <section
        id={PILLAR_TWO.id}
        className="scroll-mt-[96px] w-full bg-warm-paper text-primary-ink border-b border-hairline-border"
      >
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <StatusBadge label={PILLAR_TWO.badge} variant="steel-blue" className="self-start" />
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {PILLAR_TWO.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-hairline-border bg-pure-white">
              {PILLAR_TWO.cells.map((cell) => (
                <div
                  key={cell.label}
                  className="p-6 border-r border-b border-hairline-border flex flex-col gap-2"
                >
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    {cell.label}
                  </span>
                  <p className="font-body text-body-md text-primary-ink">{cell.body}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-hairline-border pt-6 flex flex-wrap items-center justify-between gap-6">
              <span className="font-body text-body-md text-light-on-surface-variant">
                {PILLAR_TWO.relatedText}
              </span>
              <Link
                href={PILLAR_TWO.ctaHref}
                className="px-5 py-3 bg-primary-ink text-pure-white font-label text-label-lg hover:bg-forge-orange hover:text-on-forge-orange transition-colors duration-state-change"
              >
                {PILLAR_TWO.ctaLabel}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 border border-hairline-border bg-pure-white p-3 rounded-sm">
            <ReferenceImage
              src={PILLAR_TWO.imgSrc}
              alt={PILLAR_TWO.imgAlt}
              aspectClassName="aspect-[4/3]"
            />
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 4: FEATURED PILLAR 03 (id="pillar-3", Pure White #FFFFFF, 5/7)
           ===================================================================== */}
      <section
        id={PILLAR_THREE.id}
        className="scroll-mt-[96px] w-full bg-pure-white text-primary-ink border-b border-hairline-border"
      >
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 border border-hairline-border bg-warm-paper p-3 rounded-sm">
            <ReferenceImage
              src={PILLAR_THREE.imgSrc}
              alt={PILLAR_THREE.imgAlt}
              aspectClassName="aspect-[4/3]"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <StatusBadge label={PILLAR_THREE.badge} variant="upcoming-planned" className="self-start" />
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {PILLAR_THREE.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-hairline-border">
              {PILLAR_THREE.cells.map((cell) => (
                <div
                  key={cell.label}
                  className="p-6 border-r border-b border-hairline-border flex flex-col gap-2"
                >
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    {cell.label}
                  </span>
                  <p className="font-body text-body-md text-primary-ink">{cell.body}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-hairline-border pt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {PILLAR_THREE.relatedText}
                </span>
                <StatusBadge label={PILLAR_THREE.relatedBadge} variant="active-initiative" />
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={PILLAR_THREE.externalCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-forge-orange text-on-forge-orange font-label text-label-lg hover:bg-primary-ink hover:text-pure-white transition-colors duration-state-change"
                >
                  {PILLAR_THREE.externalCtaLabel}
                </a>
                <Link
                  href={PILLAR_THREE.internalCtaHref}
                  className="font-label text-label-lg text-primary-ink border-b border-primary-ink pb-0.5 hover:text-forge-orange hover:border-forge-orange transition-colors duration-state-change"
                >
                  {PILLAR_THREE.internalCtaLabel}
                </Link>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 5: PILLARS 04 TO 09 ARCHITECTURAL MATRIX (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-3 border-b border-hairline-border pb-6">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {MATRIX_HEADER.eyebrow}
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
              {MATRIX_HEADER.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pillar 04 */}
            <article
              id={pillar4.id}
              className="scroll-mt-[96px] border border-hairline-border bg-pure-white rounded-sm p-6 md:p-8 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <span className="self-start px-2.5 py-1 rounded-sm border border-hairline-border bg-warm-paper text-primary-ink font-label text-label-sm uppercase">
                  {pillar4.badge}
                </span>
                <h3 className="font-headline text-headline-md text-primary-ink">{pillar4.title}</h3>
                <div className="flex flex-col gap-3 border-t border-hairline-border pt-4">
                  <p className="font-body text-body-md text-primary-ink">
                    <strong className="font-semibold">Purpose:</strong> {pillar4.purpose}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    <strong className="font-semibold text-primary-ink">Activities:</strong>{' '}
                    {pillar4.activities}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    <strong className="font-semibold text-primary-ink">Benefits:</strong>{' '}
                    {pillar4.benefits}
                  </p>
                </div>
              </div>
              <div className="border-t border-hairline-border pt-4">
                <Link
                  href={pillar4.ctaHref}
                  className="font-label text-label-lg text-primary-ink border-b border-primary-ink pb-0.5 hover:text-forge-orange hover:border-forge-orange transition-colors duration-state-change"
                >
                  {pillar4.ctaLabel}
                </Link>
              </div>
            </article>

            {/* Pillar 05 */}
            <article
              id={pillar5.id}
              className="scroll-mt-[96px] border border-hairline-border bg-pure-white rounded-sm p-6 md:p-8 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <span className="self-start px-2.5 py-1 rounded-sm border border-hairline-border bg-warm-paper text-primary-ink font-label text-label-sm uppercase">
                  {pillar5.badge}
                </span>
                <h3 className="font-headline text-headline-md text-primary-ink">{pillar5.title}</h3>
                <div className="flex flex-col gap-3 border-t border-hairline-border pt-4">
                  <p className="font-body text-body-md text-primary-ink">
                    <strong className="font-semibold">Purpose:</strong> {pillar5.purpose}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    <strong className="font-semibold text-primary-ink">Activities:</strong>{' '}
                    {pillar5.activities}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    <strong className="font-semibold text-primary-ink">Benefits:</strong>{' '}
                    {pillar5.benefits}
                  </p>
                </div>
              </div>
              <div className="border-t border-hairline-border pt-4">
                <Link
                  href={pillar5.ctaHref}
                  className="font-label text-label-lg text-primary-ink border-b border-primary-ink pb-0.5 hover:text-forge-orange hover:border-forge-orange transition-colors duration-state-change"
                >
                  {pillar5.ctaLabel}
                </Link>
              </div>
            </article>

            {/* Pillar 06 */}
            <article
              id={pillar6.id}
              className="scroll-mt-[96px] border border-hairline-border bg-pure-white rounded-sm p-6 md:p-8 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <span className="self-start px-2.5 py-1 rounded-sm border border-hairline-border bg-warm-paper text-primary-ink font-label text-label-sm uppercase">
                  {pillar6.badge}
                </span>
                <h3 className="font-headline text-headline-md text-primary-ink">{pillar6.title}</h3>
                <div className="flex flex-col gap-3 border-t border-hairline-border pt-4">
                  <p className="font-body text-body-md text-primary-ink">
                    <strong className="font-semibold">Purpose:</strong> {pillar6.purpose}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    <strong className="font-semibold text-primary-ink">Activities:</strong>{' '}
                    {pillar6.activities}
                  </p>
                </div>
              </div>
              <div className="border-t border-hairline-border pt-4">
                <a
                  href={pillar6.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-2.5 bg-primary-ink text-pure-white font-label text-label-lg hover:bg-forge-orange hover:text-on-forge-orange transition-colors duration-state-change"
                >
                  {pillar6.ctaLabel}
                </a>
              </div>
            </article>

            {/* Pillar 07 */}
            <article
              id={pillar7.id}
              className="scroll-mt-[96px] border border-hairline-border bg-pure-white rounded-sm p-6 md:p-8 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <span className="self-start px-2.5 py-1 rounded-sm border border-hairline-border bg-warm-paper text-primary-ink font-label text-label-sm uppercase">
                  {pillar7.badge}
                </span>
                <h3 className="font-headline text-headline-md text-primary-ink">{pillar7.title}</h3>
                <div className="flex flex-col gap-3 border-t border-hairline-border pt-4">
                  <p className="font-body text-body-md text-primary-ink">
                    <strong className="font-semibold">Purpose:</strong> {pillar7.purpose}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    <strong className="font-semibold text-primary-ink">Activities:</strong>{' '}
                    {pillar7.activities}
                  </p>
                </div>
              </div>
              <div className="border-t border-hairline-border pt-4 flex flex-wrap items-center gap-5">
                <Link
                  href={pillar7.internalCtaHref}
                  className="font-label text-label-lg text-primary-ink border-b border-primary-ink pb-0.5 hover:text-forge-orange hover:border-forge-orange transition-colors duration-state-change"
                >
                  {pillar7.internalCtaLabel}
                </Link>
                <a
                  href={pillar7.externalCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-lg text-primary-ink border-b border-primary-ink pb-0.5 hover:text-forge-orange hover:border-forge-orange transition-colors duration-state-change"
                >
                  {pillar7.externalCtaLabel}
                </a>
              </div>
            </article>

            {/* Pillar 08 */}
            <article
              id={pillar8.id}
              className="scroll-mt-[96px] border border-hairline-border bg-pure-white rounded-sm p-6 md:p-8 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <span className="self-start px-2.5 py-1 rounded-sm border border-hairline-border bg-warm-paper text-primary-ink font-label text-label-sm uppercase">
                  {pillar8.badge}
                </span>
                <h3 className="font-headline text-headline-md text-primary-ink">{pillar8.title}</h3>
                <div className="flex flex-col gap-3 border-t border-hairline-border pt-4">
                  <p className="font-body text-body-md text-primary-ink">
                    <strong className="font-semibold">Purpose:</strong> {pillar8.purpose}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    <strong className="font-semibold text-primary-ink">Activities:</strong>{' '}
                    {pillar8.activities}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    <strong className="font-semibold text-primary-ink">Benefits:</strong>{' '}
                    {pillar8.benefits}
                  </p>
                </div>
              </div>
              <div className="border-t border-hairline-border pt-4">
                <Link
                  href={pillar8.ctaHref}
                  className="font-label text-label-lg text-primary-ink border-b border-primary-ink pb-0.5 hover:text-forge-orange hover:border-forge-orange transition-colors duration-state-change"
                >
                  {pillar8.ctaLabel}
                </Link>
              </div>
            </article>

            {/* Pillar 09 (Dark #151515 Highlight Panel) */}
            <article
              id={pillar9.id}
              className="scroll-mt-[96px] border border-dark-border bg-primary-ink text-pure-white rounded-sm p-6 md:p-8 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <StatusBadge label={pillar9.badge} variant="upcoming-planned" className="self-start" />
                <h3 className="font-headline text-headline-md text-pure-white">{pillar9.title}</h3>
                <div className="flex flex-col gap-3 border-t border-dark-border pt-4">
                  <p className="font-body text-body-md text-pure-white">
                    <strong className="font-semibold">Purpose:</strong> {pillar9.purpose}
                  </p>
                  <p className="font-body text-body-md text-muted-on-dark">
                    <strong className="font-semibold text-pure-white">Platforms:</strong>{' '}
                    {pillar9.platforms}
                  </p>
                </div>
              </div>
              <div className="border-t border-dark-border pt-4 flex flex-wrap items-center gap-3">
                {pillar9.links.map((link) => {
                  const btnClass =
                    link.variant === 'orange'
                      ? 'px-4 py-2.5 bg-forge-orange text-on-forge-orange font-label text-label-sm uppercase hover:bg-pure-white hover:text-primary-ink transition-colors duration-state-change'
                      : link.variant === 'white'
                        ? 'px-4 py-2.5 bg-pure-white text-primary-ink font-label text-label-sm uppercase hover:bg-forge-orange hover:text-on-forge-orange transition-colors duration-state-change'
                        : 'px-4 py-2.5 border border-dark-border text-pure-white font-label text-label-sm uppercase hover:border-forge-orange hover:text-forge-orange transition-colors duration-state-change';

                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={btnClass}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </article>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 6: FINAL CTA BAND (Charcoal #202020)
           ===================================================================== */}
      <section className="w-full bg-charcoal text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg text-pure-white text-balance">
              {ECOSYSTEM_FINAL_CTA.title}
            </h2>
            <p className="font-body text-body-lg text-muted-on-dark">
              {ECOSYSTEM_FINAL_CTA.subtitle}
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-4">
            <Link
              href={ECOSYSTEM_FINAL_CTA.primaryCta.href}
              className="px-7 py-4 bg-forge-orange text-on-forge-orange font-label text-label-lg hover:bg-pure-white hover:text-primary-ink transition-colors duration-state-change"
            >
              {ECOSYSTEM_FINAL_CTA.primaryCta.label}
            </Link>
            <Link
              href={ECOSYSTEM_FINAL_CTA.secondaryCta.href}
              className="px-7 py-4 border border-dark-border bg-primary-ink text-pure-white font-label text-label-lg hover:border-forge-orange transition-colors duration-state-change"
            >
              {ECOSYSTEM_FINAL_CTA.secondaryCta.label}
            </Link>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
