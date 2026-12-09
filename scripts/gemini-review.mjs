// Rà soát nội dung bằng Gemini. Dùng: GEMINI_API_KEY=... node scripts/gemini-review.mjs <content.md> <out.json> [ảnh cơ chế...]
import fs from "fs";
const [,, contentPath, outPath, ...images] = process.argv;
const key = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL ?? "gemini-pro-latest";
const content = fs.readFileSync(contentPath, "utf8");
const prompt = `Bạn là giảng viên Hoá Hữu cơ, rà soát nội dung website dạy học cho sinh viên sư phạm và học sinh chuyên Hoá (Việt Nam). Nội dung bám Solomons 11e chương 16 (Aldehydes and Ketones), đối chiếu Klein 4e, Smith 3e, Clayden 2e.
Nhiệm vụ: tìm MỌI lỗi về
(1) kiến thức hoá học (cơ chế, chiều mũi tên, điện tích, cặp electron, tác nhân, điều kiện, sản phẩm, danh pháp IUPAC tiếng Anh, số liệu);
(2) câu trắc nghiệm: đáp án sai, có hơn một đáp án đúng, lời giải sai, phân loại mức độ không hợp lí;
(3) tiếng Việt khó hiểu hoặc sai thuật ngữ.
${images.length ? "Kèm theo là ảnh các giai đoạn cơ chế (mũi tên đỏ đánh số tương ứng với chú thích). Hãy kiểm tra cả hình: điện tích hình thức, cặp electron tự do, gốc và đích mũi tên, nguyên tử bị thiếu/thừa." : ""}
Chỉ báo lỗi thật, không bịa. Ký hiệu: _x là chỉ số dưới, ^x là chỉ số trên.
Trả về JSON thuần: {"issues":[{"location":"mục/cơ chế/câu nào, giai đoạn mấy","severity":"cao|trung bình|thấp","problem":"...","fix":"đề xuất sửa cụ thể"}],"overall":"nhận xét chung"}`;
const parts = [{ text: prompt }, { text: content }];
for (const img of images) {
  parts.push({ text: `Ảnh: ${img.split("/").pop()}` });
  parts.push({ inline_data: { mime_type: "image/png", data: fs.readFileSync(img).toString("base64") } });
}
const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
  method: "POST",
  headers: { "Content-Type": "application/json", "x-goog-api-key": key },
  body: JSON.stringify({ contents: [{ role: "user", parts }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }),
});
const j = await r.json();
if (!r.ok) { console.error(JSON.stringify(j).slice(0, 800)); process.exit(1); }
const text = j.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
fs.writeFileSync(outPath, text);
console.log("model:", j.modelVersion ?? model, "| bytes:", text.length);
