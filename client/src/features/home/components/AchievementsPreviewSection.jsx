import Button from '../../../components/common/Button';
import PhotoSlider from '../../../components/common/PhotoSlider';
import SectionHeading from '../../../components/common/SectionHeading';
import { getAchievementsPreview } from '../../../services/homeService';

/**
 * Section 04: Pride of Puri – Our Achievements feature card and podium slider.
 */
export default function AchievementsPreviewSection() {
  const preview = getAchievementsPreview();

  return (
    <section className="bg-surface dark:bg-surface-dark-elevated py-section transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="bg-deep-dark-teal text-on-deep-dark-teal rounded-xl overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12 items-center border border-transparent dark:border-outline-dark">
          <div className="lg:col-span-5 p-gutter-xl lg:p-12 flex flex-col gap-gutter-md">
            <SectionHeading
              dark
              title={preview.sectionHeading}
              subtitle={preview.subtitle}
            />
            <div className="pt-gutter-xs">
              <Button to={preview.viewAllDestination} variant="primary" icon="arrow_forward">
                {preview.viewAllButtonLabel}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 p-gutter-lg">
            <PhotoSlider slides={preview.slides} borderClass="border-outline-dark" />
          </div>
        </div>
      </div>
    </section>
  );
}
