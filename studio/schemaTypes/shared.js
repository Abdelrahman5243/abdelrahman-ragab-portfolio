import { defineField } from "sanity";

// Content is localized per document: each document holds one language, and
// shared values (images, links) are simply repeated. Simpler for editors than
// field-level {en, ar} objects, and mirrors the app's per-language JSON.
export const languageField = defineField({
  name: "language",
  type: "string",
  options: {
    list: [
      { title: "English", value: "en" },
      { title: "العربية", value: "ar" },
    ],
    layout: "radio",
    direction: "horizontal",
  },
  validation: (r) => r.required(),
  readOnly: ({ document }) => Boolean(document?.language),
});

export const orderField = defineField({
  name: "order",
  type: "number",
  description: "Lower numbers come first.",
  initialValue: 100,
});

export const stringList = (name, title) =>
  defineField({ name, title, type: "array", of: [{ type: "string" }] });

export const textList = (name, title) =>
  defineField({ name, title, type: "array", of: [{ type: "text", rows: 2 }] });

export const langPreview = (titleField, subtitleField) => ({
  select: { title: titleField, subtitle: subtitleField, language: "language" },
  prepare: ({ title, subtitle, language }) => ({
    title,
    subtitle: [language?.toUpperCase(), subtitle].filter(Boolean).join(" · "),
  }),
});
