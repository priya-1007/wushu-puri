import { DOJOS_PAGE_CONFIG, DOJO_RECORDS } from './dojosData.js';

/**
 * Coach profiles, dojo-specific gallery items, and approved testimonials linked to DOJO_RECORDS.
 */
export const DOJO_COACHES = [
  {
    id: 'coach-puri-1',
    coachName: '[Head Coach Name]',
    coachRole: 'Head Coach',
    trainingCentreId: 'puri-sadar',
    disciplinesCoached: 'Taolu',
    coachingQualification: 'NIS Diploma in Wushu & WAI Level-2',
    coachingExperienceYears: 12,
    shortProfile:
      'Leads district Taolu bare-hand and weapon form preparation for state and national podium contenders.',
    coachPhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrCjPcETMNt4JfZ6EiObvdurQAdLe6zcYLmQ-AF4yBm8qQR5tVZRBz_gjoIpoPExsnnp_t8MUh8uEDaBd6B9mYgZ87lSzDDvLY_eKrP-1VWCIRT4fI0L-GEg9fqly6TGYL5jvz5Sw7_kZAzPBtFmV3f_q6tVzfxFc-EAXtWn73UPhzFVH6q45Pk-YmMwio0EXon-mUJH1CFo-M1PcqkXo-RbQU8Mc5jP3NRzi521-4JYV1qz3iyDviocB5LyGQ',
    contactPhone: '[Private]',
    contactEmail: 'private@example.org',
    showContactPhonePublicly: false,
    showContactEmailPublicly: false,
    showCoachProfile: true,
    displayOrder: 1,
  },
  {
    id: 'coach-puri-2',
    coachName: '[Assistant Coach Name]',
    coachRole: 'Assistant Coach',
    trainingCentreId: 'puri-sadar',
    disciplinesCoached: 'Sanda',
    coachingQualification: 'WAO Accredited Sanda Coach & Referee',
    coachingExperienceYears: 9,
    shortProfile:
      'Specializes in lei tai ring strategy, takedown defense, and weight-division conditioning.',
    coachPhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrDTPObyMG-efEqXKxY5Kp9i8-jHoTwBf8JFO9EZISYBoxSZo_Jj3xZdoo0A3aq6q7F3SzYTqBjE8W_fWmyqXnmlmC23sGeTLT_5kqYoixiXiaQ8oH1AA7tThOtpM6546ZOnpGe8RbCO1muWQVWNELleMEHZPzyNTgIXBv3h7KignqMnNwa8efhLKGep0l7mlvQWl1pruDqjnGLgiFlN61RsItMwzI0hDjeX3M1-k3Z0RbThdanpfVV63aAfDQ',
    contactPhone: '[Private]',
    contactEmail: 'private@example.org',
    showContactPhonePublicly: false,
    showContactEmailPublicly: false,
    showCoachProfile: true,
    displayOrder: 2,
  },
  {
    id: 'coach-konark-1',
    coachName: '[Konark Head Coach]',
    coachRole: 'Head Coach',
    trainingCentreId: 'konark',
    disciplinesCoached: 'Both',
    coachingQualification: 'WAO State Certified Wushu Instructor',
    coachingExperienceYears: 8,
    shortProfile:
      'Guides coastal athletes from foundational stances to district-level Changquan and Taijiquan forms.',
    coachPhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrCjPcETMNt4JfZ6EiObvdurQAdLe6zcYLmQ-AF4yBm8qQR5tVZRBz_gjoIpoPExsnnp_t8MUh8uEDaBd6B9mYgZ87lSzDDvLY_eKrP-1VWCIRT4fI0L-GEg9fqly6TGYL5jvz5Sw7_kZAzPBtFmV3f_q6tVzfxFc-EAXtWn73UPhzFVH6q45Pk-YmMwio0EXon-mUJH1CFo-M1PcqkXo-RbQU8Mc5jP3NRzi521-4JYV1qz3iyDviocB5LyGQ',
    contactPhone: '[Private]',
    contactEmail: 'private@example.org',
    showContactPhonePublicly: false,
    showContactEmailPublicly: false,
    showCoachProfile: true,
    displayOrder: 1,
  },
  {
    id: 'coach-konark-2',
    coachName: '[Konark Assistant Coach]',
    coachRole: 'Coach',
    trainingCentreId: 'konark',
    disciplinesCoached: 'Taolu',
    coachingQualification: 'District Level Coaching Certificate',
    coachingExperienceYears: 5,
    shortProfile:
      'Focuses on youth flexibility, basic kicks, and school-level beginner onboarding.',
    coachPhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrAwZm6aCJahyib90tSPxJOzpC18Ovhw9d2lyfxvMJpa3Seu0kCDkwhAMKC3xP_eZUFCAkCQg47TEWhijnStsnv4tGkQDNlv50KkttlpbtbStajRf6o6rsFVzE0v0VS8R-obFkr92EIdEQVKhIam0QyAtihes7lKUI-V3cGZJpBgTkqBf2DdP1BOtMkpvNfseoMY_3guZDnuX8ZU4eLOEDqFFjgQcmyL6Yz2baSZWhZ2L2pGBxnaUdRvu5jW6u6x',
    contactPhone: '[Private]',
    contactEmail: 'private@example.org',
    showContactPhonePublicly: false,
    showContactEmailPublicly: false,
    showCoachProfile: true,
    displayOrder: 2,
  },
  {
    id: 'coach-pipili-1',
    coachName: '[Pipili Head Coach]',
    coachRole: 'Head Coach',
    trainingCentreId: 'pipili',
    disciplinesCoached: 'Taolu',
    coachingQualification: 'WAI National Coaching Seminar Graduate',
    coachingExperienceYears: 7,
    shortProfile:
      'Mentors Sub-Junior and Junior Taolu athletes on jumping kicks, balance, and competition form execution.',
    coachPhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrAwZm6aCJahyib90tSPxJOzpC18Ovhw9d2lyfxvMJpa3Seu0kCDkwhAMKC3xP_eZUFCAkCQg47TEWhijnStsnv4tGkQDNlv50KkttlpbtbStajRf6o6rsFVzE0v0VS8R-obFkr92EIdEQVKhIam0QyAtihes7lKUI-V3cGZJpBgTkqBf2DdP1BOtMkpvNfseoMY_3guZDnuX8ZU4eLOEDqFFjgQcmyL6Yz2baSZWhZ2L2pGBxnaUdRvu5jW6u6x',
    contactPhone: '[Private]',
    contactEmail: 'private@example.org',
    showContactPhonePublicly: false,
    showContactEmailPublicly: false,
    showCoachProfile: true,
    displayOrder: 1,
  },
  {
    id: 'coach-pipili-2',
    coachName: '[Pipili Technical Coach]',
    coachRole: 'Assistant Coach',
    trainingCentreId: 'pipili',
    disciplinesCoached: 'Both',
    coachingQualification: 'WAO District Referee & Form Judge',
    coachingExperienceYears: 6,
    shortProfile:
      'Oversees competition scoring rules, form deductions, and weekend technical clinics.',
    coachPhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrCuEfBVKvX-76FE01KGk7acUFDNHCnrLiPGcfxDRmCitx6LIKDs67hPaGRJmEi7x3xRGryczgsSrQLsQ43Ieu0F2crTq43f0PQnMbZhO5wfmwIdc7sLvuEW7yLbDoFmQDaLSr-jBbd_p0gwJ8WMgIDf8z4XU3arRDgFVRvQjcBrwOWVwUK_eJMyKvi4pBRFvRGIeMFko8LORX2hAuD4gnMvABbpFud1y7pWRNHvJIUmRfyn6X41-i9D1spea33y',
    contactPhone: '[Private]',
    contactEmail: 'private@example.org',
    showContactPhonePublicly: false,
    showContactEmailPublicly: false,
    showCoachProfile: true,
    displayOrder: 2,
  },
  {
    id: 'coach-nimapada-1',
    coachName: '[Nimapada Head Coach]',
    coachRole: 'Head Coach',
    trainingCentreId: 'nimapada',
    disciplinesCoached: 'Sanda',
    coachingQualification: 'State Panel Sanda Coach • WAO Certified',
    coachingExperienceYears: 10,
    shortProfile:
      'Directs full-contact Sanda sparring, clinch throws, and tactical bout preparation for state squads.',
    coachPhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrDTPObyMG-efEqXKxY5Kp9i8-jHoTwBf8JFO9EZISYBoxSZo_Jj3xZdoo0A3aq6q7F3SzYTqBjE8W_fWmyqXnmlmC23sGeTLT_5kqYoixiXiaQ8oH1AA7tThOtpM6546ZOnpGe8RbCO1muWQVWNELleMEHZPzyNTgIXBv3h7KignqMnNwa8efhLKGep0l7mlvQWl1pruDqjnGLgiFlN61RsItMwzI0hDjeX3M1-k3Z0RbThdanpfVV63aAfDQ',
    contactPhone: '[Private]',
    contactEmail: 'private@example.org',
    showContactPhonePublicly: false,
    showContactEmailPublicly: false,
    showCoachProfile: true,
    displayOrder: 1,
  },
  {
    id: 'coach-nimapada-2',
    coachName: '[Conditioning Coach]',
    coachRole: 'Coach',
    trainingCentreId: 'nimapada',
    disciplinesCoached: 'Sanda',
    coachingQualification: 'Certified Strength & Conditioning Trainer',
    coachingExperienceYears: 6,
    shortProfile:
      'Runs heavy-bag padwork, agility ladders, and weight-class endurance programming.',
    coachPhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrAwZm6aCJahyib90tSPxJOzpC18Ovhw9d2lyfxvMJpa3Seu0kCDkwhAMKC3xP_eZUFCAkCQg47TEWhijnStsnv4tGkQDNlv50KkttlpbtbStajRf6o6rsFVzE0v0VS8R-obFkr92EIdEQVKhIam0QyAtihes7lKUI-V3cGZJpBgTkqBf2DdP1BOtMkpvNfseoMY_3guZDnuX8ZU4eLOEDqFFjgQcmyL6Yz2baSZWhZ2L2pGBxnaUdRvu5jW6u6x',
    contactPhone: '[Private]',
    contactEmail: 'private@example.org',
    showContactPhonePublicly: false,
    showContactEmailPublicly: false,
    showCoachProfile: true,
    displayOrder: 2,
  },
];

export const DOJO_GALLERY_ITEMS = [
  {
    id: 'dg-puri-1',
    dojoId: 'puri-sadar',
    galleryItemTitle: 'Evening Taolu & Sanda Floor Session',
    mediaThumbnail: DOJO_RECORDS[0].cardPhotograph,
    mediaType: 'Photograph',
    displayOrder: 1,
  },
  {
    id: 'dg-puri-2',
    dojoId: 'puri-sadar',
    galleryItemTitle: 'Elevated Sanda Lei Tai Training Platform',
    mediaThumbnail: DOJOS_PAGE_CONFIG.trainingStandardsImage,
    mediaType: 'Photograph',
    displayOrder: 2,
  },
  {
    id: 'dg-puri-3',
    dojoId: 'puri-sadar',
    galleryItemTitle: 'Traditional Wushu Weaponry Wall',
    mediaThumbnail:
      'https://lh3.googleusercontent.com/aida/ALJJyrAxYbXlQWNtnWCYK5CN0dHZj0EkrbONGOJNB-zu_4sLplX7p35M8PpJ7sh4ttraxl4xJZ1VwUEVmSdKEf3O3m9hCVcY3k9LLqjpEPDGO4rDq0aI2PtR74UArIVMc_G7km5xUWoe1VUsGueJdxm5cr4cTxsiu9r0eWBpiZDOnW0bCDhVqwZCp2UDtQv6KCvaffIXC8tuToX-iBNrtAU3QyZyjV0zSFtZ3wYID3HgDE5f8pB2Og20agj9qPTE5AVyiXI',
    mediaType: 'Photograph',
    displayOrder: 3,
  },
  {
    id: 'dg-konark-1',
    dojoId: 'konark',
    galleryItemTitle: 'Sunlit Coastal Training Hall, Konark',
    mediaThumbnail: DOJO_RECORDS[1].cardPhotograph,
    mediaType: 'Photograph',
    displayOrder: 1,
  },
  {
    id: 'dg-konark-2',
    dojoId: 'konark',
    galleryItemTitle: 'Traditional Staff & Weaponry Practice',
    mediaThumbnail:
      'https://lh3.googleusercontent.com/aida/ALJJyrAhrxvGvuBx5q5JrVqKzfB4efa2KD0wYnjAQ5y8RyNPJ7Ap4GV-Zq_9N8CYqtD_C6EPC1iX4ohAMsOFfE5tBwlGfCOYU5Wmplrz-ediUli-g2d6fIdf-I9Y9T39kNjhQG3CvX3DGXe6JYWQBoy8aGIiHLyszAOK1GTy3cEO7xPJoHESvTOAZvPEWdPh-PVETkdMPbWNsfIfEBSnON7viaLtEYBy1WGfDYuANpCofNU_WyW7DhaMvOtcuA',
    mediaType: 'Photograph',
    displayOrder: 2,
  },
  {
    id: 'dg-pipili-1',
    dojoId: 'pipili',
    galleryItemTitle: 'Youth Flexibility & Stance Lineup, Pipili',
    mediaThumbnail: DOJO_RECORDS[2].cardPhotograph,
    mediaType: 'Photograph',
    displayOrder: 1,
  },
  {
    id: 'dg-pipili-2',
    dojoId: 'pipili',
    galleryItemTitle: 'Sub-Junior Salutation & Discipline',
    mediaThumbnail:
      'https://lh3.googleusercontent.com/aida/ALJJyrB2TeeHlTpTFtDW7XVdPq1MMixOVkj9rEqx9rcYNPkIGZ9k0EJE6BouYnmKD585b4tJ-CI0qmTJgW-2xGpys-gmVVsX2g1IEp0cfxAddi2-OsfNJRl59GdROiK2hchA2z9T759pZVXfa_eZUfR2McAtvJ3bHkF8LeDmteQkuj1I2q9clfJTbM0nHBYMZWSva8Awp9FB5DCn7CiKIuPZIHJCFFKkMbsc7_-EnakAXIBvSbfaMc6224f5Y71i1gSV',
    mediaType: 'Photograph',
    displayOrder: 2,
  },
  {
    id: 'dg-nimapada-1',
    dojoId: 'nimapada',
    galleryItemTitle: 'Heavy-Bag & Padwork Area, Nimapada',
    mediaThumbnail: DOJO_RECORDS[3].cardPhotograph,
    mediaType: 'Photograph',
    displayOrder: 1,
  },
  {
    id: 'dg-nimapada-2',
    dojoId: 'nimapada',
    galleryItemTitle: 'Sanda Protective Gear Sparring',
    mediaThumbnail:
      'https://lh3.googleusercontent.com/aida/ALJJyrBVfDClonYe5MXsPpISUmEYeuvthsgNRK4lDGE7h_OHbVuJP0G-lalvn9bVRilZodhHCDW4cDy5xVZ3ONQhKflhanMW2BzL-9MDfiu-NqQGE8yiBD-x6hevAu8PdamWKgStJ5C3MmpY-qcnBlfh2SMoyFxV5tgE8c7Q8qCX7v8Q1XWiIyoMvOvCjnwvOQFAcMkpC1TYetQzdt62BnP6UNvnFqnqdnpy_BR_dx1hHvtMeB-808VHGyUXhvqNSE3CwA',
    mediaType: 'Photograph',
    displayOrder: 2,
  },
];

export const DOJO_TESTIMONIALS = [
  {
    id: 'dt-1',
    dojoId: 'puri-sadar',
    dojoName: 'Puri Sadar Central Dojo',
    personDisplayName: '[Athlete Name]',
    role: 'Athlete',
    contextLine: 'Junior Taolu Squad',
    testimonialText:
      '“Structured morning and evening Taolu sessions at Puri Sadar helped me win my first Odisha State medal.”',
    approvedForPublication: true,
  },
  {
    id: 'dt-2',
    dojoId: 'konark',
    dojoName: 'Konark Coastal Centre',
    personDisplayName: '[Parent Name]',
    role: 'Parent / Guardian',
    contextLine: 'Sub-Junior Parent',
    testimonialText:
      '“The coastal centre welcomes beginners warmly—my daughter’s balance and confidence improved within three months.”',
    approvedForPublication: true,
  },
  {
    id: 'dt-3',
    dojoId: 'pipili',
    dojoName: 'Pipili Youth Academy',
    personDisplayName: '[Athlete Name]',
    role: 'Athlete',
    contextLine: 'Sub-Junior Finalist',
    testimonialText:
      '“Weekend technical clinics and stance drills at Pipili prepared our school team for district podium finishes.”',
    approvedForPublication: true,
  },
  {
    id: 'dt-4',
    dojoId: 'nimapada',
    dojoName: 'Nimapada Sanda Hall',
    personDisplayName: '[Athlete Name]',
    role: 'Athlete',
    contextLine: 'Senior Sanda Fighter',
    testimonialText:
      '“Proper Sanda guards, heavy-bag padwork, and tactical sparring made me ready for state-level combat bouts.”',
    approvedForPublication: true,
  },
];
