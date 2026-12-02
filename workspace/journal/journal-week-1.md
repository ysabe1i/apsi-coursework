# Reflection Journal — Week 1

## Week of: September 22–23, 2026

## My goal this week

Get the Nara app out of a standalone prototype and into the actual course template structure, so the client and server follow the same conventions (dual mock/HTTP API layer, GitHub Pages deploy, Postgres schema/seed workflow) the rest of the course is built around — and have something that actually runs, not just compiles.

## What I did

- Restructured the standalone prototype into `client/` + `server/` inside the official `final-project-template`.
- Added Tailwind and `react-router-dom` to the client, wired up all 5 screens to real routes.
- Built the dual `mockApi.js` / `httpApi.js` layer so the app works in demo mode with no backend, and switches to the real API with one environment variable.
- Wrote the Postgres schema (kits, kit_colors, kit_logos, kit_fonts, projects, quick_notes) and the repo files for it, including making kit writes transactional so a kit and its colors/logos/fonts save together or not at all.
- Wrote the Express routes and server-side validation, and a file upload endpoint.
- Actually installed Postgres locally and ran the schema, seed, and full server against it — not just eyeballing the code, but hitting every endpoint with curl to check it for real.
- Wrote the README (setup, run steps, endpoint list, screenshots) and a security checklist.

## What blocked me

- Kit creation was throwing a 500 error after seeding. Took a while to trace: `seed.sql` inserts rows with explicit IDs, which doesn't advance Postgres's auto-increment sequence, so the next auto-generated ID collided with a row that already existed. Fixed by calling `setval()` on the sequence after seeding.
- Testing against a real server kept silently failing — background processes I started for local testing weren't surviving between commands, so I kept curling a server that had already stopped. Had to restart it and run everything in one go instead of assuming it was still up.
- Going through the security checklist line by line surfaced a real gap I hadn't consciously named before: there's no login or access gate on the app at all, which means anyone with the deployed link could read and write the data. I'd made the "no multi-user accounts" call earlier for scope reasons, but hadn't connected that it also means no gate exists.

## What I learned

- I now understand why seed files that insert explicit primary keys need to reset the sequence afterward — before this week I'd only ever seeded data with auto-generated IDs and never hit this.
- The transactional kit writes (BEGIN/COMMIT/ROLLBACK around saving a kit plus its colors/logos/fonts) are still fuzzy for me. I get *why* it's there — so a kit doesn't get half-saved if something fails partway — but I couldn't confidently write that pattern from scratch yet.
- If I had to rebuild the server code from memory right now, I'd say I could genuinely do about 60% of it myself. The routes, validation, and basic query structure I understand; the transaction handling and some of the repo-layer logic I'd need to look up again.
- Going through the security checklist taught me that my site needs an extra layer of security — right now there's no login or access gate at all, so anyone with the link could read and write the data. I hadn't really connected that until I had to answer the access-control section honestly.
