import PageHero from '../../../components/common/PageHero';
import MedalStatsSummary from './MedalStatsSummary';

/**
 * Celebratory Podium Hero with live auto-calculated Medal Statistics summary.
 */
export default function AchievementsHeroSection({ config, stats }) {
  return (
    <PageHero
      config={config}
      overlay="achievements"
      atmosphereVariant="split"
      containerClassName="pt-20 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
      headerColumnClassName="lg:col-span-7"
      aside={
        <div className="lg:col-span-5 hero-enter-delay-2">
          <MedalStatsSummary stats={stats} />
        </div>
      }
      waveFillClass="fill-surface dark:fill-surface-dark"
    />
  );
}
