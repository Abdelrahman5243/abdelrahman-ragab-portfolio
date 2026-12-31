import { defineField, defineType } from "sanity";
import { languageField, orderField, stringList, textList, langPreview } from "./shared";

export default defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "details", title: "Details" },
    { name: "media", title: "Media & links" },
    { name: "showcase", title: "Showcase" },
  ],
  fields: [
    languageField,
    orderField,
    defineField({ name: "title", type: "string", group: "main", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "string",
      group: "main",
      description: "Same value in both languages — it links the two versions.",
      validation: (r) => r.required().regex(/^[a-z0-9-]+$/),
    }),
    defineField({ name: "description", type: "text", rows: 3, group: "main" }),
    defineField({ name: "featured", type: "boolean", group: "main" }),
    defineField({
      name: "progress",
      title: "Progress (%)",
      type: "number",
      group: "main",
      description:
        'Only for unfinished projects: shows an "In progress" badge. Leave empty when done.',
      validation: (r) => r.integer().min(1).max(99),
    }),
    defineField({ name: "company", type: "string", group: "main" }),
    defineField({ name: "badge", type: "string", group: "main" }),
    defineField({ name: "categories", type: "string", group: "main" }),
    stringList("technologies", "Technologies"),
    defineField({ name: "role", type: "text", rows: 3, group: "details" }),
    defineField({ name: "details", type: "text", rows: 6, group: "details" }),
    defineField({
      name: "detailGroups",
      title: "Detail groups",
      type: "array",
      group: "details",
      of: [
        {
          type: "object",
          fields: [{ name: "title", type: "string" }, textList("items", "Items")],
          preview: { select: { title: "title" } },
        },
      ],
    }),
    defineField({ name: "image_url", title: "Cover image URL", type: "url", group: "media" }),
    defineField({
      name: "screens_url",
      title: "Screenshot URLs",
      type: "array",
      group: "media",
      of: [{ type: "url" }],
    }),
    defineField({ name: "live", title: "Live URL", type: "string", group: "media" }),
    defineField({ name: "repo", title: "Repository URL", type: "string", group: "media" }),
    defineField({
      name: "showcase",
      type: "object",
      group: "showcase",
      description:
        "Optional extra panels on the project page (used by Qalam). Leave empty for most projects — empty parts are not shown.",
      options: { collapsible: true, collapsed: true },
      fields: [
        {
          name: "code",
          title: "Code snippet",
          description: "A code block with a title, e.g. a config example.",
          type: "object",
          fields: [
            { name: "title", type: "string" },
            { name: "body", type: "text", rows: 12 },
          ],
        },
        {
          name: "generates",
          title: "What it generates",
          description: "A list of outputs, each with a name and a short explanation.",
          type: "object",
          fields: [
            { name: "title", type: "string" },
            {
              name: "items",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    { name: "name", type: "string" },
                    { name: "text", type: "text", rows: 2 },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: "tree",
          title: "Folder tree",
          description: "File-explorer rows. Depth 0 = top level; names ending with / are folders.",
          type: "object",
          fields: [
            { name: "title", type: "string" },
            {
              name: "items",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    { name: "name", type: "string" },
                    { name: "depth", type: "number", description: "Indent level (0, 1, 2…)" },
                    { name: "note", type: "string" },
                  ],
                },
              ],
            },
          ],
        },
      ],
    }),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: langPreview("title", "company"),
});
