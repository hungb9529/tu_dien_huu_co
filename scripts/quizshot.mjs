// Chụp thẻ câu hỏi sau khi chọn một đáp án: node scripts/quizshot.mjs <url> <out.png> <chỉ số đáp án>
import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 1100, height: 800 });
await p.goto(process.argv[2], { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 400));
const opts = await p.$$(".opt");
await opts[+process.argv[4]].click();
await new Promise((r) => setTimeout(r, 600));
const q = await p.$(".qcard");
await q.screenshot({ path: process.argv[3] });
await b.close();
