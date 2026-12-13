/**
 * Association Recognitions & Affiliations and Athlete & Student Spotlights
 * aligned with DATAFIELD_PURI.docx Sections D & K.
 */
export const RECOGNITIONS_SECTION_CONFIG = {
  heading: 'Official Recognitions & Affiliations',
  description:
    'Puri District Wushu Association operates under recognized state and national governing bodies, ensuring every district medal, belt grading, and referee credential carries official standing. Click any card to view certifications.',
  overviewImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrBJCB_tWVuf8kEYMyxf-DhCKH_h9UnHGBq77kJ4FrUEcVm1Kdl4L5ura_j5FMfPi7yrUlbAhiZnol1Nx91jS_cb950Plt2kXl_LGBrSxJBmjVdVf6mwj-r4BrN5Uv60vFZCnciVYHRhXTECsYxa68UcBnrrjpkrv_3co4WDPZTCVdQhgTM5EOmoY34ns2_MhCFX4P-hnlNAryE4vmkVS8aMByQQx94sp4WYUlJAyOzQgdb3CQuE5R5yx_oumIGuA8KFMInoOl8-lvBd',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBJCB_tWVuf8kEYMyxf-DhCKH_h9UnHGBq77kJ4FrUEcVm1Kdl4L5ura_j5FMfPi7yrUlbAhiZnol1Nx91jS_cb950Plt2kXl_LGBrSxJBmjVdVf6mwj-r4BrN5Uv60vFZCnciVYHRhXTECsYxa68UcBnrrjpkrv_3co4WDPZTCVdQhgTM5EOmoY34ns2_MhCFX4P-hnlNAryE4vmkVS8aMByQQx94sp4WYUlJAyOzQgdb3CQuE5R5yx_oumIGuA8KFMInoOl8-lvBd',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBJCB_tWVuf8kEYMyxf-DhCKH_h9UnHGBq77kJ4FrUEcVm1Kdl4L5ura_j5FMfPi7yrUlbAhiZnol1Nx91jS_cb950Plt2kXl_LGBrSxJBmjVdVf6mwj-r4BrN5Uv60vFZCnciVYHRhXTECsYxa68UcBnrrjpkrv_3co4WDPZTCVdQhgTM5EOmoY34ns2_MhCFX4P-hnlNAryE4vmkVS8aMByQQx94sp4WYUlJAyOzQgdb3CQuE5R5yx_oumIGuA8KFMInoOl8-lvBd',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBJCB_tWVuf8kEYMyxf-DhCKH_h9UnHGBq77kJ4FrUEcVm1Kdl4L5ura_j5FMfPi7yrUlbAhiZnol1Nx91jS_cb950Plt2kXl_LGBrSxJBmjVdVf6mwj-r4BrN5Uv60vFZCnciVYHRhXTECsYxa68UcBnrrjpkrv_3co4WDPZTCVdQhgTM5EOmoY34ns2_MhCFX4P-hnlNAryE4vmkVS8aMByQQx94sp4WYUlJAyOzQgdb3CQuE5R5yx_oumIGuA8KFMInoOl8-lvBd',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBXvcbJXFxxNGCcSZozHUNBV3Yb9zbnofO1h87zaACkkOzIHJ2-D8yFqhwox5-LYhcZOr5pFBWNgX2fEBOnaCGgzw3ubXsOei--3c0E8EU5BSv6D2p2LhURPbT0fMkyD1gaATfNbNXKHWyOdl_ZbHFMhst_Mv7fsA0APx4Zw2Up0sDOiAKo5rxPCkPpuxHHY32XG7TQsxDbsHhVxOvpMufxGXfYhGToMIx5OO06nOpZmbA4MFjb1394AvT6MxZ5cFKnBsKwyw',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrB4ZJtUO9a658XTx84J7ZuKPNLopBHMKpYvVoZsU2Udh8ztYz-VdpE_glPjAJxaP0lnFX8t05cFCKmw0v65lveLbQ-tZW1gHfp-4F9tZDoAQz6eqR1GSvc1_vBNmMquqUSU0kqefl9vcgr1ZbbrwiQ6ajzrcn-y4NViurynLYkYiJhrnNJcEXYJXRdO8MKCsmzgA9ZCgvFrDmLb5KEY5sDr3PhhoOQFI-6WMLjCWCbcNv184EkZfDfnBUIoupguE4dPctU',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrD7QJvuYuTPgeRpKZuvccRzWcShFf-g2vxgyaqekkwB7zHSumWmQ5qIcdRoYP03eY5VKCAfy-7no3FaUwi43Ga7RirLBPCxXKZJDZ6St-Lj_bVWnnHzHsuGE6YRfRxsn0REXYxpmwuY6QDDyvT4RW93iB0MViiULxqxhkTi7OqkdcLI8upoZpsI-LngLNbKqyNh64QNSN24ISsLduAeHXcdReWeLw38B8ZwTSJvCzwYm3-ujXD7CPNAmJ55r4qxb9H7ZQI',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrD7dLI3kLTCGuzHidxLXmiGHCTvIUB-uTKjiONA8Zc2xzQNEohxEUVhqWjHnHUsVS4psuwEmvUDFNV1iMPYg74NHUddYGEiKa7a5RWeOvhLBYgO-tDGeW-6EA9ERJgJfc3dcKVFs5YdEcdIbG-ylEtqguZoT3qQc7VVjrf1d66VhwpoBzZIoidkLBX9l7RE0Ejh30RjcOnC1Z6VDkySdvRE-TZWZ17agVkQIO1NgvkyUxFeGEzjCHqpQgMSVY75gI_g',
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
