'use client';

import { useState } from 'react';
import { CAPABILITY_INDEX } from '@/data/business';

function PlusIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 text-primary-ink" aria-hidden="true">
      <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 text-primary-ink" aria-hidden="true">
      <path d="M4 10H16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  );
}

export function CapabilityAccordion() {
  const [openCodes, setOpenCodes] = useState<string[]>(['01']);

  function toggleRow(code: string) {
    setOpenCodes((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code],
    );
  }

  return (
    <div className="border-t border-hairline-border" id="capability-accordion">
      {CAPABILITY_INDEX.items.map((item) => {
        const isOpen = openCodes.includes(item.code);
        return (
          <div key={item.code} className="border-b border-hairline-border">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`cap-panel-${item.code}`}
              onClick={() => toggleRow(item.code)}
              className="w-full py-6 md:py-8 grid grid-cols-12 gap-3 md:gap-4 items-center text-left group"
            >
              <span className="col-span-2 md:col-span-1 font-label text-label-lg tabular-nums text-primary-ink">
                {item.code}
              </span>
              <span className="col-span-8 md:col-span-6 font-headline text-title-lg md:text-headline-md text-primary-ink group-hover:underline decoration-forge-orange underline-offset-4">
                {item.title}
              </span>
              <span className="hidden md:block md:col-span-4 font-body text-body-md text-light-on-surface-variant">
                {item.subtitle}
              </span>
              <span className="col-span-2 md:col-span-1 flex justify-end">
                {isOpen ? <MinusIcon /> : <PlusIcon />}
              </span>
            </button>

            <div
              id={`cap-panel-${item.code}`}
              className={isOpen ? 'grid grid-cols-12 pb-8' : 'hidden'}
            >
              <div className="hidden md:block md:col-span-1" />
              <div className="col-span-12 md:col-span-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pt-2 border-t border-hairline-border">
                <div className="lg:col-span-7 pt-4 flex flex-col gap-4">
                  <p className="font-body text-body-lg text-primary-ink text-pretty">
                    {item.description}
                  </p>
                  {item.nestedLeague ? (
                    <div className="border border-hairline-border bg-pure-white p-4 flex flex-col gap-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-headline text-title-lg text-primary-ink">
                          {item.nestedLeague.title}
                        </span>
                        <span className="px-2 py-0.5 border border-primary-ink font-label text-label-sm uppercase text-primary-ink">
                          {item.nestedLeague.badge}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {item.nestedLeague.description}
                      </p>
                    </div>
                  ) : null}
                </div>
                <div className="lg:col-span-5 pt-4 flex flex-col gap-2">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    DELIVERABLES
                  </span>
                  <span className="font-body text-body-md text-primary-ink">
                    {item.deliverables}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
