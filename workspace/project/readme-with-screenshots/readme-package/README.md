# nara

## 1. Overview

**nara** is a brand-kit and idea-capture app for graphic designers. It lets you save color palettes, logos, and custom fonts per project, jot down design ideas the moment they strike (even without a laptop nearby), and reflect on what worked once a project is finished. It's built for designers — students, hobbyists, or professionals — who want one place for their brand assets and reflections instead of scattered screenshots and notes apps.

**Live site:** not yet deployed
**API:** not yet deployed
**Demo video:** (link)

> **This deployment runs in demo mode by default.** The interface is real; the backend is simulated in your own browser so the site works without a server. See [Demo mode](#demo-mode) below.

![Home screen showing recent kits and projects](docs/assets/screenshot-home.png)

## 2. Setup and installation

### What to install first

- **Node.js 20 or later** (`node --version` to check) — both `client/` and `server/` require it
- **PostgreSQL 16** (or compatible) — only needed if you're running the real backend rather than demo mode
- **npm** (ships with Node)

### Get the code

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

### Install dependencies

This is two separate apps, each with its own `package.json` — install both:

```bash
cd client && npm install
cd ../server && npm install
```

### Environment and configuration

Each app has its own `.env.example`, committed to the repo with safe placeholder values. Copy it to `.env` in each folder and fill in your own values — `.env` itself is git-ignored and never committed.

**`client/.env`** (copy from `client/.env.example`):

| Variable | Example value | Notes |
| --- | --- | --- |
| `VITE_USE_MOCK_API` | `true` | `true` (or unset) = demo mode, no server needed. `false` = calls the real API below. |
| `VITE_API_BASE_URL` | `http://localhost:3000` | Only used when `VITE_USE_MOCK_API=false`. |

**`server/.env`** (copy from `server/.env.example`):

| Variable | Example value | Notes |
| --- | --- | --- |
| `DATABASE_URL` | `postgresql://postgres:REMOVED@localhost:5432/nara` | Your local or hosted Postgres connection string. |
| `CORS_ORIGINS` | `http://localhost:5173` | Comma-separated list of allowed client origins, no trailing slash. |
| `NODE_ENV` | `development` | Set to `production` on a real host. |
| `PORT` | *(leave unset locally)* | Hosts set this automatically; don't set it yourself. |

### Set up and seed the database

With `DATABASE_URL` in `server/.env` pointing at a running Postgres instance:

```bash
cd server
npm run db:schema   # creates all tables
npm run db:seed     # adds sample kits, projects, and notes
# or, to do both at once and wipe existing data first:
npm run db:reset
```

## 3. How to run it

**Demo mode (fastest — no database or server needed):**

```bash
cd client
npm run dev
```

Open **http://localhost:5173**. You should land on the Home screen with a lime "Demo mode" notice at the top and two sample brand kits ("Nara Core", "Editorial Zine") shown under "recent kits."

**Full stack, with the real API:**

```bash
# terminal 1
cd server
npm run dev
# should print: API listening on http://localhost:3000

# terminal 2 — with client/.env set to VITE_USE_MOCK_API=false
cd client
npm run dev
```

Open **http://localhost:5173** — same Home screen, but the "Demo mode" notice is gone and data now comes from your Postgres database instead of the browser.

## 4. Features and usage

- **Home** (`/`) — landing screen with a recap of your most recent kits and projects, plus quick links to create a new one of each.
- **Library** (`/library`) — a single tabbed screen: switch between **Kits** and **Projects** to browse everything you've saved.
- **Brand kit builder** (`/kit/:id`, or `/kit/new`) — build a kit: add colors (hex + name), upload logo files, upload font files. Uploaded fonts render a **live preview** in their own typeface using the browser's `FontFace` API. Shows which projects currently use this kit.
- **Project entry** (`/project/:id`, or `/project/new`) — add a project: title, an optional draft image, a linked brand kit, and a short reflection on what worked.
- **Quick capture** (`/notes`) — a fast, text-only space to jot an idea before you forget it. No file or image involved, so it works well from a phone.

### Main API endpoints

| Method | Path | What it does |
| --- | --- | --- |
| `GET` | `/api/kits` | List all brand kits, each with nested colors/logos/fonts |
| `GET` | `/api/kits/:id` | Get one kit |
| `POST` | `/api/kits` | Create a kit (saves kit + colors + logos + fonts in one transaction) |
| `PUT` | `/api/kits/:id` | Update a kit (replaces its colors/logos/fonts) |
| `DELETE` | `/api/kits/:id` | Delete a kit |
| `GET` | `/api/projects` | List all projects |
| `GET` | `/api/projects/:id` | Get one project |
| `POST` | `/api/projects` | Create a project |
| `PUT` | `/api/projects/:id` | Update a project |
| `DELETE` | `/api/projects/:id` | Delete a project |
| `GET` | `/api/notes` | List quick-capture notes |
| `POST` | `/api/notes` | Create a note |
| `DELETE` | `/api/notes/:id` | Delete a note |
| `POST` | `/api/uploads` | Upload an image or font file (multipart/form-data), returns `{ url }` |
| `GET` | `/healthz` | Is the server process alive |
| `GET` | `/readyz` | Is the database reachable |

## 5. Project structure

```
final-project/
├── client/                      React + Vite frontend
│   ├── src/
│   │   ├── api/                 mockApi.js / httpApi.js / index.js — swappable data layer
│   │   ├── components/
│   │   │   ├── atoms/           Button, Tag, IconButton
│   │   │   ├── molecules/       Card, ColorRow, LogoThumbnail, FontPreviewCard
│   │   │   ├── organisms/       Header
│   │   │   └── DemoNotice.jsx
│   │   ├── pages/                Home, Library, BrandKitBuilder, ProjectEntry, QuickCapture
│   │   ├── App.jsx               routes + layout shell
│   │   └── styles.css            Tailwind + font imports + design tokens
│   └── tailwind.config.js        colour/type/spacing tokens
├── server/                       Express + PostgreSQL API
│   ├── db/
│   │   ├── schema.sql            table definitions
│   │   ├── seed.sql              sample data
│   │   └── pool.js               Postgres connection
│   ├── kitsRepo.js / projectsRepo.js / notesRepo.js   data access, parameterized queries
│   ├── server.js                 routes, validation, uploads
│   └── uploads/                  uploaded logo/font/image files (local disk)
└── docs/                         proposal, mockup, design system, this app's planning docs
```

## 6. Screenshots

**Home**
![Home screen](docs/assets/screenshot-home.png)

**Library**
![Library screen with kits and projects tabs](docs/assets/screenshot-library.png)

**Brand kit builder**
![Brand kit builder with colors, logos, fonts](docs/assets/screenshot-kit-builder.png)

**Quick capture**
![Quick capture screen](docs/assets/screenshot-quick-capture.png)
