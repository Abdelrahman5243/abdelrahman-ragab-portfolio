// Groups every localized type by language, so editors see "Projects → English"
// instead of one mixed list.
// Types without an `order` field (hero has one document per language).
const UNORDERED = ["hero"];

const LOCALIZED = [
  ["hero", "Hero"],
  ["project", "Projects"],
  ["experience", "Experience"],
  ["education", "Education"],
  ["tool", "Tools"],
];

export const LOCALIZED_TYPES = LOCALIZED.map(([type]) => type);

const LANGS = [
  ["en", "English"],
  ["ar", "العربية"],
];

export const structure = (S) =>
  S.list()
    .title("Content")
    .items([
      ...LOCALIZED.map(([type, title]) =>
        S.listItem()
          .title(title)
          .child(
            S.list()
              .title(title)
              .items(
                LANGS.map(([lang, label]) =>
                  S.listItem()
                    .title(label)
                    .child(() => {
                      const list = S.documentList()
                        .title(`${title} — ${label}`)
                        .schemaType(type)
                        .filter("_type == $type && language == $lang")
                        .params({ type, lang })
                        .initialValueTemplates([S.initialValueTemplateItem(`${type}-${lang}`)]);
                      // hero has no `order` field; ordering by it throws.
                      return UNORDERED.includes(type)
                        ? list
                        : list.defaultOrdering([{ field: "order", direction: "asc" }]);
                    })
                )
              )
          )
      ),
      S.divider(),
      S.listItem()
        .title("Skills")
        .child(
          S.documentTypeList("skillCategory")
            .title("Skills")
            .defaultOrdering([{ field: "order", direction: "asc" }])
        ),
      S.documentTypeListItem("article").title("Articles"),
    ]);
