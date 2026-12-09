import puppeteer from "puppeteer-core";
const B = "http://localhost:3000";
const b = await puppeteer.launch({ executablePath: process.env.CHROME_BIN, args: ["--no-sandbox"] });
const p = await b.newPage();
const errs = [];
p.on("pageerror", (e) => errs.push(String(e)));
await p.setViewport({ width: 1280, height: 900 });
await p.goto(B + "/dang-nhap", { waitUntil: "networkidle0" });
await p.type(".dev-login input", "admin@example.com");
await Promise.all([p.waitForNavigation({ waitUntil: "networkidle0" }), p.click(".dev-login button")]);
await p.goto(B + "/quan-tri/muc/cmxg42msh000u7dwb0vc7c2qb", { waitUntil: "networkidle0" });
await p.screenshot({ path: "/tmp/admin_entry.png", fullPage: false });
// lưu không đổi gì
await Promise.all([p.waitForNavigation({ waitUntil: "networkidle0" }), p.click("form.form > button.btn-primary")]);
await new Promise(r=>setTimeout(r,1500)); console.log("after save url:", p.url(), await p.$eval(".ok-msg", (e) => e.innerText).catch(() => "no msg"));
console.log("errors:", errs);
await b.close();
