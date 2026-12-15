import assert from 'node:assert/strict';
import test from 'node:test';
import {
  validateDomainSpecificSave,
  validateMemberHierarchyCycle,
} from '../src/services/cmsDomainGuards.js';

test('member hierarchy guard rejects self-reference and multi-hop circular chains', async () => {
  const members = [
    { _id: 'm1', reportsTo: 'm2' },
    { _id: 'm2', reportsTo: 'm3' },
    { _id: 'm3', reportsTo: null },
  ];

  const findMemberById = async (id) => members.find((m) => m._id === String(id)) || null;

  await assert.rejects(
    () => validateMemberHierarchyCycle({ memberId: 'm1', reportsTo: 'm1', findMemberById }),
    /cannot report to themselves/,
  );

  // Attempting m3 -> m1 creates loop m3 -> m1 -> m2 -> m3
  await assert.rejects(
    () => validateMemberHierarchyCycle({ memberId: 'm3', reportsTo: 'm1', findMemberById }),
    /Hierarchy cycle detected/,
  );

  // Valid acyclic change passes cleanly
  await validateMemberHierarchyCycle({ memberId: 'm3', reportsTo: null, findMemberById });
});

test('dojo duplicate slug, completed event registration link, and out-of-range subevent date are rejected', async () => {
  await assert.rejects(
    () =>
      validateDomainSpecificSave({
        word: 'dojos',
        recordId: 'd2',
        payload: { slug: 'puri-stadium' },
        deps: { findDojoBySlug: async () => ({ _id: 'd1' }) },
      }),
    /already used by another centre/,
  );

  await assert.rejects(
    () =>
      validateDomainSpecificSave({
        word: 'events',
        payload: {
          startDate: '2026-10-01',
          endDate: '2026-10-02',
          eventStatus: 'Completed',
          registrationLink: 'https://forms.example.com/register',
        },
      }),
    /Completed or cancelled events cannot have an active registration link/,
  );

  await assert.rejects(
    () =>
      validateDomainSpecificSave({
        word: 'subevents',
        payload: {
          parentEventId: 'ev1',
          subEventDate: '2026-12-25',
        },
        deps: {
          findEventById: async () => ({
            _id: 'ev1',
            startDate: '2026-12-20T00:00:00.000Z',
            endDate: '2026-12-21T00:00:00.000Z',
          }),
        },
      }),
    /must fall within parent event dates/,
  );
});
