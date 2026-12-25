import PageHero from '../../../components/common/PageHero';

/**
 * FAQs hero banner with subtle team background and wave divider.
 */
export default function FaqsHeroSection({ hero }) {
  return <PageHero config={hero} overlay="faq" />;
}
