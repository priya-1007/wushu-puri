# m16 — Task 03: Members Hierarchy & Explore Dojos CMS Screens

**Milestone:** m16 — CMS Content Editors: Home, About & Dojos  
**Status:** Completed

## What Needs to Be Built
Implement backend validation & Admin screens using ONLY approved `PERMISSIONS_PURI.docx` words:
- `members` (Many — Zone, Tenure, Credentials as 3 separate fields, External reporting note, server cycle guard rejecting self/loop `reportsTo` chains `A -> B -> A`, safe subordinate reassignment on delete).
- `dojos` (Many — `mapRegionTag`, X/Y `mapCoords`, `disciplinesBadge`, `focusBadge`, structured `batches` list, unique slug check), `dojo_gallery` (Many — photographs only, no video yet), `dojo_testimonials` (Many).

## Acceptance Criteria
- Server tests pass for `reportsTo` loop rejection, Dojo duplicate slug rejection, and auto-updating Dojos count on Home; zero extra permission words added.
