export async function bilibiliPreview(value: string | null) {
  if (!value) return null;
  try {
    let url = new URL(value);
    if (url.protocol !== "https:" || url.port) return null;
    const signal = AbortSignal.timeout(4000);
    if (url.hostname === "b23.tv" && /^\/[\w-]+\/?$/.test(url.pathname)) {
      const response = await fetch(url, { redirect: "manual", signal });
      await response.body?.cancel();
      const redirect = response.headers.get("Location");
      if (response.status < 300 || response.status >= 400 || !redirect) return null;
      url = new URL(redirect, url);
    }
    if (url.protocol !== "https:" || url.port || !["www.bilibili.com", "bilibili.com"].includes(url.hostname)) return null;
    const id = /^\/video\/(BV[\da-zA-Z]+)\/?$/.exec(url.pathname)?.[1];
    if (!id) return null;
    const response = await fetch(`https://api.bilibili.com/x/web-interface/view?bvid=${id}`, {
      headers: { Referer: "https://www.bilibili.com/", "User-Agent": "Mozilla/5.0" },
      redirect: "error",
      signal,
    });
    if (!response.ok) return null;
    const { data } = await response.json<{ data?: { title?: string; desc?: string; pic?: string } }>();
    if (!data || typeof data.title !== "string" || !data.title.trim()) return null;
    const image = /^https?:\/\/i[0-9]+\.hdslb\.com\//i.test(data.pic ?? "")
      ? data.pic!.replace(/^http:/, "https:") : null;
    return {
      title: data.title.trim().slice(0, 180),
      summary: typeof data.desc === "string" ? data.desc.trim().slice(0, 280) : null,
      image,
    };
  } catch {
    return null;
  }
}
