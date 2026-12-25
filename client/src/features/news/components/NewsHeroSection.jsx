import PageHero from '../../../components/common/PageHero';

/**
 * News page dark-teal hero section with curved Temple-Gold transition.
 */
export default function NewsHeroSection({ config }) {
  return (
    <PageHero
      config={config}
      overlay="medium"
      waveFillClass="fill-surface dark:fill-surface-dark"
    />
  );
}
