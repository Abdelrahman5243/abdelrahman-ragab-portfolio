# Abdelrahman Ragab — Portfolio

React + Vite portfolio (English / Arabic, RTL). All content lives in Sanity;
the site bundles it at build time and serves static files.

## Requirements

Node 22 (`.nvmrc`; run `nvm use`). The Sanity Studio needs Node ≥ 22.12, and
Vercel picks the version from `engines` in `package.json`.

## Commands

| Command                | What it does                                                    |
| ---------------------- | --------------------------------------------------------------- |
| `npm run dev`          | Pull content, then the site at <http://localhost:5173>          |
| `npm run admin`        | Sanity Studio at <http://localhost:3333/admin>                  |
| `npm run content:pull` | Generate content files from Sanity (also runs before dev/build) |
| `npm run build`        | Pull content, build the site                                    |
| `npm run build:cms`    | `build` + the studio into `dist/admin` (Vercel build command)   |
| `npm run lint`         | ESLint                                                          |

## Where things live

| Path                       | Contents                                                                        |
| -------------------------- | ------------------------------------------------------------------------------- |
| `src/locales/{en,ar}/`     | UI labels only (buttons, section titles, form labels) — edit in code            |
| `src/content/`             | **Generated** from Sanity: hero, projects, experience, education, tools, skills |
| `public/articles/`         | **Generated** from Sanity: `index.json` + one `.md` per article                 |
| `src/cms/`                 | Content shaping (shared with the pull) + Visual Editing preview                 |
| `scripts/content-pull.mjs` | Sanity → generated files                                                        |
| `studio/`                  | Sanity Studio (schemas, `/admin`) — see `studio/README.md`                      |

Sanity is the only source of content: the generated folders are git-ignored
and rebuilt by `content:pull` before every `dev` and `build`. Offline, `dev`
keeps using the last pulled content. `src/i18n.js` merges the labels with the
generated content, so components read everything through i18next.

Visitors never contact Sanity, which keeps the first paint fast.
