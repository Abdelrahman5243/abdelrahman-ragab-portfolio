import { defineCliConfig } from "sanity/cli";

// TypeScript on purpose: the CLI loads this file through its own CommonJS
// transpiler, which can't read a .js file in a "type": "module" package
// (it was silently ignored before).
//
// The /admin base path is set via SANITY_STUDIO_BASEPATH in package.json
// scripts, so it applies to both `sanity dev` and `sanity build`.
export default defineCliConfig({
  api: {
    // Same values as lib/project.js — repeated because the CLI loads this file
    // through a CommonJS transpiler that can't import that ESM module.
    projectId: "k6748l5s",
    dataset: "production",
  },
});
