import PageHero from '../../../components/common/PageHero';

/**
 * About Us Hero section with team photography and curved Temple-Gold transition.
 */
export default function AboutHeroSection({ profile }) {
  return (
    <PageHero config={profile} overlay="soft" waveFillClass="fill-surface dark:fill-surface-dark" />
  );
}
