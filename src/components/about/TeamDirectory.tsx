'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { ABOUT_LEADERSHIP } from '@/data/about';

type TeamGroupFilter = (typeof ABOUT_LEADERSHIP.tabs)[number]['key'];

export function TeamDirectory() {
  const [selectedGroup, setSelectedGroup] = useState<TeamGroupFilter>('all');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    const tabs = ABOUT_LEADERSHIP.tabs;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % tabs.length;
      setSelectedGroup(tabs[next].key);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + tabs.length) % tabs.length;
      setSelectedGroup(tabs[prev].key);
      tabRefs.current[prev]?.focus();
    }
  }

  return (
    <div className="flex flex-col gap-12">
      {/* Interactive Team Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline-border pt-8">
        <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
          TEAM &amp; ECOSYSTEM GROUPS
        </span>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Team Categories">
          {ABOUT_LEADERSHIP.tabs.map((tab, idx) => {
            const isSelected = selectedGroup === tab.key;
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedGroup(tab.key)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={
                  isSelected
                    ? 'px-4 py-2 rounded-none bg-primary-ink text-pure-white font-label text-label-sm uppercase transition-colors duration-state-change'
                    : 'px-4 py-2 rounded-none border border-hairline-border bg-warm-paper text-primary-ink font-label text-label-sm uppercase hover:border-primary-ink transition-colors duration-state-change'
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-Column Swiss Hairline Grid */}
      <div
        id="team-grid"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline-border bg-pure-white"
      >
        {ABOUT_LEADERSHIP.groups.map((card) => {
          const isMatched = selectedGroup === 'all' || selectedGroup === card.group;
          return (
            <article
              key={card.group}
              className={`p-6 border-r border-b border-hairline-border flex flex-col justify-between gap-5 transition-opacity duration-state-change ${
                isMatched ? '' : 'opacity-40'
              }`}
            >
              <div className="flex flex-col gap-4">
                <div className="relative aspect-[4/5] border border-hairline-border bg-warm-paper overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.imgSrc}
                    alt={card.imgAlt}
                    className="w-full h-full object-cover opacity-80"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-primary-ink text-pure-white font-label text-label-sm">
                    [REAL TEAM PHOTO — NO AI PORTRAITS]
                  </span>
                </div>
                <div>
                  <h3 className="font-headline text-title-lg text-primary-ink">{card.title}</h3>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mt-1">
                    {card.subtitle}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
