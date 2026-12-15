'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { STARTUP_JOURNEY, type StartupStage } from '@/data/startup';

export function StartupStageStepper() {
  const [activeId, setActiveId] = useState<StartupStage['id']>('ideate');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const stages = STARTUP_JOURNEY.stages;
  const activeStage = stages.find((s) => s.id === activeId) ?? stages[0];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % stages.length;
      setActiveId(stages[next].id);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + stages.length) % stages.length;
      setActiveId(stages[prev].id);
      tabRefs.current[prev]?.focus();
    }
  }

  return (
    <div>
      {/* Horizontal Interactive Stepper */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg mb-10"
        role="tablist"
        aria-label="Startup Journey Stages"
      >
        {stages.map((stage, idx) => {
          const isSelected = stage.id === activeId;
          return (
            <button
              key={stage.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(stage.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={
                isSelected
                  ? 'text-left p-6 rounded-sm border border-forge-orange bg-primary-ink transition-colors duration-state-change'
                  : 'text-left p-6 rounded-sm border border-dark-border bg-primary-ink hover:border-forge-orange transition-colors duration-state-change'
              }
            >
              <span
                className={
                  isSelected
                    ? 'block font-label text-label-sm uppercase text-forge-orange mb-2'
                    : 'block font-label text-label-sm uppercase text-muted-on-dark mb-2'
                }
              >
                {stage.tabLabel}
              </span>
              <span className="block font-headline text-headline-md text-pure-white">
                {stage.stageName}
              </span>
              <span className="block font-body text-body-md text-muted-on-dark mt-1">
                {stage.stageSubtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Deliverable Detail Panel */}
      <div className="border border-dark-border bg-primary-ink rounded-sm p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5 lg:border-r border-dark-border lg:pr-10 pb-6 lg:pb-0 border-b lg:border-b-0">
          <span
            id="stage-tag"
            className="inline-block px-3 py-1 rounded-none bg-violet text-on-violet font-label text-label-sm uppercase mb-4"
          >
            {activeStage.tag}
          </span>
          <h3 id="stage-title" className="font-display text-headline-lg-mobile md:text-headline-lg text-pure-white mb-3">
            {activeStage.title}
          </h3>
          <p id="stage-desc" className="font-body text-body-lg text-muted-on-dark text-pretty">
            {activeStage.desc}
          </p>
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg" id="stage-deliverables">
          {activeStage.deliverables.map((deliverable, i) => (
            <div key={deliverable} className="border border-dark-border bg-charcoal rounded-sm p-5">
              <span className="block font-label text-label-sm text-forge-orange mb-2">
                0{i + 1}
              </span>
              <span className="font-headline text-title-lg text-pure-white">{deliverable}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
