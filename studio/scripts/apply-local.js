// Writes the local preview (scripts/local-projects.json in the repo root) to
// Sanity, with your own Sanity login:
//
//   npm --prefix studio run apply-local -- --dry-run   # print, send nothing
//   npm --prefix studio run apply-local
//
// Project order changes go live on the next site build. New projects are
// created as drafts, and edits to existing ones become drafts that keep the
// fields the local file leaves out: review and publish them from the Studio.
//
// Local images (/local-shots/...) are uploaded to Sanity first, one at a time,
// and the projects point to their CDN URLs. Sanity keeps one copy per file, so
// running this again does not duplicate them.
import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import { getCliClient } from "sanity/cli";
import { localPlan } from "./localPlan.js";
import { localImagePaths, withImageUrls } from "./localImages.js";

const dryRun = process.argv.includes("--dry-run");
const local = JSON.parse(
  await readFile(new URL("../../scripts/local-projects.json", import.meta.url), "utf8")
);

const client = getCliClient({ apiVersion: "2024-06-01" }).withConfig({ perspective: "raw" });

// Read every image first, so a missing file stops the run before any upload.
const paths = localImagePaths(local.projects ?? []);
const files = await Promise.all(
  paths.map(async (src) => [src, await readFile(new URL(`../../public${src}`, import.meta.url))])
);

const urlFor = {};
for (const [src, data] of files) {
  if (dryRun) {
    console.log(`image		${src} (${Math.round(data.length / 1024)} KB, not uploaded)`);
    urlFor[src] = src;
    continue;
  }
  const asset = await client.assets.upload("image", data, { filename: basename(src) });
  urlFor[src] = asset.url;
  console.log(`image		${src} -> ${asset.url}`);
}

const projects = withImageUrls(local.projects ?? [], urlFor);
const existing = await client.fetch(`*[_type == "project"]`);
const mutations = localPlan(existing, { ...local, projects });

for (const m of mutations) {
  if (m.patch) console.log(`order ${m.patch.set.order}\t${m.patch.id}`);
  else console.log(`draft\t\t${m.createOrReplace._id}`);
}

if (dryRun || mutations.length === 0) {
  console.log(dryRun ? "\nDry run: nothing sent." : "Nothing to change.");
} else {
  await client.transaction(mutations).commit();
  console.log(`\nDone: ${mutations.length} change(s) in one transaction.`);
}
