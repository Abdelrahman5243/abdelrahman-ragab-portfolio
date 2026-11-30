# Portfolio Studio (Sanity)

A deliberately minimal Sanity Studio and the **only** source of the site's
content. The website never talks to Sanity in the browser: content is pulled
at build time into git-ignored files, so performance stays the same.

```
Sanity  ──(npm run content:pull, before dev/build)──▶  src/content/*.json
                                                     public/articles/*.md
```

## Content types

| Type            | Localized | Generated file                                      |
| --------------- | --------- | --------------------------------------------------- |
| `hero`          | en / ar   | `src/content/{lang}/main.json` → `hero`             |
| `project`       | en / ar   | `src/content/{lang}/projectsList.json`              |
| `experience`    | en / ar   | `src/content/{lang}/main.json` → `experience.items` |
| `education`     | en / ar   | `src/content/{lang}/main.json` → `education.items`  |
| `tool`          | en / ar   | `src/content/{lang}/main.json` → `tools.items`      |
| `skillCategory` | —         | `src/content/skills.json`                           |
| `article`       | —         | `public/articles/index.json` + `<slug>.md`          |

Each localized document holds one language (`language` field). The two
versions of a project are linked by the same `slug`. UI labels (buttons,
section titles) stay in `src/locales` because they are part of the UI.

## Where it lives

The studio is served by the site itself at **`/admin`** (built into
`dist/admin` by `npm run build:cms`). Locally: `npm run admin` →
<http://localhost:3333/admin>.

## Visual Editing

The **Visual Editing** tool (Presentation) shows the site in an iframe with
click-to-edit overlays; edits appear live as you type, before publishing.

- The site loads `src/cms/Preview.jsx` only when it is inside that iframe, so
  public visitors never download it (~33 kB gzip).
- Drafts are streamed from the Studio using the editor's own login — the site
  holds no token.
- Everything is live: hero, projects, experience, education, tools, skills
  and articles. Article titles/descriptions/tags are click-to-edit; the
  Markdown body updates live but is edited from the form.
- Locally run both `npm run dev` and `npm run admin`; the Studio previews
  `http://localhost:5173`. In production it previews its own origin.

CORS origins needed (Manage → API → CORS origins):

| Origin                  | Allow credentials | Why                         |
| ----------------------- | ----------------- | --------------------------- |
| `http://localhost:3333` | yes               | Studio in dev               |
| `http://localhost:5173` | no                | Site preview queries in dev |
| production site URL     | yes               | Studio at /admin + preview  |

## Scripts (repo root)

| Script                 | What it does                                         |
| ---------------------- | ---------------------------------------------------- |
| `npm run admin`        | Studio dev server at localhost:3333/admin            |
| `npm run content:pull` | Sanity → JSON / `public/articles` (no token needed)  |
| `npm run build:cms`    | pull → `vite build` → studio build into `dist/admin` |

## Publishing on Vercel

- Build command: `npm run build:cms`.
- No Sanity env vars needed (project ID and dataset are fixed in
  `studio/lib/project.js`). Delete any `SANITY_*` vars there, and the
  old `VITE_API_BASE_URL`, `VITE_USE_STATIC_DATA` and `VITE_ARTICLES_REPO_URL`.
- Auto-deploy on publish: create a Vercel Deploy Hook, then in Sanity
  Manage → API → Webhooks add it with filter
  `_type in ["hero","project","experience","education","tool","skillCategory","article"]`.

If Sanity has no published projects, `content:pull` fails the build, so an
empty dataset can never be deployed.
