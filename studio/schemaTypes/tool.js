import { defineField, defineType } from "sanity";
import { languageField, orderField, stringList, langPreview } from "./shared";

export default defineType({
  name: "tool",
  title: "Tool",
  type: "document",
  fields: [
    languageField,
    orderField,
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "string", validation: (r) => r.required() }),
    defineField({ name: "meta", type: "string" }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "command", type: "string" }),
    stringList("technologies", "Technologies"),
    defineField({ name: "repo", type: "string" }),
    defineField({ name: "live", type: "string" }),
    defineField({ name: "liveLabel", type: "string" }),
  ],
  preview: langPreview("name", "meta"),
});
