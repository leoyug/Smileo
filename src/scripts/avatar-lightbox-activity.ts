import { observeDailyLinkTitleLines } from "./daily-link-title";
import { dailyEntryPath, dailyLink, dailyPageSize, type DailyPage } from "../lib/daily";

const timeZone = "Asia/Shanghai";
const calendar = new Intl.DateTimeFormat("zh-CN", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
const monthHeading = new Intl.DateTimeFormat("en", { timeZone, year: "numeric", month: "long" });
const clock = new Intl.DateTimeFormat("zh-CN", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

function createActivityRows(template: HTMLTemplateElement, monthTemplate: HTMLTemplateElement, entries: DailyPage["entries"], demo: boolean) {
  const rows = document.createDocumentFragment();
  let previousMonth = "";
  let monthList: HTMLOListElement | undefined;
  for (const [index, entry] of entries.slice(0, dailyPageSize).entries()) {
    const date = new Date(entry.publishedAt);
    if (!Number.isFinite(date.getTime())) continue;
    const parts = Object.fromEntries(calendar.formatToParts(date).map(({ type, value }) => [type, value]));
    const month = `${parts.year}-${parts.month}`;
    const row = template.content.firstElementChild!.cloneNode(true) as HTMLLIElement;
    row.style.setProperty("--avatar-lightbox-activity-index", String(index));

    const timestamp = row.querySelector<HTMLTimeElement>("[data-daily-date]")!;
    const time = clock.format(date);
    timestamp.dateTime = date.toISOString();
    timestamp.setAttribute("aria-label", `${calendar.format(date)} ${time}`);
    if (month !== previousMonth || !monthList) {
      const group = monthTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement;
      group.querySelector("[data-daily-month]")!.textContent = monthHeading.format(date).toUpperCase();
      monthList = group.querySelector("ol")!;
      rows.append(group);
      previousMonth = month;
    }
    row.querySelector("[data-daily-day]")!.textContent = parts.day;
    row.querySelector("[data-daily-clock]")!.textContent = time;

    const body = row.querySelector<HTMLParagraphElement>("[data-daily-body]")!;
    const read = row.querySelector<HTMLAnchorElement>("[data-daily-read]")!;
    const excerpt = [...entry.body.split("\n").slice(0, 4).join("\n")].slice(0, 180).join("");
    const shortened = excerpt !== entry.body;
    body.textContent = shortened ? `${excerpt.trimEnd()}…` : excerpt;
    body.hidden = !entry.body;
    read.href = dailyEntryPath(entry.id);
    read.hidden = !shortened;

    const link = row.querySelector<HTMLAnchorElement>("[data-daily-link]")!;
    const url = dailyLink(entry.url ?? "");
    if (url) {
      link.href = url.href;
      link.querySelector("[data-daily-link-domain]")!.textContent = url.hostname;
      const title = link.querySelector<HTMLElement>("[data-daily-link-title]")!;
      title.textContent = entry.title ?? "";
      title.hidden = !entry.title;
      const summary = link.querySelector<HTMLElement>("[data-daily-link-summary]")!;
      summary.textContent = entry.summary ?? "";
      summary.hidden = !entry.summary;
      const image = link.querySelector<HTMLImageElement>("[data-daily-link-image]")!;
      const imageUrl = demo && entry.image?.startsWith("/_")
        ? new URL(entry.image, location.origin) : dailyLink(entry.image ?? "");
      if (imageUrl && (demo || imageUrl.protocol === "https:")) {
        image.addEventListener("error", () => { image.hidden = true; }, { once: true });
        image.hidden = false;
        image.src = imageUrl.href;
      }
    }
    link.hidden = !url;
    monthList.append(row);
  }
  return rows;
}

export function bindAvatarActivity(dialog: HTMLDialogElement) {
  const list = dialog.querySelector<HTMLElement>("[data-daily-list]");
  const template = dialog.querySelector<HTMLTemplateElement>("[data-daily-template]");
  const monthTemplate = dialog.querySelector<HTMLTemplateElement>("[data-daily-month-template]");
  const status = dialog.querySelector<HTMLElement>("[data-daily-status]");
  const loading = status?.querySelector<HTMLElement>("[data-daily-loading]");
  const empty = status?.querySelector<HTMLElement>("[data-daily-empty]");
  const error = status?.querySelector<HTMLElement>("[data-daily-error]");
  const archive = dialog.querySelector<HTMLAnchorElement>("[data-daily-archive]");
  if (!list || !template || !monthTemplate || !status || !loading || !empty || !error || !archive) return;

  const titleObserver = observeDailyLinkTitleLines();

  let lastResponse: string | undefined;
  const updateStatus = (state: "loading" | "empty" | "error" | "loaded") => {
    loading.hidden = state !== "loading";
    empty.hidden = state !== "empty";
    error.hidden = state !== "error";
  };

  return async (signal: AbortSignal) => {
    if (document.documentElement.lang === "en") return;
    if (!lastResponse) updateStatus("loading");

    try {
      const preview = dialog.querySelector<HTMLScriptElement>("[data-daily-preview]")?.textContent;
      let page: DailyPage;
      if (preview) {
        page = JSON.parse(preview);
      } else {
        const response = await fetch("/api/daily", { signal, cache: "no-store" });
        if (!response.ok) throw new Error("Daily feed unavailable");
        page = await response.json();
      }
      if (signal.aborted) return;
      const entries = page.entries.slice(0, dailyPageSize);
      const current = JSON.stringify(entries);
      if (current !== lastResponse) {
        titleObserver.disconnect();
        list.replaceChildren(createActivityRows(template, monthTemplate, entries, Boolean(preview)));
        list.querySelectorAll("[data-daily-link-title]:not([hidden])").forEach(title => titleObserver.observe(title));
        lastResponse = current;
      }
      list.hidden = entries.length === 0;
      archive.hidden = entries.length === 0;
      updateStatus(entries.length ? "loaded" : "empty");
    } catch {
      if (!signal.aborted && !list.childElementCount) updateStatus("error");
    }
  };
}
