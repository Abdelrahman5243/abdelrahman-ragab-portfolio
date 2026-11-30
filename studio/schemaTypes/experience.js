import { defineField, defineType } from "sanity";
import { languageField, orderField, textList, langPreview } from "./shared";

export default defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    languageField,
    orderField,
    defineField({ name: "role", type: "string", validation: (r) => r.required() }),
    defineField({ name: "company", type: "string" }),
    defineField({ name: "period", type: "string" }),
    defineField({ name: "location", type: "string" }),
    defineField({
      name: "type",
      type: "string",
      options: { list: ["full-time", "part-time", "freelance", "training", "trainee", "contract"] },
    }),
    defineField({
      name: "projects",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "name", type: "string" },
            { name: "projectId", title: "Project slug", type: "string" },
            { name: "link", type: "string" },
            textList("achievements", "Achievements"),
          ],
          preview: { select: { title: "name", subtitle: "link" } },
        },
      ],
    }),
  ],
  preview: langPreview("role", "company"),
});
