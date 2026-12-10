// node scripts/mechshot.mjs <url#tab> <out-prefix> <badgeIndex> : chụp từng giai đoạn (đủ mũi tên) và slide Tổng hợp của một cơ chế
import puppeteer from "puppeteer-core";
const [,, url, out, badge] = process.argv;
const b = await puppeteer.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 1300, height: 900 });
p.on("pageerror", (e) => console.log("ERR", e.message));
await p.goto(url, { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 400));
const bs = await p.$$("g.mech-badge");
await bs[+badge].click();
await new Promise((r) => setTimeout(r, 400));
const dots = await p.$$(".rxn-card.open .mech-steps .dot");
const sumDot = dots[dots.length - 1];
await sumDot.click();
await new Promise((r) => setTimeout(r, 500));
const card = await p.$(".rxn-card.open .mech-sum-wrap");
await card.screenshot({ path: `${out}-sum.png` });
await b.close();
