import { dailyLink, type DailyPage } from "../../src/lib/daily";
import { bilibiliPreview } from "../../worker/daily/bilibili.ts";

const site = "https://smileoleo.com";
const secret = process.env.DAILY_TELEGRAM_SECRET;
if (!secret) throw new Error("需要本机 Webhook 密钥。");

function isBilibiliVideo(rawUrl: string | null) {
  const url = dailyLink(rawUrl ?? "");
  return url?.protocol === "https:" && !url.port && (
    (url.hostname === "b23.tv" && /^\/[\w-]+\/?$/.test(url.pathname))
    || (["bilibili.com", "www.bilibili.com"].includes(url.hostname) && /^\/video\/BV[\da-zA-Z]+\/?$/.test(url.pathname))
  );
}

async function importPreview(id: string, url: string) {
  const preview = await bilibiliPreview(url);
  if (!preview?.title || !preview.image || preview.summary === null) {
    throw new Error("未取得完整的哔哩哔哩预览资料。");
  }

  const response = await fetch(`${site}/api/daily/preview-import`, {
    method: "POST",
    redirect: "error",
    headers: {
      "Content-Type": "application/json",
      "X-Telegram-Bot-Api-Secret-Token": secret!,
    },
    body: JSON.stringify({ id, url, ...preview }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`预览补录失败，HTTP ${response.status}。`);
  console.log(`已补录预览 ${id}`);
}

async function importPending() {
  let cursor: string | null = null;
  do {
    const url = new URL("/api/daily", site);
    if (cursor) url.searchParams.set("before", cursor);
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`读取动态失败，HTTP ${response.status}。`);
    const { entries, nextCursor }: DailyPage = await response.json();
    for (const entry of entries) {
      if (!entry.url || !isBilibiliVideo(entry.url)) continue;
      if (entry.title && entry.image && entry.summary != null) continue;
      try {
        await importPreview(entry.id, entry.url);
      } catch (error) {
        console.error(entry.id, error instanceof Error ? error.message : "预览补录失败。");
        process.exitCode = 1;
      }
    }
    cursor = nextCursor;
  } while (cursor);
}

const [id, url] = process.argv.slice(2);
if (id === "--pending" && !url) {
  await importPending();
} else if (id && url) {
  await importPreview(id, url);
} else {
  throw new Error("请传入 --pending，或提供动态 ID 和原链接。");
}
