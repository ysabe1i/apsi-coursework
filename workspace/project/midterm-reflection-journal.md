# 5. Midterm Reflection Journal

## A. The front end

JavaScript fundamentals really clicked for me around our M2 activities — the materials our professor gave us were genuinely helpful. Before that, it was the syntax itself that confused me, more than the underlying concepts.

State didn't have one dramatic "aha" moment for me — it became clear more through repeated use across activities than from a single instance.

Styling turned out to be considerably easier in React than I expected, especially for making designs responsive across screen sizes.

## B. The backend half

One endpoint I wrote: `POST /sightings` in M4A3. It validates the request body — `place` must be a non-empty string, `spookiness` an integer from 1 to 5 — returning `400` on invalid input. On success, it builds the new sighting with a server-generated timestamp, adds it to the in-memory array, and responds `201` with the created object.

What surprised me connecting the two: I originally expected `fetch()` calls in React to reach PostgreSQL directly. Realizing Express has to sit in between — that the frontend only ever talks to the API, never the database itself — changed how I pictured the whole stack.

## C. What clicked, and what is still shaky

One thing that finally clicked wasn't a single moment so much as a gradual shift — separating route handling from database operations became clearer the more I worked with it, rather than clicking all at once.

One thing I still find difficult, precisely: M5A4 and M5A5, our recent badging activities. The design side was the hardest part — I was genuinely coding from memory, and I'm still new to the language itself, so it was a real struggle, if a fun one.

One bug I'm proud of solving myself: using `''` instead of `` `` `` when writing SQL queries in my backend files. It broke immediately, and I traced it down and fixed it on my own rather than needing it pointed out to me.

## D. How I work

When I get stuck, I ask a classmate first. If neither of us knows, we reread the material. If that still doesn't resolve it, we go to Claude.

I use AI tools, but I don't think they've handed me broken code often, since I try to prompt carefully and specifically.

The thing I left too late wasn't an M-activity — it was my own final project proposal. Delaying it pushed my wireframes to start late as a direct consequence.

One habit I'll keep: wanting to keep improving. One habit I'll change: the same lateness that pushed my wireframes back — that's exactly the pattern I want to avoid for the final project itself.

## E. Looking forward to the final project

My final project, Nara, leans most heavily on the relational and CRUD patterns from the backend half. The core loop is a Brand Kit Builder screen managing a kit's colors, logos, and fonts as separate add/edit/remove lists — the same per-item CRUD shape as `sightingsRepo.js`'s `create`/`getAll`/`update`/`remove` functions — while Projects link to a Brand Kit the way a sighting belongs to an investigator: a foreign-key relationship, not just a flat table. M5A4 taught me that shape directly.

My biggest gap is one I already flagged in my own proposal: getting uploaded font files to actually render as a live preview, using either the FontFace API or a dynamically injected `@font-face` rule per uploaded file. I haven't built this before, which is exactly why my plan calls for prototyping it in isolation before wiring it into the full builder screen.

My real two-week goal is finishing the whole Nara build.
