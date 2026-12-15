'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  HEADER_CTA,
  MOBILE_SECONDARY_TRACKS,
  PRIMARY_NAV_ITEMS,
  STUDENT_FORGE_CONFIG,
} from '@/config/studentForge';

export function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        toggleBtnRef.current?.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-dark-border bg-primary-ink">
      <div className="max-w-[1920px] mx-auto px-5 md:px-10 xl:px-page-margin h-[76px] flex items-center justify-between gap-4 2xl:gap-6">
        <Link href="/" className="flex flex-col shrink-0">
          <span className="font-display text-title-lg uppercase tracking-tight text-pure-white leading-tight whitespace-nowrap">
            {STUDENT_FORGE_CONFIG.identity.brandName}
          </span>
          <span className="font-label text-label-sm text-muted-on-dark leading-tight whitespace-nowrap">
            Technologies Pvt. Ltd.
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center justify-center gap-3.5 2xl:gap-5 min-w-0"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = item.matchPath !== undefined && pathname === item.matchPath;
            const linkClass = isActive
              ? 'font-label text-label-lg text-pure-white border-b-2 border-forge-orange pb-1 whitespace-nowrap'
              : 'font-label text-label-lg text-muted-on-dark hover:text-pure-white transition-colors duration-state-change pb-1 whitespace-nowrap';

            if (item.external) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <Link key={item.label} href={item.href} className={linkClass}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden xl:flex items-center justify-end shrink-0">
          <Link
            href={HEADER_CTA.href}
            className="inline-flex items-center justify-center px-4 2xl:px-5 py-2.5 rounded-none bg-forge-orange text-on-forge-orange font-label text-label-lg transition-colors duration-state-change hover:bg-pure-white hover:text-primary-ink whitespace-nowrap"
          >
            {HEADER_CTA.label}
          </Link>
        </div>

        <button
          ref={toggleBtnRef}
          id="sf-drawer-toggle"
          type="button"
          aria-expanded={drawerOpen}
          aria-controls="sf-mobile-drawer"
          aria-label="Toggle navigation menu"
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="xl:hidden px-3.5 py-2 border border-dark-border text-pure-white font-label text-label-sm uppercase hover:border-forge-orange transition-colors duration-state-change"
        >
          {drawerOpen ? 'CLOSE ✕' : 'MENU ≡'}
        </button>
      </div>

      {/* Accessible 390px Mobile Navigation Drawer (Zero Store Links) */}
      <div
        id="sf-mobile-drawer"
        className={`${
          drawerOpen ? 'block' : 'hidden'
        } xl:hidden fixed top-[76px] right-0 w-full max-w-[390px] max-h-[calc(100vh-76px)] overflow-y-auto bg-primary-ink border-l border-b border-dark-border p-6 z-50`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col border-t border-dark-border">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = item.matchPath !== undefined && pathname === item.matchPath;
            const displayLabel = item.mobileLabel ?? item.label;

            if (item.external) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDrawerOpen(false)}
                  className="py-2.5 border-b border-dark-border font-label text-label-lg text-muted-on-dark hover:text-pure-white flex justify-between"
                >
                  <span>{displayLabel}</span>
                  <span>↗</span>
                </a>
              );
            }

            if (isActive) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="py-2.5 border-b border-dark-border font-label text-label-lg text-pure-white flex justify-between"
                >
                  <span>{displayLabel}</span>
                  <span className="text-forge-orange">ACTIVE</span>
                </Link>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="py-2.5 border-b border-dark-border font-label text-label-lg text-muted-on-dark hover:text-pure-white"
              >
                {displayLabel}
              </Link>
            );
          })}
        </nav>

        <div className="pt-4 flex flex-col gap-3">
          <span className="font-label text-label-sm uppercase text-muted-on-dark">
            STUDIO &amp; AUDIENCE TRACKS
          </span>
          <div className="grid grid-cols-2 gap-2">
            {MOBILE_SECONDARY_TRACKS.map((track) =>
              track.external ? (
                <a
                  key={track.label}
                  href={track.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDrawerOpen(false)}
                  className="font-label text-label-sm text-pure-white hover:text-forge-orange"
                >
                  {track.label}
                </a>
              ) : (
                <Link
                  key={track.label}
                  href={track.href}
                  onClick={() => setDrawerOpen(false)}
                  className="font-label text-label-sm text-muted-on-dark hover:text-pure-white"
                >
                  {track.label}
                </Link>
              ),
            )}
          </div>
          <Link
            href={HEADER_CTA.href}
            onClick={() => setDrawerOpen(false)}
            className="mt-2 w-full inline-flex items-center justify-center px-5 py-3 bg-forge-orange text-on-forge-orange font-label text-label-lg rounded-none hover:bg-pure-white hover:text-primary-ink transition-colors duration-state-change"
          >
            {HEADER_CTA.label}
          </Link>
        </div>
      </div>
    </header>
  );
}
