'use client';

import Link from 'next/link';
import { useState, type KeyboardEvent } from 'react';
import { HERO_PROOF_CARDS, HOME_HERO } from '@/data/home';

export function HeroProofWorkbench() {
  // Default active print is ARCHIVE_01 // HACKATHON (index 2) matching Source A
  const [activeId, setActiveId] = useState<string>('archive-01');
  const activeCard =
    HERO_PROOF_CARDS.find((card) => card.id === activeId) ?? HERO_PROOF_CARDS[2];

  const topRowCards = HERO_PROOF_CARDS.slice(0, 2);
  const bottomFeaturedCard = HERO_PROOF_CARDS[2];

  function handleKeyDown(e: KeyboardEvent<HTMLElement>, id: string) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveId(id);
    }
  }

  return (
    <div className="lg:col-span-7 flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
        {topRowCards.map((card) => {
          const isActive = activeId === card.id;
          return (
            <article
              key={card.id}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              onClick={() => setActiveId(card.id)}
              onKeyDown={(e) => handleKeyDown(e, card.id)}
              className={`${card.colSpanClass} cursor-pointer border border-primary-ink bg-pure-white p-3 transition-colors duration-state-change focus:outline-none focus:ring-2 focus:ring-forge-orange`}
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-hairline-border mb-2">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {card.tag}
                </span>
                {isActive ? (
                  <span className="px-2 py-0.5 bg-forge-orange text-on-forge-orange font-label text-label-sm uppercase">
                    ACTIVE
                  </span>
                ) : null}
              </div>
              <div className="relative aspect-[16/10] border border-hairline-border overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.imgSrc}
                  alt={card.imgAlt}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-primary-ink text-pure-white font-label text-label-sm">
                  {card.slotLabel}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        <article
          role="button"
          tabIndex={0}
          aria-pressed={activeId === bottomFeaturedCard.id}
          onClick={() => setActiveId(bottomFeaturedCard.id)}
          onKeyDown={(e) => handleKeyDown(e, bottomFeaturedCard.id)}
          className="md:col-span-7 cursor-pointer border border-primary-ink bg-pure-white p-4 transition-colors duration-state-change focus:outline-none focus:ring-2 focus:ring-forge-orange"
        >
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-primary-ink mb-3">
            <span className="font-label text-label-sm uppercase text-primary-ink">
              {bottomFeaturedCard.tag}
            </span>
            {activeId === bottomFeaturedCard.id ? (
              <span className="px-2 py-0.5 bg-forge-orange text-on-forge-orange font-label text-label-sm uppercase">
                ACTIVE
              </span>
            ) : null}
          </div>
          <div className="relative aspect-[16/10] border border-hairline-border overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={bottomFeaturedCard.imgSrc}
              alt={bottomFeaturedCard.imgAlt}
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-primary-ink text-pure-white font-label text-label-sm">
              {bottomFeaturedCard.slotLabel}
            </span>
          </div>
        </article>

        {/* Attached Dark #151515 Editorial Note Card */}
        <div className="md:col-span-5 border border-primary-ink bg-primary-ink text-warm-paper p-6 flex flex-col justify-between">
          <div>
            <span
              id="note-tag"
              className="block font-label text-label-sm uppercase text-forge-orange mb-2"
            >
              {activeCard.tag}
            </span>
            <h2 id="note-title" className="font-headline text-title-lg text-pure-white mb-3">
              {activeCard.title}
            </h2>
            <p id="note-body" className="font-body text-body-md text-muted-on-dark text-pretty">
              {activeCard.note}
            </p>
          </div>
          <div className="pt-6 border-t border-dark-border mt-4">
            <Link
              href={HOME_HERO.noteCta.href}
              className="font-label text-label-lg text-pure-white border-b border-forge-orange pb-1 hover:text-forge-orange transition-colors duration-state-change"
            >
              {HOME_HERO.noteCta.label}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
