# Studio Nara

*Documentation as of 28 September 2026.*

![Studio Nara login screen](docs/screenshots/01-login.png)

**Live site:** https://ysabe1i.github.io/final-project-template/
**API health check:** https://nara-api-1k3j.onrender.com/healthz
**Demo video:** (link to add)

> The API runs on a free plan and goes to sleep when idle, so the first request
> after a quiet period can take 30 to 60 seconds. The sign-in screen may look
> stuck for that long. It is waking up, not broken.

## 1. Overview

Studio Nara is a brand-kit and idea-capture app for graphic designers. It lets
you save color palettes, logos, and custom fonts per project, jot down design
ideas the moment they strike (even without a laptop nearby), and reflect on what
worked once a project is finished. It is built for designers (students,
hobbyists, or professionals) who want one place for their brand assets and
reflections instead of scattered screenshots and notes apps.

Every designer signs up for their own account, and their kits, projects, notes
and uploaded files are private to them.

**Built with:** React, Vite and Tailwind CSS on the front end; Express and
PostgreSQL on the back end; Firebase Authentication for sign-in (Firebase is used
for accounts only, never as a database). The client is on GitHub Pages, the API
on Render, and the database on Neon.

## 2. Setup and installation

Follow these in order. Everything below was run on Windows; on macOS or Linux use
`cp` where PowerShell uses `Copy-Item`.

### What to install first

| Tool | Version | Why |
| --- | --- | --- |
| Node.js | 20 or newer | runs the API and builds the client |
| PostgreSQL | 13 or newer | the database (the schema uses `gen_random_uuid()`) |
| Git | any | to clone the code |
| A free Firebase project | | sign-in (set up in the next section) |
| Docker | optional | an easy way to run PostgreSQL without installing it |

### Get the code

    git clone https://github.com/ysabe1i/final-project-template.git
    cd final-project-template

### Set up Firebase (once)

1. In the [Firebase console](https://console.firebase.google.com/), create a
   project.
2. **Build > Authentication > Sign-in method:** enable **Email/Password**. Enable
   **Google** too if you want the "Continue with Google" button to work.
3. **Project settings > Your apps:** add a **Web app** and copy its config values
   (`apiKey`, `authDomain`, `projectId`, `appId`). They go in `client/.env` below.
4. **Project settings > Service accounts > Generate new private key.** Save the
   downloaded file as `server/firebase-service-account.json`. It is git-ignored.
   **Never commit it or paste it anywhere**: it gives full access to your project.

### Create the database

Either install PostgreSQL and create a database called `nara`, or run one in
Docker:

    docker run --name nara-pg -e POSTGRES_PASSWORD=devpassword -e POSTGRES_DB=nara -p 5432:5432 -d postgres:17

### Install and configure the API

    cd server
    npm install
    Copy-Item .env.example .env       # macOS/Linux: cp .env.example .env

Open `server/.env` and check `DATABASE_URL` matches your database, then create the
tables:

    npm run db:schema                 # prints: ran db/schema.sql

### Install and configure the client

    cd ../client
    npm install
    Copy-Item .env.example .env       # macOS/Linux: cp .env.example .env

Open `client/.env`, set `VITE_USE_MOCK_API=false`, and fill in the four Firebase
values from step 3 above.

### Environment variables

Nothing real is committed: each folder has a `.env.example` with placeholders.
`.env` files are git-ignored.

**`server/.env`**

| Name | Example | What it is |
| --- | --- | --- |
| `DATABASE_URL` | `postgresql://postgres:REMOVED@localhost:5432/nara` | PostgreSQL connection string. Contains a password, so treat it as secret |
| `CORS_ORIGINS` | `http://localhost:5173` | comma-separated origins allowed to call the API. No trailing slash, no path |
| `NODE_ENV` | `development` | set to `production` on the host |
| `PORT` | (leave unset) | the host sets it. Locally the API uses 3000 |
| `FIREBASE_SERVICE_ACCOUNT_PATH` | `/etc/secrets/firebase-service-account.json` | optional. Where the Firebase key file is. Unset locally, where `server/firebase-service-account.json` is used |

**`client/.env`** (compiled into the built JavaScript, so **public**: never put a
secret in a `VITE_` variable)

| Name | Example | What it is |
| --- | --- | --- |
| `VITE_USE_MOCK_API` | `false` | `false` = talk to the real API. Anything else keeps the browser-only demo backend |
| `VITE_API_BASE_URL` | `http://localhost:3000` | where the API lives. No trailing slash |
| `VITE_FIREBASE_API_KEY` | `AIza...` | Firebase web config (public by design) |
| `VITE_FIREBASE_AUTH_DOMAIN` | `your-project.firebaseapp.com` | Firebase web config |
| `VITE_FIREBASE_PROJECT_ID` | `your-project-id` | Firebase web config |
| `VITE_FIREBASE_APP_ID` | `1:1234567890:web:abcdef` | Firebase web config |

### Seed the database (optional, local only)

The database starts empty: sign up and add your own kits. To load invented sample
data (2 kits, 2 projects, 3 notes) into your account instead:

1. Sign up in the app first (see the next section).
2. Copy your **User UID** from Firebase console > Authentication > Users.
3. From `server/`:

       npm run db:seed -- <your-uid>

The seed only ever adds rows, skips an account that already has kits, and refuses
to run against a hosted database. There is no reset command.

## 3. How to run it

Use two terminals.

**Terminal 1, the API:**

    cd server
    npm run dev

You should see `API listening on http://localhost:3000`. Check it on its own:

    curl http://localhost:3000/healthz     # {"ok":true}
    curl http://localhost:3000/readyz      # {"ok":true,"db":"up"}

On Windows PowerShell, `curl` is an alias for a different command. Use `curl.exe`
instead, or just open the addresses in a browser.

**Terminal 2, the client:**

    cd client
    npm run dev

Open **http://localhost:5173**. The first screen is the Studio Nara sign-in page:
a lime "welcome to" banner, the pixel wordmark, and a pink star mascot that
bounces in from the right and lands bottom-left.

**First run:** switch to **sign up**, enter an email and a password twice, and
create the account. Firebase emails you a verification link. Click it, return to
the app and press **i've verified**. You land on the Home screen.

To make a production build of the client: `cd client && npm run build` (output in
`client/dist`).

> **Demo mode.** With `VITE_USE_MOCK_API` unset or `true` the client answers its
> own data requests from the browser's `localStorage`, so you can try the screens
> with no API and no database. Sign-in still uses real Firebase, so you still need
> the four Firebase values.

## 4. Features and usage

### The main flow

1. **Sign up or log in.** Email and password (with a confirm-password field and an
   emailed verification link), or **Continue with Google**. Accounts that have not
   verified their email cannot use the app. Logging in always lands on Home.
2. **Home** shows your recent kits and projects, with **new kit** and **new
   project** buttons.
3. **Build a brand kit** (Library > **+ new kit**, or **new kit** on Home):
   - name it and give it a tag;
   - **colors:** click a swatch to open the color picker. Drag on the wheel to
     choose a hue and saturation, use the slider for lightness, or **type a color
     code and press Enter** in the hex, rgb, hsl or oklch field. The **harmony**
     menu (complementary, split-complementary, analogous, triadic, tetradic,
     square) shows related colors; click one to add it to the palette;
   - **logos:** upload images (up to 5 MB each);
   - **fonts:** upload `.ttf`, `.otf`, `.woff` or `.woff2` files and see a live
     sample;
   - press **save**. Open a saved kit later to edit it, or use **delete kit**
     (asks for confirmation; projects linked to it stay but lose the link).
4. **Log a project** (Library > projects > **+ new project**): a title, an
   optional draft image, the kit it used, and a reflection on what worked and what
   you would change. **delete project** removes it.
5. **Quick capture** (the **quick notes** link in the header): type an idea and
   press the arrow; delete notes you no longer need.
6. **Library** lists all kits and projects in two tabs. Kit cards show a palette
   strip, the first logo and a sample of the first font.

### API

Base URL: the API address, for example `http://localhost:3000`. Every `/api/*`
route needs the header `Authorization: Bearer <Firebase ID token>` from a
signed-in, email-verified account. Without a valid token the API answers `401`;
with an unverified email it answers `403`. Each request only sees the signed-in
user's own data.

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/healthz` | is the process alive (no login needed) |
| GET | `/readyz` | is the database reachable (no login needed) |
| GET | `/api/kits` | list your kits, with their colors, logos and fonts |
| POST | `/api/kits` | create a kit: `name` (required, up to 120), `tag` (up to 60), `colors` (`[{hex: "#RRGGBB", name}]`), `logos`, `fonts` |
| GET | `/api/kits/:id` | one of your kits |
| PUT | `/api/kits/:id` | replace a kit's name, tag, colors, logos and fonts |
| DELETE | `/api/kits/:id` | delete a kit (its projects are kept, unlinked) |
| GET | `/api/projects` | list your projects |
| POST | `/api/projects` | create: `title` (required, up to 200), `image_url`, `kit_id` (must be one of your kits), `notes_worked`, `notes_to_change` (up to 4000 each) |
| GET | `/api/projects/:id` | one of your projects |
| PUT | `/api/projects/:id` | update a project |
| DELETE | `/api/projects/:id` | delete a project |
| GET | `/api/notes` | list your quick notes |
| POST | `/api/notes` | create a note: `text` (required, up to 500) |
| DELETE | `/api/notes/:id` | delete a note |
| POST | `/api/uploads` | upload one image or font as multipart field `file` (5 MB max; 25 MB total per user). Returns `{ "url": "/api/files/<id>" }` |
| GET | `/api/files/:id` | download a file you uploaded (only you can read it) |

Limits: 600 requests per 15 minutes per IP, and 30 uploads per 15 minutes per
signed-in user. Going over returns `429`.

## 5. Project structure

    client/                    React front end, built by Vite
      index.html
      public/favicon.svg       the tab icon
      src/
        App.jsx                routes (everything except /login needs a verified login)
        firebase.js            Firebase web config, from VITE_ variables
        pages/                 the six screens: Login, Home, Library,
                               BrandKitBuilder, ProjectEntry, QuickCapture
        components/            atoms/ (Button...), molecules/ (ColorRow, Card,
                               KitPreview, ConfirmDelete...), organisms/ (Header,
                               ColorPicker), RequireAuth.jsx
        context/AuthContext.jsx   sign-in, sign-up, Google, verification
        api/                   ONE interface, two implementations chosen by
                               VITE_USE_MOCK_API: httpApi.js (real API) and
                               mockApi.js (browser demo); files.js loads private files
        hooks/useFileUrl.js    shows a private uploaded file
        utils/color.js         hex / rgb / hsl / oklch conversion and harmonies
        assets/                mascot artwork
    server/                    Express API
      server.js                routes, security headers, rate limits, validation
      authMiddleware.js        checks the Firebase token and verified email
      firebaseAdmin.js         loads the Firebase service-account key
      kitsRepo.js, projectsRepo.js, notesRepo.js, uploadsRepo.js
                               the SQL for each resource (always filtered by user)
      db/                      pool.js, schema.sql, run.js (runs a .sql file), seed.js
    docs/                      planning documents, security notes
                               (06-security-and-privacy.md) and screenshots
    .github/workflows/deploy-pages.yml   builds the client and publishes it to
                                          GitHub Pages on every push to main
    AI-USAGE.md                how AI was used in this project

The completed security checklist (`SECURITY-CHECKLIST.md`) is submitted with this
README each week and kept in my course workspace, not in this repository.

## 6. Screenshots

These were taken in demo mode with invented sample data.

**Sign in, with the mascot after it lands**

![Sign in](docs/screenshots/01-login.png)

**Sign up: email, password, confirm password**

![Sign up](docs/screenshots/02-signup.png)

**Home**

![Home](docs/screenshots/03-home.png)

**Library**

![Library](docs/screenshots/04-library.png)

**Brand kit builder, with the color picker and a triadic harmony open**

![Kit builder with color picker](docs/screenshots/05-kit-builder-color-picker.png)

**Quick capture**

![Quick notes](docs/screenshots/06-quick-notes.png)

**Project entry**

![Project entry](docs/screenshots/07-project.png)

## 7. Known issues and next steps

**Known issues, honestly:**

- **Slow first load.** The free API host sleeps when idle, so the first request
  after a quiet period takes 30 to 60 seconds.
- **Login always goes to Home.** Opening a deep link while logged out sends you to
  Home after login, not back to that page.
- **No password reset or account deletion screen.** Firebase supports both; I did
  not build the screens.
- **Phone layout is only partly checked.** The layouts are fluid, but I have only
  checked the sign-in screen at phone width, not the other five.
- **Wordmark is smaller than the design.** It is capped at 696px wide; the Figma
  design has it at about 997px.
- **Rate limits are per server instance** and reset when the API restarts.
- **`npm audit` reports issues** (server: 11 moderate; client: 11 moderate and 1
  high), almost all inside the Firebase packages. Fixing them needs major-version
  upgrades that I have not done or tested. Details in
  [docs/06-security-and-privacy.md](docs/06-security-and-privacy.md).
- **The seed script is local-only and needs your UID** (see Setup).
- **Database certificate checking depends on the connection string.**
  `server/db/pool.js` turns certificate checking off for hosted databases as a
  fallback, but the `sslmode=require` in the Neon connection string overrides that,
  so the driver does verify Neon's certificate. The connection is encrypted either
  way. A hosted connection string with no `sslmode` would be encrypted but not
  verified.

**Next steps:**

1. **Week 3: rotate the Firebase admin key** (generate a new one, update the
   local file and the host's secret file, then delete the old key). It was never
   committed, but it was shown in a working session, so I am treating it as
   exposed until it is replaced.
2. Password reset and delete-my-account screens.
3. Check and polish all six screens at phone width.
4. Upgrade Firebase and React Router to clear the audit warnings, then retest.
5. Give the API its own limited database role instead of the default owner role.
6. Export a kit as an image or PDF, and search and filter kits by tag.

## AI use

![Built with AI assistance](https://img.shields.io/badge/built%20with-AI%20assistance-0b5fff)

I used two Anthropic tools during the development of this repository. For most of the project, I wrote the majority of the code myself and tried to implement the features and logic independently first. When I encountered problems, I used **Claude Code**, integrated in VS Code, to help me debug my code, catch logic errors, and quickly spot typos or small mistakes. This was especially useful when I had already written the code but could not immediately identify why something was not working.

The **Claude** chat assistant helped with planning, design decisions, deployment steps, security review, and drafting documentation. I directed both tools and reviewed their suggestions before applying changes, then checked the results in the browser or against the database.

The full account of my AI usage is documented in [AI-USAGE.md](AI-USAGE.md).

## Author

Anoucshka Ysabeli A. Sison. Final project. CS402

## Licence

MIT, see [LICENSE](LICENSE).
