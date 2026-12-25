import assert from 'node:assert/strict';
import test from 'node:test';
import {
  EXAMPLE_AUTH_TOKEN_SECRET,
  parseEnvConfig,
  validateRequiredEnv,
} from '../src/config/env.js';
import { createInMemoryOtpRepo, createOtpService } from '../src/services/otpService.js';
import {
  ALL_PERMISSION_CODES,
  isValidPermissionCode,
  MANY_WORDS,
  ONE_WORDS,
} from '../src/config/permissionCatalog.js';
import { AdminUserModel } from '../src/models/AdminUserModel.js';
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
} from '../src/models/ContentManyModels.js';
import {
  DojoGalleryItemModel,
  DojoModel,
  DojoTestimonialModel,
  GalleryAlbumModel,
  GalleryPhotoModel,
} from '../src/models/DirectoryAndGalleryModels.js';
import { RoleModel } from '../src/models/RoleModel.js';
import { SiteContentOneModel } from '../src/models/SiteContentOneModel.js';
import {
  EnquirySubmissionModel,
  VisitorQuestionModel,
} from '../src/models/VisitorSubmissionModels.js';

test('validateRequiredEnv fails cleanly when MONGODB_URI or AUTH_TOKEN_SECRET is missing', () => {
  const emptyConfig = parseEnvConfig({});
  assert.throws(
    () => validateRequiredEnv(emptyConfig),
    /Missing required environment variable\(s\): MONGODB_URI, AUTH_TOKEN_SECRET/,
  );

  const validConfig = parseEnvConfig({
    MONGODB_URI: 'mongodb://localhost:27017/wushu_puri_test',
    AUTH_TOKEN_SECRET: 'super-long-random-test-secret-key',
  });
  assert.equal(validateRequiredEnv(validConfig).port, 4000);

  // Fix 5: reject example secret and short secrets regardless of NODE_ENV
  for (const nodeEnv of ['development', 'production']) {
    assert.throws(
      () =>
        validateRequiredEnv(
          parseEnvConfig({
            NODE_ENV: nodeEnv,
            MONGODB_URI: 'mongodb://localhost:27017/wushu_puri_test',
            AUTH_TOKEN_SECRET: EXAMPLE_AUTH_TOKEN_SECRET,
          }),
        ),
      /AUTH_TOKEN_SECRET must be at least 32 characters/,
    );
    assert.throws(
      () =>
        validateRequiredEnv(
          parseEnvConfig({
            NODE_ENV: nodeEnv,
            MONGODB_URI: 'mongodb://localhost:27017/wushu_puri_test',
            AUTH_TOKEN_SECRET: 'abc',
          }),
        ),
      /AUTH_TOKEN_SECRET must be at least 32 characters/,
    );
  }
});

test('Fix 5: createOtpService refuses missing secret instead of falling back to hardcoded string', async () => {
  const prevSecret = process.env.AUTH_TOKEN_SECRET;
  delete process.env.AUTH_TOKEN_SECRET;
  try {
    const svc = createOtpService({
      otpRepo: createInMemoryOtpRepo(),
      emailDeliveryService: { sendOtpEmail: async () => ({ delivered: true }) },
    });
    await assert.rejects(
      () => svc.issueOtp({ email: 'a@b.com', purpose: 'forgot_password' }),
      /AUTH_TOKEN_SECRET is required/,
    );
  } finally {
    if (prevSecret !== undefined) process.env.AUTH_TOKEN_SECRET = prevSecret;
  }
});

test('permission catalog excludes unapproved words, settings, and roles.hide', () => {
  assert.equal(ONE_WORDS.length, 11);
  assert.equal(MANY_WORDS.length, 17);
  assert.ok(isValidPermissionCode('news.create'));
  assert.ok(isValidPermissionCode('gallery_photos.hide'));
  assert.ok(isValidPermissionCode('roles.delete'));
  assert.equal(isValidPermissionCode('roles.hide'), false);
  assert.equal(isValidPermissionCode('settings.edit'), false);
  assert.equal(isValidPermissionCode('enquiries.edit'), false);
  assert.equal(isValidPermissionCode('questions.create'), false);
  assert.equal(isValidPermissionCode('coaches.view'), false);
  assert.equal(isValidPermissionCode('audit.view'), false);
  assert.equal(
    ALL_PERMISSION_CODES.some((code) => code.includes('video')),
    false,
  );
});

test('RoleModel allows arbitrary names, deduplicates valid permissions, and rejects unapproved codes', async () => {
  const customRole = new RoleModel({
    name: 'District Media Volunteer',
    description: 'Handles albums and gallery photos only.',
    permissions: ['albums.view', 'albums.create', 'albums.view', 'gallery_photos.edit'],
  });
  await customRole.validate();
  assert.deepEqual(customRole.permissions, ['albums.view', 'albums.create', 'gallery_photos.edit']);

  const invalidRole = new RoleModel({
    name: 'Bad Role',
    permissions: ['settings.edit'],
  });
  await assert.rejects(() => invalidRole.validate(), /unapproved permission code/);
});

test('AdminUserModel hides passwordHash and defines partial unique isPlatformAdmin index', () => {
  assert.equal(AdminUserModel.schema.path('passwordHash').options.select, false);
  const indexes = AdminUserModel.schema.indexes();
  const hasPlatformAdminUnique = indexes.some(
    ([fields, opts]) =>
      fields.isPlatformAdmin === 1 &&
      opts.unique === true &&
      opts.partialFilterExpression?.isPlatformAdmin === true,
  );
  assert.equal(hasPlatformAdminUnique, true);
});

test('Content models contain isHidden, omit Show/Publish/Approval/video fields, and validate constraints', async () => {
  const disallowedFields = [
    'showCard',
    'showOnHomepage',
    'publishRecord',
    'publishArticle',
    'publishNotice',
    'publishAlbum',
    'publishAnswer',
    'publishListing',
    'publishRecognition',
    'publishSpotlight',
    'approvedForPublication',
    'videoLink',
    'videoPoster',
  ];

  const modelsToInspect = [
    LiveUpdateModel,
    NewsArticleModel,
    AnnouncementModel,
    EventModel,
    SubEventModel,
    AchievementModel,
    RecognitionModel,
    SpotlightModel,
    FaqItemModel,
    DojoModel,
    DojoGalleryItemModel,
    DojoTestimonialModel,
    GalleryAlbumModel,
    GalleryPhotoModel,
  ];

  for (const model of modelsToInspect) {
    assert.ok(model.schema.path('isHidden'), `${model.modelName} must have isHidden`);
    for (const badField of disallowedFields) {
      assert.equal(
        Boolean(model.schema.path(badField)),
        false,
        `${model.modelName} must not contain ${badField}`,
      );
    }
  }

  const badEvent = new EventModel({
    eventName: 'State Open',
    shortSummary: 'Summary',
    startDate: new Date('2026-12-20T00:00:00Z'),
    endDate: new Date('2026-12-18T00:00:00Z'),
    venueName: 'Puri Indoor Hall',
    eventLevel: 'State',
  });
  await assert.rejects(() => badEvent.validate(), /End date cannot be earlier/);

  const badCalendar = new SiteContentOneModel({
    sectionKey: 'event_calendar',
    content: { enabledViews: ['month', 'week'] },
  });
  await assert.rejects(() => badCalendar.validate(), /Month and List views/);
});

test('Visitor submission models mark sender fields immutable', () => {
  assert.equal(EnquirySubmissionModel.schema.path('message').options.immutable, true);
  assert.equal(VisitorQuestionModel.schema.path('questionText').options.immutable, true);
});
