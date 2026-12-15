import Link from 'next/link';
import {
  FOOTER_COLUMNS,
  FOOTER_LEGAL_LINKS,
  FOOTER_SOCIAL_LINKS,
  STUDENT_FORGE_CONFIG,
} from '@/config/studentForge';

export function SiteFooter() {
  return (
    <footer id="footer" className="w-full bg-primary-ink text-pure-white">
      <div className="max-w-[1920px] mx-auto px-5 md:px-10 xl:px-page-margin py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-dark-border">
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-3 lg:pr-6">
            <span className="font-display text-title-lg uppercase text-pure-white">
              {STUDENT_FORGE_CONFIG.identity.brandName}
            </span>
            <p className="font-body text-body-md text-pure-white">
              {STUDENT_FORGE_CONFIG.identity.tagline}
            </p>
            <p className="font-editorial italic text-title-lg text-forge-orange">
              {STUDENT_FORGE_CONFIG.identity.motto}
            </p>
            <p className="font-body text-body-md text-muted-on-dark">
              {STUDENT_FORGE_CONFIG.identity.oneLineDescription}
            </p>
            <a
              href={STUDENT_FORGE_CONFIG.external.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-sm text-muted-on-dark hover:text-pure-white mt-2 self-start"
            >
              {STUDENT_FORGE_CONFIG.identity.baseLocation} ↗
            </a>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="lg:col-span-2 flex flex-col gap-2.5">
              <span className="font-label text-label-sm uppercase text-muted-on-dark mb-1">
                {col.heading}
              </span>
              {col.links.map((link) => {
                const isMail = link.href.startsWith('mailto:');
                const colorClass = link.highlight
                  ? 'font-label text-label-lg text-pure-white hover:text-forge-orange'
                  : isMail
                    ? 'font-label text-label-sm text-muted-on-dark hover:text-pure-white mt-1'
                    : 'font-label text-label-lg text-muted-on-dark hover:text-pure-white';

                if (link.external) {
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={colorClass}
                    >
                      {link.label}
                    </a>
                  );
                }

                if (isMail) {
                  return (
                    <a key={link.label} href={link.href} className={colorClass}>
                      {link.label}
                    </a>
                  );
                }

                return (
                  <Link key={link.label} href={link.href} className={colorClass}>
                    {link.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6">
          <span className="font-label text-label-sm text-muted-on-dark">
            {STUDENT_FORGE_CONFIG.identity.copyright}
          </span>
          <div className="flex flex-wrap items-center gap-6">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-label text-label-sm text-muted-on-dark hover:text-pure-white"
              >
                {link.label}
              </Link>
            ))}
            {FOOTER_SOCIAL_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-label text-label-sm text-pure-white hover:text-forge-orange"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
