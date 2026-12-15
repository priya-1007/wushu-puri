# m13 — Task 02: End-to-End Auto-Calculations & Privacy Parity Check

**Milestone:** m13 — Database-Backed Public Website & Visitor Forms  
**Status:** Completed

## What Needs to Be Built
Verify that switching a Dojo, Coach, Achievement, News article, Event, or Sub-event in MongoDB updates Home previews, About Us stat counts (`Dojos`, `Coaches`), Medal Archive totals, Live Updates ticker, Calendar dots, and Search filters automatically.

## Key Rules
- Remove `[XX+]` placeholder reliance for Affiliated Dojos and Certified Coaches in About Us so counts reflect live visible DB records.
- Confirm Achievements `Tournament` filter groups by `relatedEventId` and `Discipline` filter uses fixed `Taolu` / `Sanda` choices.

## Acceptance Criteria
- Automated tests verify hidden records never appear in counts, Home previews, ticker, or calendar plots.
