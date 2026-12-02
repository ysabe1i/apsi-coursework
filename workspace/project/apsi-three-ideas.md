# APSI Final Project — Three Title Ideas

| | Idea 1: **Palette Vault** | Idea 2: **The Exhibit** | Idea 3: **Visualiser** |
| --- | --- | --- | --- |
| **Working title** | Palette Vault | The Exhibit | Visualiser |
| **What it does**, one sentence | Lets you build a brand kit — colors, logos, custom fonts — link it to a project, jot quick idea notes on the go, and reflect on what's working. | Lets you curate your own work into themed "exhibits" with a curatorial statement, like a small online show. | Lets you play a track in-browser and layer visual effects that react to the music, saved as presets. |
| **Who it is for**, specifically | For myself and fellow graphic designers who need a fast way to save brand elements and capture ideas the moment they strike. | For myself and fellow artists who want to present work with intention, not a feed. | For myself and fellow music lovers who want a lightweight browser-based way to pair visuals with sound. |
| **The main thing a user does** | Build a brand kit (colors, logo, font), link it to a project entry, write a short reflection on what worked. | Create an exhibit, add pieces in order with captions, view it in a walk-through mode. | Load a track, tune audio-reactive effects, save as a preset. |
| **What it stores** | `brand_kits` (name, tag, date), `colors` (kit_id, hex, position), `logos` (kit_id, file_path, label), `fonts` (kit_id, file_path, font_family_name, label), `projects` (title, image nullable, date, notes) linked to a kit, `quick_notes` (text, date, optional links to a kit/project) | `exhibits` (title, statement, date), `pieces` (exhibit_id, image, caption, order) | `presets` (name, effect_config), `sets` (name, track_ref, preset_ids) |

**My favourite is idea 1 (Palette Vault, brand kit version), because** it combines a full brand toolkit (colors, logos, fonts) with a reflective project log and a quick-capture note space — real personal use, content I can generate honestly from my own work, and it demos well as a complete design companion rather than just a swatch library.

---

### Palette Vault (Brand Kit version) — expanded notes

**Screens (5):**
1. **Brand kit library** — list of saved kits, each showing a color swatch, logo thumbnail, and font sample
2. **Brand kit builder/detail** — add colors, upload logo file(s), upload font file(s) with live preview text rendered in that font
3. **Project log** — list of projects, each with a draft image (or just title if no image), linked kit
4. **New project entry** — add title, optional draft image, link/create a brand kit, write reflection notes
5. **Quick capture** — a simple, fast text-entry space for jotting an idea the moment it strikes (no image/file needed), optionally linked to a kit or project later

**Data model:**
- `brand_kits` (id, name, tag/mood, date_created)
- `colors` (id, kit_id, hex, name/position)
- `logos` (id, kit_id, file_path, label)
- `fonts` (id, kit_id, file_path, font_family_name, label)
- `projects` (id, title, image_url nullable, date, notes_worked, notes_to_change, kit_id)
- `quick_notes` (id, text, date_created, kit_id nullable, project_id nullable)

**Tech notes:**
- Web app, not native mobile — built with React + Vite (frontend) and Express + Postgres (backend), rendered responsively so it works on both desktop and phone browsers.
- File uploads (logos, fonts, draft images) handled with `multer` on the Express server; files stored on disk, paths saved in Postgres. Fully free, no paid services needed.
- Font previews rendered in-browser using the native `FontFace` API or dynamically injected `@font-face` CSS — this is the most technically involved part of the project, so build and test it early rather than leaving it for last.
- Upload-heavy screens (brand kit builder) are best designed desktop-first; browsing screens (library, project log) should hold up fine on mobile. Quick capture is plain text only, so it's the one screen that works great on a phone browser with no extra effort — the actual "no laptop nearby" use case.

---

### The Exhibit — expanded notes

**Screens (4):**
1. **Exhibit list** — grid/list of your exhibits (title, cover piece, date)
2. **Exhibit builder** — create/edit an exhibit: title, curatorial statement, add pieces and set their order
3. **Piece detail** — edit a single piece: image, caption, position within the exhibit
4. **Viewing mode** — a clean walk-through view of one exhibit, one piece at a time, statement shown first, no editing UI visible

**Data model:**
- `exhibits` (id, title, statement, date_created)
- `pieces` (id, exhibit_id, image_url, caption, order_index)

---

### Visualiser — expanded notes

**Screens (4):**
1. **Track loader / player** — load a local audio file, basic playback controls
2. **Effect panel** — pick and tune visual effects (color shift, shape pulse, particle response) live against the playing track, rendered on canvas/WebGL
3. **Preset library** — save the current effect configuration as a named preset, browse saved presets
4. **Set builder** — chain presets in order with a track reference to form a "set" you could replay

**Data model:**
- `presets` (id, name, effect_config as JSON)
- `sets` (id, name, track_ref, preset_ids_in_order)

**Note:** this is the highest-risk of the three technically — real-time audio analysis (Web Audio API) driving canvas/WebGL rendering is a different skill set from CRUD forms, so it would need more buffer time if picked.
