/**
 * Contact Us Page Data Schema
 * aligned with DATAFIELD_PURI.docx Section H.
 * Uses clearly marked placeholders for unverified office phone, email, and exact street address.
 */
export const ASSOCIATION_CONTACT_INFO = {
  headingPrimary: 'Connect With',
  headingAccent: 'Puri Wushu',
  contactSectionHeading: 'Association Contact Details',
  contactIntroduction:
    'Reach out for training admissions, competition entries, association membership, or featuring your affiliated dojo.',
  officeAssociationDisplayName: 'Puri District Wushu Association Secretariat',
  officeHours: 'Mon – Sat: 9:30 AM – 6:30 PM',
  heroBackgroundImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrDzRm-ppL3s9zeYhns7BkXfZ_y4TI5b7hsxr2DmOjRwUlGb-utAnKa-eiIfsV6TsLxlYoQ_lYl74PXGQLA1bpslN8svCJkhz1WNGd_f910hd3PqCCCzX2h3EQR9jv8vkWCaMzjg_yiePT-m3lmNfbg-zwRKX94Mq4HXchutjUAKjywsK2AvQ4mhRvZ-kxViosZZQwR-bsHCkjXrZxAKQ2wh0Oq_kad18Zi1F2jyGfTJOJUaemmcfoo_TYah_o0',
  heroBackgroundAlt: 'Sunlit Wushu training hall in Puri, Odisha',
};

export const ADDRESS_AND_MAP = {
  addressLine: '[Verified office address]',
  locality: 'Stadium Road Area',
  district: 'Puri',
  state: 'Odisha',
  postalCode: '752001',
  formattedAddress: '[Verified office address], Puri, Odisha 752001',
  coordinatesLabel: '[19.8135° N, 85.8312° E] • Puri District Headquarters',
  description:
    'Located in central Puri, Odisha, accessible from Puri Railway Station and Grand Road.',
  mapEmbedLink: 'https://maps.google.com/?q=Puri,Odisha+752001',
  mapDisplayEnabled: true,
};

export const PHONE_AND_EMAIL_LIST = [
  {
    id: 'contact-phone',
    contactLabel: 'Phone Number',
    phoneNumber: '+91-XXXXXXXXXX',
    emailAddress: null,
    preferredContactMethod: 'Phone Call',
    displayOrder: 1,
    showContact: true,
  },
  {
    id: 'contact-email',
    contactLabel: 'Email',
    phoneNumber: null,
    emailAddress: 'contact@example.org',
    preferredContactMethod: 'Email',
    displayOrder: 2,
    showContact: true,
  },
];

export const SOCIAL_MEDIA_LINKS = [
  {
    id: 'soc-instagram',
    platform: 'Instagram',
    profileDisplayLabel: 'Follow us on Instagram',
    profileUrl: 'https://www.instagram.com/puriwushu',
    displayOrder: 1,
    showLink: true,
  },
  {
    id: 'soc-facebook',
    platform: 'Facebook',
    profileDisplayLabel: 'Follow us on Facebook',
    profileUrl: 'https://www.facebook.com/puriwushu',
    displayOrder: 2,
    showLink: true,
  },
  {
    id: 'soc-youtube',
    platform: 'YouTube',
    profileDisplayLabel: 'Subscribe on YouTube',
    profileUrl: 'https://www.youtube.com/@puriwushu',
    displayOrder: 3,
    showLink: true,
  },
];

export const CONTACT_FORM_CONFIG = {
  eyebrow: 'Send a Message',
  formHeading: 'Enquiry Form',
  introductoryInstruction:
    'Share your training interest, competition enquiry, or dojo affiliation request below.',
  enquiryTopicOptions: [
    'General Enquiry',
    'Training Information',
    'Competition Information',
    'Association Membership',
    'Get Your Dojo Featured',
    'Other',
  ],
  phoneFieldEnabled: true,
  enquiryEmailRecipient: 'contact@example.org',
  confirmationMessage: 'Thank you — your enquiry has been recorded.',
  privacyConsentWording:
    'I consent to Puri District Wushu Association using these details solely to respond to my enquiry in accordance with association privacy guidelines.',
  formEnabled: true,
  preferredContactMethodOptions: ['Phone Call', 'Email', 'WhatsApp'],
  showPreferredContactMethodField: true,
};
