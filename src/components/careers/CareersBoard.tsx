'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CAREERS_ROLES, type CareerTeamFilter, type OpenRole } from '@/data/careers';

export function CareersBoard() {
  const [selectedTeam, setSelectedTeam] = useState<CareerTeamFilter>('all');
  const [activeRole, setActiveRole] = useState<OpenRole | null>(null);

  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const visibleRoles =
    selectedTeam === 'all'
      ? CAREERS_ROLES.items
      : CAREERS_ROLES.items.filter((role) => role.team === selectedTeam);

  useEffect(() => {
    if (!activeRole) return;
    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setActiveRole(null);
        lastTriggerRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeRole]);

  function closeDrawer() {
    setActiveRole(null);
    lastTriggerRef.current?.focus();
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-end">
        <div className="lg:col-span-6">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-3">
            {CAREERS_ROLES.eyebrow}
          </span>
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
            {CAREERS_ROLES.title}
          </h2>
        </div>
        <div
          className="lg:col-span-6 flex flex-wrap lg:justify-end gap-3"
          role="group"
          aria-label="Filter Roles by Team"
        >
          {CAREERS_ROLES.filters.map((filter) => {
            const isSelected = selectedTeam === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedTeam(filter.key)}
                className={
                  isSelected
                    ? 'px-4 py-2 rounded-sm bg-primary-ink text-pure-white font-label text-label-sm uppercase transition-colors duration-state-change'
                    : 'px-4 py-2 rounded-sm border border-hairline-border bg-warm-paper text-primary-ink font-label text-label-sm uppercase transition-colors duration-state-change hover:border-primary-ink'
                }
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table Header (desktop) */}
      <div className="hidden lg:grid grid-cols-12 py-4 border-t border-b border-hairline-border font-label text-label-sm uppercase text-light-on-surface-variant">
        <span className="col-span-4">Role Title</span>
        <span className="col-span-2">Team</span>
        <span className="col-span-2">Location</span>
        <span className="col-span-3">Status</span>
        <span className="col-span-1 text-right">Details</span>
      </div>

      {/* Role Rows */}
      <div id="roles-list" className="border-t lg:border-t-0 border-hairline-border">
        {visibleRoles.map((role) => (
          <div key={role.id} className="border-b border-hairline-border">
            <div className="grid grid-cols-1 lg:grid-cols-12 py-6 lg:py-7 gap-3 lg:gap-0 lg:items-center">
              <span className="lg:col-span-4 font-headline text-title-lg text-primary-ink">
                {role.title}
              </span>
              <span className="lg:col-span-2 font-body text-body-md text-light-on-surface-variant">
                {role.team}
              </span>
              <span className="lg:col-span-2 font-body text-body-md text-light-on-surface-variant">
                {role.location}
              </span>
              <span className="lg:col-span-3">
                <span
                  className={
                    role.isLiveListing
                      ? 'inline-block px-2.5 py-1 rounded-none bg-forge-orange text-on-forge-orange font-label text-label-sm uppercase'
                      : 'inline-block px-2.5 py-1 rounded-none bg-warm-paper border border-hairline-border text-primary-ink font-label text-label-sm uppercase'
                  }
                >
                  {role.status}
                </span>
              </span>
              <div className="lg:col-span-1 flex lg:justify-end pt-2 lg:pt-0">
                <button
                  type="button"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setActiveRole(role);
                  }}
                  className="px-3 py-1.5 rounded-sm border border-hairline-border font-label text-label-sm text-primary-ink hover:bg-primary-ink hover:text-pure-white transition-colors duration-state-change"
                >
                  Inspect →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Role Detail Drawer */}
      {activeRole ? (
        <div
          id="role-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Role Details"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
          className="fixed inset-0 z-50 flex justify-end bg-primary-ink/60"
        >
          <div className="w-full max-w-xl bg-pure-white text-primary-ink h-full border-l border-hairline-border p-6 md:p-10 flex flex-col justify-between overflow-y-auto">
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between gap-4 border-b border-hairline-border pb-4">
                <span
                  id="drawer-status"
                  className={
                    activeRole.isLiveListing
                      ? 'inline-block px-2.5 py-1 rounded-none bg-forge-orange text-on-forge-orange font-label text-label-sm uppercase'
                      : 'inline-block px-2.5 py-1 rounded-none bg-warm-paper border border-hairline-border text-primary-ink font-label text-label-sm uppercase'
                  }
                >
                  {activeRole.status}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  id="drawer-close"
                  onClick={closeDrawer}
                  className="px-3 py-1 rounded-sm border border-hairline-border font-label text-label-sm text-primary-ink hover:bg-primary-ink hover:text-pure-white"
                >
                  Close ✕
                </button>
              </div>

              <div>
                <span
                  id="drawer-meta"
                  className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-2"
                >
                  {activeRole.team} · {activeRole.location}
                </span>
                <h3 id="drawer-title" className="font-display text-headline-lg-mobile md:text-headline-lg text-primary-ink">
                  {activeRole.title}
                </h3>
              </div>

              <div className="border-t border-hairline-border pt-6 flex flex-col gap-4">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  ROLE OVERVIEW
                </span>
                <p id="drawer-summary" className="font-body text-body-lg text-primary-ink text-pretty">
                  {activeRole.summary}
                </p>
              </div>

              <div className="border-t border-hairline-border pt-6 flex flex-col gap-4">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  REQUIREMENTS
                </span>
                <p
                  id="drawer-reqs"
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                >
                  {activeRole.requirements}
                </p>
              </div>
            </div>

            <div className="border-t border-hairline-border pt-6 mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Direct Team Review
              </span>
              <Link
                href="/contact?type=careers"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-sm bg-primary-ink text-pure-white font-label text-label-lg hover:bg-forge-orange hover:text-on-forge-orange transition-colors duration-state-change"
              >
                Apply for Role →
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
