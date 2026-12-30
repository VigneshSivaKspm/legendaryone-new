import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9334;
const profile = path.resolve("handover-shots/chrome-profile-2");
const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--mute-audio",
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  "--no-first-run", "--no-default-browser-check", "about:blank",
], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 60; i++) {
  try { wsUrl = (await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json()).webSocketDebuggerUrl; break; }
  catch { await sleep(300); }
}
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
const errors = [];
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id); pending.delete(msg.id);
    msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
  } else if (msg.method === "Runtime.exceptionThrown") {
    errors.push(msg.params.exceptionDetails.text + " " + (msg.params.exceptionDetails.exception?.description || ""));
  } else if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
    errors.push("CONSOLE_ERR: " + msg.params.args.map(a => a.value || a.description).join(" "));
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
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }, sessionId);
await send("Page.navigate", { url: "https://herito-erp.vercel.app" }, sessionId);
await sleep(9000);
const info = await send("Runtime.evaluate", { returnByValue: true, expression: `({ url: location.href, title: document.title, textLen: document.body.innerText.length, text: document.body.innerText.slice(0,400), rootHtml: (document.getElementById('root')?.innerHTML || '').slice(0,300) })` }, sessionId);
console.log("HERITO INFO:", JSON.stringify(info.result.value, null, 2));
console.log("HERITO ERRORS:", errors);
const { data } = await send("Page.captureScreenshot", { format: "webp", quality: 80, clip: { x: 0, y: 0, width: 1440, height: 900, scale: 0.7 } }, sessionId);
fs.writeFileSync("handover-shots/herito-erp-check.webp", Buffer.from(data, "base64"));
console.log("SAVED bytes:", fs.statSync("handover-shots/herito-erp-check.webp").size);
ws.close(); chrome.kill(); process.exit(0);
