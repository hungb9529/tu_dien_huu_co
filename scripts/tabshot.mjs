import puppeteer from "puppeteer-core";
const [,, url, out] = process.argv;
const b = await puppeteer.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--no-sandbox"] });
const p = await b.newPage(); await p.setViewport({ width: 1300, height: 900 });
await p.goto(url, { waitUntil: "networkidle0" }); await new Promise(r=>setTimeout(r,500));
const c = await p.$(".mech-canvas"); if (c) { await c.click(); await new Promise(r=>setTimeout(r,900)); }
await p.screenshot({ path: out, fullPage: true }); await b.close();
