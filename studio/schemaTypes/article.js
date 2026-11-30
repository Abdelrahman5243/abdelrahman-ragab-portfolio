import { defineField, defineType } from "sanity";

// Articles are single-language (English) and written in Markdown, exactly like
// the files they were migrated from, so the existing renderer keeps working.
export default defineType({
  name: "article",
  title: "Article",
  type: "document",
  fields: [
    defineField({
      name: "number",
      type: "number",
      description: "Display order and legacy numeric id (1 = oldest).",
      validation: (r) => r.required().integer().positive(),
    }),
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "shortDescription", type: "text", rows: 3 }),
    defineField({
      name: "tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({ name: "cover", title: "Cover image URL", type: "url" }),
    defineField({ name: "markdown", type: "text", rows: 30, validation: (r) => r.required() }),
  ],
  orderings: [{ title: "Number", name: "number", by: [{ field: "number", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "slug.current" } },
});
