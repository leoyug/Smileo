import { dailyLink } from "../../src/lib/daily";
import { matchesSecret } from "../auth";
import { isDailyId } from "./store";

export async function importDailyPreview(request: Request, env: Env & { DAILY_TELEGRAM_SECRET?: string }) {
  if (request.method !== "POST") return new Response(null, { status: 405 });
  const secret = env.DAILY_TELEGRAM_SECRET;
  if (!secret || !await matchesSecret(request.headers.get("X-Telegram-Bot-Api-Secret-Token"), secret)) {
    return new Response(null, { status: 403 });
  }

  const data = await request.json<{
    id?: unknown; url?: unknown; title?: unknown; summary?: unknown; image?: unknown;
  }>().catch(() => null);
  if (!data || typeof data.id !== "string" || !isDailyId(data.id)
    || typeof data.url !== "string" || typeof data.title !== "string" || !data.title.trim()
    || data.title.length > 180 || typeof data.summary !== "string" || data.summary.length > 280
    || typeof data.image !== "string" || data.image.length > 2048) {
    return new Response(null, { status: 400 });
  }
  const link = dailyLink(data.url);
  const image = dailyLink(data.image);
  if (link?.protocol !== "https:" || link.port || !["b23.tv", "bilibili.com", "www.bilibili.com"].includes(link.hostname)
    || image?.protocol !== "https:" || image.port || !/^i\d+\.hdslb\.com$/.test(image.hostname)) {
    return new Response(null, { status: 400 });
  }

  const updated = await env.DAILY.getByName("leo").importLinkPreview(data.id, link.href, data.title, data.summary, image.href);
  return new Response(null, { status: updated ? 204 : 404 });
}
