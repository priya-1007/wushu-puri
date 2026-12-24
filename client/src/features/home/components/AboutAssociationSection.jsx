import Button from '../../../components/common/Button';
import PhotoSlider from '../../../components/common/PhotoSlider';
import SectionHeading from '../../../components/common/SectionHeading';
import { getAboutAssociationPreview } from '../../../services/homeService';
import LiveUpdatesTicker from './LiveUpdatesTicker';

/**
 * Section 01: Live Updates Ticker + About Puri Wushu Association overview & slider.
 * Association Brochure is intentionally excluded here (renders exclusively on About Us).
 */
export default function AboutAssociationSection({
  showLiveUpdates = true,
  showAboutPreview = true,
} = {}) {
  const aboutPreview = getAboutAssociationPreview();

  if (!showAboutPreview) {
    return showLiveUpdates ? (
      <section className="bg-sand-ivory dark:bg-surface-dark pt-2 transition-colors duration-state-change">
        <LiveUpdatesTicker />
      </section>
    ) : null;
  }

  return (
    <section className="bg-sand-ivory dark:bg-surface-dark pt-2 pb-section transition-colors duration-state-change">
      {showLiveUpdates ? <LiveUpdatesTicker /> : null}

      <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <SectionHeading title={aboutPreview.sectionHeading} />
          <p className="font-body text-body-lg text-on-surface-variant dark:text-on-dark-muted text-pretty">
            {aboutPreview.previewText}
          </p>
          <div className="pt-gutter-xs flex flex-wrap items-center gap-gutter-md">
            <Button to={aboutPreview.buttonDestination} variant="primary" icon="arrow_forward">
              {aboutPreview.buttonLabel}
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <PhotoSlider slides={aboutPreview.slides} />
        </div>
      </div>
    </section>
  );
}
