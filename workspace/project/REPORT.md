# Weekly Increment Report

## Week of: September 22–23, 2026

## What changed this week

- Ported the standalone Nara prototype into the official `final-project-template` structure (`client/` + `server/`), replacing the template's demo "sightings" app entirely.
- Added Tailwind CSS and `react-router-dom` to the client; wired up all 5 routes (Home, Library, Brand kit builder, Project entry, Quick capture).
- Built the dual mock/HTTP API layer (`src/api/mockApi.js`, `httpApi.js`, `index.js`) so the client works standalone in demo mode and against the real API with one environment variable (`VITE_USE_MOCK_API`).
- Built out atoms/molecules/organisms (`Button`, `Tag`, `IconButton`, `Card`, `ColorRow`, `LogoThumbnail`, `FontPreviewCard`, `Header`) matching the Figma design system tokens.
- Wrote the Postgres schema (`kits`, `kit_colors`, `kit_logos`, `kit_fonts`, `projects`, `quick_notes`) and matching `kitsRepo.js`, `projectsRepo.js`, `notesRepo.js` with parameterized queries.
- Wrote full REST routes in `server.js` for kits, projects, notes, plus a `multer`-based `/api/uploads` endpoint with file type validation.
- Implemented a working `FontFace` API prototype so an uploaded font file actually renders as live preview text — this was flagged as the single biggest technical risk in the original proposal.
- Installed Postgres locally and ran the schema + seed + full server against a real database to verify the whole stack end to end, not just in isolation.
- Added `helmet` and tightened the upload endpoint's file-type filter after identifying that unrestricted uploads on a public-facing `/uploads` static route were a stored-XSS risk.

## Why

The template exists so the client and API can be built and deployed independently, with demo mode covering the gap before the real backend is live. Getting the dual API layer working first means the deployed client link works today even though the server isn't deployed yet. The kit builder is the most state-heavy screen in the proposal, so it got the most attention, including making colors/logos/fonts save transactionally (all four tables succeed or none do) rather than risking a half-saved kit.

## What broke or what I got stuck on

- **Seed data caused a 500 on kit creation.** `seed.sql` inserts rows with explicit IDs, which doesn't advance Postgres's `SERIAL` sequence. The next auto-generated ID collided with an existing row. Fixed with an explicit `setval()` call after seeding — this is a real gotcha worth remembering, not just a one-off typo.
- **Background dev servers kept dying between commands** while testing locally, because each shell command in my working environment runs in an isolated process — anything backgrounded with `&` doesn't survive to the next command. Had to start the server and run all `curl` tests inside a single shell invocation instead of across several.
- **Uploads had no file-type restriction at first.** Multer was accepting any file type up to 5MB, which meant someone could have uploaded an `.html` or `.svg` file with an embedded script and had it served back from the app's own domain. Not caught until specifically reviewing the endpoint for public-repo security risk.
- Considered switching the backend to Firebase for multi-user accounts, but held off — the course guidelines specify Express + PostgreSQL specifically, and the template itself is built entirely around that stack (Docker Compose for Postgres, `AI-USAGE.md`, schema/seed conventions). Switching stacks now, or expanding to multi-user login, would be a real scope change to what was already approved and needs instructor sign-off first rather than a quiet pivot.

## What is left

- Test the `FontFace` preview against real uploaded files through the deployed API, not just demo-mode object URLs.
- Fill in per-component disabled/loading states more consistently (currently handled per-page rather than as a shared pattern).
- Update `AI-USAGE.md` with real, dated entries and commit links for this week's AI-assisted work, per the course requirement.
