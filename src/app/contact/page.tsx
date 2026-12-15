import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactFormSection } from '@/components/contact/ContactFormSection';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { CONTACT_HERO } from '@/data/contact';

export const metadata: Metadata = {
  title: 'Student Forge — Contact (/contact)',
  description:
    'Start a conversation with Student Forge Technologies Pvt. Ltd. Choose an enquiry track for student participation, startups, institutions, corporate partnerships, events, careers, or product builds.',
};

function ContactFallback() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-5 h-[420px] border border-hairline-border bg-pure-white p-8">
        <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
          LOADING ENQUIRY ROUTES...
        </span>
      </div>
      <div className="lg:col-span-7 h-[520px] border border-hairline-border bg-pure-white p-10">
        <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
          PREPARING CONTACT WORKSPACE...
        </span>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* =====================================================================
           SECTION 1: MINIMAL TYPOGRAPHIC HERO (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-12">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {CONTACT_HERO.eyebrow}
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-headline-lg xl:text-display-xl tracking-tighter text-primary-ink text-balance">
              {CONTACT_HERO.headlinePrefix}{' '}
              <em className="font-editorial italic font-normal text-editorial-serif-mobile md:text-[52px] md:leading-[56px] xl:text-editorial-serif">
                {CONTACT_HERO.headlineEmphasis}
              </em>
            </h1>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-md lg:text-right text-pretty">
              {CONTACT_HERO.description}
            </p>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: ASYMMETRIC 2-COLUMN WORKSPACE (Warm Paper #F5F2EC)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-16 md:py-20">
          <Suspense fallback={<ContactFallback />}>
            <ContactFormSection />
          </Suspense>
        </SectionContainer>
      </section>
    </>
  );
}
