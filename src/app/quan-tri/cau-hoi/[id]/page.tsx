import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { saveQuestion, deleteQuestion } from "../../actions";
import { LEVELS } from "@/lib/levels";
import ConfirmButton from "@/components/admin/ConfirmButton";
export const dynamic = "force-dynamic";

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ chapter?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  const q = id === "moi" ? null : await prisma.question.findUnique({ where: { id } });
  if (id !== "moi" && !q) notFound();
  const chapterId = q?.chapterId ?? sp.chapter ?? "";
  const [entries, count] = await Promise.all([
    prisma.entry.findMany({ where: { chapterId }, orderBy: { order: "asc" }, select: { id: true, title: true } }),
    prisma.question.count({ where: { chapterId } }),
  ]);
  const opts = (q?.options as string[]) ?? ["", "", "", ""];
  return (
    <div>
      <h1>{q ? "Sửa câu hỏi" : "Câu hỏi mới"}</h1>
      <form action={saveQuestion} className="form">
        <input type="hidden" name="id" value={q?.id ?? ""} />
        <input type="hidden" name="chapterId" value={chapterId} />
        <div className="row3">
          <label>Mức độ
            <select name="level" defaultValue={q?.level ?? "NHAN_BIET"}>
              {Object.entries(LEVELS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </label>
          <label>Thứ tự<input name="order" type="number" defaultValue={q?.order ?? count + 1} /></label>
          <label>Mục liên quan
            <select name="entryId" defaultValue={q?.entryId ?? ""}>
              <option value="">(không)</option>
              {entries.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}
            </select>
          </label>
        </div>
        <label>Đề bài (chỉ số: H_2O, H_3O^+; xuống dòng được)<textarea name="stem" rows={3} required defaultValue={q?.stem} /></label>
        {[0, 1, 2, 3].map((i) => (
          <label key={i}>Phương án {"ABCD"[i]}<input name={`opt${i}`} required defaultValue={opts[i]} /></label>
        ))}
        <label>Đáp án đúng
          <select name="answer" defaultValue={q?.answer ?? 0}>{[0, 1, 2, 3].map((i) => <option key={i} value={i}>{"ABCD"[i]}</option>)}</select>
        </label>
        <label>Lời giải<textarea name="explanation" rows={4} required defaultValue={q?.explanation} /></label>
        <label className="check"><input type="checkbox" name="published" defaultChecked={q?.published ?? true} /> Hiển thị</label>
        <button className="btn btn-primary">Lưu câu hỏi</button>
      </form>
      {q && (
        <form action={deleteQuestion} className="danger-zone">
          <input type="hidden" name="id" value={q.id} />
          <ConfirmButton message="Xoá câu hỏi này?">Xoá câu hỏi</ConfirmButton>
        </form>
      )}
    </div>
  );
}
