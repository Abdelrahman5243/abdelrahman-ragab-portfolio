import { defineField, defineType } from "sanity";
import { orderField } from "./shared";

// Skill names are the same in both languages, so a category is one document
// with an English and an Arabic title instead of two localized documents.
export default defineType({
  name: "skillCategory",
  title: "Skill category",
  type: "document",
  fields: [
    orderField,
    defineField({
      name: "category",
      title: "Title (English)",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "categoryAr",
      title: "Title (العربية)",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "icon",
      type: "string",
      options: {
        list: [
          { title: "Code", value: "code" },
          { title: "Layers", value: "layers" },
          { title: "Palette", value: "palette" },
          { title: "Lightning", value: "zap" },
          { title: "Globe", value: "globe" },
          { title: "Cart", value: "cart" },
          { title: "Sparkles", value: "sparkles" },
          { title: "Chart", value: "chart" },
          { title: "Wrench", value: "wrench" },
          { title: "Heart", value: "heart" },
        ],
      },
      initialValue: "code",
    }),
    defineField({
      name: "items",
      title: "Skills",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "category", subtitle: "categoryAr" } },
});
