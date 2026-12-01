// Groups every localized type by language, so editors see "Projects → English"
// instead of one mixed list.
const ORDER_FIELD = { hero: null, article: "number" };

const LOCALIZED = [
  ["hero", "Hero"],
  ["project", "Projects"],
  ["experience", "Experience"],
  ["education", "Education"],
  ["tool", "Tools"],
  ["article", "Articles"],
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
                      const field = type in ORDER_FIELD ? ORDER_FIELD[type] : "order";
                      return field ? list.defaultOrdering([{ field, direction: "asc" }]) : list;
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
    ]);
