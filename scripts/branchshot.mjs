import puppeteer from "puppeteer-core";
const [,, url, out, badge, clicks = "0"] = process.argv;
const b = await puppeteer.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 1300, height: 900 });
p.on("pageerror", (e) => console.log("ERR", e.message));
await p.goto(url, { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 500));
if (badge !== undefined) {
  const bs = await p.$$("g.mech-badge");
  await bs[+badge].click();
  await new Promise((r) => setTimeout(r, 500));
  for (let i = 0; i < +clicks; i++) {
    await (await p.$(".mech-canvas")).click();
    await new Promise((r) => setTimeout(r, 400));
  }
}
await p.screenshot({ path: out, fullPage: true });
await b.close();
