import { defineField, defineType } from "sanity";
import { languageField, langPreview } from "./shared";

export default defineType({
  name: "article",
  title: "Article",
  type: "document",
  fields: [
    languageField,
    defineField({
      name: "number",
      type: "number",
      description: "Display order (1 = oldest). Use the same number in both languages.",
      validation: (r) => r.required().integer().positive(),
    }),
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      description: "Same value in both languages — it links the two versions.",
      options: {
        source: "title",
        isUnique: async (slug, { document, getClient }) => {
          const id = document._id.replace(/^drafts\./, "");
          const count = await getClient({ apiVersion: "2024-06-01" }).fetch(
            `count(*[_type == "article" && slug.current == $slug && language == $language
              && !(_id in [$id, "drafts." + $id])])`,
            { slug, language: document.language || "en", id }
          );
          return count === 0;
        },
      },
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
  preview: langPreview("title", "slug.current"),
});
