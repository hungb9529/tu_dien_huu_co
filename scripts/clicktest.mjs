import puppeteer from "puppeteer-core";
const [,, url, out, clicks = "2"] = process.argv;
const b = await puppeteer.launch({ executablePath: process.env.CHROME_BIN, args: ["--no-sandbox"] });
const p = await b.newPage();
const errs = [];
p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
p.on("pageerror", (e) => errs.push(String(e)));
await p.setViewport({ width: 1280, height: 900 });
await p.goto(url, { waitUntil: "networkidle0" });
for (let i = 0; i < +clicks; i++) { await p.click(".mech-canvas"); await new Promise((r) => setTimeout(r, 300)); }
await new Promise((r) => setTimeout(r, 1000));
const el = await p.$(".mech-card");
await el.screenshot({ path: out });
console.log("errors:", errs.slice(0, 5));
await b.close();
