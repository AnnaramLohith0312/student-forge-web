'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { WORK_ENTRIES, WORK_HERO, type WorkCategory, type WorkEntry } from '@/data/work';

function WorkFrameCard({ entry }: { entry: WorkEntry }) {
  return (
    <div className="lg:col-span-7 border border-hairline-border bg-pure-white p-4 rounded-none">
      <div className="flex items-center justify-between gap-2 border-b border-hairline-border pb-2 mb-3">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          {entry.slotLabel}
        </span>
        <span
          className={`font-label text-label-sm ${
            entry.frameTag.includes('EXTERNAL')
              ? 'text-primary-ink'
              : 'text-light-on-surface-variant'
          }`}
        >
          {entry.frameTag}
        </span>
      </div>
      <div className="relative aspect-[16/9] border border-hairline-border bg-warm-paper overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={entry.imgSrc} alt={entry.imgAlt} className="w-full h-full object-cover" />
        <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-primary-ink text-pure-white font-label text-label-sm">
          [REAL PRODUCT SCREENSHOT]
        </span>
      </div>
    </div>
  );
}

function WorkSpecCard({ entry }: { entry: WorkEntry }) {
  return (
    <div className="lg:col-span-5 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <StatusBadge label={entry.badge} variant={entry.badgeVariant} />
        {entry.externalUrl ? (
          <a
            href={entry.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-sm text-primary-ink underline decoration-forge-orange underline-offset-4"
          >
            {entry.externalDomainLabel}
          </a>
        ) : (
          <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
            {entry.caseLabel}
          </span>
        )}
      </div>

      <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink break-words">
        {entry.title}
      </h2>

      <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
        {entry.summary}
      </p>

      <div className="flex flex-wrap gap-2">
        {entry.stack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 border border-hairline-border bg-pure-white rounded-none font-label text-label-sm text-primary-ink"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="border-t border-hairline-border pt-4 font-body text-body-md text-primary-ink">
        <strong>Deliverables:</strong> {entry.deliverables}
      </div>

      <div className="pt-2 flex flex-wrap items-center gap-4">
        <Link
          href="/work/case-study"
          className="inline-flex items-center gap-3 px-6 py-3.5 rounded-sm bg-primary-ink text-pure-white font-label text-label-lg hover:bg-forge-orange hover:text-on-forge-orange transition-colors duration-state-change"
        >
          Read Case Study →
        </Link>
        {entry.externalUrl ? (
          <a
            href={entry.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-lg text-primary-ink border-b border-primary-ink pb-1 hover:border-forge-orange"
          >
            Live Portal ↗
          </a>
        ) : null}
      </div>
    </div>
  );
}

export function WorkPortfolioGrid() {
  const [selectedFilter, setSelectedFilter] = useState<WorkCategory>('all');

  const visibleEntries =
    selectedFilter === 'all'
      ? WORK_ENTRIES
      : WORK_ENTRIES.filter((entry) => entry.category === selectedFilter);

  return (
    <>
      {/* =====================================================================
           SECTION 1: EDITORIAL WORK HERO (Primary Ink #151515)
           ===================================================================== */}
      <section className="w-full bg-primary-ink text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <span className="font-label text-label-sm uppercase text-forge-orange">
                {WORK_HERO.eyebrow}
              </span>
              <h1 className="font-display text-display-xl-mobile md:text-headline-lg xl:text-display-xl tracking-tighter text-pure-white text-balance">
                {WORK_HERO.headlinePrefix}{' '}
                <em className="font-editorial italic font-normal text-editorial-serif-mobile md:text-[52px] md:leading-[56px] xl:text-editorial-serif text-forge-orange">
                  {WORK_HERO.headlineEmphasis}
                </em>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-lg text-muted-on-dark text-pretty">
                {WORK_HERO.description}
              </p>
            </div>
          </div>

          {/* Interactive Filter Bar */}
          <div
            className="flex flex-wrap items-center gap-3 border-t border-dark-border pt-8"
            role="group"
            aria-label="Filter Work Entries"
          >
            {WORK_HERO.filters.map((filter) => {
              const isSelected = selectedFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedFilter(filter.key)}
                  className={
                    isSelected
                      ? 'px-5 py-2.5 rounded-sm bg-forge-orange text-on-forge-orange font-label text-label-sm uppercase transition-colors duration-state-change'
                      : 'px-5 py-2.5 rounded-sm border border-dark-border bg-charcoal text-pure-white font-label text-label-sm uppercase transition-colors duration-state-change hover:border-forge-orange'
                  }
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: FEATURED CASE STUDY LEDGER (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-20 flex flex-col gap-16" >
          <div id="work-ledger" className="flex flex-col gap-16">
            {visibleEntries.map((entry, idx) => {
              const showDivider = idx < visibleEntries.length - 1;
              return (
                <article
                  key={entry.id}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    showDivider ? 'border-b border-hairline-border pb-16' : ''
                  }`}
                >
                  {entry.layout === 'image-left' ? (
                    <>
                      <WorkFrameCard entry={entry} />
                      <WorkSpecCard entry={entry} />
                    </>
                  ) : (
                    <>
                      <WorkSpecCard entry={entry} />
                      <WorkFrameCard entry={entry} />
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
