# Weekly Increment Report

**Week of:** 27–28 September 2026 (commits 601b3cf and ae9d3e4 on main)

## What changed this week

### Login screen
- Rebuilt the "welcome to" banner as a proper parallelogram. Before, only one side was slanted, so it didn't match Figma.
- Replaced the Studio Nara wordmark image with SVG text made of 10 rotated Geist Pixel letters, positioned from Figma. It stays sharp at any size.
- Added the mascot star at the Figma size, position and tilt. It bounces in when the page loads and the other elements fade in one after another. The animation is off for users who have "reduce motion" on.

### Sign-up and login
- Sign-up has a confirm password field and sends a verification email.
- Unverified accounts are blocked on the site and on the server (403).
- Added "Continue with Google" and clearer error messages.
- Logging in always goes to Home.

### Brand kit builder
- New color picker: a color wheel, a lightness slider, hex/rgb/hsl/oklch fields, and a harmony menu that adds suggested colors to the palette. Typing a color and pressing Enter saves it.
- Kit cards on Home and Library show the palette, the first logo and a font sample.
- Kits and projects can be deleted, with a confirmation. A project linked to a deleted kit stays but loses the link.

### Files, security and server
- Uploads are stored in the database instead of on disk, since Render's free plan wipes its disk. Only the owner can open a file, and each user gets 25 MB. Unused files are cleaned up after a day.
- A project can only link to a kit the same user owns. Text fields have length limits.
- Added helmet and rate limits (600 requests per 15 minutes per IP, 30 uploads per 15 minutes per signed-in user), with the proxy setting Render needs.
- Checked the repo for secrets. The Firebase key file wasn't in .gitignore, so I added it. Nothing secret is in the commit history.
- Added a favicon, which removed a console 404.
- Filled in the security checklist, including the npm audit results.

### Deployment
- Live: the client is on GitHub Pages, the API is on Render and the database is on Neon.
- Checked the live API: it reports the database as up, allows requests from the Pages site and refuses data requests without a login.
- A friend signed in on the live site with email and with the Google popup.

## AI use

![Built with AI assistance](https://img.shields.io/badge/built%20with-AI%20assistance-0b5fff)

I used two Anthropic tools during the development of this repository. For most of the project, I wrote the majority of the code myself and tried to implement the features and logic independently first. When I encountered problems, I used **Claude Code**, integrated in VS Code, to help me debug my code, catch logic errors, and quickly spot typos or small mistakes. This was especially useful when I had already written the code but could not immediately identify why something was not working.

The **Claude** chat assistant helped with planning, design decisions, deployment steps, security review, and drafting documentation. I directed both tools and reviewed their suggestions before applying changes, then checked the results in the browser or against the database.

The full account of my AI usage is documented in [AI-USAGE.md](AI-USAGE.md).

## Why
- Match the login screen to the Figma design so the first screen looks finished.
- Let more than one person use the app, with real accounts and each person's data and files kept private.
- Make the color picker more useful for designers.
- Host the API for free on Render and close the gaps in the course security checklist.

## What broke or where I got stuck
- Saving a kit once created two rows in the database. The save button could still be clicked while saving. The button and the save code were fixed, and I deleted the extra row.
- Color picker bugs: new colors started black, so the wheel seemed to do nothing; a click event got saved as a color; the color library returns undefined for the hue of grays, which broke the wheel; typing a color and pressing Enter didn't save it; and an out-of-range oklch color came out dark instead of bright.
- The first version of the mascot was the wrong size and too low. It was fixed by comparing it against the Figma image.
- The Firebase key wasn't gitignored, and a second copy was sitting in server/.env. I removed the copy. The key was also shown in a working session, so I still need to rotate it.
- The delete button looked like a tiny grey link, so I couldn't find it. It's a real button now.
- The check that an over-long kit tag is refused didn't pass at first. The server was refusing it, but the error message was hard to see, so I restyled it.
- The check for uploaded file addresses accepted bad IDs, so a bad address returned a 500 error instead of a 404. It now requires a real UUID.
- Render's setup form defaulted to Docker. I switched it to Node with the server folder as the root.
- Render's free plan puts the API to sleep when it's idle, so the first request after a quiet period can take 30 to 60 seconds.
- npm audit shows 11 moderate issues on the server, and 11 moderate plus 1 high on the client. They all come from the Firebase packages, and fixing them needs forced major upgrades, so I recorded them and didn't apply them.

## What is left
- Test on the live site that an uploaded logo and font are still there after the API goes to sleep and wakes up. That's the reason uploads moved into the database.
- Rotate the Firebase key.
- Rewrite seed.sql, which still uses the old table.
- Decide about the npm audit upgrades and pin the GitHub Actions versions.
- Make the wordmark bigger to match Figma (it's capped at 696px, and Figma is about 997px).
- Update the README, the security checklist, AI-USAGE.md and the journal, and finish the full-colour mockups in docs/02-mockup.md.
