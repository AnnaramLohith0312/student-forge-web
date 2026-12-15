'use client';

import Link from 'next/link';
import { useRef, useState, type KeyboardEvent } from 'react';
import { ECOSYSTEM_PILLARS } from '@/data/home';

export function EcosystemSelector() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activePillar = ECOSYSTEM_PILLARS[selectedIdx] ?? ECOSYSTEM_PILLARS[0];
  const pillarNumber = selectedIdx + 1;

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % ECOSYSTEM_PILLARS.length;
      setSelectedIdx(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + ECOSYSTEM_PILLARS.length) % ECOSYSTEM_PILLARS.length;
      setSelectedIdx(prev);
      tabRefs.current[prev]?.focus();
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left 5-col Hub Panel (#151515, 1px #E87535 border) */}
      <div className="lg:col-span-5 border border-forge-orange bg-primary-ink p-6 md:p-8 flex flex-col justify-between gap-8">
        <div className="flex flex-col gap-4 border-b border-dark-border pb-6">
          <span className="font-label text-label-sm uppercase text-forge-orange">
            AT THE CENTER — THE STUDENT
          </span>
          <h3 className="font-headline text-headline-md text-pure-white">The Student</h3>
          <p className="font-body text-body-md text-muted-on-dark">
            All nine ecosystem pillars connect directly to support each student&apos;s transition
            from classroom learner to industry-ready leader.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <span id="eco-active-code" className="font-label text-label-sm uppercase text-forge-orange">
              PILLAR {activePillar.code} OF 09
            </span>
            <span className="font-label text-label-sm uppercase text-muted-on-dark">
              SELECTED PILLAR
            </span>
          </div>
          <h4 id="eco-active-title" className="font-headline text-title-lg text-pure-white">
            {activePillar.title}
          </h4>
          <p id="eco-active-desc" className="font-body text-body-md text-muted-on-dark">
            {activePillar.desc}
          </p>
          <div className="pt-2">
            <Link
              id="eco-active-link"
              href={`/ecosystem#pillar-${pillarNumber}`}
              className="inline-flex items-center gap-2 font-label text-label-lg text-pure-white border-b border-forge-orange pb-1 hover:text-forge-orange transition-colors duration-state-change"
            >
              Inspect Pillar {activePillar.code} on /ecosystem →
            </Link>
          </div>
        </div>
      </div>

      {/* Right 7-col 3x3 Interactive Pillar Grid */}
      <div
        className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
        role="tablist"
        aria-label="Student Forge 9 Ecosystem Pillars"
      >
        {ECOSYSTEM_PILLARS.map((pillar, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={pillar.code}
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
                  ? 'border border-forge-orange bg-primary-ink p-5 text-left flex flex-col justify-between gap-4 transition-colors duration-state-change'
                  : 'border border-dark-border bg-primary-ink p-5 text-left flex flex-col justify-between gap-4 hover:border-forge-orange transition-colors duration-state-change'
              }
            >
              <span
                className={
                  isSelected
                    ? 'font-label text-label-sm text-forge-orange'
                    : 'font-label text-label-sm text-muted-on-dark'
                }
              >
                {pillar.code}
              </span>
              <span className="font-headline text-title-lg text-pure-white">{pillar.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
