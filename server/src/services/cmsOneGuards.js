import { ONE_SECTION_RULES } from '../config/oneSectionRules.js';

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
