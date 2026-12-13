/**
 * FAQs Hero, Published Q&A Items, and Ask a Question Form Configuration
 * aligned with DATAFIELD_PURI.docx Section I.
 */
export const FAQS_HERO_CONFIG = {
  eyebrow: 'Help & Guidance',
  headingPrimary: 'Frequently Asked',
  headingAccent: 'Questions',
  subtitle:
    'Clear answers on admissions, Taolu and Sanda training, district selection trials, affiliated dojos, and association governance.',
  backgroundImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrCAKCruVW2EorBAgJht6d4crGZjldCGI5i-VVbAMiBsFlIyhrao3pcnzWfyCO9yiHc19KXE7bXpLuMk8lsFQY9sZ2RIrdcjNyy2PFn4sqvddNmL-9mTMqoIuqSd-7vv2LS3-WajnAANkSJf93jYGjzgKKkq6orZSyPL7K2T85iAhfC198ito2MCHiYGws8rnSXCLBcpPLhptdOpObD-OCVuXW05k41Lnz3LQjrsapwBH5k4DENSmqCTZ8OScPZDD6-G3arX',
  backgroundAlt: 'Puri District Wushu Association athletes',
};

export const FAQ_CATEGORIES = [
  'Admissions & Training',
  'Competitions & Trials',
  'Dojos & Timings',
  'Governance & Affiliation',
];

export const FAQ_ITEMS = [
  {
    id: 'faq-01',
    faqCategory: 'Admissions & Training',
    question: 'How can I join Wushu training in Puri district?',
    answer:
      'Visit the Explore Dojos page to select a training centre near Puri Sadar, Konark, Pipili, or Nimapada. You can register for a trial class directly from a dojo card or submit an enquiry on our Contact Us page.',
    displayOrder: 1,
    publishAnswer: true,
  },
  {
    id: 'faq-02',
    faqCategory: 'Admissions & Training',
    question: 'What age groups and disciplines are offered?',
    answer:
      'Affiliated dojos train Sub-Junior (U-12 & U-14), Junior (U-18), and Senior athletes across both Taolu (bare-hand forms & traditional weapons) and Sanda (full-contact lei tai sparring).',
    displayOrder: 2,
    publishAnswer: true,
  },
  {
    id: 'faq-03',
    faqCategory: 'Dojos & Timings',
    question: 'What are the training days and batch timings at Puri dojos?',
    answer:
      'Most Puri district centres run morning and evening sessions 5 to 6 days a week, with weekend technical clinics. Check each dojo’s Coach & Info view on the Explore Dojos page for exact batch hours and training days.',
    displayOrder: 3,
    publishAnswer: true,
  },
  {
    id: 'faq-04',
    faqCategory: 'Competitions & Trials',
    question: 'How are athletes selected for Odisha State and National Championships?',
    answer:
      'Athletes qualify through the annual Puri District Wushu Championship and official District Selection Trials conducted by WAO-accredited judges. Selected athletes receive WAO athlete ID cards and attend pre-state coaching camps.',
    displayOrder: 4,
    publishAnswer: true,
  },
  {
    id: 'faq-05',
    faqCategory: 'Governance & Affiliation',
    question: 'Is Puri District Wushu Association officially recognized?',
    answer:
      'Yes. Puri District Wushu Association is the recognized district governing body affiliated with the Wushu Association of Odisha (WAO) and aligned with the Wushu Association of India (WAI) and IWUF rules.',
    displayOrder: 5,
    publishAnswer: true,
  },
  {
    id: 'faq-06',
    faqCategory: 'Governance & Affiliation',
    question: 'How can a Wushu club or school apply for district affiliation?',
    answer:
      'Coaches or school administrators can submit an affiliation request via the Contact Us form under "Get Your Dojo Featured" or write directly to the General Secretary at [secretary@example.org].',
    displayOrder: 6,
    publishAnswer: true,
  },
];

export const ASK_QUESTION_FORM_CONFIG = {
  eyebrow: 'Still Have a Question?',
  formHeading: 'Ask a Question',
  formInstruction:
    'Send your question to the Puri District Wushu Association secretariat and our team will respond promptly.',
  questionCategoryOptions: FAQ_CATEGORIES,
  nameFieldEnabled: true,
  emailFieldEnabled: true,
  confirmationMessage: 'Thank you — your question has been submitted.',
  formEnabled: true,
};
