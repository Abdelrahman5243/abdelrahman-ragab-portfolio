import { defineField, defineType } from "sanity";
import { languageField, orderField, stringList, textList, langPreview } from "./shared";

export default defineType({
  name: "education",
  title: "Education",
  type: "document",
  fields: [
    languageField,
    orderField,
    defineField({ name: "university", type: "string", validation: (r) => r.required() }),
    defineField({ name: "degree", type: "string" }),
    defineField({ name: "grade", type: "string" }),
    defineField({ name: "duration", type: "string" }),
    stringList("relevantCoursework", "Relevant coursework"),
    defineField({ name: "projectTitle", title: "Graduation project", type: "string" }),
    defineField({ name: "projectGrade", type: "string" }),
    defineField({ name: "projectDescription", type: "text", rows: 4 }),
    textList("projectFeatures", "Project features"),
    defineField({ name: "projectNote", type: "text", rows: 2 }),
  ],
  preview: langPreview("university", "degree"),
});
