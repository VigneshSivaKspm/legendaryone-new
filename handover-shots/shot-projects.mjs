import http from "node:http";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const MIME = {
  ".html": "text/html", ".js": "application/javascript", ".css": "text/css",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon",
  ".woff2": "font/woff2", ".json": "application/json", ".xml": "application/xml"
};
const server = http.createServer((req, res) => {
  const cleanUrl = (req.url || "/").split("?")[0];
  let fp = path.join(distDir, cleanUrl === "/" ? "index.html" : cleanUrl);
  if (!fs.existsSync(fp) || fs.statSync(fp).isDirectory()) fp = path.join(distDir, "index.html");
  res.setHeader("Content-Type", MIME[path.extname(fp).toLowerCase()] || "application/octet-stream");
  fs.createReadStream(fp).pipe(res);
});
await new Promise((r) => server.listen(4178, "127.0.0.1", r));

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9336;
const profile = path.resolve("handover-shots/chrome-profile-4");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--mute-audio",
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  "--no-first-run", "--no-default-browser-check", "about:blank",
], { stdio: "ignore" });
let wsUrl;
for (let i = 0; i < 60; i++) {
  try { wsUrl = (await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json()).webSocketDebuggerUrl; break; }
  catch { await sleep(300); }
}
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
const errs = [];
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id); pending.delete(msg.id);
    msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
  } else if (msg.method === "Runtime.exceptionThrown") {
    errs.push(msg.params.exceptionDetails.text + " " + (msg.params.exceptionDetails.exception?.description || ""));
  } else if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
    errs.push("CONSOLE_ERR: " + msg.params.args.map(a => a.value || a.description).join(" "));
  }
};
const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
  const i = ++id; pending.set(i, { res, rej });
  ws.send(JSON.stringify({ id: i, method, params, sessionId }));
});
const { targetId } = await send("Target.createTarget", { url: "about:blank" });
const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
await send("Page.enable", {}, sessionId);
await send("Runtime.enable", {}, sessionId);
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1100, deviceScaleFactor: 1, mobile: false }, sessionId);
await send("Page.navigate", { url: "http://127.0.0.1:4178/projects" }, sessionId);
await sleep(3000);
await send("Runtime.evaluate", { expression: `document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });` }, sessionId);
await sleep(1000);
const stats = await send("Runtime.evaluate", {
  returnByValue: true,
  expression: `({ url: location.href, tabs: [...document.querySelectorAll('[role=tab]')].map(b => b.innerText.replace(/\\n/g,' ')), cardCount: document.querySelectorAll('article').length, brokenImgs: [...document.querySelectorAll('article img')].filter(i => i.complete && i.naturalWidth === 0).map(i => i.alt) })`
}, sessionId);
console.log("INITIAL VIEW:", JSON.stringify(stats.result.value));
console.log("ERRORS:", errs);
const s1 = await send("Page.captureScreenshot", { format: "webp", quality: 85, clip: { x: 0, y: 0, width: 1440, height: 1100, scale: 0.75 } }, sessionId);
fs.writeFileSync("handover-shots/projects-top.webp", Buffer.from(s1.data, "base64"));

await send("Runtime.evaluate", { expression: `[...document.querySelectorAll('button')].find(b => /Show all/i.test(b.innerText))?.click();` }, sessionId);
await sleep(800);
await send("Runtime.evaluate", { expression: `
  document.querySelectorAll('article img').forEach(i => i.loading = 'eager');
  const h = [...document.querySelectorAll('article')].find(a => /Herito ERP/.test(a.innerText));
  if (h) h.scrollIntoView({ behavior: 'instant', block: 'center' });
` }, sessionId);
await sleep(2200);
const statsAll = await send("Runtime.evaluate", {
  returnByValue: true,
  expression: `({ cardCount: document.querySelectorAll('article').length, brokenImgs: [...document.querySelectorAll('article img')].filter(i => i.complete && i.naturalWidth === 0).map(i => i.alt), adminLinks: [...document.querySelectorAll('article')].filter(a => /Admin Panel|POEAGE HUB Admin|Nesam Tours Admin|Business OS|K7 Fitness Gym|Sree Aadhityaa Admin|PestPro Admin|AJKKSAPT Campus|Montreal Credit Super|Montreal Credit Branch|Herito ERP|Blue Bell Gift Shop Admin|LeaderDesk/.test(a.querySelector('h3')?.innerText || '') && a.querySelector('a')).map(a => a.querySelector('h3')?.innerText) })`
}, sessionId);
console.log("ALL 85 VIEW:", JSON.stringify(statsAll.result.value));
const s2 = await send("Page.captureScreenshot", { format: "webp", quality: 85, clip: { x: 0, y: 0, width: 1440, height: 1100, scale: 0.75 } }, sessionId);
fs.writeFileSync("handover-shots/projects-herito.webp", Buffer.from(s2.data, "base64"));

ws.close();
chrome.kill();
server.close();
process.exit(0);
