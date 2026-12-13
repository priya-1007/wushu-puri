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
      'about/coach-head-taolu.webp',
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
      'about/coach-head-sanda.webp',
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
      'about/coach-head-taolu.webp',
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
      'about/advisor-sports-welfare.webp',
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
      'about/advisor-sports-welfare.webp',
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
      'about/official-technical-referee.webp',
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
      'about/coach-head-sanda.webp',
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
      'about/advisor-sports-welfare.webp',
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
      'about/traditional-weapon-rack.webp',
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
      'gallery/dojo-weapon-form-practice.webp',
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
      'about/youth-athletes-bowing.webp',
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
      'about/sanda-sparring-session.webp',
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
