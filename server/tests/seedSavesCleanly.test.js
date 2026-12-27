import assert from 'node:assert/strict';
import test from 'node:test';
import { buildSeedDatasets } from '../src/scripts/buildSeedDatasets.js';
import {
  CmsValidationError,
  validateLinkFieldsRecursive,
  validateOneSectionSave,
} from '../src/services/cmsDomainGuards.js';

test('Every seeded One section passes validateOneSectionSave and validateLinkFieldsRecursive cleanly', () => {
  const dataset = buildSeedDatasets();
  assert.equal(dataset.oneSections.length, 11);

  for (const entry of dataset.oneSections) {
    assert.doesNotThrow(() => {
      validateOneSectionSave(entry.sectionKey, entry.content);
      validateLinkFieldsRecursive(entry.content);
    }, `Seeded One section "${entry.sectionKey}" failed validation`);
  }

  const brochure = dataset.oneSections.find((s) => s.sectionKey === 'brochure');
  assert.equal(brochure.content.brochureFileLink, '');
});

test('Home array and nested limits reject oversized fields while accepting seeded payload', () => {
  const dataset = buildSeedDatasets();
  const home = structuredClone(dataset.oneSections.find((s) => s.sectionKey === 'home').content);

  assert.throws(
    () =>
      validateOneSectionSave('home', {
        ...home,
        quickNavCards: [{ ...home.quickNavCards[0], cardTitle: 'x'.repeat(81) }],
      }),
    CmsValidationError,
  );
  assert.throws(
    () =>
      validateOneSectionSave('home', {
        ...home,
        aboutWushuPreview: { ...home.aboutWushuPreview, introductoryText: 'x'.repeat(601) },
      }),
    CmsValidationError,
  );
  assert.throws(
    () =>
      validateOneSectionSave('home', {
        ...home,
        aboutSlides: [{ src: 'a.webp', alt: 'x'.repeat(201) }],
      }),
    CmsValidationError,
  );
  assert.throws(
    () =>
      validateOneSectionSave('home', {
        ...home,
        hero: { ...home.hero, injectedNestedBlob: 'x'.repeat(50000) },
      }),
    /Unsupported field/,
  );
  assert.throws(
    () =>
      validateOneSectionSave('home', {
        ...home,
        quickNavCards: [{ ...home.quickNavCards[0], injectedNestedField: 'bad' }],
      }),
    /Unsupported field/,
  );
});
