import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { STUDENT_FORGE_CONFIG } from '@/config/studentForge';
import { DIGITAL_ECOSYSTEM, INITIATIVES_SECTION } from '@/data/home';

export const metadata: Metadata = {
  title: 'Student Forge — Our Initiatives (/initiatives)',
  description:
    'Explore Student Forge initiatives, Startup Forge, and the Careers Platform—connecting students with mentors, projects, internships, and venture pathways.',
};

const STARTUP_FORGE_CARD = DIGITAL_ECOSYSTEM.cards.find(
  (card) => card.href === STUDENT_FORGE_CONFIG.startupForgeUrl,
);
const CAREERS_PLATFORM_CARD = DIGITAL_ECOSYSTEM.cards.find(
  (card) => card.href === STUDENT_FORGE_CONFIG.careersPlatformUrl,
);

const FOCUS_LINK_CLASS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge-orange';
const FOCUS_ON_ORANGE_CLASS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-ink';

export default function InitiativesPage() {
  return (
    <>
      {/* =====================================================================
           SECTION 1: COMPACT INTRO (Warm Paper #F5F2EC, 7/5 split)
           ===================================================================== */}
      <section className="w-full bg-warm-paper text-primary-ink border-b border-hairline-border">
        <SectionContainer className="py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {INITIATIVES_SECTION.eyebrow}
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-headline-lg xl:text-display-xl tracking-tighter text-primary-ink text-balance">
              Our{' '}
              <em className="font-editorial italic font-normal text-editorial-serif-mobile md:text-[52px] md:leading-[56px] xl:text-editorial-serif text-primary-ink">
                Initiatives
              </em>
            </h1>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5 lg:pb-1">
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Student Forge helps students build their first venture or find their first role. Our
              platforms and campus programmes connect you with mentors, projects and opportunities.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-1">
              <a
                href="#programmes"
                className={`inline-flex items-center gap-2 font-label text-label-lg text-primary-ink border-b border-primary-ink pb-1 hover:text-forge-orange hover:border-forge-orange transition-colors duration-state-change ${FOCUS_LINK_CLASS}`}
              >
                <span>View campus programmes ↓</span>
              </a>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 2: STARTUP FORGE BRIEF (id="startups", Pure White #FFFFFF, 4/8)
           ===================================================================== */}
      <section
        id="startups"
        className="scroll-mt-[96px] w-full bg-pure-white text-primary-ink border-b border-hairline-border"
      >
        <SectionContainer className="py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-4 border border-hairline-border bg-warm-paper rounded-sm p-6">
            <svg
              viewBox="0 0 320 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto block"
              aria-hidden="true"
            >
              <line x1="0" y1="40" x2="320" y2="40" stroke="#DDD8D0" strokeWidth="1" />
              <line x1="0" y1="160" x2="320" y2="160" stroke="#DDD8D0" strokeWidth="1" />
              <line x1="80" y1="0" x2="80" y2="200" stroke="#DDD8D0" strokeWidth="1" />
              <line x1="240" y1="0" x2="240" y2="200" stroke="#DDD8D0" strokeWidth="1" />
              <path
                d="M80 160 V110 A80 80 0 0 1 240 110 V160 Z"
                fill="#FFFFFF"
                stroke="#151515"
                strokeWidth="1.5"
              />
              <path
                d="M116 160 V116 A44 44 0 0 1 204 116 V160"
                stroke="#E87535"
                strokeWidth="1.5"
              />
              <rect x="150" y="106" width="20" height="20" fill="#E87535" stroke="#151515" strokeWidth="1.5" />
              <line x1="160" y1="54" x2="160" y2="106" stroke="#151515" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="80" cy="40" r="3" fill="#151515" />
              <circle cx="240" cy="40" r="3" fill="#151515" />
              <text
                x="16"
                y="24"
                fill="#5C5852"
                fontSize="10"
                letterSpacing="1.2"
                fontFamily="sans-serif"
              >
                01 // VENTURE TRACK
              </text>
              <text
                x="16"
                y="184"
                fill="#151515"
                fontSize="10"
                letterSpacing="1"
                fontFamily="sans-serif"
              >
                IDEA → PROTOTYPE → LAUNCH
              </text>
            </svg>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                01 // FOUNDER PLATFORM
              </span>
              {STARTUP_FORGE_CARD ? (
                <span className="font-label text-label-sm uppercase px-2.5 py-1 border border-hairline-border bg-warm-paper text-primary-ink rounded-none">
                  {STARTUP_FORGE_CARD.eyebrow}
                </span>
              ) : null}
            </div>

            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg tracking-tighter text-primary-ink">
              Startup Forge
            </h2>

            <p className="font-body text-body-lg text-primary-ink max-w-2xl text-pretty">
              Have an idea you want to test? Find mentors, meet potential co-founders and plan your
              first prototype. If you already run a startup, explore incubation and investor
              connections.
            </p>

            {STARTUP_FORGE_CARD ? (
              <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl border-l-2 border-hairline-border pl-4 text-pretty">
                {STARTUP_FORGE_CARD.description}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/startup"
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-none border border-primary-ink bg-pure-white text-primary-ink font-label text-label-lg hover:bg-warm-paper transition-colors duration-state-change ${FOCUS_LINK_CLASS}`}
              >
                <span>Explore startup support →</span>
              </Link>
              <a
                href={STUDENT_FORGE_CONFIG.startupForgeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-none bg-forge-orange text-on-forge-orange font-label text-label-lg hover:bg-primary-ink hover:text-pure-white transition-colors duration-state-change ${FOCUS_ON_ORANGE_CLASS}`}
              >
                <span>Visit Startup Forge ↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 3: CAREERS PLATFORM BRIEF (id="careers-platform", Pure White #FFFFFF, 4/8)
           ===================================================================== */}
      <section
        id="careers-platform"
        className="scroll-mt-[96px] w-full bg-pure-white text-primary-ink border-b border-hairline-border"
      >
        <SectionContainer className="py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-4 border border-hairline-border bg-warm-paper rounded-sm p-6">
            <svg
              viewBox="0 0 320 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto block"
              aria-hidden="true"
            >
              <line x1="0" y1="40" x2="320" y2="40" stroke="#DDD8D0" strokeWidth="1" />
              <line x1="0" y1="160" x2="320" y2="160" stroke="#DDD8D0" strokeWidth="1" />
              <line x1="56" y1="160" x2="56" y2="112" stroke="#151515" strokeWidth="1.5" />
              <line x1="126" y1="160" x2="126" y2="92" stroke="#151515" strokeWidth="1.5" />
              <line x1="196" y1="160" x2="196" y2="72" stroke="#151515" strokeWidth="1.5" />
              <line x1="264" y1="160" x2="264" y2="54" stroke="#E87535" strokeWidth="1.5" />
              <rect x="44" y="106" width="24" height="54" fill="#FFFFFF" stroke="#151515" strokeWidth="1.25" />
              <rect x="114" y="86" width="24" height="74" fill="#FFFFFF" stroke="#151515" strokeWidth="1.25" />
              <rect x="184" y="66" width="24" height="94" fill="#FFFFFF" stroke="#151515" strokeWidth="1.25" />
              <rect x="252" y="48" width="24" height="112" fill="#E87535" stroke="#151515" strokeWidth="1.25" />
              <path d="M56 96 L126 76 L196 56 L264 38" stroke="#151515" strokeWidth="1.25" strokeDasharray="3 3" />
              <circle cx="264" cy="38" r="3.5" fill="#151515" />
              <text
                x="16"
                y="24"
                fill="#5C5852"
                fontSize="10"
                letterSpacing="1.2"
                fontFamily="sans-serif"
              >
                02 // CAREER TRACK
              </text>
              <text
                x="16"
                y="184"
                fill="#151515"
                fontSize="10"
                letterSpacing="1"
                fontFamily="sans-serif"
              >
                SKILLS → PORTFOLIO → ROLE
              </text>
            </svg>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                02 // CAREER PLATFORM
              </span>
              {CAREERS_PLATFORM_CARD ? (
                <span className="font-label text-label-sm uppercase px-2.5 py-1 border border-hairline-border bg-warm-paper text-primary-ink rounded-none">
                  {CAREERS_PLATFORM_CARD.eyebrow}
                </span>
              ) : null}
            </div>

            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg tracking-tighter text-primary-ink">
              Careers Platform
            </h2>

            <p className="font-body text-body-lg text-primary-ink max-w-2xl text-pretty">
              Explore career paths, identify the skills you need and turn your projects into a
              portfolio. Use Student Forge Careers to find internships and entry-level roles that
              fit your interests.
            </p>

            {CAREERS_PLATFORM_CARD ? (
              <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl border-l-2 border-hairline-border pl-4 text-pretty">
                {CAREERS_PLATFORM_CARD.description}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/students#programs-matrix"
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-none border border-primary-ink bg-pure-white text-primary-ink font-label text-label-lg hover:bg-warm-paper transition-colors duration-state-change ${FOCUS_LINK_CLASS}`}
              >
                <span>Explore student programmes →</span>
              </Link>
              <a
                href={STUDENT_FORGE_CONFIG.careersPlatformUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-none bg-forge-orange text-on-forge-orange font-label text-label-lg hover:bg-primary-ink hover:text-pure-white transition-colors duration-state-change ${FOCUS_ON_ORANGE_CLASS}`}
              >
                <span>Visit Careers Platform ↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* =====================================================================
           SECTION 4: ORIGINAL PROGRAMMES (id="programmes", Warm Paper #F5F2EC)
           ===================================================================== */}
      <section
        id="programmes"
        className="scroll-mt-[96px] w-full bg-warm-paper text-primary-ink border-b border-hairline-border"
      >
        <SectionContainer className="py-16 md:py-24 flex flex-col gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-hairline-border pb-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                {INITIATIVES_SECTION.eyebrow}
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg xl:text-display-lg tracking-tighter text-primary-ink">
                {INITIATIVES_SECTION.title}
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md lg:text-right">
              {INITIATIVES_SECTION.note}
            </p>
          </div>

          <div className="border border-hairline-border bg-pure-white rounded-none divide-y divide-hairline-border">
            {INITIATIVES_SECTION.items.map((item) => (
              <article
                key={item.title}
                className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start lg:items-center"
              >
                <div className="lg:col-span-3 flex flex-col items-start gap-2.5">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    {item.category}
                  </span>
                  <StatusBadge label={item.badge} variant={item.badgeVariant} />
                </div>

                <div className="lg:col-span-7 flex flex-col gap-2">
                  <h3 className="font-headline text-title-lg text-primary-ink">{item.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {item.purpose}
                  </p>
                </div>

                <div className="lg:col-span-2 flex lg:justify-end">
                  <Link
                    href={item.href}
                    className={`font-label text-label-lg text-primary-ink border-b border-primary-ink pb-1 hover:text-forge-orange hover:border-forge-orange transition-colors duration-state-change whitespace-nowrap ${FOCUS_LINK_CLASS}`}
                  >
                    Learn More →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="border border-hairline-border bg-pure-white rounded-none px-6 md:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              All Initiative Tracks:
            </span>
            <div className="flex flex-wrap items-center gap-4 md:gap-6 font-label text-label-lg text-primary-ink">
              {INITIATIVES_SECTION.tracks.map((track, idx) => (
                <span key={track} className="inline-flex items-center gap-4 md:gap-6">
                  <span>{track}</span>
                  {idx < INITIATIVES_SECTION.tracks.length - 1 ? (
                    <span className="text-hairline-border" aria-hidden="true">
                      |
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
