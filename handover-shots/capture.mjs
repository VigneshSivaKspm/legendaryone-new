// Captures hero screenshots of each demo site as WebP via the Chrome DevTools protocol.
// usage: node capture.mjs <urls.txt> <outDir>
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [urlFile, outDir] = process.argv.slice(2);
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9333;
const profile = path.resolve(path.dirname(urlFile), "chrome-profile");
fs.mkdirSync(outDir, { recursive: true });

const urls = fs.readFileSync(urlFile, "utf8").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
const slugOf = (u) => process.env.OUT || new URL(u).hostname.replace(/^leo-/, "").replace(".vercel.app", "");

const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--mute-audio",
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  "--no-first-run", "--no-default-browser-check", "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getWs() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      return (await r.json()).webSocketDebuggerUrl;
    } catch { await sleep(300); }
  }
  throw new Error("chrome did not start");
}

const ws = new WebSocket(await getWs());
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
const listeners = [];
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
  } else listeners.forEach((l) => l(msg));
};
const send = (method, params = {}, sessionId) =>
  new Promise((res, rej) => {
    const i = ++id;
    pending.set(i, { res, rej });
    ws.send(JSON.stringify({ id: i, method, params, sessionId }));
  });

async function shoot(url) {
  const slug = slugOf(url);
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const S = (m, p) => send(m, p, sessionId);
  try {
    await S("Page.enable");
    const M = !!process.env.MOBILE;
    const [w, h] = M ? [390, 844] : [1440, 900];
    await S("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: M ? 1.5 : 1, mobile: M });
    if (M) {
      await S("Emulation.setTouchEmulationEnabled", { enabled: true });
      await S("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
    }
    let loaded;
    const done = new Promise((r) => (loaded = r));
    const l = (msg) => { if (msg.sessionId === sessionId && msg.method === "Page.loadEventFired") loaded(); };
    listeners.push(l);
    await S("Page.navigate", { url });
    await Promise.race([done, sleep(25000)]);
    await sleep(Number(process.env.SETTLE || 4500));
    if (process.env.CLICK_JS) { await S("Runtime.evaluate", { expression: process.env.CLICK_JS }); await sleep(Number(process.env.AFTER || 6000)); }
    if (process.env.PROBE) {
      const r = await S("Runtime.evaluate", { returnByValue: true, expression: `JSON.stringify([...document.images].slice(0,8).map(i=>{let o=1,e=i;while(e){o*=+getComputedStyle(e).opacity;e=e.parentElement}return {src:i.currentSrc.replace(location.origin,''),done:i.complete,w:i.naturalWidth,o:+o.toFixed(2),loading:i.loading,top:Math.round(i.getBoundingClientRect().top)}}))` });
      console.log(r.result.value);
    }
    const { data } = await S("Page.captureScreenshot", {
      format: "webp", quality: 80,
      clip: { x: 0, y: 0, width: w, height: h, scale: M ? 1 : Number(process.env.SCALE || 0.7) },
    });
    const file = path.join(outDir, `${slug}.webp`);
    fs.writeFileSync(file, Buffer.from(data, "base64"));
    listeners.splice(listeners.indexOf(l), 1);
    return { slug, bytes: fs.statSync(file).size };
  } finally {
    await send("Target.closeTarget", { targetId }).catch(() => {});
  }
}

const queue = [...urls];
const results = [];
async function worker() {
  while (queue.length) {
    const u = queue.shift();
    try {
      const r = await shoot(u);
      results.push(r);
      console.log("ok  ", r.slug, (r.bytes / 1024).toFixed(0) + "KB");
    } catch (e) {
      console.log("FAIL", u, e.message);
    }
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
console.log(`done ${results.length}/${urls.length}`);
ws.close();
chrome.kill();
process.exit(0);
