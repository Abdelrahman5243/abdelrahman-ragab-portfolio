// Publishes every project draft in one transaction: the draft replaces the
// published document and the draft is removed, as the Studio's Publish does.
//
//   npm --prefix studio run publish-drafts -- --dry-run   # list, send nothing
//   npm --prefix studio run publish-drafts
//
// Stops if a draft still points to a local preview image (/local-shots/...):
// run apply-local first so those are uploaded.
import { readFile } from "node:fs/promises";
import { parseEnv } from "node:util";
import { getCliClient } from "sanity/cli";

const dryRun = process.argv.includes("--dry-run");

const readToken = async (file) => {
  try {
    return parseEnv(await readFile(new URL(file, import.meta.url), "utf8")).SANITY_WRITE_TOKEN;
  } catch {
    return undefined; // no such file
  }
};
const token =
  process.env.SANITY_WRITE_TOKEN ||
  (await readToken("../.env")) ||
  (await readToken("../../.env")) ||
  undefined;
const client = getCliClient({ apiVersion: "2024-06-01", ...(token && { token }) }).withConfig({
  perspective: "raw",
});
console.log(token ? "Auth: SANITY_WRITE_TOKEN" : "Auth: your Sanity CLI login");

const drafts = await client.fetch(`*[_id in path("drafts.**")]`);
const projects = drafts.filter((d) => d._type === "project");
const others = drafts.filter((d) => d._type !== "project");

const local = projects.filter((d) =>
  [d.image_url, ...(d.screens_url ?? [])].some((s) => String(s).startsWith("/local-shots/"))
);
if (local.length) {
  console.error(
    `Local image paths left in: ${local.map((d) => d._id).join(", ")}. Run apply-local first.`
  );
  process.exit(1);
}

for (const d of projects) console.log(`publish\t${d._id.replace(/^drafts\./, "")}\t${d.title}`);
for (const d of others) console.log(`skip\t${d._id}\t(${d._type}, not a project)`);

if (dryRun || projects.length === 0) {
  console.log(dryRun ? "\nDry run: nothing sent." : "No project drafts to publish.");
} else {
  const tx = client.transaction();
  for (const { _id, _rev, _createdAt, _updatedAt, ...doc } of projects) {
    tx.createOrReplace({ ...doc, _id: _id.replace(/^drafts\./, "") });
    tx.delete(_id);
  }
  await tx.commit();
  console.log(`\nPublished ${projects.length} project(s). Rebuild the site to show them.`);
}
