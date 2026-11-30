import { defineField, defineType } from "sanity";
import { languageField, langPreview } from "./shared";

// Only the content of the hero lives here; button labels stay in the app's
// locale files because they are UI, not content.
export default defineType({
  name: "hero",
  title: "Hero",
  type: "document",
  fields: [
    languageField,
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 5 }),
    defineField({ name: "location", type: "string" }),
    defineField({ name: "openToWork", title: "Availability badge", type: "string" }),
    defineField({
      name: "cvUrl",
      title: "CV link",
      type: "url",
      description: "Opened by the “Preview CV” button. Can differ per language.",
    }),
  ],
  preview: langPreview("title", "location"),
});
