const action = process.argv[2] ?? "status";
if (!["status", "recover-github"].includes(action)) throw new Error("请选择 status 或 recover-github。");
const secret = process.env.DAILY_TELEGRAM_SECRET;
if (!secret) throw new Error("需要本机 Webhook 密钥。");

const response = await fetch("https://smileoleo.com/api/daily/sources", {
  method: "POST",
  redirect: "error",
  headers: { "X-Telegram-Bot-Api-Secret-Token": secret },
  body: action,
  signal: AbortSignal.timeout(90000),
});
if (!response.ok) throw new Error(`检查动态来源失败（HTTP ${response.status}）。`);
console.log(JSON.stringify(await response.json(), null, 2));
