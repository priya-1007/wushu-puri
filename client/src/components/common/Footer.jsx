import { Link } from 'react-router-dom';
import { isSafeExternalUrl } from '../../services/mediaService';
import { getFooterData } from '../../services/siteService';
import SiteImage from './SiteImage';

const SOCIAL_ICON_PATHS = {
  Instagram:
    'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z',
  Facebook:
    'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z',
  YouTube:
    'M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15V9l5.2 3-5.2 3Z',
};

/**
 * Shared site footer for Puri District Wushu Association driven by siteService.
 */
export default function Footer() {
  const footer = getFooterData();

  return (
    <footer className="bg-deep-dark-teal dark:bg-surface-dark-elevated text-on-deep-dark-teal border-t border-outline-dark transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin py-14 grid grid-cols-1 md:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-temple-gold bg-deep-dark-teal shrink-0 hover:shadow-[0_0_14px_rgba(229,169,76,0.4)] transition-shadow duration-300">
              <SiteImage
                imagePath={footer.footerLogo}
                alt={footer.footerLogoAlt}
                className="w-full h-full object-cover scale-[1.45]"
              />
            </div>
            <span className="font-headline text-title-md text-on-deep-dark-teal">
              {footer.brandTitle}
            </span>
          </div>
          <p className="font-body text-body-sm text-on-dark-muted">
            {footer.footerAssociationSummary}
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-label-lg text-temple-gold uppercase">
            {footer.footerLinkGroupHeading}
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-on-dark-muted">
            {footer.quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-on-deep-dark-teal transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-label-lg text-temple-gold uppercase">Contact</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-on-dark-muted">
            <li>{footer.footerAddressLine}</li>
            {footer.footerContactLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-label-lg text-temple-gold uppercase">Follow Us</h3>
          <div className="flex items-center gap-gutter-md pt-gutter-xs">
            {footer.socialLinks
              .filter((social) => isSafeExternalUrl(social.url))
              .map((social) => (
                <a
                  key={social.platform}
                  href={social.url.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.platform}
                  title={social.label}
                  className="w-9 h-9 rounded-full bg-surface-dark-elevated border border-outline-dark flex items-center justify-center text-on-deep-dark-teal hover:bg-temple-gold hover:text-on-temple-gold hover:-translate-y-0.5 active:scale-95 transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={SOCIAL_ICON_PATHS[social.platform] || SOCIAL_ICON_PATHS.Instagram} />
                  </svg>
                </a>
              ))}
          </div>
        </div>
      </div>

      <div className="border-t border-outline-dark">
        <div className="max-w-7xl mx-auto px-page-margin py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-on-dark-muted">
          <span>{footer.copyrightLegalWording}</span>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <span>{footer.affiliationNote}</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-on-dark-muted hover:text-temple-gold transition-colors font-label"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                admin_panel_settings
              </span>
              <span>Admin Login</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
