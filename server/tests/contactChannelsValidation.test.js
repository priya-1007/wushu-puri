import assert from 'node:assert/strict';
import test from 'node:test';
import { CmsValidationError, validateOneSectionSave } from '../src/services/cmsDomainGuards.js';

const baseAddress = {
  officeAssociationDisplayName: 'Puri District Wushu Association Secretariat',
  officeHours: 'Mon - Sat: 9:30 AM - 6:30 PM',
  addressLine: 'Stadium Road',
  locality: 'Puri',
  district: 'Puri',
  state: 'Odisha',
  postalCode: '752001',
  formattedAddress: 'Stadium Road, Puri, Odisha 752001',
};

test('association_address accepts valid phoneAndEmailList and https socialMediaLinks', () => {
  assert.doesNotThrow(() =>
    validateOneSectionSave('association_address', {
      ...baseAddress,
      phoneAndEmailList: [
        {
          id: 'c1',
          contactLabel: 'Office Phone',
          phoneNumber: '+91-9876543210',
          emailAddress: null,
          showContact: true,
        },
        {
          id: 'c2',
          contactLabel: 'Official Email',
          phoneNumber: null,
          emailAddress: 'office@puriwushu.org',
          showContact: false,
        },
      ],
      socialMediaLinks: [
        {
          id: 's1',
          platform: 'Instagram',
          profileDisplayLabel: 'Follow on Instagram',
          profileUrl: 'https://www.instagram.com/puriwushu',
          showLink: true,
        },
      ],
    }),
  );
});

test('association_address rejects non-https social links and invalid contact channels', () => {
  assert.throws(
    () =>
      validateOneSectionSave('association_address', {
        ...baseAddress,
        socialMediaLinks: [
          {
            id: 's1',
            platform: 'Instagram',
            profileUrl: 'http://www.instagram.com/puriwushu',
            showLink: true,
          },
        ],
      }),
    CmsValidationError,
  );

  assert.throws(
    () =>
      validateOneSectionSave('association_address', {
        ...baseAddress,
        socialMediaLinks: [
          {
            id: 's1',
            platform: 'Instagram',
            profileUrl: '/instagram',
            showLink: true,
          },
        ],
      }),
    CmsValidationError,
  );

  assert.throws(
    () =>
      validateOneSectionSave('association_address', {
        ...baseAddress,
        phoneAndEmailList: [
          {
            id: 'c1',
            contactLabel: 'Blank',
            phoneNumber: '',
            emailAddress: '',
          },
        ],
      }),
    CmsValidationError,
  );

  assert.throws(
    () =>
      validateOneSectionSave('association_address', {
        ...baseAddress,
        phoneAndEmailList: [
          {
            id: 'c1',
            contactLabel: 'Bad Email',
            phoneNumber: null,
            emailAddress: 'not-an-email',
          },
        ],
      }),
    CmsValidationError,
  );

  assert.throws(
    () =>
      validateOneSectionSave('association_address', {
        ...baseAddress,
        phoneAndEmailList: [
          {
            id: 'c1',
            contactLabel: 'Non-digit Phone',
            phoneNumber: 'call me maybe',
            emailAddress: null,
          },
        ],
      }),
    /digits, spaces, \+, and -/,
  );

  assert.throws(
    () =>
      validateOneSectionSave('association_address', {
        ...baseAddress,
        phoneAndEmailList: [
          {
            id: 'c1',
            contactLabel: 'Office Phone',
            phoneNumber: '+91 98765-43210',
            emailAddress: null,
            unknownNested: 'x'.repeat(200),
          },
        ],
      }),
    /Unsupported field/,
  );

  assert.throws(
    () =>
      validateOneSectionSave('association_address', {
        ...baseAddress,
        socialMediaLinks: [
          {
            id: 's1',
            platform: 'Instagram',
            profileUrl: 'https://www.instagram.com/puriwushu',
            extraJunk: 'bad',
          },
        ],
      }),
    /Unsupported field/,
  );
});
