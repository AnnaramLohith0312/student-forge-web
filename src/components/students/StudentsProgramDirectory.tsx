'use client';

import { useState } from 'react';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { STUDENTS_PROGRAMS, type StudentProgramCategory } from '@/data/students';

export function StudentsProgramDirectory() {
  const [selectedCategory, setSelectedCategory] = useState<StudentProgramCategory>('all');

  const visibleRows =
    selectedCategory === 'all'
      ? STUDENTS_PROGRAMS.rows
      : STUDENTS_PROGRAMS.rows.filter((row) => row.category === selectedCategory);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-end">
        <div className="lg:col-span-6">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-3">
            {STUDENTS_PROGRAMS.eyebrow}
          </span>
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
            {STUDENTS_PROGRAMS.title}
          </h2>
        </div>
        <div
          className="lg:col-span-6 flex flex-wrap lg:justify-end gap-2"
          role="group"
          aria-label="Filter Programs"
        >
          {STUDENTS_PROGRAMS.filters.map((filter) => {
            const isSelected = selectedCategory === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(filter.key)}
                className={
                  isSelected
                    ? 'px-4 py-2 rounded-none bg-steel-blue text-on-steel-blue font-label text-label-sm uppercase transition-colors duration-state-change'
                    : 'px-4 py-2 rounded-none border border-hairline-border bg-warm-paper text-primary-ink hover:border-steel-blue font-label text-label-sm uppercase transition-colors duration-state-change'
                }
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-hairline-border" id="stu-programs-list">
        {visibleRows.map((row) => (
          <div
            key={row.category}
            className="py-8 border-b border-hairline-border grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
          >
            <div className="lg:col-span-4">
              <h3 className="font-headline text-headline-md text-primary-ink mb-2">{row.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {row.description}
              </p>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="p-4 border border-hairline-border bg-warm-paper">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-1">
                  ACCESS MODEL
                </span>
                <span className="font-label text-label-sm text-primary-ink">{row.accessModel}</span>
              </div>
              <div className="p-4 border border-hairline-border bg-warm-paper">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-1">
                  DURATION
                </span>
                <span className="font-label text-label-sm text-primary-ink">{row.duration}</span>
              </div>
              <div className="p-4 border border-hairline-border bg-warm-paper">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-1">
                  PREREQUISITES
                </span>
                <span className="font-label text-label-sm text-primary-ink">
                  {row.prerequisites}
                </span>
              </div>
              <div className="p-4 border border-hairline-border bg-warm-paper">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-1">
                  OUTCOME
                </span>
                <span className="font-label text-label-sm text-primary-ink">{row.outcome}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Initiative + Community Track Callout */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {STUDENTS_PROGRAMS.callouts.map((callout) => (
          <div
            key={callout.title}
            className="lg:col-span-6 border border-hairline-border bg-warm-paper p-8 flex flex-col justify-between gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <StatusBadge label={callout.badge} variant={callout.badgeVariant} className="rounded-none" />
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {callout.eyebrow}
              </span>
            </div>
            <h3 className="font-headline text-headline-md text-primary-ink">{callout.title}</h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {callout.description}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
