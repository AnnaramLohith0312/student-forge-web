'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState, type FocusEvent } from 'react';
import {
  HEADER_CTA,
  MOBILE_SECONDARY_TRACKS,
  PRIMARY_NAV_ITEMS,
  STUDENT_FORGE_CONFIG,
  type NavItem,
} from '@/config/studentForge';

interface InitiativesNavGroup {
  parent: NavItem;
  children: readonly { label: string; href: string }[];
}

function deriveInitiativesGroup(items: readonly NavItem[]): InitiativesNavGroup | null {
  const parents = items.filter((item) => item.href === '/#initiatives');
  const startups = items.filter((item) => item.href === STUDENT_FORGE_CONFIG.startupForgeUrl);
  const careers = items.filter((item) => item.href === STUDENT_FORGE_CONFIG.careersPlatformUrl);

  if (parents.length !== 1 || startups.length !== 1 || careers.length !== 1) {
    return null;
  }

  return {
    parent: parents[0],
    children: [
      {
        label: startups[0].label.replace(/\s*↗$/, ''),
        href: '/initiatives#startups',
      },
      {
        label: careers[0].label.replace(/\s*↗$/, ''),
        href: '/initiatives#careers-platform',
      },
    ],
  };
}

function isLegacyInitiativesUrl(url: URL, currentOrigin: string): boolean {
  return url.origin === currentOrigin && url.pathname === '/' && url.hash === '#initiatives';
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-state-change ${open ? 'rotate-180' : ''}`}
    >
      <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const desktopGroupRef = useRef<HTMLDivElement>(null);
  const desktopChevronRef = useRef<HTMLButtonElement>(null);
  const mobileChevronRef = useRef<HTMLButtonElement>(null);

  const initiativesGroup = useMemo(() => deriveInitiativesGroup(PRIMARY_NAV_ITEMS), []);
  const groupedChildHrefs = useMemo(() => {
    if (!initiativesGroup) return new Set<string>();
    return new Set<string>([
      STUDENT_FORGE_CONFIG.startupForgeUrl,
      STUDENT_FORGE_CONFIG.careersPlatformUrl,
    ]);
  }, [initiativesGroup]);

  useEffect(() => {
    setDrawerOpen(false);
    setDesktopMenuOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) {
      setMobileMenuOpen(false);
      return;
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          mobileChevronRef.current?.focus();
          return;
        }
        setDrawerOpen(false);
        toggleBtnRef.current?.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen, mobileMenuOpen]);

  useEffect(() => {
    if (!desktopMenuOpen) return;
    function handleOutsidePress(e: PointerEvent) {
      if (!desktopGroupRef.current?.contains(e.target as Node)) {
        setDesktopMenuOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        const focusInside = desktopGroupRef.current?.contains(document.activeElement);
        setDesktopMenuOpen(false);
        if (focusInside) {
          desktopChevronRef.current?.focus();
        }
      }
    }
    document.addEventListener('pointerdown', handleOutsidePress);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePress);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [desktopMenuOpen]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    function handleBreakpointChange() {
      setDesktopMenuOpen(false);
      setMobileMenuOpen(false);
    }
    mq.addEventListener('change', handleBreakpointChange);
    return () => mq.removeEventListener('change', handleBreakpointChange);
  }, []);

  useEffect(() => {
    function redirectIfLegacyHash() {
      const current = new URL(window.location.href);
      if (isLegacyInitiativesUrl(current, window.location.origin)) {
        router.replace(`/initiatives${current.search}`);
      }
    }

    function handleLegacyLinkClick(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const target = e.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.hasAttribute('download')) return;
      const anchorTarget = anchor.getAttribute('target');
      if (anchorTarget && anchorTarget !== '_self') return;

      const rawHref = anchor.getAttribute('href');
      if (rawHref !== '#initiatives' && rawHref !== '/#initiatives') return;

      const resolved = new URL(rawHref, window.location.href);
      if (!isLegacyInitiativesUrl(resolved, window.location.origin)) return;

      e.preventDefault();
      router.push(`/initiatives${resolved.search}`);
    }

    redirectIfLegacyHash();
    window.addEventListener('hashchange', redirectIfLegacyHash);
    window.addEventListener('popstate', redirectIfLegacyHash);
    document.addEventListener('click', handleLegacyLinkClick, true);
    return () => {
      window.removeEventListener('hashchange', redirectIfLegacyHash);
      window.removeEventListener('popstate', redirectIfLegacyHash);
      document.removeEventListener('click', handleLegacyLinkClick, true);
    };
  }, [pathname, router]);

  function handleDesktopBlur(e: FocusEvent<HTMLDivElement>) {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setDesktopMenuOpen(false);
    }
  }

  function handleDesktopMouseLeave() {
    if (!desktopGroupRef.current?.contains(document.activeElement)) {
      setDesktopMenuOpen(false);
    }
  }

  function renderDesktopInitiativesGroup(group: InitiativesNavGroup) {
    const isActive = pathname === '/initiatives';
    const linkClass = isActive
      ? 'font-label text-label-lg text-pure-white border-b-2 border-forge-orange pb-1 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge-orange'
      : 'font-label text-label-lg text-muted-on-dark hover:text-pure-white transition-colors duration-state-change pb-1 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge-orange';

    return (
      <div
        key={group.parent.label}
        ref={desktopGroupRef}
        className="relative h-[76px] flex items-center"
        onMouseEnter={() => setDesktopMenuOpen(true)}
        onMouseLeave={handleDesktopMouseLeave}
        onBlur={handleDesktopBlur}
      >
        <div className="inline-flex items-center gap-1">
          <Link
            href="/initiatives"
            aria-current={isActive ? 'page' : undefined}
            onClick={() => setDesktopMenuOpen(false)}
            className={linkClass}
          >
            {group.parent.label}
          </Link>
          <button
            ref={desktopChevronRef}
            type="button"
            aria-expanded={desktopMenuOpen}
            aria-controls="sf-initiatives-menu-desktop"
            aria-label="Toggle Our Initiatives submenu"
            onClick={() => setDesktopMenuOpen((prev) => !prev)}
            className={`p-1 pb-1.5 text-muted-on-dark hover:text-pure-white transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge-orange ${
              isActive || desktopMenuOpen ? 'text-pure-white' : ''
            }`}
          >
            <ChevronIcon open={desktopMenuOpen} />
          </button>
        </div>

        {desktopMenuOpen ? (
          <div
            id="sf-initiatives-menu-desktop"
            className="absolute top-full left-0 w-64 bg-warm-paper text-primary-ink border border-hairline-border border-t-2 border-t-forge-orange rounded-none z-50 divide-y divide-hairline-border"
          >
            {group.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                onClick={() => setDesktopMenuOpen(false)}
                className="block px-4 py-3 font-label text-label-lg text-primary-ink hover:bg-pure-white hover:underline decoration-forge-orange decoration-2 underline-offset-4 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forge-orange"
              >
                {child.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  function renderMobileInitiativesGroup(group: InitiativesNavGroup) {
    const isActive = pathname === '/initiatives';
    const displayLabel = group.parent.mobileLabel ?? group.parent.label;

    return (
      <div key={group.parent.label} className="border-b border-dark-border">
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/initiatives"
            aria-current={isActive ? 'page' : undefined}
            onClick={() => {
              setMobileMenuOpen(false);
              setDrawerOpen(false);
            }}
            className={`flex-1 py-2.5 font-label text-label-lg flex items-center justify-between gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge-orange ${
              isActive ? 'text-pure-white' : 'text-muted-on-dark hover:text-pure-white'
            }`}
          >
            <span>{displayLabel}</span>
            {isActive ? <span className="text-forge-orange">ACTIVE</span> : null}
          </Link>
          <button
            ref={mobileChevronRef}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="sf-initiatives-menu-mobile"
            aria-label="Toggle Our Initiatives links"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="min-w-[44px] min-h-[40px] flex items-center justify-center border border-dark-border text-muted-on-dark hover:text-pure-white hover:border-forge-orange transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge-orange"
          >
            <ChevronIcon open={mobileMenuOpen} />
          </button>
        </div>

        {mobileMenuOpen ? (
          <div
            id="sf-initiatives-menu-mobile"
            className="flex flex-col border-t border-dark-border pl-4 pb-2"
          >
            {group.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                onClick={() => {
                  setMobileMenuOpen(false);
                  setDrawerOpen(false);
                }}
                className="py-2 font-label text-label-sm text-muted-on-dark hover:text-pure-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge-orange"
              >
                {child.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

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
            if (initiativesGroup && groupedChildHrefs.has(item.href)) {
              return null;
            }
            if (initiativesGroup && item.href === initiativesGroup.parent.href) {
              return renderDesktopInitiativesGroup(initiativesGroup);
            }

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
            if (initiativesGroup && groupedChildHrefs.has(item.href)) {
              return null;
            }
            if (initiativesGroup && item.href === initiativesGroup.parent.href) {
              return renderMobileInitiativesGroup(initiativesGroup);
            }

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
