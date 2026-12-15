export const ASSOCIATION_ADDRESS_ONE_SCHEMA = {
  word: 'association_address',
  title: 'Contact Address & Channels',
  subtitle: 'Single source of truth for Contact Us and the global Footer.',
  sharedNote:
    'Footer automatically reads this address, office hours, phone/email channels, and social links.',
  fields: [
    {
      path: 'officeAssociationDisplayName',
      label: 'Office Display Name',
      required: true,
      maxLength: 140,
    },
    { path: 'officeHours', label: 'Office Hours', maxLength: 120 },
    { path: 'addressLine', label: 'Street / Building Line', required: true, maxLength: 200 },
    { path: 'locality', label: 'Locality', maxLength: 100 },
    { path: 'district', label: 'District', maxLength: 80 },
    { path: 'state', label: 'State', maxLength: 80 },
    { path: 'postalCode', label: 'PIN Code', maxLength: 20 },
    {
      path: 'formattedAddress',
      label: 'Formatted Full Address (Footer Display)',
      required: true,
      maxLength: 260,
    },
  ],
};

export const LOCATION_ONE_SCHEMA = {
  word: 'location',
  title: 'Location & Map Embed',
  fields: [
    {
      path: 'coordinatesLabel',
      label: 'Coordinates Label (e.g. 19.8135 N, 85.8312 E)',
      maxLength: 80,
    },
    { path: 'description', label: 'Directions Summary', type: 'textarea', maxLength: 350 },
    { path: 'mapEmbedLink', label: 'Google Maps Embed / Share Link', maxLength: 400 },
  ],
};

export const SEND_ENQUIRY_ONE_SCHEMA = {
  word: 'send_enquiry',
  title: 'Send Enquiry Form Config',
  subtitle: 'Approved enquiry topics are enforced as a strict server allowlist.',
  fields: [
    { path: 'eyebrow', label: 'Eyebrow Text', maxLength: 60 },
    { path: 'formHeading', label: 'Form Heading', required: true, maxLength: 100 },
    {
      path: 'introductoryInstruction',
      label: 'Instruction Text',
      type: 'textarea',
      maxLength: 300,
    },
    {
      path: 'enquiryTopicOptions',
      label: 'Approved Enquiry Topics (comma-separated)',
      type: 'tags',
    },
    {
      path: 'preferredContactMethodOptions',
      label: 'Contact Methods (comma-separated)',
      type: 'tags',
    },
    { path: 'confirmationMessage', label: 'Confirmation Message', maxLength: 240 },
    {
      path: 'privacyConsentWording',
      label: 'Privacy Consent Text',
      type: 'textarea',
      maxLength: 300,
    },
  ],
};

export const FAQS_SCHEMA = {
  word: 'faqs',
  title: 'FAQs',
  singularLabel: 'FAQ',
  columns: [
    { key: 'question', label: 'Question' },
    { key: 'faqCategory', label: 'Category' },
    { key: 'displayOrder', label: 'Order' },
  ],
  getItemLabel: (item) => item.question,
  fields: [
    {
      key: 'faqCategory',
      label: 'FAQ Category',
      type: 'select',
      required: true,
      options: [
        'Admissions & Training',
        'Gear & Uniform',
        'Competitions & Eligibility',
        'Safety & Conduct',
      ],
    },
    { key: 'question', label: 'Question', required: true, maxLength: 260 },
    { key: 'answer', label: 'Answer', type: 'textarea', required: true, maxLength: 1500 },
    { key: 'displayOrder', label: 'Display Order', type: 'number' },
  ],
};

export const QUESTION_FORM_ONE_SCHEMA = {
  word: 'question_form',
  title: 'Ask a Question Form Config',
  subtitle: 'Approved categories are enforced on visitor FAQ submissions.',
  fields: [
    { path: 'eyebrow', label: 'Eyebrow Text', maxLength: 60 },
    { path: 'formHeading', label: 'Form Heading', required: true, maxLength: 100 },
    { path: 'formInstruction', label: 'Instruction Text', type: 'textarea', maxLength: 300 },
    {
      path: 'questionCategoryOptions',
      label: 'Approved Categories (comma-separated)',
      type: 'tags',
    },
    { path: 'confirmationMessage', label: 'Confirmation Message', maxLength: 240 },
  ],
};
