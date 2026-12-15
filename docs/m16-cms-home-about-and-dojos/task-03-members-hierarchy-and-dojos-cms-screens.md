# M16 — Task 03: Members Hierarchy & Explore Dojos CMS Screens

**Milestone:** M16 — CMS Content Editors: Home, About Us, Dojos & Members  
**Status:** Pending

## What Needs to Be Built
Implement backend validation & Admin screens for:
- `members` (Many — Zone, Tenure, Credentials as 3 separate fields, External reporting note, server cycle guard rejecting self/loop `reportsTo` chains `A -> B -> A`, safe subordinate reassignment on delete).
- `dojos_page` (One — Dojos hero, District Map heading, Training Standards bullets + image).
- `dojos` (Many — `mapRegionTag`, X/Y `mapCoords`, `disciplinesBadge`, `focusBadge`, structured `batches` list, unique slug check).
- `coaches` (Many — separate public Phone/Email disclosure toggles), `dojo_gallery` (Many), `dojo_testimonials` (Many).

## Acceptance Criteria
- Server tests pass for `reportsTo` loop rejection, Dojo duplicate slug rejection, and auto-updating Dojos/Coaches counts on Home & About Us.
