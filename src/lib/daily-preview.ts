import { getImage } from "astro:assets";
import demoCover from "../assets/design-system/daily-cover.png";
import type { DailyPage } from "./daily";

const designNote = "分享下之前提过几次的 herdr-coordinator skill，这是我目前工作的主力工具之一，尤其适合长线任务。另一个是开发中的 vibench，现在所有单个需求都是用它来记录和实现的。";
const videoNote = "做产品的感受很有体会了";
const videoSummary = "如果现在有一个 App 点子，你会先找 AI 聊需求、在 Figma 做原型，还是直接写代码？GeekPlux、Randy 和勾股各自拆开自己的工作流，从设计系统、可";
const previewDomain = "https://tinyhost.space/";
export async function getDailyPreview(): Promise<DailyPage> {
  const previewCover = await getImage({ src: demoCover, width: 640, format: "webp" });
  return {
    entries: [
      { id: "example-1", body: designNote, url: null, title: null, publishedAt: Date.parse("2026-12-19T12:25:00+08:00") },
      {
        id: "example-2", body: videoNote, url: previewDomain,
        title: "不聊 AI 实在不行了！不看代码，卸载编辑器！AI 时代到底该怎么做产品？设计驱动开发，2026 年底的 Vibe Coding",
        summary: videoSummary, image: previewCover.src, publishedAt: Date.parse("2026-12-18T16:12:00+08:00"),
      },
      {
        id: "example-3", body: designNote, url: previewDomain, title: "Herdr Coordinator 研读笔记",
        summary: "一份只协调、不执行的多 Agent 编排提示词：全文与研读。", publishedAt: Date.parse("2026-12-16T11:33:00+08:00"),
      },
      { id: "example-4", body: "say 个 hello", url: null, title: null, publishedAt: Date.parse("2026-12-12T09:53:00+08:00") },
      {
        id: "example-5", body: videoNote, url: previewDomain, title: "和日本老婆两周年结婚纪念日去深山里呆一晚",
        summary: videoSummary, image: previewCover.src, publishedAt: Date.parse("2026-11-18T16:12:00+08:00"),
      },
    ],
    nextCursor: null,
  };
}
