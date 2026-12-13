import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import AchievementDetailModal from '../features/achievements/components/AchievementDetailModal';
import AchievementsHeroSection from '../features/achievements/components/AchievementsHeroSection';
import AthleteSpotlightsSection from '../features/achievements/components/AthleteSpotlightsSection';
import CertificationModal from '../features/achievements/components/CertificationModal';
import MedalArchiveSection from '../features/achievements/components/MedalArchiveSection';
import RecognitionsSection from '../features/achievements/components/RecognitionsSection';
import RollOfHonorSection from '../features/achievements/components/RollOfHonorSection';
import {
  calculateMedalStatistics,
  getAchievementsHeroConfig,
  getArchiveFilterOptions,
  getPublishedAchievements,
  getPublishedRecognitions,
  getPublishedSpotlights,
  getRollOfHonorConfig,
} from '../services/achievementService';

/**
 * Visitor-facing Achievements & Medal Archive page.
 */
export default function AchievementsPage() {
  const { hash } = useLocation();
  const [selectedAchievementId, setSelectedAchievementId] = useState(null);
  const [selectedRecognition, setSelectedRecognition] = useState(null);

  const heroConfig = getAchievementsHeroConfig();
  const medalStats = calculateMedalStatistics();
  const rollOfHonorConfig = getRollOfHonorConfig();
  const rollOfHonorRecords = getPublishedAchievements();
  const filterOptions = getArchiveFilterOptions();
  const spotlightsData = getPublishedSpotlights();
  const recognitionsData = getPublishedRecognitions();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.replace('#', ''));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash]);

  const scrollToRecognitions = () => {
    const target = document.getElementById('recognitions');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <AchievementsHeroSection config={heroConfig} stats={medalStats} />

      <RollOfHonorSection
        config={rollOfHonorConfig}
        records={rollOfHonorRecords}
        onSelectAchievement={setSelectedAchievementId}
      />

      <MedalArchiveSection
        statsConfig={medalStats.config}
        filterOptions={filterOptions}
        onSelectAchievement={setSelectedAchievementId}
      />

      <AthleteSpotlightsSection config={spotlightsData.config} spotlights={spotlightsData.items} />

      <RecognitionsSection
        config={recognitionsData.config}
        recognitions={recognitionsData.items}
        onSelectRecognition={setSelectedRecognition}
      />

      <AchievementDetailModal
        achievementId={selectedAchievementId}
        onClose={() => setSelectedAchievementId(null)}
        onInspectRecognitions={scrollToRecognitions}
      />

      <CertificationModal
        recognition={selectedRecognition}
        onClose={() => setSelectedRecognition(null)}
      />
    </>
  );
}
