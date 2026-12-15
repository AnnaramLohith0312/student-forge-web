import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { CASE_STUDY_DETAIL } from '@/data/work';

export const metadata: Metadata = {
  title: 'Student Forge — Case Study Detail (/work/case-study)',
  description:
    'Architectural case study breakdown covering problem statement, solution architecture, technical decisions, deliverables, and verified outcomes.',
};

export default function CaseStudyPage() {
  const { sections } = CASE_STUDY_DETAIL;

  return (
    <>
      {/* =====================================================================
           SECTION 1: CASE STUDY HEADER (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-20 flex flex-col gap-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href={CASE_STUDY_DETAIL.backLink.href}
              className="font-label text-label-lg text-primary-ink border-b border-primary-ink pb-1 hover:border-forge-orange transition-colors duration-state-change"
            >
              {CASE_STUDY_DETAIL.backLink.label}
            </Link>
            <StatusBadge label={CASE_STUDY_DETAIL.badge} variant="upcoming-planned" />
          </div>

          <div className="max-w-5xl flex flex-col gap-5">
            <h1 className="font-display text-display-xl-mobile md:text-headline-lg xl:text-display-xl tracking-tighter text-primary-ink text-balance break-words">
              {CASE_STUDY_DETAIL.title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-3xl text-pretty">
              {CASE_STUDY_DETAIL.summary}
            </p>
          </div>

          {/* 4-Column Structured Metadata Ledger separated by 1px #DDD8D0 hairlines */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 border-t border-b border-hairline-border">
            {CASE_STUDY_DETAIL.metadata.map((item) => (
              <div
                key={item.label}
                className="lg:col-span-3 py-6 sm:pr-6 lg:px-6 first:lg:pl-0 border-b lg:border-b-0 sm:border-r border-hairline-border flex flex-col gap-1"
              >
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {item.label}
                </span>
                <span className="font-headline text-title-lg text-primary-ink">{item.value}</span>
              </div>
            ))}
            <div className="lg:col-span-3 py-6 lg:pl-6 flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                LIVE LINK / DEMO
              </span>
              <a
                href={CASE_STUDY_DETAIL.liveLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-headline text-title-lg text-primary-ink underline decoration-forge-orange underline-offset-4"
              >
                {CASE_STUDY_DETAIL.liveLink.label}
              </a>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: FULL-WIDTH PRODUCT VISUAL FRAME (Pure White #FFFFFF)
           ===================================================================== */}
      <section className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-12 md:py-16">
          <div className="border border-hairline-border bg-warm-paper p-4 rounded-none">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline-border pb-3 mb-4">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {CASE_STUDY_DETAIL.heroFrame.eyebrow}
              </span>
              <span className="font-label text-label-sm uppercase text-primary-ink">
                {CASE_STUDY_DETAIL.heroFrame.slotLabel}
              </span>
            </div>
            <div className="relative aspect-[16/9] border border-hairline-border bg-pure-white overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CASE_STUDY_DETAIL.heroFrame.imgSrc}
                alt={CASE_STUDY_DETAIL.heroFrame.imgAlt}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-4 left-4 px-3 py-1.5 bg-primary-ink text-pure-white font-label text-label-sm">
                {CASE_STUDY_DETAIL.heroFrame.slotLabel}
              </span>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 3: STICKY TECHNICAL BREAKDOWN (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sticky Rail (4 cols) */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-[112px] flex flex-col gap-8 lg:pr-6">
              <div>
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-4">
                  CHAPTER INDEX
                </span>
                <nav aria-label="Case Study Sections" className="flex flex-col border-t border-hairline-border">
                  {CASE_STUDY_DETAIL.chapters.map((chapter, idx) => (
                    <a
                      key={chapter.href}
                      href={chapter.href}
                      className={
                        idx === 0
                          ? 'py-3 border-b border-hairline-border font-label text-label-lg text-primary-ink hover:underline decoration-forge-orange'
                          : 'py-3 border-b border-hairline-border font-label text-label-lg text-light-on-surface-variant hover:text-primary-ink'
                      }
                    >
                      {chapter.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="border border-hairline-border bg-pure-white p-6 flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  TECH STACK
                </span>
                <div className="flex flex-wrap gap-2">
                  {CASE_STUDY_DETAIL.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 border border-hairline-border bg-warm-paper font-label text-label-sm text-primary-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Right Editorial Narrative (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-12 md:gap-16 lg:pl-8 lg:border-l border-hairline-border">
            <article id={sections.sec01.id} className="scroll-mt-[96px] flex flex-col gap-4 max-w-prose">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {sections.sec01.eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                {sections.sec01.title}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {sections.sec01.body}
              </p>
            </article>

            <article
              id={sections.sec02.id}
              className="scroll-mt-[96px] border-t border-hairline-border pt-12 flex flex-col gap-4 max-w-prose"
            >
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {sections.sec02.eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                {sections.sec02.title}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {sections.sec02.body}
              </p>
            </article>

            {/* 2-Up Secondary UI Screenshot Strip */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {sections.screens.map((screen) => (
                <div
                  key={screen.slotLabel}
                  className={`${screen.colSpanClass} border border-hairline-border bg-pure-white p-3`}
                >
                  <div className={`relative ${screen.aspectClass} border border-hairline-border overflow-hidden`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={screen.src} alt={screen.alt} className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-primary-ink text-pure-white font-label text-label-sm">
                      {screen.slotLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <article
              id={sections.sec03.id}
              className="scroll-mt-[96px] border-t border-hairline-border pt-12 flex flex-col gap-4 max-w-prose"
            >
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {sections.sec03.eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                {sections.sec03.title}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {sections.sec03.body}
              </p>
            </article>

            <article
              id={sections.sec04.id}
              className="scroll-mt-[96px] border-t border-hairline-border pt-12 flex flex-col gap-4 max-w-prose"
            >
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {sections.sec04.eyebrow}
              </span>
              <ul className="flex flex-col border-t border-hairline-border">
                {sections.sec04.items.map((item) => (
                  <li
                    key={item}
                    className="py-3 border-b border-hairline-border font-body text-body-lg text-primary-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            {/* 05 Verified Outcome Callout Box */}
            <div
              id={sections.sec05.id}
              className="scroll-mt-[96px] border border-primary-ink bg-pure-white p-6 md:p-8 flex flex-col gap-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StatusBadge
                  label={sections.sec05.badge}
                  variant="featured"
                  className="rounded-none"
                />
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {sections.sec05.notice}
                </span>
              </div>
              <p className="font-body text-body-lg text-primary-ink text-pretty">
                {sections.sec05.body}
              </p>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 4: NEXT CASE STUDY & BUILD CTA (Charcoal #202020)
           ===================================================================== */}
      <section className="w-full bg-charcoal text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-7">
            <span className="block font-label text-label-sm uppercase text-forge-orange mb-3">
              {CASE_STUDY_DETAIL.cta.eyebrow}
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg text-pure-white text-balance">
              {CASE_STUDY_DETAIL.cta.title}
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-4">
            <Link
              href={CASE_STUDY_DETAIL.cta.secondaryCta.href}
              className="px-6 py-4 rounded-sm border border-dark-border bg-primary-ink text-pure-white font-label text-label-lg hover:border-forge-orange transition-colors duration-state-change"
            >
              {CASE_STUDY_DETAIL.cta.secondaryCta.label}
            </Link>
            <Link
              href={CASE_STUDY_DETAIL.cta.primaryCta.href}
              className="px-7 py-4 rounded-sm bg-forge-orange text-on-forge-orange font-label text-label-lg hover:bg-pure-white hover:text-primary-ink transition-colors duration-state-change"
            >
              {CASE_STUDY_DETAIL.cta.primaryCta.label}
            </Link>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
