# API Endpoints & Required Permissions

Every protected endpoint authenticates via HTTP-only cookie session (`requireAuthSession`) and enforces granular permission codes on the backend (never role names).

## Public & Visitor Endpoints

| Method | Path | Access | Notes |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Server & MongoDB connection health check |
| `GET` | `/api/public/dojos/:slug` | Public | Single visible training centre with coaches, gallery & testimonials |
| `GET` | `/api/public/:domain` | Public | `site-chrome`, `home`, `about`, `news`, `events`, `achievements`, `dojos`, `gallery`, `contact`, `faqs` |
| `POST` | `/api/enquiries` | Public (5 / 15m IP rate limit) | Contact Us enquiry form submission |
| `POST` | `/api/faq-questions` | Public (5 / 15m IP rate limit) | Visitor Ask a Question submission (stored privately) |

## Authentication & Own Account (`/api/auth`)

| Method | Path | Access | Notes |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login` | Public (5 failed IP throttle + per-email slowdown) | Issues HTTP-only `SameSite=Lax` cookie session |
| `POST` | `/api/auth/logout` | Public | Increments `tokenVersion` and clears cookie |
| `GET` | `/api/auth/me` | Authenticated | Returns active user profile and live merged permissions |
| `POST` | `/api/auth/change-password` | Authenticated (incl. `mustChangePassword`) | Updates own password and invalidates older sessions |
| `POST` | `/api/auth/forgot-password/request` | Public (5 / 15m IP rate limit) | Issues 6-digit staff recovery OTP (never Platform Admin) |
| `POST` | `/api/auth/forgot-password/verify` | Public (5 / 15m IP rate limit) | Verifies 6-digit recovery OTP (max 5 attempts) |
| `POST` | `/api/auth/forgot-password/reset` | Public (5 / 15m IP rate limit) | Consumes verified OTP and sets new staff password |

## Roles & Permissions (`/api/roles`)

| Method | Path | Required Permission / Guard | Notes |
| --- | --- | --- | --- |
| `GET` | `/api/roles/catalog` | `roles.view` OR `roles.create` OR `roles.edit` | Lists assignable module permission cards (excludes `settings` & My Account) |
| `GET` | `/api/roles` | `roles.view` | Lists custom staff roles (never exposes Platform Admin) |
| `GET` | `/api/roles/:id` | `roles.view` | Single role details and assigned user count |
| `POST` | `/api/roles` | `roles.create` + Subset Guard + 5-Door Protection | Creates arbitrary named role within actor's permissions |
| `PUT` | `/api/roles/:id` | `roles.edit` + `canManageUser` + Subset Guard + Last-Admin Floor | Updates role metadata/permissions |
| `DELETE` | `/api/roles/:id` | `roles.delete` + `canManageUser` + Last-Admin Floor | `?confirm=true` strips role from users and deletes role |

## Users & Email Change (`/api/users`)

| Method | Path | Required Permission / Guard | Notes |
| --- | --- | --- | --- |
| `GET` | `/api/users` | `users.view` | Hides Platform Admin row from non-Platform-Admin actors |
| `POST` | `/api/users` | `users.create` + Subset Guard + 5-Door Protection | Creates account (`mustChangePassword: true`) |
| `PUT` | `/api/users/:id` | `users.edit` + `loadManageableUser` + Subset Guard + Last-Admin Floor | Rejects direct email changes; enforces own-account boundary |
| `PATCH` | `/api/users/:id/reset-password` | `users.edit` + `loadManageableUser` | Sets temporary password and marks `mustChangePassword: true` |
| `PATCH` | `/api/users/:id/visibility` | `users.hide` + `loadManageableUser` + Last-Admin Floor | Activates or deactivates staff account immediately |
| `DELETE` | `/api/users/:id` | `users.delete` + `loadManageableUser` + Last-Admin Floor | Deletes non-Platform-Admin staff account |
| `POST` | `/api/users/:id/email-change/request` | Platform Admin only + `loadManageableUser` | Sends 6-digit OTP to new email address |
| `POST` | `/api/users/:id/email-change/verify` | Platform Admin only + `loadManageableUser` | Consumes OTP and applies verified email change |

## CMS Content, Media Uploads & Platform Settings

| Method | Path | Required Permission / Guard | Notes |
| --- | --- | --- | --- |
| `GET` | `/api/cms/one/:word` | `<word>.view` | Reads One-type section (`home`, `brochure`, `navbar`, `navbar_logo`, `footer`, etc.) |
| `PUT` | `/api/cms/one/:word` | `<word>.edit` + domain field/URL validators | Saves One-type section payload |
| `GET` | `/api/cms/many/:word` | `<word>.view` | Paginated (20/page), filterable Many collection list |
| `POST` | `/api/cms/many/:word` | `<word>.create` + domain validators | Starts hidden unless `<word>.hide` is held (or `spotlights`) |
| `PUT` | `/api/cms/many/:word/:id` | `<word>.edit` + domain validators | Updates Many record fields |
| `PATCH` | `/api/cms/many/:word/:id/visibility` | `<word>.hide` | Toggles public visibility (`isHidden`) |
| `DELETE` | `/api/cms/many/:word/:id` | `<word>.delete` | Deletes record and runs parent-child cascades |
| `GET` | `/api/cms/inboxes/:word` | `<word>.view` | Read-only list for `enquiries` / `faq_questions` |
| `DELETE` | `/api/cms/inboxes/:word/:id` | `<word>.delete` | Deletes inbox submission |
| `POST` | `/api/uploads/image` | `<section>.create` or `<section>.edit` (photo sections) | Validates magic bytes, 5 MB/2 MB cap, and uploads to Cloudinary |
| `GET` / `PUT` | `/api/settings` | Platform Admin only (`requirePlatformAdmin`) | Manages theme, typography, layout, section visibility & form options |
