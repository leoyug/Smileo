import { registerHooks } from "node:module";
import { DatabaseSync } from "node:sqlite";
import assert from "node:assert/strict";
registerHooks({
  resolve(name, ctx, next) {
    return name === "cloudflare:workers"
      ? {
          shortCircuit: true,
          url: "data:text/javascript,export class DurableObject{constructor(ctx){this.ctx=ctx}}",
        }
      : next(name, ctx);
  },
});
const { Daily } = await import("../../worker/daily/store.ts");
import test from "node:test";

test("恢复遗漏的 GitHub 候选，保留用户决定及 RSS 基线", () => {
  const db = new DatabaseSync(":memory:");
  const daily = new Daily(
    {
      storage: {
        transactionSync: (f) => f(),
        sql: {
          exec(q, ...args) {
            const rows = db.prepare(q).all(...args);
            rows.toArray = () => rows;
            return rows;
          },
        },
        kv: Object.assign(new Map(), { put: Map.prototype.set }),
      },
    },
    {},
  );
  const entries = [1, 2, 3, 4].map((i) => ({
    key: String(i),
    title: "repo" + i,
    summary: "",
    url: "https://github.com/o/" + i,
    time: i * 10,
  }));
  daily.ingest("github", entries.slice(0, 3), 35);
  assert.equal(daily.claimNotice(40), null);
  daily.ingest("github", entries, 45, 15);
  for (let i = 1; i < 4; i++) {
    let item = daily.claimNotice(50);
    assert.equal(item.title, entries[i].title);
    daily.noteDelivered(item.id, i);
    if (i === 1) daily.setState(item.id, "ignore", 60);
    if (i === 2) daily.setState(item.id, "publish", 60);
  }
  daily.ingest("github", entries, 65, 15);
  daily.ingest("github", entries.slice(-1), 70);
  assert.equal(daily.claimNotice(999999), null);
  assert.equal(daily.watermark("github"), 40);
  assert.equal(daily.list(null).entries.length, 1);
  daily.ingest("rss", entries, 75);
  assert.equal(daily.claimNotice(999999), null);
  const run = { time: 100, github: true, rss: true, delivery: true };
  assert.equal(daily.needsRetry(1800100), true);
  daily.recordRun(run);
  assert.equal(daily.needsRetry(1800100), false);
  assert.equal(daily.needsRetry(86400100), true);
  daily.recordRun({ ...run, github: false });
  assert.equal(daily.needsRetry(1800100), true);
  db.close();
});
