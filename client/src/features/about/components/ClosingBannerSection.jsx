import Button from '../../../components/common/Button';
import SiteImage from '../../../components/common/SiteImage';

/**
 * Closing photographic CTA banner on the About Us page.
 */
export default function ClosingBannerSection({ image, imageAlt, banner }) {
  return (
    <section className="relative bg-deep-dark-teal dark:bg-surface-dark text-on-deep-dark-teal overflow-hidden transition-colors duration-state-change">
      <SiteImage
        imagePath={image}
        alt={imageAlt}
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div className="relative max-w-7xl mx-auto px-page-margin py-20 flex flex-col md:flex-row items-center justify-between gap-gutter-xl">
        <div className="max-w-xl flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg text-on-deep-dark-teal">
            {banner.heading}
          </h2>
          <p className="font-body text-body-md text-on-dark-muted">{banner.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
          <Button to={banner.dojosDestination} variant="secondaryDark" icon="location_on">
            {banner.dojosButtonLabel}
          </Button>
          <Button to={banner.joinDestination} variant="primaryLg" icon="arrow_forward">
            {banner.joinButtonLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
