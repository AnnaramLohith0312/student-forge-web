'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { BUILD_FAQ, BUILD_WORKFLOW } from '@/data/build';

function PlusIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 text-primary-ink shrink-0" aria-hidden="true">
      <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 text-primary-ink shrink-0" aria-hidden="true">
      <path d="M4 10H16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  );
}

export function BuildWorkflowRail() {
  const [selectedCode, setSelectedCode] = useState<string>('01');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const steps = BUILD_WORKFLOW.steps;
  const activeStep = steps.find((s) => s.code === selectedCode) ?? steps[0];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % steps.length;
      setSelectedCode(steps[next].code);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + steps.length) % steps.length;
      setSelectedCode(steps[prev].code);
      tabRefs.current[prev]?.focus();
    }
  }

  return (
    <>
      {/* 8-Step Interactive Architectural Rail */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 border-t border-l border-hairline-border bg-pure-white mb-6"
        role="tablist"
        aria-label="8-Step Product Workflow"
      >
        {steps.map((step, idx) => {
          const isSelected = selectedCode === step.code;
          return (
            <button
              key={step.code}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCode(step.code)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={
                isSelected
                  ? 'p-5 border-r border-b border-hairline-border bg-primary-ink text-pure-white text-left flex flex-col gap-2 transition-colors duration-state-change'
                  : 'p-5 border-r border-b border-hairline-border bg-pure-white text-primary-ink text-left flex flex-col gap-2 hover:bg-warm-paper transition-colors duration-state-change'
              }
            >
              <span
                className={
                  isSelected
                    ? 'font-label text-label-sm tabular-nums text-forge-orange'
                    : 'font-label text-label-sm tabular-nums text-light-on-surface-variant'
                }
              >
                {step.code}
              </span>
              <span className="font-label text-label-sm uppercase">{step.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active Step Detail Panel */}
      <div className="border border-hairline-border bg-pure-white p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-hairline-border pb-6 lg:pb-0 lg:pr-8">
          <span
            id="wf-badge"
            className="inline-block px-2.5 py-1 rounded-none bg-forge-orange text-on-forge-orange font-label text-label-sm uppercase mb-3"
          >
            {activeStep.badge}
          </span>
          <h3 id="wf-title" className="font-headline text-headline-md text-primary-ink">
            {activeStep.title}
          </h3>
        </div>
        <div className="lg:col-span-4">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-2">
            WHAT YOU RECEIVE
          </span>
          <p id="wf-receive" className="font-body text-body-lg text-primary-ink text-pretty">
            {activeStep.receive}
          </p>
        </div>
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-hairline-border pt-6 lg:pt-0 lg:pl-8">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-2">
            YOUR INVOLVEMENT
          </span>
          <p
            id="wf-involvement"
            className="font-body text-body-lg text-light-on-surface-variant text-pretty"
          >
            {activeStep.involvement}
          </p>
        </div>
      </div>
    </>
  );
}

export function BuildFaqAccordion() {
  const [openIds, setOpenIds] = useState<string[]>(['1']);

  function toggleItem(id: string) {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  return (
    <div className="border-t border-hairline-border" id="faq-accordion">
      {BUILD_FAQ.items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className="border-b border-hairline-border">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              onClick={() => toggleItem(item.id)}
              className="w-full py-6 md:py-7 flex items-center justify-between gap-4 text-left"
            >
              <span className="font-headline text-title-lg text-primary-ink">{item.question}</span>
              {isOpen ? <MinusIcon /> : <PlusIcon />}
            </button>
            <div
              id={`faq-panel-${item.id}`}
              className={isOpen ? 'pb-7 max-w-3xl' : 'hidden'}
            >
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
