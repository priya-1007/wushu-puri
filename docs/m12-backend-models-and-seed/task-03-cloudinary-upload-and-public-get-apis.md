# m12 — Task 03: Cloudinary Media Upload Adapter & Public GET APIs

**Milestone:** m12 — Backend Data Layer, Seeder & Media Upload Adapter  
**Status:** Completed

## What Needs to Be Built
Implement the provider-neutral Cloudinary image upload adapter (`server/src/services/mediaStorageService.js`) and public read-only endpoints (`GET /api/public/:domain`) serving non-hidden records with calculated counts and privacy filtering.

## Key Rules
- Uploads accept WebP, JPEG, PNG up to `5 MB` from phone/PC (`2 MB` for shared emblem) and transform via Cloudinary to WebP `< 200 KB` (`1600 px` hero/wide, `800 px` cards, `512 px` portraits; `192x192` `< 30 KB` for emblem).
- `publicRecordPrivacyFilter.js` strips hidden entries, unconsented athlete PII, and undisclosed coach contacts before JSON serialization.
- Auto-calculates Medal Archive totals, Competition Year, Affiliated Dojos count, and Certified Coaches count from visible records.

## Acceptance Criteria
- Demoable via `GET /api/health` + `GET /api/public/home`, `GET /api/public/dojos`, `GET /api/public/achievements`, etc.
- Backend tests cover privacy stripping, hidden-record exclusion, and upload size/MIME validation under `server/npm run ci`.
