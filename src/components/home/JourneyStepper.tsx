'use client';

import Link from 'next/link';
import { useRef, useState, type KeyboardEvent } from 'react';
import { JOURNEY_STAGES } from '@/data/home';

export function JourneyStepper() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeStage = JOURNEY_STAGES[selectedIdx] ?? JOURNEY_STAGES[0];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % JOURNEY_STAGES.length;
      setSelectedIdx(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + JOURNEY_STAGES.length) % JOURNEY_STAGES.length;
      setSelectedIdx(prev);
      tabRefs.current[prev]?.focus();
    }
  }

  return (
    <div className="flex flex-col gap-10">
      <div
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3"
        role="tablist"
        aria-label="7-Stage Student Journey"
      >
        {JOURNEY_STAGES.map((stage, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={stage.code}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedIdx(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={
                isSelected
                  ? 'p-5 rounded-sm border border-primary-ink bg-primary-ink text-pure-white text-left flex flex-col gap-2 transition-colors duration-state-change'
                  : 'p-5 rounded-sm border border-hairline-border bg-warm-paper text-primary-ink hover:border-primary-ink text-left flex flex-col gap-2 transition-colors duration-state-change'
              }
            >
              <span
                className={
                  isSelected
                    ? 'font-label text-label-sm text-forge-orange'
                    : 'font-label text-label-sm text-light-on-surface-variant'
                }
              >
                {stage.code}
              </span>
              <span className="font-label text-label-lg">{stage.name}</span>
            </button>
          );
        })}
      </div>

      <div className="border border-hairline-border bg-warm-paper p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
        <div className="flex flex-col gap-2">
          <span
            id="stage-detail-eyebrow"
            className="font-label text-label-sm uppercase text-light-on-surface-variant"
          >
            {`STAGE ${activeStage.code} // ${activeStage.name}`}
          </span>
          <p id="stage-detail-desc" className="font-body text-body-lg text-primary-ink max-w-3xl">
            {activeStage.desc}
          </p>
        </div>
        <Link
          href="#initiatives"
          className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-none bg-primary-ink text-pure-white font-label text-label-lg hover:bg-forge-orange hover:text-on-forge-orange transition-colors duration-state-change"
        >
          <span>See Programs →</span>
        </Link>
      </div>
    </div>
  );
}
