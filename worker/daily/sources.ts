import { matchesSecret } from "../auth";
import { DOMParser } from "@xmldom/xmldom";
import { dailyLink } from "../../src/lib/daily";
import type { Candidate } from "./store";
import { dailyTelegramConfig, sendDailyCandidates, type DailyTelegramEnv } from "./telegram";

type SourceEnv = Env & DailyTelegramEnv & { DAILY_GITHUB_TOKEN?: string };

function parseRss(xml: string): Candidate[] {
  const document = new DOMParser({
    onError(level) {
      if (level !== "warning") throw new Error("Invalid article RSS");
    },
  }).parseFromString(xml, "application/xml");
  if (document.doctype || document.documentElement?.nodeName !== "rss") {
    throw new Error("Expected an RSS document");
  }
  const channel = document.getElementsByTagName("channel").item(0);
  if (!channel) throw new Error("Missing RSS channel");

  return Array.from(channel.getElementsByTagName("item"), item => {
    const field = (tag: string) => item.getElementsByTagName(tag).item(0)?.textContent?.trim() ?? "";
    const url = dailyLink(field("link"));
    const title = field("title");
    const time = Date.parse(field("pubDate"));
    if (!url || !title || !Number.isFinite(time)) throw new Error("Invalid article RSS item");
    const key = url.origin + url.pathname.replace(/\/+$/, "");
    return { key, url: url.href, title, time, summary: field("description") };
  });
}

async function articleCandidates(assets: Fetcher, rssUrl: string) {
  const response = await assets.fetch(rssUrl);
  if (!response.ok) throw new Error(`Article RSS returned ${response.status}`);
  return parseRss(await response.text());
}

interface GitHubStar {
  starred_at: string;
  repo: { id: number; html_url: string; full_name: string; private: boolean; description: string | null };
}

async function githubCandidates(user: string, token: string | undefined, watermark: number | null) {
  if (!/^[a-z\d-]{1,39}$/i.test(user)) throw new Error("Invalid GitHub username");
  const url = new URL(`https://api.github.com/users/${user}/starred`);
  url.search = "sort=created&direction=desc&per_page=100";
  const headers = new Headers({
    Accept: "application/vnd.github.star+json",
    "User-Agent": "Smileo-Daily",
    "X-GitHub-Api-Version": "2026-03-10",
  });
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const entries: Candidate[] = [];
  for (let page = 1; ; page++) {
    url.searchParams.set("page", String(page));
    const response = await fetch(url, { headers, redirect: "manual", signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error(`GitHub Stars returned ${response.status}`);
    const stars = await response.json<GitHubStar[]>();
    if (!Array.isArray(stars)) throw new Error("Invalid GitHub Stars response");
    let oldest = Infinity;
    for (const star of stars) {
      const time = Date.parse(star.starred_at);
      const repo = star.repo;
      if (!repo || !Number.isFinite(time)) throw new Error("Invalid GitHub Star");
      oldest = Math.min(time, oldest);
      if (repo.private !== false || (watermark !== null && time < watermark)) continue;
      const link = dailyLink(repo.html_url);
      if (link?.hostname !== "github.com" || !repo.full_name || !Number.isSafeInteger(repo.id)) continue;
      entries.push({ key: String(repo.id), url: link.href, title: repo.full_name, time, summary: repo.description ?? "" });
    }
    if (watermark === null || oldest < watermark || !stars.length || !response.headers.get("Link")?.includes('rel="next"')) break;
  }
  return entries;
}

export async function checkDailySources(request: Request, env: SourceEnv) {
  if (request.method !== "POST") return new Response(null, { status: 405 });
  if (!env.DAILY_TELEGRAM_SECRET || !await matchesSecret(request.headers.get("X-Telegram-Bot-Api-Secret-Token"), env.DAILY_TELEGRAM_SECRET)) {
    return new Response(null, { status: 403 });
  }
  const daily = env.DAILY.getByName("leo");
  const action = await request.text();
  if (action === "recover-github") {
    const telegram = dailyTelegramConfig(env);
    if (!telegram) return new Response(null, { status: 503 });
    let stage = "github";
    try {
      await syncStars(env, Date.now(), true);
      stage = "telegram";
      await sendDailyCandidates(daily, telegram);
    } catch (error) {
      const reason = error instanceof Error && /^(GitHub Stars|Telegram sendMessage) returned \d+$/.test(error.message)
        ? error.message : "failed";
      return Response.json({ stage, reason }, { status: 502 });
    }
  } else if (action !== "status") return new Response(null, { status: 400 });
  return Response.json(await daily.sourceStatus(), { headers: { "Cache-Control": "no-store" } });
}

async function syncStars(env: SourceEnv, now: number, recover = false) {
  const daily = env.DAILY.getByName("leo");
  const watermark = await daily.watermark("github");
  // A delayed first successful fetch must not swallow stars since launch.
  const since = Date.parse(env.DAILY_GITHUB_SINCE);
  if (!Number.isFinite(since)) throw new Error("Invalid GitHub start date");
  const start = recover || watermark === null ? since : Math.max(since, watermark);
  const candidates = await githubCandidates(env.DAILY_GITHUB_USER, env.DAILY_GITHUB_TOKEN, start);
  await daily.ingest("github", candidates, now, recover || watermark === null ? since : undefined);
}

export async function syncDailySources(env: SourceEnv, now: number, retry = false) {
  const telegram = dailyTelegramConfig(env);
  if (!telegram) return;
  const daily = env.DAILY.getByName("leo");
  if (retry && !await daily.needsRetry(now)) return;
  const outcomes = await Promise.allSettled([
    (async () => {
      if (env.DAILY_RSS_URL) await daily.ingest("rss", await articleCandidates(env.ASSETS, env.DAILY_RSS_URL), now);
    })(),
    syncStars(env, now),
  ]);
  for (const [index, result] of outcomes.entries()) {
    if (result.status === "rejected") {
      // The upstream response may include credentials or unpublished material.
      console.error("Daily source sync failed", { source: index === 0 ? "rss" : "github" });
    }
  }
  let delivery = true;
  try {
    await sendDailyCandidates(daily, telegram);
  } catch {
    delivery = false;
    console.error("Daily candidate delivery failed");
  }
  await daily.recordRun({ time: now, rss: outcomes[0].status === "fulfilled", github: outcomes[1].status === "fulfilled", delivery });
}
