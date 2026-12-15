# m18 — Task 03: Full-Stack RBAC Security Penetration & End-to-End Browser QA

**Milestone:** m18 — Navbar, Shared Logo, Footer, Platform Settings & QA  
**Status:** Completed

## What Needs to Be Built
Complete end-to-end QA across public visitor pages (`api` mode) and every `/admin/*` flow, plus finalize `README.md` / `PROGRESS_TRACKER.md`.

## Verification Checklist
- Full custom-role flow: Platform Admin -> creates admin/staff -> creates custom roles (`News Editor`, `Media Volunteer`, custom arbitrary name) -> verifies menu filtering, direct URL `"You don't have permission to view this page."`, API `403`, privilege-subset block, 5-door Platform Admin protection, role-delete warning & strip, instant next-click disable lockout, and 30-min idle expiry.
- Verify responsive desktop & mobile layouts on public + admin screens, Cloudinary WebP output `< 200 KB`, zero console/network errors, and green `npm run ci` in BOTH `client/` and `server/`.

## Acceptance Criteria
- Every milestone m12–m18 marked Completed only after real browser QA and green CI in `client/` and `server/`.
