/**
 * Association Recognitions & Affiliations and Athlete & Student Spotlights
 * aligned with DATAFIELD_PURI.docx Sections D & K.
 */
export const RECOGNITIONS_SECTION_CONFIG = {
  heading: 'Official Recognitions & Affiliations',
  description:
    'Puri District Wushu Association operates under recognized state and national governing bodies, ensuring every district medal, belt grading, and referee credential carries official standing. Click any card to view certifications.',
  overviewImage:
    'achievements/recognition-certificates-plaques.webp',
  overviewAlt: 'Official recognition certificates and affiliation plaques of Puri District Wushu Association',
};

export const ASSOCIATION_RECOGNITIONS = [
  {
    id: 'wao',
    recognitionAffiliationName: 'WAO District Unit',
    issuingOrganisation: 'Wushu Association of Odisha (WAO)',
    recognitionType: 'Affiliation',
    eyebrow: 'State Governing Body',
    modalTitle: 'WAO District Unit Certifications',
    description:
      'Official district governing unit for Puri under Wushu Association of Odisha, authorizing state qualifiers.',
    effectiveDate: '2024-04-01',
    expiryDate: '2028-03-31',
    evidenceCertificateImage:
      'achievements/recognition-certificates-plaques.webp',
    officialReferenceLink: '[Official Verification URL]',
    displayOrder: 1,
    publishRecognition: true,
    darkCard: false,
    icon: 'verified',
    iconColor: 'text-heritage-red dark:text-temple-gold',
    certificateItems: [
      {
        name: '[WAO District Affiliation Certificate]',
        issuer: 'Wushu Association of Odisha (WAO)',
        code: 'Reg. No. [WAO/PURI/XXXX]',
        year: '[2024–2028]',
      },
      {
        name: '[State Championship Authorization Letter]',
        issuer: 'Wushu Association of Odisha (WAO)',
        code: 'Ref. [WAO/STATE/2026]',
        year: '[2026]',
      },
    ],
  },
  {
    id: 'wai',
    recognitionAffiliationName: 'WAI National Pathway',
    issuingOrganisation: 'Wushu Association of India (WAI)',
    recognitionType: 'Recognition',
    eyebrow: 'National Federation',
    modalTitle: 'WAI National Pathway Certifications',
    description:
      'Aligned with Wushu Association of India & IWUF Taolu and Sanda competition rules and registration.',
    effectiveDate: '2024-04-01',
    expiryDate: '2028-03-31',
    evidenceCertificateImage:
      'achievements/recognition-certificates-plaques.webp',
    officialReferenceLink: '[Official Verification URL]',
    displayOrder: 2,
    publishRecognition: true,
    darkCard: false,
    icon: 'account_balance',
    iconColor: 'text-ocean-teal dark:text-temple-gold',
    certificateItems: [
      {
        name: '[WAI District Unit Alignment Certificate]',
        issuer: 'Wushu Association of India (WAI)',
        code: 'Affiliation ID [WAI/OD/PURI]',
        year: '[2024–2028]',
      },
      {
        name: '[IWUF Rules & Technical Compliance]',
        issuer: 'Wushu Association of India (WAI)',
        code: 'Taolu & Sanda Standard',
        year: '[2025]',
      },
    ],
  },
  {
    id: 'sports-dept',
    recognitionAffiliationName: 'Odisha Sports Dept.',
    issuingOrganisation: 'Dept. of Sports & Youth Services, Odisha',
    recognitionType: 'Recognition',
    eyebrow: 'State Sports Recognition',
    modalTitle: 'Odisha Sports Dept. Certifications',
    description:
      'Supporting grassroots athlete development, school talent scouting, and state-recognized merit certificates.',
    effectiveDate: '2025-01-01',
    expiryDate: null,
    evidenceCertificateImage:
      'achievements/recognition-certificates-plaques.webp',
    officialReferenceLink: '[Official Verification URL]',
    displayOrder: 3,
    publishRecognition: true,
    darkCard: false,
    icon: 'workspace_premium',
    iconColor: 'text-temple-gold',
    certificateItems: [
      {
        name: '[Odisha Sports Merit & Recognition Certificate]',
        issuer: 'Dept. of Sports & Youth Services, Odisha',
        code: 'Grant & Merit Reg. [DSYS/XXXX]',
        year: '[2025]',
      },
      {
        name: '[School & Grassroots Scouting Approval]',
        issuer: 'District Sports Office, Puri',
        code: 'Ref. [DSO/PURI/2025]',
        year: '[2025]',
      },
    ],
  },
  {
    id: 'officials',
    recognitionAffiliationName: 'Accredited Officials',
    issuingOrganisation: 'WAI Technical & Judging Committee',
    recognitionType: 'Accreditation',
    eyebrow: 'Certified Technical Panel',
    modalTitle: 'Accredited Officials & Coaches',
    description:
      'District coaching clinics and referee panels accredited for fair scoring across all age divisions.',
    effectiveDate: '2025-01-01',
    expiryDate: null,
    evidenceCertificateImage:
      'about/judges-coaches-briefing.webp',
    officialReferenceLink: '[Official Verification URL]',
    displayOrder: 4,
    publishRecognition: true,
    darkCard: true,
    icon: 'gavel',
    iconColor: 'text-temple-gold',
    certificateItems: [
      {
        name: '[WAI NIS Certified Taolu & Sanda Coaches]',
        issuer: 'Wushu Association of India & SAI',
        code: 'Coach Licenses [WAI/C/XXXX]',
        year: '[2025]',
      },
      {
        name: '[National & State Referee Accreditation]',
        issuer: 'WAI Technical & Judging Committee',
        code: 'Grade-A / State Referee Panel',
        year: '[2025]',
      },
    ],
  },
];

export const SPOTLIGHTS_SECTION_CONFIG = {
  sectionHeading: 'Athlete & Student Spotlights',
  sectionIntroduction:
    'Meet the dedicated Puri Wushu athletes leading the district on state, national, and international mats.',
};

export const ATHLETE_SPOTLIGHTS = [
  {
    id: 'spot-1',
    spotlightDisplayName: '[Champion Name]',
    spotlightCategoryLevel: 'Athlete • State & National',
    disciplineEvent: 'Taolu • Changquan & Sword',
    profilePhotograph:
      'achievements/spotlight-taolu-champion.webp',
    shortProfileSummary:
      'Multi-time Odisha State gold medalist and national squad representative training out of Puri Sadar Central Dojo.',
    achievementHighlightBadge: '[XX State • XX National Medals]',
    dojoSquadLocality: 'Puri Sadar Central Dojo',
    displayOrder: 1,
    publishSpotlight: true,
    publicVisibility: 'Public',
    consentStatus: 'Approved',
    darkCard: false,
  },
  {
    id: 'spot-2',
    spotlightDisplayName: '[Champion Name]',
    spotlightCategoryLevel: 'Athlete • National',
    disciplineEvent: 'Sanda • Free Fighting 60 kg',
    profilePhotograph:
      'achievements/spotlight-sanda-champion.webp',
    shortProfileSummary:
      'Known for sharp takedowns and ring discipline, mentoring junior Sanda fighters across Puri district camps.',
    achievementHighlightBadge: '[Senior National Medalist]',
    dojoSquadLocality: 'Nimapada Sanda Hall',
    displayOrder: 2,
    publishSpotlight: true,
    publicVisibility: 'Public',
    consentStatus: 'Approved',
    darkCard: false,
  },
  {
    id: 'spot-3',
    spotlightDisplayName: '[Student Name]',
    spotlightCategoryLevel: 'Student • Sub-Junior',
    disciplineEvent: 'Rising Star • Sub-Junior',
    profilePhotograph:
      'about/taolu-sword-training.webp',
    shortProfileSummary:
      'Breakout performer in Nanquan and staff routines, earning consecutive district and state podium finishes.',
    achievementHighlightBadge: '[Pipili & Konark Squad]',
    dojoSquadLocality: 'Pipili & Konark Squad',
    displayOrder: 3,
    publishSpotlight: true,
    publicVisibility: 'Public',
    consentStatus: 'Approved',
    darkCard: true,
  },
];
