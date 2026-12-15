'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import {
  CONTACT_DETAILS,
  ENQUIRY_CATEGORIES,
  type EnquiryCategory,
} from '@/data/contact';

type FormPreviewState = 'default' | 'focus' | 'error' | 'confirmed';

function resolveInitialSelection(typeParamRaw: string | null): {
  category: EnquiryCategory['label'];
  subject: string;
} {
  const typeParam = (typeParamRaw ?? '').toLowerCase();
  if (typeParam === 'privacy') {
    return { category: 'General Enquiry', subject: 'Privacy Policy Enquiry' };
  }
  if (typeParam === 'terms') {
    return { category: 'General Enquiry', subject: 'Terms & Conditions Enquiry' };
  }
  const matched = ENQUIRY_CATEGORIES.find((c) => c.type === typeParam);
  const label = matched ? matched.label : 'General Enquiry';
  return { category: label, subject: label };
}

export function ContactFormSection() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type');

  const initial = resolveInitialSelection(typeParam);
  const [selectedCategory, setSelectedCategory] = useState<string>(initial.category);
  const [subject, setSubject] = useState<string>(initial.subject);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formState, setFormState] = useState<FormPreviewState>('default');
  const [errors, setErrors] = useState<{ name: boolean; email: boolean; message: boolean }>({
    name: false,
    email: false,
    message: false,
  });

  useEffect(() => {
    const next = resolveInitialSelection(typeParam);
    setSelectedCategory(next.category);
    setSubject(next.subject);
  }, [typeParam]);

  function handleSelectCategory(label: string) {
    setSelectedCategory(label);
    setSubject(label);
  }

  function handleStatePreview(nextState: FormPreviewState) {
    setFormState(nextState);
    if (nextState === 'error') {
      setErrors({ name: true, email: true, message: true });
    } else {
      setErrors({ name: false, email: false, message: false });
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const invalidName = fullName.trim().length === 0;
    const invalidEmail = !email.includes('@');
    const invalidMsg = message.trim().length === 0;

    if (invalidName || invalidEmail || invalidMsg) {
      setFormState('error');
      setErrors({ name: invalidName, email: invalidEmail, message: invalidMsg });
      return;
    }

    setErrors({ name: false, email: false, message: false });
    setFormState('confirmed');
  }

  function handleReset() {
    setFullName('');
    setEmail('');
    setMessage('');
    setSelectedCategory('General Enquiry');
    setSubject('General Enquiry');
    setErrors({ name: false, email: false, message: false });
    setFormState('default');
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Left Column: Category Selector Pills, Direct Contact, Office Card, Socials */}
      <div className="lg:col-span-5 flex flex-col gap-10">
        {/* Interactive Enquiry Category Selector Pills (8 routes) */}
        <div className="flex flex-col gap-4">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
            01 // ENQUIRY CATEGORY
          </span>
          <div className="flex flex-wrap gap-2.5" role="group" aria-label="Enquiry Category Selector">
            {ENQUIRY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.label;
              return (
                <button
                  key={cat.type}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectCategory(cat.label)}
                  className={
                    active
                      ? 'px-4 py-2.5 rounded-sm bg-primary-ink text-pure-white font-label text-label-sm uppercase transition-colors duration-state-change text-left'
                      : 'px-4 py-2.5 rounded-sm border border-hairline-border bg-pure-white text-primary-ink font-label text-label-sm uppercase transition-colors duration-state-change hover:border-primary-ink text-left'
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Direct Email & Phone Block */}
        <div className="border-t border-hairline-border pt-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {CONTACT_DETAILS.directChannelsEyebrow}
            </span>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {CONTACT_DETAILS.confirmNotice}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-2">
            <div className="sm:col-span-6 border border-hairline-border bg-pure-white rounded-sm p-5 flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                EMAIL
              </span>
              <a
                href={`mailto:${CONTACT_DETAILS.email}`}
                className="font-headline text-title-lg text-primary-ink hover:text-forge-orange break-all"
              >
                {CONTACT_DETAILS.email}
              </a>
            </div>
            <div className="sm:col-span-6 border border-hairline-border bg-pure-white rounded-sm p-5 flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                PHONE
              </span>
              <span className="font-headline text-title-lg text-primary-ink">
                {CONTACT_DETAILS.phone}
              </span>
            </div>
          </div>
        </div>

        {/* Hyderabad Office Address Card */}
        <div className="border border-hairline-border bg-pure-white rounded-sm p-6 md:p-8 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2 border-b border-hairline-border pb-3">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {CONTACT_DETAILS.officeEyebrow}
            </span>
            <span className="font-label text-label-sm uppercase text-primary-ink">
              {CONTACT_DETAILS.officeRegion}
            </span>
          </div>
          <p className="font-body text-body-lg text-primary-ink text-pretty">
            <strong>{CONTACT_DETAILS.companyName}</strong>
            <br />
            {CONTACT_DETAILS.location}
            <br />
            {CONTACT_DETAILS.streetPlaceholder}
          </p>
          <div>
            <a
              href={CONTACT_DETAILS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-label text-label-lg text-primary-ink border-b border-primary-ink pb-1 hover:border-forge-orange transition-colors duration-state-change"
            >
              {CONTACT_DETAILS.mapsLabel}
            </a>
          </div>
        </div>

        {/* Official Social Links */}
        <div className="border-t border-hairline-border pt-6 flex flex-wrap items-center justify-between gap-4">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
            {CONTACT_DETAILS.socialHeading}
          </span>
          <div className="flex flex-wrap items-center gap-6">
            {CONTACT_DETAILS.socialLinks.map((social) => {
              const isExternal = social.href.startsWith('http');
              if (isExternal) {
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-lg text-primary-ink hover:underline decoration-forge-orange underline-offset-4"
                  >
                    {social.label}
                  </a>
                );
              }
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  className="font-label text-label-lg text-primary-ink hover:underline decoration-forge-orange underline-offset-4"
                >
                  {social.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Column: Clean Accessible Contact Form (#FFFFFF) */}
      <div className="lg:col-span-7 border border-hairline-border bg-pure-white rounded-sm p-6 md:p-10 flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline-border pb-5">
          <div>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-1">
              DIRECT MESSAGE
            </span>
            <h2 className="font-headline text-headline-md text-primary-ink">Send an enquiry</h2>
          </div>
          {/* Form State Switcher for Prototype Inspection */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Form State Preview">
            {(
              [
                { key: 'default', label: 'Default' },
                { key: 'focus', label: 'Focus' },
                { key: 'error', label: 'Error' },
                { key: 'confirmed', label: 'Confirmed' },
              ] as const
            ).map((btn) => {
              const active = formState === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => handleStatePreview(btn.key)}
                  className={
                    active
                      ? 'px-3 py-1.5 rounded-sm bg-primary-ink text-pure-white font-label text-label-sm'
                      : 'px-3 py-1.5 rounded-sm border border-hairline-border bg-warm-paper text-primary-ink font-label text-label-sm'
                  }
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Confirmation Banner (Visible in Confirmed state) */}
        {formState === 'confirmed' ? (
          <div
            id="form-confirmation"
            className="border border-primary-ink bg-warm-paper rounded-sm p-6 flex flex-col sm:flex-row items-start justify-between gap-6"
          >
            <div className="flex flex-col gap-2">
              <span className="inline-block self-start px-2.5 py-1 rounded-none bg-forge-orange text-on-forge-orange font-label text-label-sm uppercase">
                PROTOTYPE CONFIRMATION
              </span>
              <h3 className="font-headline text-title-lg text-primary-ink">
                Enquiry preview recorded locally.
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                This interactive prototype validates your fields cleanly. Connect your production
                endpoint before launch to route submissions.
              </p>
            </div>
            <button
              type="button"
              id="reset-form-btn"
              onClick={handleReset}
              className="px-4 py-2 rounded-sm border border-hairline-border bg-pure-white font-label text-label-sm text-primary-ink shrink-0"
            >
              Reset
            </button>
          </div>
        ) : null}

        <form id="contact-form" className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
            <div className="sm:col-span-6 flex flex-col gap-2">
              <label htmlFor="full-name" className="font-label text-label-sm uppercase text-primary-ink">
                Full Name
              </label>
              <input
                id="full-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className={`w-full px-4 py-3.5 rounded-sm border bg-pure-white font-body text-body-md text-primary-ink placeholder:text-muted-text focus:outline-none focus:border-forge-orange focus:ring-1 focus:ring-forge-orange ${
                  formState === 'focus'
                    ? 'border-forge-orange ring-1 ring-forge-orange'
                    : 'border-hairline-border'
                }`}
              />
              {errors.name ? (
                <span
                  id="name-error"
                  className="font-label text-label-sm text-primary-ink underline decoration-forge-orange"
                >
                  Please enter your full name.
                </span>
              ) : null}
            </div>

            <div className="sm:col-span-6 flex flex-col gap-2">
              <label htmlFor="email-input" className="font-label text-label-sm uppercase text-primary-ink">
                Email
              </label>
              <input
                id="email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@organization.com"
                className="w-full px-4 py-3.5 rounded-sm border border-hairline-border bg-pure-white font-body text-body-md text-primary-ink placeholder:text-muted-text focus:outline-none focus:border-forge-orange focus:ring-1 focus:ring-forge-orange"
              />
              {errors.email ? (
                <span
                  id="email-error"
                  className="font-label text-label-sm text-primary-ink underline decoration-forge-orange"
                >
                  Please enter a valid email address.
                </span>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="category-subject"
              className="font-label text-label-sm uppercase text-primary-ink"
            >
              Category / Subject
            </label>
            <input
              id="category-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-3.5 rounded-sm border border-hairline-border bg-warm-paper font-body text-body-md text-primary-ink focus:outline-none focus:border-forge-orange focus:ring-1 focus:ring-forge-orange"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="message-input"
              className="font-label text-label-sm uppercase text-primary-ink"
            >
              Message
            </label>
            <textarea
              id="message-input"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share context on your startup, campus program, or corporate partnership goals..."
              className="w-full px-4 py-3.5 rounded-sm border border-hairline-border bg-pure-white font-body text-body-md text-primary-ink placeholder:text-muted-text focus:outline-none focus:border-forge-orange focus:ring-1 focus:ring-forge-orange"
            />
            {errors.message ? (
              <span
                id="message-error"
                className="font-label text-label-sm text-primary-ink underline decoration-forge-orange"
              >
                Please include a brief message before submitting.
              </span>
            ) : null}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Interactive Prototype Form · Client-side validation
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-sm bg-primary-ink text-pure-white font-label text-label-lg transition-colors duration-state-change hover:bg-forge-orange hover:text-on-forge-orange"
            >
              <span>Submit Enquiry →</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
