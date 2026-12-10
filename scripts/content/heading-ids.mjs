// Keep published fragment links stable when an editor updates a heading title.
export function remarkHeadingIds() {
  return (tree) => {
    for (const heading of tree.children) {
      if (heading.type !== "heading") continue;

      const last = heading.children.at(-1);
      const suffix = last?.type === "text" && last.value.match(/\s+\{#([\p{L}\p{N}_-]+)\}$/u);
      if (!suffix) continue;

      last.value = last.value.slice(0, suffix.index);
      heading.data ??= {};
      heading.data.hProperties = { ...heading.data.hProperties, id: suffix[1] };
    }
  };
}
