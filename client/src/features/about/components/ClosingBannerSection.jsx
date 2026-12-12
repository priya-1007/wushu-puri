import Button from '../../../components/common/Button';

/**
 * Closing photographic CTA banner on the About Us page.
 */
export default function ClosingBannerSection({ image, imageAlt }) {
  return (
    <section className="relative bg-deep-dark-teal dark:bg-surface-dark text-on-deep-dark-teal overflow-hidden transition-colors duration-state-change">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div className="relative max-w-7xl mx-auto px-page-margin py-20 flex flex-col md:flex-row items-center justify-between gap-gutter-xl">
        <div className="max-w-xl flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm text-temple-gold uppercase">
            Train With Us
          </span>
          <h2 className="font-headline text-headline-lg text-on-deep-dark-teal">
            Begin Your Wushu Journey in Puri
          </h2>
          <p className="font-body text-body-md text-on-dark-muted">
            Open to beginners, school athletes, and competitive martial artists across Puri district.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
          <Button to="/explore-dojos" variant="secondaryDark" icon="location_on">
            Explore Dojos
          </Button>
          <Button to="/contact-us" variant="primaryLg" icon="arrow_forward">
            Join Puri Wushu
          </Button>
        </div>
      </div>
    </section>
  );
}
