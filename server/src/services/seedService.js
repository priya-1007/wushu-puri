import bcrypt from 'bcryptjs';
import { AdminUserModel } from '../models/AdminUserModel.js';
import {
  AchievementModel,
  AnnouncementModel,
  EventModel,
  FaqItemModel,
  LiveUpdateModel,
  NewsArticleModel,
  RecognitionModel,
  SpotlightModel,
  SubEventModel,
} from '../models/ContentManyModels.js';
import {
  AssociationMemberModel,
  DojoGalleryItemModel,
  DojoModel,
  DojoTestimonialModel,
  GalleryAlbumModel,
  GalleryPhotoModel,
  PartnerModel,
  TestimonialModel,
} from '../models/DirectoryAndGalleryModels.js';
import { SiteContentOneModel } from '../models/SiteContentOneModel.js';
import { WebsiteSettingsModel } from '../models/WebsiteSettingsModel.js';
import { BCRYPT_ROUNDS } from './authSessionService.js';
import { isStrictEmail } from './visitorFormsService.js';

/**
 * Bootstraps the sole protected Platform Admin account idempotently.
 */
export async function seedPlatformAdminAccount({
  email,
  password,
  displayName = 'Platform Admin',
  userModel = AdminUserModel,
}) {
  const normalizedEmail = String(email || '')
    .trim()
    .toLowerCase();
  if (!isStrictEmail(normalizedEmail)) {
    throw new Error('A valid PLATFORM_ADMIN_EMAIL is required.');
  }
  if (typeof password !== 'string' || password.length < 12) {
    throw new Error('PLATFORM_ADMIN_PASSWORD must be at least 12 characters long.');
  }

  const existingPlatformAdmin = await userModel.findOne({ isPlatformAdmin: true });
  if (existingPlatformAdmin) {
    if (String(existingPlatformAdmin.email).toLowerCase() !== normalizedEmail) {
      throw new Error(
        'A Platform Admin account already exists. Refusing to create a second Platform Admin account.',
      );
    }
    return { created: false, email: existingPlatformAdmin.email };
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  const created = await userModel.create({
    email: normalizedEmail,
    displayName,
    passwordHash,
    isPlatformAdmin: true,
    isActive: true,
    roleIds: [],
  });

  return { created: true, email: created.email };
}

const upsertByKey = async (model, filter, doc) => {
  await model.updateOne(filter, { $setOnInsert: doc }, { upsert: true });
};

const buildSeedKeyMap = async (model, seedKeys) => {
  const docs = await model.find({ seedKey: { $in: seedKeys } }, { _id: 1, seedKey: 1 });
  const map = new Map();
  for (const doc of docs) {
    if (doc.seedKey) map.set(doc.seedKey, doc._id);
  }
  return map;
};

export const defaultSeedModels = {
  WebsiteSettingsModel,
  SiteContentOneModel,
  LiveUpdateModel,
  TestimonialModel,
  PartnerModel,
  AssociationMemberModel,
  DojoModel,
  DojoGalleryItemModel,
  DojoTestimonialModel,
  EventModel,
  SubEventModel,
  AchievementModel,
  RecognitionModel,
  SpotlightModel,
  NewsArticleModel,
  AnnouncementModel,
  GalleryAlbumModel,
  GalleryPhotoModel,
  FaqItemModel,
};

/**
 * Seeds WebsiteSettings, all 11 One sections, and all 17 Many collections idempotently.
 */
export async function seedWebsiteContent({ dataset, models = defaultSeedModels }) {
  const counts = {};

  await upsertByKey(models.WebsiteSettingsModel, { settingsKey: 'default' }, dataset.settings);
  counts.settings = 1;

  for (const entry of dataset.oneSections) {
    await upsertByKey(models.SiteContentOneModel, { sectionKey: entry.sectionKey }, entry);
  }
  counts.oneSections = dataset.oneSections.length;

  const flatCollections = [
    ['liveUpdates', models.LiveUpdateModel, dataset.liveUpdates],
    ['testimonials', models.TestimonialModel, dataset.testimonials],
    ['partners', models.PartnerModel, dataset.partners],
    ['recognitions', models.RecognitionModel, dataset.recognitions],
    ['spotlights', models.SpotlightModel, dataset.spotlights],
    ['news', models.NewsArticleModel, dataset.news],
    ['announcements', models.AnnouncementModel, dataset.announcements],
    ['faqs', models.FaqItemModel, dataset.faqs],
  ];

  for (const [label, model, items] of flatCollections) {
    for (const item of items) {
      await upsertByKey(model, { seedKey: item.seedKey }, item);
    }
    counts[label] = items.length;
  }

  for (const member of dataset.members) {
    const { reportsToSeedKey, ...rest } = member;
    void reportsToSeedKey;
    await upsertByKey(models.AssociationMemberModel, { seedKey: rest.seedKey }, rest);
  }
  const memberIdByKey = await buildSeedKeyMap(
    models.AssociationMemberModel,
    dataset.members.map((m) => m.seedKey),
  );
  for (const member of dataset.members) {
    if (member.reportsToSeedKey && memberIdByKey.has(member.reportsToSeedKey)) {
      await models.AssociationMemberModel.updateOne(
        { seedKey: member.seedKey, reportsTo: null },
        { $set: { reportsTo: memberIdByKey.get(member.reportsToSeedKey) } },
      );
    }
  }
  counts.members = dataset.members.length;

  for (const dojo of dataset.dojos) {
    await upsertByKey(models.DojoModel, { seedKey: dojo.seedKey }, dojo);
  }
  const dojoIdByKey = await buildSeedKeyMap(
    models.DojoModel,
    dataset.dojos.map((d) => d.seedKey),
  );
  for (const item of dataset.dojoGalleryItems) {
    const dojoId = dojoIdByKey.get(item.dojoSeedKey);
    if (!dojoId) continue;
    const { dojoSeedKey, ...rest } = item;
    void dojoSeedKey;
    await upsertByKey(models.DojoGalleryItemModel, { seedKey: rest.seedKey }, { ...rest, dojoId });
  }
  for (const item of dataset.dojoTestimonials) {
    const dojoId = dojoIdByKey.get(item.dojoSeedKey);
    if (!dojoId) continue;
    const { dojoSeedKey, ...rest } = item;
    void dojoSeedKey;
    await upsertByKey(models.DojoTestimonialModel, { seedKey: rest.seedKey }, { ...rest, dojoId });
  }
  counts.dojos = dataset.dojos.length;

  for (const event of dataset.events) {
    await upsertByKey(models.EventModel, { seedKey: event.seedKey }, event);
  }
  const eventIdByKey = await buildSeedKeyMap(
    models.EventModel,
    dataset.events.map((e) => e.seedKey),
  );
  for (const sub of dataset.subEvents) {
    const parentEventId = eventIdByKey.get(sub.parentEventSeedKey);
    if (!parentEventId) continue;
    const { parentEventSeedKey, ...rest } = sub;
    void parentEventSeedKey;
    await upsertByKey(models.SubEventModel, { seedKey: rest.seedKey }, { ...rest, parentEventId });
  }
  for (const ach of dataset.achievements) {
    const relatedEventId = ach.relatedEventSeedKey
      ? eventIdByKey.get(ach.relatedEventSeedKey) || null
      : null;
    const { relatedEventSeedKey, ...rest } = ach;
    void relatedEventSeedKey;
    await upsertByKey(
      models.AchievementModel,
      { seedKey: rest.seedKey },
      { ...rest, relatedEventId },
    );
  }
  counts.events = dataset.events.length;
  counts.achievements = dataset.achievements.length;

  for (const album of dataset.albums) {
    const relatedEventId = album.relatedEventSeedKey
      ? eventIdByKey.get(album.relatedEventSeedKey) || null
      : null;
    const { relatedEventSeedKey, ...rest } = album;
    void relatedEventSeedKey;
    await upsertByKey(
      models.GalleryAlbumModel,
      { seedKey: rest.seedKey },
      { ...rest, relatedEventId },
    );
  }
  const albumIdByKey = await buildSeedKeyMap(
    models.GalleryAlbumModel,
    dataset.albums.map((a) => a.seedKey),
  );
  for (const photo of dataset.galleryPhotos) {
    const parentAlbumId = albumIdByKey.get(photo.parentAlbumSeedKey);
    if (!parentAlbumId) continue;
    const { parentAlbumSeedKey, ...rest } = photo;
    void parentAlbumSeedKey;
    await upsertByKey(
      models.GalleryPhotoModel,
      { seedKey: rest.seedKey },
      { ...rest, parentAlbumId },
    );
  }
  counts.albums = dataset.albums.length;
  counts.galleryPhotos = dataset.galleryPhotos.length;

  return counts;
}
