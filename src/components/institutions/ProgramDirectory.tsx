'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { INSTITUTIONS_PROGRAMS, type InstitutionProgram } from '@/data/institutions';

export function ProgramDirectory() {
  const [selectedId, setSelectedId] = useState<InstitutionProgram['id']>('hackathons');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const items = INSTITUTIONS_PROGRAMS.items;
  const activeProgram = items.find((p) => p.id === selectedId) ?? items[0];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % items.length;
      setSelectedId(items[next].id);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + items.length) % items.length;
      setSelectedId(items[prev].id);
      tabRefs.current[prev]?.focus();
    }
  }

  return (
    <div>
      {/* Filterable Tabs */}
      <div
        className="flex flex-wrap gap-2 mb-10"
        role="tablist"
        aria-label="Institutional Programs"
      >
        {items.map((program, idx) => {
          const isSelected = program.id === selectedId;
          return (
            <button
              key={program.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(program.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={
                isSelected
                  ? 'px-5 py-2.5 rounded-sm bg-steel-blue text-on-steel-blue font-label text-label-lg transition-colors duration-state-change'
                  : 'px-5 py-2.5 rounded-sm border border-hairline-border bg-pure-white text-primary-ink hover:border-steel-blue font-label text-label-lg transition-colors duration-state-change'
              }
            >
              {program.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Directory Specification Panel */}
      <div className="border border-hairline-border bg-pure-white rounded-sm p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <span id="prog-tag" className="font-label text-label-sm uppercase text-steel-blue">
            {activeProgram.tag}
          </span>
          <h3 id="prog-title" className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink">
            {activeProgram.title}
          </h3>
          <p id="prog-desc" className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
            {activeProgram.desc}
          </p>
        </div>
        <div
          id="prog-outcomes"
          className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-hairline-border pt-6 lg:pt-0 lg:pl-10 flex flex-col gap-3"
        >
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
            INCLUDED DELIVERABLES
          </span>
          {activeProgram.outcomes.map((outcome, idx) => (
            <div
              key={outcome}
              className={
                idx < activeProgram.outcomes.length - 1
                  ? 'border-b border-hairline-border pb-2 font-body text-body-md text-primary-ink'
                  : 'font-body text-body-md text-primary-ink'
              }
            >
              {outcome}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
