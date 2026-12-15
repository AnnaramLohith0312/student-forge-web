import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { WorkPortfolioGrid } from '@/components/work/WorkPortfolioGrid';
import { WORK_CTA } from '@/data/work';

export const metadata: Metadata = {
  title: 'Student Forge — Portfolio Index (/work)',
  description:
    'Selected work and case studies across commercial products, startup MVPs, internal platforms, and student cohort builds.',
};

export default function WorkPage() {
  return (
    <>
      <WorkPortfolioGrid />

      {/* =====================================================================
           SECTION 3: BOTTOM CTA BAND (Charcoal #202020)
           ===================================================================== */}
      <section className="w-full bg-charcoal text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-8">
            <StatusBadge label={WORK_CTA.badge} variant="featured" className="rounded-sm mb-4" />
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg text-pure-white text-balance">
              {WORK_CTA.title}
            </h2>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href={WORK_CTA.ctaHref}
              className="inline-flex items-center gap-3 px-7 py-4 rounded-sm bg-forge-orange text-on-forge-orange font-label text-label-lg hover:bg-pure-white hover:text-primary-ink transition-colors duration-state-change"
            >
              {WORK_CTA.ctaLabel}
            </Link>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
