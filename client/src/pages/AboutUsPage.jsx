import { useState } from 'react';
import BrochureModal from '../components/common/BrochureModal';
import AboutHeroSection from '../features/about/components/AboutHeroSection';
import AboutWushuSection from '../features/about/components/AboutWushuSection';
import AssociationProfileSection from '../features/about/components/AssociationProfileSection';
import BrochureSection from '../features/about/components/BrochureSection';
import ClosingBannerSection from '../features/about/components/ClosingBannerSection';
import CoreValuesSection from '../features/about/components/CoreValuesSection';
import HierarchyTreeSection from '../features/about/components/HierarchyTreeSection';
import HistoryMilestonesSection from '../features/about/components/HistoryMilestonesSection';
import MemberProfileModal from '../features/about/components/MemberProfileModal';
import MissionVisionSection from '../features/about/components/MissionVisionSection';
import {
  getAboutWushu,
  getAssociationProfile,
  getBrochureData,
  getHierarchyTree,
} from '../services/aboutService';

/**
 * Public About Us page assembling Association profile, Wushu overview, hierarchy tree, and brochure.
 */
export default function AboutUsPage() {
  const profile = getAssociationProfile();
  const wushu = getAboutWushu();
  const hierarchyTree = getHierarchyTree();
  const brochure = getBrochureData();

  const [selectedMember, setSelectedMember] = useState(null);
  const [brochureOpen, setBrochureOpen] = useState(false);

  return (
    <>
      <AboutHeroSection profile={profile} />
      <AssociationProfileSection profile={profile} />
      <AboutWushuSection wushu={wushu} />
      <MissionVisionSection mission={profile.mission} vision={profile.vision} />
      <HistoryMilestonesSection
        milestones={profile.historyMilestones}
        section={profile.historySection}
      />
      <CoreValuesSection values={profile.coreValues} galleryStrip={profile.trainingGalleryStrip} />
      <HierarchyTreeSection
        tree={hierarchyTree}
        section={profile.hierarchySection}
        onSelectMember={(member) => setSelectedMember(member)}
      />
      <BrochureSection brochure={brochure} onOpenBrochure={() => setBrochureOpen(true)} />
      <ClosingBannerSection
        image={profile.vision.image}
        imageAlt={profile.vision.imageAlt}
        banner={profile.closingBanner}
      />

      <MemberProfileModal member={selectedMember} onClose={() => setSelectedMember(null)} />
      <BrochureModal
        isOpen={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        brochure={brochure}
      />
    </>
  );
}
