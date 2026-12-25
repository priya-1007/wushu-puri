const ONE_SECTION_RULES = Object.freeze({
  home: {
    allowedKeys: [
      'hero',
      'quickNavCards',
      'aboutPreview',
      'aboutSlides',
      'aboutWushuPreview',
      'achievementSlides',
      'wushuPillars',
      'achievementsPreview',
      'galleryPreview',
      'newsEventsPreview',
      'testimonialsHeading',
      'partnersHeading',
      'partnersStripImage',
      'partnersStripAlt',
    ],
    stringLimits: {
      partnersHeading: 120,
      partnersStripImage: 300,
      partnersStripAlt: 200,
    },
    nestedRules: {
      hero: {
        heroHeadingPrimary: { required: false, maxLength: 80 },
        heroHeadingAccent: { required: false, maxLength: 60 },
        supportingStatement: { maxLength: 260 },
        heroBackgroundVisual: { maxLength: 300 },
        heroBackgroundAlt: { maxLength: 200 },
      },
      aboutPreview: {
        sectionHeading: { maxLength: 100 },
        previewText: { maxLength: 400 },
        previewImage: { maxLength: 300 },
        previewImageAlt: { maxLength: 200 },
      },
      aboutWushuPreview: {
        sectionHeading: { maxLength: 100 },
        sectionSubtitle: { maxLength: 300 },
        eyebrow: { maxLength: 80 },
        cardHeading: { maxLength: 120 },
        introductoryText: { maxLength: 600 },
        wushuImage: { maxLength: 300 },
        buttonLabel: { maxLength: 60 },
        buttonDestination: { maxLength: 150 },
      },
    },
    arrayRules: {
      quickNavCards: {
        cardTitle: { maxLength: 80 },
        cardDescription: { maxLength: 240 },
        ctaLabel: { maxLength: 40 },
        cardDestination: { maxLength: 150 },
        cardImage: { maxLength: 300 },
        alt: { maxLength: 200 },
      },
      aboutSlides: {
        src: { maxLength: 300 },
        alt: { maxLength: 200 },
      },
      achievementSlides: {
        src: { maxLength: 300 },
        alt: { maxLength: 200 },
      },
    },
  },
  brochure: {
    allowedKeys: [
      'brochureTitle',
      'shortDescription',
      'brochureFileLink',
      'buttonLabel',
      'brochureCover',
      'brochureCoverAlt',
      'eyebrow',
      'heading',
      'description',
      'highlights',
    ],
    requiredStrings: ['brochureTitle'],
    stringLimits: {
      brochureTitle: 120,
      shortDescription: 350,
      brochureFileLink: 300,
      buttonLabel: 40,
      brochureCover: 300,
      brochureCoverAlt: 200,
      eyebrow: 60,
      heading: 120,
      description: 500,
    },
  },
  achievement_medal_stats: {
    allowedKeys: ['statisticsHeading', 'statisticsIntroduction', 'displayModes'],
    requiredStrings: ['statisticsHeading'],
    stringLimits: {
      statisticsHeading: 120,
      statisticsIntroduction: 350,
    },
  },
  event_calendar: {
    allowedKeys: [
      'calendarHeading',
      'calendarIntroduction',
      'defaultEventFilter',
      'enableMonthView',
      'enableListView',
      'enabledViews',
      'emptyStateMessage',
      'weekdays',
    ],
    requiredStrings: ['calendarHeading'],
    stringLimits: {
      calendarHeading: 120,
      calendarIntroduction: 350,
      defaultEventFilter: 60,
      emptyStateMessage: 200,
    },
  },
  association_address: {
    allowedKeys: [
      'officeAssociationDisplayName',
      'officeHours',
      'addressLine',
      'locality',
      'district',
      'state',
      'postalCode',
      'formattedAddress',
      'phoneAndEmailList',
      'socialMediaLinks',
    ],
    requiredStrings: ['officeAssociationDisplayName', 'addressLine', 'formattedAddress'],
    stringLimits: {
      officeAssociationDisplayName: 140,
      officeHours: 120,
      addressLine: 200,
      locality: 100,
      district: 80,
      state: 80,
      postalCode: 20,
      formattedAddress: 260,
    },
  },
  location: {
    allowedKeys: ['coordinatesLabel', 'description', 'mapEmbedLink'],
    stringLimits: {
      coordinatesLabel: 80,
      description: 350,
      mapEmbedLink: 400,
    },
  },
  send_enquiry: {
    allowedKeys: [
      'eyebrow',
      'formHeading',
      'introductoryInstruction',
      'enquiryTopicOptions',
      'enquiryEmailRecipient',
      'confirmationMessage',
      'privacyConsentWording',
      'preferredContactMethodOptions',
    ],
    requiredStrings: ['formHeading'],
    stringLimits: {
      eyebrow: 60,
      formHeading: 100,
      introductoryInstruction: 300,
      enquiryEmailRecipient: 150,
      confirmationMessage: 240,
      privacyConsentWording: 300,
    },
  },
  question_form: {
    allowedKeys: [
      'eyebrow',
      'formHeading',
      'formInstruction',
      'questionCategoryOptions',
      'confirmationMessage',
    ],
    requiredStrings: ['formHeading'],
    stringLimits: {
      eyebrow: 60,
      formHeading: 100,
      formInstruction: 300,
      confirmationMessage: 240,
    },
  },
  navbar: {
    allowedKeys: [
      'associationLocationSubtext',
      'navbarAnnouncementLabel',
      'headerMessage',
      'joinUsButtonLabel',
      'joinUsButtonDestination',
      'navigationItems',
    ],
    stringLimits: {
      associationLocationSubtext: 80,
      navbarAnnouncementLabel: 40,
      headerMessage: 200,
      joinUsButtonLabel: 40,
      joinUsButtonDestination: 100,
    },
  },
  navbar_logo: {
    allowedKeys: ['organizationName', 'imageUrl', 'imageAlt'],
    requiredStrings: ['organizationName', 'imageUrl', 'imageAlt'],
    stringLimits: {
      organizationName: 100,
      imageUrl: 300,
      imageAlt: 200,
    },
  },
  footer: {
    allowedKeys: [
      'footerAssociationSummary',
      'footerLinkGroupHeading',
      'copyrightLegalWording',
      'affiliationNote',
    ],
    requiredStrings: ['copyrightLegalWording'],
    stringLimits: {
      footerAssociationSummary: 300,
      footerLinkGroupHeading: 60,
      copyrightLegalWording: 160,
      affiliationNote: 160,
    },
  },
});

const assertValidStringField = (value, fieldName, { required = false, maxLength }, ErrorClass) => {
  if (value === undefined || value === null) {
    if (required) throw new ErrorClass(`${fieldName} is required.`, 400);
    return;
  }
  if (typeof value !== 'string') {
    throw new ErrorClass(`${fieldName} must be text.`, 400);
  }
  const trimmed = value.trim();
  if (required && !trimmed) {
    throw new ErrorClass(`${fieldName} is required.`, 400);
  }
  if (maxLength && trimmed.length > maxLength) {
    throw new ErrorClass(`${fieldName} cannot exceed ${maxLength} characters.`, 400);
  }
};

/**
 * Validates One-type CMS section payloads before findOneAndUpdate because Mongoose skips pre('validate') on updates.
 */
export function validateOneSectionContent(word, content, ErrorClass) {
  const rules = ONE_SECTION_RULES[word];
  if (!rules) {
    throw new ErrorClass('Unknown content section.', 404);
  }
  if (!content || typeof content !== 'object' || Array.isArray(content)) {
    throw new ErrorClass('Content payload must be an object.', 400);
  }

  const allowedSet = new Set(rules.allowedKeys);
  const unknownKeys = Object.keys(content).filter((k) => !allowedSet.has(k));
  if (unknownKeys.length > 0) {
    throw new ErrorClass(`Unsupported field(s) for ${word}: ${unknownKeys.join(', ')}.`, 400);
  }

  const requiredSet = new Set(rules.requiredStrings || []);
  for (const fieldName of requiredSet) {
    assertValidStringField(
      content[fieldName],
      fieldName,
      { required: true, maxLength: rules.stringLimits?.[fieldName] },
      ErrorClass,
    );
  }

  for (const [fieldName, maxLength] of Object.entries(rules.stringLimits || {})) {
    if (!requiredSet.has(fieldName)) {
      assertValidStringField(
        content[fieldName],
        fieldName,
        { required: false, maxLength },
        ErrorClass,
      );
    }
  }

  if (rules.nestedRules) {
    for (const [groupKey, nestedFields] of Object.entries(rules.nestedRules)) {
      const groupVal = content[groupKey];
      if (groupVal === undefined) continue;
      if (!groupVal || typeof groupVal !== 'object' || Array.isArray(groupVal)) {
        throw new ErrorClass(`${groupKey} must be an object.`, 400);
      }
      for (const [nestedKey, spec] of Object.entries(nestedFields)) {
        assertValidStringField(groupVal[nestedKey], `${groupKey}.${nestedKey}`, spec, ErrorClass);
      }
    }
  }

  if (rules.arrayRules) {
    for (const [arrayKey, itemFields] of Object.entries(rules.arrayRules)) {
      const listVal = content[arrayKey];
      if (listVal === undefined) continue;
      if (!Array.isArray(listVal)) {
        throw new ErrorClass(`${arrayKey} must be a list.`, 400);
      }
      listVal.forEach((item, index) => {
        if (!item || typeof item !== 'object' || Array.isArray(item)) {
          throw new ErrorClass(`${arrayKey}[${index}] must be an object.`, 400);
        }
        for (const [fieldKey, spec] of Object.entries(itemFields)) {
          assertValidStringField(
            item[fieldKey],
            `${arrayKey}[${index}].${fieldKey}`,
            spec,
            ErrorClass,
          );
        }
      });
    }
  }

  if (word === 'event_calendar' && Array.isArray(content.enabledViews)) {
    if (content.enabledViews.some((view) => view !== 'month' && view !== 'list')) {
      throw new ErrorClass('Event Calendar supports only Month and List views.', 400);
    }
  }

  if (word === 'association_address') {
    validateAssociationAddressLists(content, ErrorClass);
  }
}

function validateAssociationAddressLists(content, ErrorClass) {
  if (content.phoneAndEmailList !== undefined) {
    if (!Array.isArray(content.phoneAndEmailList) || content.phoneAndEmailList.length > 20) {
      throw new ErrorClass('Phone & email channels must be a list of at most 20 items.', 400);
    }
    content.phoneAndEmailList.forEach((item, idx) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        throw new ErrorClass(`phoneAndEmailList[${idx}] must be an object.`, 400);
      }
      assertValidStringField(
        item.contactLabel,
        `phoneAndEmailList[${idx}].contactLabel`,
        { required: true, maxLength: 60 },
        ErrorClass,
      );
      assertValidStringField(
        item.phoneNumber,
        `phoneAndEmailList[${idx}].phoneNumber`,
        { required: false, maxLength: 40 },
        ErrorClass,
      );
      assertValidStringField(
        item.emailAddress,
        `phoneAndEmailList[${idx}].emailAddress`,
        { required: false, maxLength: 150 },
        ErrorClass,
      );
      const phone = String(item.phoneNumber || '').trim();
      const email = String(item.emailAddress || '').trim();
      if (!phone && !email) {
        throw new ErrorClass(
          `phoneAndEmailList[${idx}] requires a phone number or email address.`,
          400,
        );
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new ErrorClass(`phoneAndEmailList[${idx}].emailAddress must be a valid email.`, 400);
      }
    });
  }

  if (content.socialMediaLinks !== undefined) {
    if (!Array.isArray(content.socialMediaLinks) || content.socialMediaLinks.length > 20) {
      throw new ErrorClass('Social links must be a list of at most 20 items.', 400);
    }
    content.socialMediaLinks.forEach((item, idx) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        throw new ErrorClass(`socialMediaLinks[${idx}] must be an object.`, 400);
      }
      assertValidStringField(
        item.platform,
        `socialMediaLinks[${idx}].platform`,
        { required: true, maxLength: 40 },
        ErrorClass,
      );
      assertValidStringField(
        item.profileDisplayLabel,
        `socialMediaLinks[${idx}].profileDisplayLabel`,
        { required: false, maxLength: 80 },
        ErrorClass,
      );
      assertValidStringField(
        item.profileUrl,
        `socialMediaLinks[${idx}].profileUrl`,
        { required: true, maxLength: 300 },
        ErrorClass,
      );
      if (!/^https:\/\/\S+$/i.test(String(item.profileUrl || '').trim())) {
        throw new ErrorClass(`socialMediaLinks[${idx}].profileUrl must start with https://.`, 400);
      }
    });
  }
}
