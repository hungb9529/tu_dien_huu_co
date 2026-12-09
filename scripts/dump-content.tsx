// Xuất toàn bộ nội dung chữ (mục, cơ chế, câu hỏi) để rà soát
import fs from "fs";
import { chapter16, entries16 } from "../src/data/ch16/entries";
import { questions16 } from "../src/data/ch16/questions";

let md = `# ${chapter16.title}\n${chapter16.intro}\n\n`;
for (const e of entries16) {
  md += `\n## [MỤC ${e.slug}] ${e.title} (${e.titleEn})\nPhân loại: ${e.category}\nTóm tắt: ${e.summary}\n`;
  if (e.reagents.length) md += `Tác nhân:\n` + e.reagents.map((r) => `- ${r.name} | ${r.formula ?? ""} | ${r.role} | ${r.notes}`).join("\n") + "\n";
  md += `Lí thuyết:\n${e.body}\n`;
  md += `Ví dụ:\n` + e.examples.map((x) => `- ${x}`).join("\n") + "\n";
  md += `Tham khảo: ${e.references}\n`;
  for (const m of e.mechanisms) {
    md += `\n### [CƠ CHẾ] ${m.title}\nĐiều kiện: ${m.conditions ?? ""}\n`;
    m.steps.forEach((s, i) => {
      md += `Giai đoạn ${i + 1}: ${s.title}\n${s.note ? "Ghi chú: " + s.note + "\n" : ""}`;
      s.arrows.forEach((a, j) => (md += `  Mũi tên ${j + 1}: ${a.action} — Nguồn: ${a.source}\n`));
    });
    if (m.final) md += `Kết quả: ${m.final.title}. ${m.final.note ?? ""}\n`;
  }
}
md += `\n# CÂU HỎI TRẮC NGHIỆM\n`;
questions16.forEach((q, i) => {
  md += `\nCâu ${i + 1} [${q.level}] ${q.stem}\n` + q.options.map((o, j) => `  ${"ABCD"[j]}. ${o}`).join("\n") + `\n  Đáp án: ${"ABCD"[q.answer]}\n  Lời giải: ${q.explanation}\n`;
});
fs.writeFileSync(process.argv[2] ?? "/tmp/content.md", md);
console.log(md.length, "ký tự");
