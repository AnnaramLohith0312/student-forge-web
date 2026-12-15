import type { Metadata } from 'next';
import Link from 'next/link';
import { StudentsProgramDirectory } from '@/components/students/StudentsProgramDirectory';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  STUDENT_ARTIFACTS,
  STUDENT_MENTORS,
  STUDENT_PATHWAY_AND_FAQ,
  STUDENTS_CTA,
  STUDENTS_HERO,
} from '@/data/students';

export const metadata: Metadata = {
  title: 'Student Forge — Students Technical Hub (/students)',
  description:
    'Student Technical Hub: practitioner-led mentorship cohorts, applied project sprints, hackathons, placement workshops, student artifacts, and portal boundaries.',
};

export default function StudentsPage() {
  return (
    <>
      {/* =====================================================================
           SECTION 1: APPROACHABLE BUILDER HERO (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end lg:min-h-[780px]">
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl lg:pr-8">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge label={STUDENTS_HERO.badge} variant="steel-blue" className="rounded-none" />
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {STUDENTS_HERO.tagline}
              </span>
            </div>
            <h1 className="font-display text-display-xl-mobile md:text-headline-lg xl:text-display-xl tracking-tighter text-primary-ink text-balance">
              {STUDENTS_HERO.headlinePrefix}{' '}
              <em className="font-editorial italic font-normal text-editorial-serif-mobile md:text-[52px] md:leading-[56px] xl:text-editorial-serif">
                {STUDENTS_HERO.headlineEmphasis}
              </em>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              {STUDENTS_HERO.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={STUDENTS_HERO.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-none bg-forge-orange text-on-forge-orange font-label text-label-lg transition-colors duration-state-change hover:bg-primary-ink hover:text-pure-white"
              >
                <span>{STUDENTS_HERO.primaryCta.label}</span>
              </a>
              <Link
                href={STUDENTS_HERO.anchorCta.href}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-none border border-primary-ink bg-pure-white text-primary-ink font-label text-label-lg transition-colors duration-state-change hover:bg-warm-paper"
              >
                <span>{STUDENTS_HERO.anchorCta.label}</span>
              </Link>
              <Link
                href={STUDENTS_HERO.ecosystemCta.href}
                className="font-label text-label-sm uppercase text-primary-ink border-b border-primary-ink pb-0.5 hover:text-forge-orange hover:border-forge-orange"
              >
                {STUDENTS_HERO.ecosystemCta.label}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            {STUDENTS_HERO.boundaries.map((boundary) => (
              <div
                key={boundary.eyebrow}
                className="border border-hairline-border bg-pure-white p-6 flex flex-col gap-3"
              >
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {boundary.eyebrow}
                </span>
                <h2 className="font-headline text-title-lg text-primary-ink">{boundary.title}</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {boundary.description}
                </p>
                <a
                  href={boundary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-sm uppercase text-primary-ink border-t border-hairline-border pt-3 hover:text-forge-orange"
                >
                  {boundary.ctaLabel}
                </a>
              </div>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: TRANSPARENT PROGRAMS & ELIGIBILITY MATRIX (#FFFFFF)
           ===================================================================== */}
      <section
        id="programs-matrix"
        className="scroll-mt-[96px] w-full bg-pure-white text-primary-ink border-b border-hairline-border"
      >
        <SectionContainer className="py-16 md:py-24">
          <StudentsProgramDirectory />
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 3: REAL STUDENT-BUILT PROJECTS SHOWCASE (#151515)
           ===================================================================== */}
      <section className="w-full bg-primary-ink text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-dark-border pb-6 mb-12">
            <div>
              <span className="font-label text-label-sm uppercase text-forge-orange block mb-2">
                {STUDENT_ARTIFACTS.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-pure-white">
                {STUDENT_ARTIFACTS.title}
              </h2>
            </div>
            <span className="font-label text-label-sm uppercase text-muted-on-dark">
              {STUDENT_ARTIFACTS.slotLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-lg">
            {STUDENT_ARTIFACTS.items.map((item) => (
              <article
                key={item.title}
                className="lg:col-span-4 border border-dark-border bg-charcoal p-5 flex flex-col justify-between gap-5"
              >
                <div className="relative aspect-[16/10] border border-dark-border bg-primary-ink overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imgSrc}
                    alt="Student project demo frame"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <span className="absolute top-3 left-3 px-2 py-0.5 bg-primary-ink text-pure-white font-label text-label-sm">
                    {STUDENT_ARTIFACTS.slotLabel}
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="font-label text-label-sm uppercase text-forge-orange">
                    {item.builder}
                  </span>
                  <h3 className="font-headline text-title-lg text-pure-white">{item.title}</h3>
                  <span className="font-label text-label-sm text-muted-on-dark">{item.stack}</span>
                  <Link
                    href="/work"
                    className="pt-3 border-t border-dark-border font-label text-label-lg text-pure-white hover:text-forge-orange"
                  >
                    View Repo / Demo →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 4: MEET YOUR MENTORS STRIP (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hairline-border pb-4 mb-10">
            <div>
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-1">
                {STUDENT_MENTORS.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                {STUDENT_MENTORS.title}
              </h2>
            </div>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {STUDENT_MENTORS.slotNotice}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STUDENT_MENTORS.items.map((mentor) => (
              <div
                key={mentor.track}
                className="border border-hairline-border bg-pure-white p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-headline text-title-lg text-primary-ink">{mentor.name}</h3>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mt-1">
                    {mentor.track}
                  </span>
                </div>
                <div className="pt-3 border-t border-hairline-border flex flex-wrap items-center justify-between gap-4">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {mentor.status}
                  </span>
                  <Link
                    href="/about#leadership"
                    className="font-label text-label-sm text-primary-ink hover:underline decoration-forge-orange"
                  >
                    Mentor Profile →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 5: STUDENT PATHWAY STEPPER & FAQ (#FFFFFF Pure White)
           ===================================================================== */}
      <section className="w-full bg-pure-white text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-16 md:gap-20">
          {/* 4-Step Pathway */}
          <div>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-3">
              {STUDENT_PATHWAY_AND_FAQ.pathwayEyebrow}
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink mb-10">
              {STUDENT_PATHWAY_AND_FAQ.pathwayTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline-border bg-warm-paper">
              {STUDENT_PATHWAY_AND_FAQ.steps.map((step) => (
                <div
                  key={step.badge}
                  className="p-8 border-r border-b border-hairline-border flex flex-col gap-3"
                >
                  <StatusBadge
                    label={step.badge}
                    variant={step.badgeVariant}
                    className="self-start rounded-none px-2 py-0.5"
                  />
                  <h3 className="font-headline text-title-lg text-primary-ink">{step.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Student FAQ */}
          <div>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-3">
              {STUDENT_PATHWAY_AND_FAQ.faqEyebrow}
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink mb-8">
              {STUDENT_PATHWAY_AND_FAQ.faqTitle}
            </h2>
            <div className="border-t border-hairline-border">
              {STUDENT_PATHWAY_AND_FAQ.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="py-6 border-b border-hairline-border grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8"
                >
                  <h3 className="lg:col-span-4 font-headline text-title-lg text-primary-ink">
                    {faq.q}
                  </h3>
                  <p className="lg:col-span-8 font-body text-body-lg text-light-on-surface-variant">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 6: STUDENT CTA BAND (#151515)
           ===================================================================== */}
      <section className="w-full bg-primary-ink text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-6">
            <StatusBadge label={STUDENTS_CTA.badge} variant="featured" className="rounded-none mb-4" />
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg text-pure-white text-balance">
              {STUDENTS_CTA.title}
            </h2>
          </div>
          <div className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-4">
            <a
              href={STUDENTS_CTA.primaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-none bg-forge-orange text-on-forge-orange font-label text-label-lg hover:bg-pure-white hover:text-primary-ink transition-colors duration-state-change"
            >
              {STUDENTS_CTA.primaryCta.label}
            </a>
            <a
              href={STUDENTS_CTA.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-none border border-dark-border bg-charcoal text-pure-white font-label text-label-lg hover:border-forge-orange transition-colors duration-state-change"
            >
              {STUDENTS_CTA.secondaryCta.label}
            </a>
            <Link
              href={STUDENTS_CTA.tertiaryCta.href}
              className="px-6 py-4 rounded-none border border-dark-border bg-primary-ink text-pure-white font-label text-label-lg hover:border-forge-orange transition-colors duration-state-change"
            >
              {STUDENTS_CTA.tertiaryCta.label}
            </Link>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
