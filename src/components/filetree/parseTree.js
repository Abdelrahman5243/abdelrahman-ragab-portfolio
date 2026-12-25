const LINE = /^([\s│├└─]*)(> )?(.*?)(?:\s+#\s+(.*))?$/;

// Text -> nested nodes. Depth comes from indentation, so both plain indented
// lists and pasted `tree` output (├── └──) work.
//   src/        folder (also anything that has children)
//   > lib/      folder that starts collapsed
//   a.js # note muted note after the name
export const parseTree = (text) => {
  const root = { children: [], indent: -1 };
  const stack = [root];

  for (const line of text.split("\n")) {
    const [, prefix, collapsed, rawName, note] = LINE.exec(line.trimEnd()) ?? [];
    if (!rawName) continue;

    const indent = prefix.replace(/\t/g, "  ").length;
    while (stack[stack.length - 1].indent >= indent) stack.pop();

    const node = {
      name: rawName.replace(/(.)\/$/, "$1"),
      isFolder: rawName.endsWith("/"),
      collapsed: Boolean(collapsed),
      note,
      indent,
      children: [],
    };
    const parent = stack[stack.length - 1];
    parent.isFolder = true;
    parent.children.push(node);
    stack.push(node);
  }

  return root.children;
};
