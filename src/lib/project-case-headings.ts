import { parseFragment, serialize, type DefaultTreeAdapterMap } from "parse5";
import type { ProjectCaseOutline } from "../data/project-case-outlines";

type Element = DefaultTreeAdapterMap["element"];
type Child = DefaultTreeAdapterMap["childNode"];

export function renderProjectCaseHeadings(html: string, outline: ProjectCaseOutline, english = false): string {
  const chapters = new Map(outline.groups
    .flatMap(({ title, items }) => items.map(item => ({ ...item, moduleTitle: title })))
    .map((chapter, index) => [chapter.slug, { ...chapter, number: String(index + 1).padStart(2, "0") }]));
  const fragment = parseFragment(html);
  const elements = fragment.childNodes.filter((node): node is Element => "tagName" in node);
  const removedLabels = new Set<Child>();
  const moduleHeadings = new Map<Child, Child>();
  const renderedModules = new Set<string>();
  const display = (text: string) => english ? outline.translations[text] ?? text : text;

  for (const [index, heading] of elements.entries()) {
    if (heading.tagName !== "h2") continue;
    const slug = heading.attrs.find(({ name }) => name === "id")?.value;
    const chapter = slug && chapters.get(slug);
    if (!chapter) continue;

    const previous = elements[index - 1];
    if (previous?.tagName === "p" && previous.attrs.some(({ name, value }) => name === "class" && value === "project-case-label")) {
      removedLabels.add(previous);
    }

    const title = serialize(heading);
    const chapterLabel = english ? display(chapter.text) : outline.chapterLabels?.[chapter.slug] ?? chapter.text;
    const label = `<span class="project-case-chapter-label" aria-hidden="true"><span class="project-case-chapter-number">${chapter.number}</span><span class="project-case-chapter-number">·</span><span>${chapterLabel}</span></span>`;
    const aliases = (chapter.legacySlugs ?? []).map(id => `<span id="${id}" class="project-case-chapter-alias" aria-hidden="true"></span>`).join("");
    heading.attrs.push({ name: "data-case-chapter", value: "" });
    heading.childNodes = parseFragment(`${aliases}${label}<span class="project-case-chapter-title">${title}</span>`).childNodes;
    for (const child of heading.childNodes) child.parentNode = heading;

    if (!renderedModules.has(chapter.moduleTitle)) {
      renderedModules.add(chapter.moduleTitle);
      const [moduleHeading] = parseFragment(`<div class="project-case-module" role="heading" aria-level="2">${display(chapter.moduleTitle)}</div>`).childNodes;
      moduleHeading.parentNode = fragment;
      moduleHeadings.set(heading, moduleHeading);
    }
  }

  fragment.childNodes = fragment.childNodes.flatMap(node => {
    if (removedLabels.has(node)) return [];
    const moduleHeading = moduleHeadings.get(node);
    return moduleHeading ? [moduleHeading, node] : [node];
  });
  return serialize(fragment);
}
