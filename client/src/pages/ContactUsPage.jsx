import { useSearchParams } from 'react-router-dom';
import ContactDetailsCard from '../features/contact/components/ContactDetailsCard';
import ContactHeroSection from '../features/contact/components/ContactHeroSection';
import EnquiryFormCard from '../features/contact/components/EnquiryFormCard';
import LocationMapSection from '../features/contact/components/LocationMapSection';
import { getContactPageData } from '../services/contactService';

/**
 * Visitor-facing Contact Us page.
 */
export default function ContactUsPage() {
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic');
  const { info, addressAndMap, contacts, socials, formConfig } = getContactPageData();

  return (
    <>
      <ContactHeroSection info={info}>
        <ContactDetailsCard
          info={info}
          addressAndMap={addressAndMap}
          contacts={contacts}
          socials={socials}
        />
        <EnquiryFormCard config={formConfig} initialTopic={initialTopic} />
      </ContactHeroSection>

      <LocationMapSection addressAndMap={addressAndMap} />
    </>
  );
}
