'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { SectionContainer } from '@/components/ui/SectionContainer';
import {
  EVENTS_GALLERY,
  EVENTS_TRACKS,
  type GalleryCategory,
  type GalleryItem,
  type TrackKey,
} from '@/data/events';

export function EventsExplorer() {
  const [selectedTrack, setSelectedTrack] = useState<TrackKey>('summits');
  const [selectedFilter, setSelectedFilter] = useState<GalleryCategory>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const trackTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const tracks = EVENTS_TRACKS.items;
  const activeTrack = tracks.find((t) => t.key === selectedTrack) ?? tracks[0];

  const visibleGallery =
    selectedFilter === 'all'
      ? EVENTS_GALLERY.items
      : EVENTS_GALLERY.items.filter((item) => item.category === selectedFilter);

  useEffect(() => {
    if (!lightboxItem) return;
    closeBtnRef.current?.focus();

    function handleKeyDown(e: globalThis.KeyboardEvent) {
      if (e.key === 'Escape') {
        setLightboxItem(null);
        lastTriggerRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem]);

  function handleTrackKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % tracks.length;
      setSelectedTrack(tracks[next].key);
      trackTabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + tracks.length) % tracks.length;
      setSelectedTrack(tracks[prev].key);
      trackTabRefs.current[prev]?.focus();
    }
  }

  function closeLightbox() {
    setLightboxItem(null);
    lastTriggerRef.current?.focus();
  }

  return (
    <>
      {/* =====================================================================
           SECTION 3: INTERACTIVE PROGRAMME TRACKS SWITCHER (#151515)
           ===================================================================== */}
      <section className="w-full bg-primary-ink text-pure-white border-b border-dark-border">
        <SectionContainer className="py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-end">
            <div className="lg:col-span-7">
              <span className="font-label text-label-sm uppercase text-forge-orange block mb-3">
                {EVENTS_TRACKS.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-pure-white">
                {EVENTS_TRACKS.title}
              </h2>
            </div>
            <div
              className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3"
              role="tablist"
              aria-label="Programme Tracks"
            >
              {tracks.map((track, idx) => {
                const isSelected = selectedTrack === track.key;
                return (
                  <button
                    key={track.key}
                    ref={(el) => {
                      trackTabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedTrack(track.key)}
                    onKeyDown={(e) => handleTrackKeyDown(e, idx)}
                    className={
                      isSelected
                        ? 'px-5 py-3 rounded-sm bg-forge-orange text-on-forge-orange font-label text-label-lg transition-colors duration-state-change'
                        : 'px-5 py-3 rounded-sm border border-dark-border bg-charcoal text-pure-white font-label text-label-lg transition-colors duration-state-change hover:border-forge-orange'
                    }
                  >
                    {track.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Track Panel */}
          <div className="border border-dark-border bg-charcoal rounded-sm p-6 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
                <span className="inline-block self-start px-2.5 py-1 rounded-none bg-forge-orange text-on-forge-orange font-label text-label-sm uppercase">
                  {activeTrack.badge}
                </span>
                <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
                  {activeTrack.title}
                </h3>
                <p className="font-body text-body-lg text-muted-on-dark max-w-2xl text-pretty">
                  {activeTrack.description}
                </p>
              </div>
              <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-dark-border pt-6 lg:pt-0 lg:pl-10 flex flex-col gap-5">
                <span className="font-label text-label-sm uppercase text-muted-on-dark">
                  SAMPLE FORMAT DETAILS
                </span>
                {activeTrack.details.map((detail) => (
                  <div
                    key={detail.label}
                    className="border-t border-dark-border pt-4 flex flex-wrap justify-between gap-2"
                  >
                    <span className="font-body text-body-md text-muted-on-dark">{detail.label}</span>
                    <span className="font-label text-label-lg text-pure-white">{detail.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 4: PAST EVENT DOCUMENTARY GALLERY (#202020)
           ===================================================================== */}
      <section
        id="gallery"
        className="scroll-mt-[96px] w-full bg-charcoal text-pure-white border-b border-dark-border"
      >
        <SectionContainer className="py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-end">
            <div className="lg:col-span-6">
              <span className="font-label text-label-sm uppercase text-forge-orange block mb-3">
                {EVENTS_GALLERY.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-pure-white">
                {EVENTS_GALLERY.title}
              </h2>
            </div>
            <div
              className="lg:col-span-6 flex flex-wrap lg:justify-end gap-3"
              role="group"
              aria-label="Gallery Filters"
            >
              {EVENTS_GALLERY.filters.map((filter) => {
                const isSelected = selectedFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedFilter(filter.key)}
                    className={
                      isSelected
                        ? 'px-4 py-2 rounded-sm bg-forge-orange text-on-forge-orange font-label text-label-sm uppercase transition-colors duration-state-change'
                        : 'px-4 py-2 rounded-sm border border-dark-border bg-primary-ink text-pure-white font-label text-label-sm uppercase transition-colors duration-state-change hover:border-forge-orange'
                    }
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Photo Grid with Lightbox Trigger */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg" id="gallery-grid">
            {visibleGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setLightboxItem(item);
                }}
                className={`${item.spanClass} group relative overflow-hidden rounded-sm border border-dark-border bg-primary-ink text-left`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`w-full ${item.heightClass} object-cover transition-transform duration-300 group-hover:scale-105`}
                />
                <div className="p-4 border-t border-dark-border flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm uppercase text-pure-white">
                    [VERIFIED EVENT PHOTO &amp; CAPTION]
                  </span>
                  <span className="font-label text-label-sm uppercase text-forge-orange shrink-0">
                    {item.categoryLabel}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* Lightbox Modal Preview */}
      {lightboxItem ? (
        <div
          id="event-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Event Photo Preview"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-ink/90 p-4 md:p-12"
        >
          <div className="max-w-5xl w-full border border-dark-border bg-charcoal rounded-sm p-4 md:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 border-b border-dark-border pb-3">
              <span id="lightbox-caption" className="font-label text-label-sm uppercase text-pure-white">
                {lightboxItem.caption}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                id="lightbox-close"
                onClick={closeLightbox}
                className="px-3 py-1 rounded-sm bg-primary-ink border border-dark-border text-pure-white font-label text-label-sm hover:border-forge-orange shrink-0"
              >
                Close ✕
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              id="lightbox-img"
              src={lightboxItem.src}
              alt="Enlarged event documentary photo"
              className="w-full max-h-[680px] object-cover rounded-none"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
