import AboutAssociationSection from '../features/home/components/AboutAssociationSection';
import AchievementsPreviewSection from '../features/home/components/AchievementsPreviewSection';
import DiscoverPuriWushuSection from '../features/home/components/DiscoverPuriWushuSection';
import GalleryPreviewSection from '../features/home/components/GalleryPreviewSection';
import HeroSection from '../features/home/components/HeroSection';
import NewsEventsPreviewSection from '../features/home/components/NewsEventsPreviewSection';
import SponsorsSection from '../features/home/components/SponsorsSection';
import TestimonialsSection from '../features/home/components/TestimonialsSection';
import { isHomepageSectionVisible } from '../services/homeService';

/**
 * Public Homepage assembling all Stitch design sections.
 * Association Brochure is intentionally excluded from Home (located exclusively on About Us).
 */
export default function HomePage() {
  const showLiveUpdates = isHomepageSectionVisible('live_updates');
  const showAboutPreview = isHomepageSectionVisible('about_preview');
  const showAboutWushu = isHomepageSectionVisible('about_wushu');
  const showQuickNav = isHomepageSectionVisible('quick_nav');

  return (
    <>
      {isHomepageSectionVisible('hero') ? <HeroSection /> : null}
      {showLiveUpdates || showAboutPreview ? (
        <AboutAssociationSection
          showLiveUpdates={showLiveUpdates}
          showAboutPreview={showAboutPreview}
        />
      ) : null}
      {showAboutWushu || showQuickNav ? (
        <DiscoverPuriWushuSection showAboutWushu={showAboutWushu} showQuickNav={showQuickNav} />
      ) : null}
      {isHomepageSectionVisible('news_events') ? <NewsEventsPreviewSection /> : null}
      {isHomepageSectionVisible('achievements') ? <AchievementsPreviewSection /> : null}
      {isHomepageSectionVisible('gallery') ? <GalleryPreviewSection /> : null}
      {isHomepageSectionVisible('testimonials') ? <TestimonialsSection /> : null}
      {isHomepageSectionVisible('partners') ? <SponsorsSection /> : null}
    </>
  );
}
