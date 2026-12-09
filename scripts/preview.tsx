// Xuất ảnh xem trước tất cả bước cơ chế (hiện đủ mũi tên) để kiểm tra bố cục
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import fs from "fs";
import { SceneLayers } from "../src/components/chem/ChemScene";
import { arrowGeom, fitBox } from "../src/lib/chem/geom";
import type { Mechanism, Scene } from "../src/lib/chem/types";

async function main() {
  const mods = process.argv.slice(2);
  const mechs: [string, Mechanism][] = [];
  for (const m of mods) {
    const mod = await import(require("path").resolve(m));
    for (const [k, v] of Object.entries(mod)) if (v && typeof v === "object" && "steps" in (v as object)) mechs.push([k, v as Mechanism]);
  }
  const svg = (s: Scene, arrows: Mechanism["steps"][0]["arrows"] = []) =>
    renderToStaticMarkup(
      <svg viewBox={fitBox(s, arrows).join(" ")} width={fitBox(s, arrows)[2] * 1.4} style={{ border: "1px solid #ddd", background: "#fff" }}>
        <SceneLayers scene={s} />
        {arrows.map((a, i) => {
          const g = arrowGeom(s, a.from, a.to, a.bend ?? 30, a.half);
          return (
            <g key={i}>
              <path d={g.d} fill="none" stroke="#d1343b" strokeWidth={1.35} />
              <path d={g.head} fill="#d1343b" />
              <circle cx={g.label[0]} cy={g.label[1]} r={7} fill="#fff" stroke="#d1343b" strokeWidth={0.9} />
              <text x={g.label[0]} y={g.label[1] + 3.4} fontSize={9.5} textAnchor="middle" fill="#d1343b">{i + 1}</text>
            </g>
          );
        })}
      </svg>,
    );
  const head = `<html><head><meta charset="utf-8"><style>body{font-family:sans-serif;--font-chem:Arial} h2{margin:8px 0}</style></head><body>`;
  let html = head;
  fs.mkdirSync("/tmp/mech", { recursive: true });
  for (const [k, m] of mechs) {
    let one = `<h2>${k}: ${m.title}</h2>`;
    m.steps.forEach((st, i) => (one += `<div>Giai đoạn ${i + 1}. ${st.title}</div>` + svg(st.scene, st.arrows)));
    if (m.final) one += `<div>Kết quả: ${m.final.title}</div>` + svg(m.final.scene);
    html += one;
    fs.writeFileSync(`/tmp/mech/${k}.html`, head + one + "</body></html>");
  }
  fs.writeFileSync("/tmp/preview.html", html + "</body></html>");
}
main();
