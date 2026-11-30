import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { presentationTool } from "sanity/presentation";
import { locations, previewOrigin } from "./lib/presentation";
import { schemaTypes } from "./schemaTypes";
import { structure, LOCALIZED_TYPES } from "./lib/structure";

// Deliberately minimal: no plugins beyond the built-in structure tool. The site
// never talks to Sanity at runtime — `npm run content:pull` (repo root) copies
// published content into the JSON files the app already reads.
export default defineConfig({
  name: "portfolio",
  title: "Portfolio",
  // Served at /admin: set once via SANITY_STUDIO_BASEPATH (package.json
  // scripts). Setting basePath here too doubled it (/admin/admin).
  // The project ID is public (it appears in every API URL), not a secret.
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || "k6748l5s",
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  plugins: [
    structureTool({ structure }),
    // Visual Editing: the site in an iframe with click-to-edit overlays and
    // live draft updates (see src/cms/Preview.jsx in the site).
    presentationTool({
      title: "Visual Editing",
      previewUrl: { origin: previewOrigin, preview: "/" },
      allowOrigins: ["http://localhost:*"],
      resolve: { locations },
    }),
  ],
  schema: {
    types: schemaTypes,
    // "New project — English" etc.: creating a document from a language list
    // pre-fills (and then locks) its language.
    templates: (prev) => [
      ...prev.filter((t) => !LOCALIZED_TYPES.includes(t.schemaType)),
      ...LOCALIZED_TYPES.flatMap((type) =>
        ["en", "ar"].map((language) => ({
          id: `${type}-${language}`,
          title: `${type} (${language})`,
          schemaType: type,
          value: { language },
        }))
      ),
    ],
  },
});
