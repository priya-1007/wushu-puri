export const NAVBAR_LOGO_ONE_SCHEMA = {
  word: 'navbar_logo',
  title: 'Shared Association Logo',
  subtitle: 'Single logo emblem shared across both the global Navbar and Footer.',
  sharedNote:
    'Saving a new emblem here immediately updates both Navbar and Footer on every public page.',
  fields: [
    {
      path: 'organizationName',
      label: 'Association Name (Navbar & Footer Brand)',
      required: true,
      maxLength: 100,
    },
    {
      path: 'imageUrl',
      altPath: 'imageAlt',
      label: 'Association Emblem (192x192 WebP, max 2 MB)',
      type: 'image',
      preset: 'emblem',
      required: true,
    },
  ],
};

export const NAVBAR_ONE_SCHEMA = {
  word: 'navbar',
  title: 'Navbar Labels & Announcement Banner',
  subtitle: 'Header announcement strip, subtext, CTA label, and fixed route labels.',
  fields: [
    { path: 'associationLocationSubtext', label: 'Location Subtext', maxLength: 80 },
    { path: 'navbarAnnouncementLabel', label: 'Announcement Tag Label', maxLength: 40 },
    { path: 'headerMessage', label: 'Header Announcement Message', maxLength: 200 },
    { path: 'joinUsButtonLabel', label: 'Join Us Button Label', maxLength: 40 },
    { path: 'joinUsButtonDestination', label: 'Join Us Button Route', maxLength: 100 },
  ],
};

export const FOOTER_ONE_SCHEMA = {
  word: 'footer',
  title: 'Footer Content',
  subtitle:
    'Association tagline and legal wording; logo, links, and contact details reuse single sources.',
  sharedNote:
    'Footer Logo comes from Shared Association Logo, Quick Links from Navbar labels, and Address/Phone/Email/Social from Contact Details.',
  fields: [
    {
      path: 'footerAssociationSummary',
      label: 'Association Summary',
      type: 'textarea',
      maxLength: 300,
    },
    { path: 'footerLinkGroupHeading', label: 'Quick Links Column Heading', maxLength: 60 },
    {
      path: 'copyrightLegalWording',
      label: 'Copyright Legal Wording',
      required: true,
      maxLength: 160,
    },
    { path: 'affiliationNote', label: 'WAO / WAI Affiliation Note', maxLength: 160 },
  ],
};
