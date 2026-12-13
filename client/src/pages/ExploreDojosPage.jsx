import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DistrictMapSection from '../features/dojos/components/DistrictMapSection';
import DojoDetailModal from '../features/dojos/components/DojoDetailModal';
import DojoDirectorySection from '../features/dojos/components/DojoDirectorySection';
import DojosHeroSection from '../features/dojos/components/DojosHeroSection';
import DojoTestimonialsSection from '../features/dojos/components/DojoTestimonialsSection';
import TrainingStandardsSection from '../features/dojos/components/TrainingStandardsSection';
import {
  getDistrictMapConfig,
  getDojoDetailsByIdOrSlug,
  getDojosPageConfig,
  getDojoTestimonials,
  getLocalityOptions,
  getPublishedDojos,
} from '../services/dojoService';

/**
 * Public Explore Dojos page with searchable/filterable directory, district map,
 * training standards, testimonials, and coach/dojo detail modal.
 */
export default function ExploreDojosPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const pageConfig = getDojosPageConfig();
  const localityOptions = getLocalityOptions();
  const mapConfig = getDistrictMapConfig();

  const [selectedLocality, setSelectedLocality] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [testimonialLocality, setTestimonialLocality] = useState('all');
  const [selectedDojoId, setSelectedDojoId] = useState(null);

  const routeDojoId = slug ? getDojoDetailsByIdOrSlug(slug)?.id || null : null;
  const activeDojoId = selectedDojoId ?? routeDojoId;

  const dojos = getPublishedDojos({ locality: selectedLocality, query: searchQuery });
  const testimonials = getDojoTestimonials(testimonialLocality);
  const activeDojoDetails = getDojoDetailsByIdOrSlug(activeDojoId);

  const handleCloseModal = () => {
    setSelectedDojoId(null);
    if (slug) {
      navigate('/explore-dojos', { replace: true });
    }
  };

  const handleResetFilters = () => {
    setSelectedLocality('all');
    setSearchQuery('');
  };

  return (
    <>
      <DojosHeroSection config={pageConfig} />

      <section
        id="dojo-directory"
        className="bg-sand-ivory dark:bg-surface-dark pt-4 pb-section transition-colors duration-state-change"
      >
        <div className="max-w-7xl mx-auto px-page-margin">
          <DojoDirectorySection
            dojos={dojos}
            localityOptions={localityOptions}
            selectedLocality={selectedLocality}
            onSelectLocality={setSelectedLocality}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onResetFilters={handleResetFilters}
            onOpenDetails={(id) => setSelectedDojoId(id)}
          />

          <DistrictMapSection
            mapConfig={mapConfig}
            selectedLocality={selectedLocality}
            onSelectLocality={setSelectedLocality}
            onOpenDojo={(id) => setSelectedDojoId(id)}
          />
        </div>
      </section>

      <TrainingStandardsSection config={pageConfig} />

      <DojoTestimonialsSection
        testimonials={testimonials}
        localityOptions={localityOptions}
        selectedLocality={testimonialLocality}
        onSelectLocality={setTestimonialLocality}
      />

      <DojoDetailModal dojo={activeDojoDetails} onClose={handleCloseModal} />
    </>
  );
}
