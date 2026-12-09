import puppeteer from "puppeteer-core";
const [,, url, out, width = "900"] = process.argv;
const b = await puppeteer.launch({ executablePath: process.env.CHROME_BIN, args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: +width, height: 900 });
await p.goto(url, { waitUntil: "networkidle0" });
await p.screenshot({ path: out, fullPage: true });
await b.close();
