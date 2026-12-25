import PageHero from '../../../components/common/PageHero';

/**
 * Contact hero banner backdrop framing the two-column Contact Details & Enquiry Form grid.
 */
export default function ContactHeroSection({ info, children }) {
  return (
    <PageHero
      config={info}
      overlay="contact"
      showWave={false}
      sectionClassName="bg-gradient-to-br from-surface-dark via-deep-dark-teal to-ocean-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-deep-dark-teal pb-section"
      containerClassName="pt-16"
      headerColumnClassName="max-w-2xl mb-gutter-xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">{children}</div>
    </PageHero>
  );
}
