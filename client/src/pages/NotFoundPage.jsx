import Button from '../components/common/Button';

/**
 * Fallback 404 page for unmatched visitor routes.
 */
export default function NotFoundPage() {
  return (
    <section className="bg-sand-ivory dark:bg-surface-dark py-24 transition-colors duration-state-change">
      <div className="max-w-3xl mx-auto px-page-margin text-center flex flex-col items-center gap-gutter-md">
        <span className="font-mono text-mono-sm text-heritage-red dark:text-temple-gold uppercase tracking-widest">
          404 • Route Not Found
        </span>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface dark:text-on-dark">
          Page Not Found
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant dark:text-on-dark-muted max-w-xl">
          The requested page does not exist. Return to the Puri District Wushu Association homepage or explore our dojos and upcoming events.
        </p>
        <div className="pt-gutter-sm flex flex-wrap items-center justify-center gap-gutter-md">
          <Button to="/" variant="primary" icon="arrow_back">
            Back to Home
          </Button>
          <Button to="/contact-us" variant="outlineTeal" icon="mail">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
