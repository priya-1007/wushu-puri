import emblemLogo from '../assets/images/emblem-logo.webp';

/**
 * Global Website Elements aligned with DATAFIELD_PURI.docx Section J.
 * Unverified values remain clearly marked placeholders pending official association confirmation.
 */
export const NAVBAR_CONFIG = {
  associationLogo: emblemLogo,
  associationLogoAlt: 'Puri District Wushu Association official emblem',
  associationNameInNavbar: 'Puri District Wushu Association',
  associationLocationSubtext: 'Odisha, India',
  navbarAnnouncementLabel: 'Latest Updates',
  headerMessage: '',
  showHeaderMessage: false,
  alsoShowHeaderMessageInLiveUpdates: false,
  joinUsButtonLabel: 'Join Us',
  joinUsButtonDestination: '/contact-us',
  showJoinUsButton: true,
  navigationItems: [
    {
      id: 'nav-home',
      label: 'Home',
      destination: '/',
      displayOrder: 1,
      showNavigationItem: true,
      parentNavigationItem: null,
    },
    {
      id: 'nav-about',
      label: 'About Us',
      destination: '/about-us',
      displayOrder: 2,
      showNavigationItem: true,
      parentNavigationItem: null,
    },
    {
      id: 'nav-news',
      label: 'News',
      destination: '/news',
      displayOrder: 3,
      showNavigationItem: true,
      parentNavigationItem: null,
    },
    {
      id: 'nav-events',
      label: 'Events',
      destination: '/events',
      displayOrder: 4,
      showNavigationItem: true,
      parentNavigationItem: null,
    },
    {
      id: 'nav-achievements',
      label: 'Achievements',
      destination: '/achievements',
      displayOrder: 5,
      showNavigationItem: true,
      parentNavigationItem: null,
    },
    {
      id: 'nav-gallery',
      label: 'Gallery',
      destination: '/gallery',
      displayOrder: 6,
      showNavigationItem: true,
      parentNavigationItem: null,
    },
    {
      id: 'nav-contact',
      label: 'Contact Us',
      destination: '/contact-us',
      displayOrder: 7,
      showNavigationItem: true,
      parentNavigationItem: null,
    },
    {
      id: 'nav-dojos',
      label: 'Explore Dojos',
      destination: '/explore-dojos',
      displayOrder: 8,
      showNavigationItem: true,
      parentNavigationItem: 'More',
    },
    {
      id: 'nav-faqs',
      label: 'FAQs',
      destination: '/faqs',
      displayOrder: 9,
      showNavigationItem: true,
      parentNavigationItem: 'More',
    },
  ],
};

export const FOOTER_CONFIG = {
  brandTitle: 'Puri Wushu',
  footerLogo: emblemLogo,
  footerLogoAlt: 'Puri Wushu emblem',
  footerAssociationSummary:
    'Official District Wushu Association for Puri, Odisha. Affiliated with Wushu Association of Odisha.',
  footerLinkGroupHeading: 'Quick Links',
  quickLinks: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about-us' },
    { label: 'News & Updates', to: '/news' },
    { label: 'Events & Camps', to: '/events' },
    { label: 'Achievements', to: '/achievements' },
    { label: 'Photo Gallery', to: '/gallery' },
    { label: 'Explore Dojos', to: '/explore-dojos' },
    { label: 'FAQs', to: '/faqs' },
  ],
  footerAddressLine: '[Verified office address], Puri, Odisha',
  footerContactLines: ['+91 XXXXX XXXXX (placeholder)', 'contact@example.org (placeholder)'],
  socialLinks: [
    {
      platform: 'Instagram',
      label: 'Follow us on Instagram',
      url: 'https://www.instagram.com/puriwushu',
    },
    {
      platform: 'Facebook',
      label: 'Follow us on Facebook',
      url: 'https://www.facebook.com/puriwushu',
    },
    {
      platform: 'YouTube',
      label: 'Watch on YouTube',
      url: 'https://www.youtube.com/@puriwushu',
    },
  ],
  copyrightLegalWording: `© ${new Date().getFullYear()} Puri District Wushu Association, Odisha. All Rights Reserved.`,
  affiliationNote: 'Affiliated with Wushu Association of Odisha',
};
