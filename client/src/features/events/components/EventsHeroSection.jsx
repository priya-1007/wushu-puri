import PageHero from '../../../components/common/PageHero';

/**
 * Full-width Competitions & Camps Hero section.
 */
export default function EventsHeroSection({ config }) {
  return (
    <PageHero config={config} overlay="soft" waveFillClass="fill-surface dark:fill-surface-dark" />
  );
}
