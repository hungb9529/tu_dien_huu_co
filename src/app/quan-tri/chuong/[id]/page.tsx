import Link from "next/link";
import { prisma } from "@/lib/db";
import { saveChapter, deleteChapter } from "../../actions";
import { LEVELS, type LevelKey } from "@/lib/levels";
import ConfirmButton from "@/components/admin/ConfirmButton";
export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = id === "moi" ? null : await prisma.chapter.findUnique({ where: { id }, include: { entries: { orderBy: { order: "asc" } }, questions: { orderBy: [{ order: "asc" }] } } });
  const counts = c ? Object.fromEntries(Object.keys(LEVELS).map((k) => [k, c.questions.filter((q) => q.level === k).length])) : {};
  return (
    <div>
      <h1>{c ? `Chương ${c.order}: ${c.title}` : "Chương mới"}</h1>
      <form action={saveChapter} className="form">
        <input type="hidden" name="id" value={c?.id ?? ""} />
        <div className="row3">
          <label>Phần (1/2)<input name="part" type="number" defaultValue={c?.part ?? 2} /></label>
          <label>Thứ tự<input name="order" type="number" defaultValue={c?.order ?? 1} /></label>
          <label>Màu<input name="color" defaultValue={c?.color ?? "#1f3a68"} /></label>
        </div>
        <label>Slug (đường dẫn)<input name="slug" required defaultValue={c?.slug} /></label>
        <label>Tiêu đề<input name="title" required defaultValue={c?.title} /></label>
        <label>Tiêu đề tiếng Anh<input name="subtitle" defaultValue={c?.subtitle ?? ""} /></label>
        <label>Nguồn<input name="sourceRef" defaultValue={c?.sourceRef ?? ""} /></label>
        <label>Giới thiệu (markdown; chỉ số: H_2O, H_3O^+)<textarea name="intro" rows={5} defaultValue={c?.intro} /></label>
        <label className="check"><input type="checkbox" name="published" defaultChecked={c?.published ?? true} /> Hiển thị</label>
        <button className="btn btn-primary">Lưu chương</button>
      </form>
      {c && (
        <>
          <div className="admin-sec-head"><h2>Mục phản ứng ({c.entries.length})</h2><Link className="btn btn-sm btn-primary" href={`/quan-tri/muc/moi?chapter=${c.id}`}>+ Thêm mục</Link></div>
          <table className="tbl">
            <thead><tr><th>#</th><th>Tiêu đề</th><th>Phân loại</th><th>Cơ chế</th><th></th></tr></thead>
            <tbody>{c.entries.map((e) => (
              <tr key={e.id}><td>{e.order}</td><td>{e.title}{!e.published && " (ẩn)"}</td><td>{e.category}</td><td>{(e.mechanisms as unknown[]).length}</td><td><Link href={`/quan-tri/muc/${e.id}`}>Sửa</Link> · <Link href={`/muc/${e.slug}`}>Xem</Link></td></tr>
            ))}</tbody>
          </table>
          <div className="admin-sec-head" id="cau-hoi"><h2>Câu hỏi ({c.questions.length})</h2><Link className="btn btn-sm btn-primary" href={`/quan-tri/cau-hoi/moi?chapter=${c.id}`}>+ Thêm câu hỏi</Link></div>
          <p className="muted small">Phân bố: {Object.entries(counts).map(([k, n]) => `${LEVELS[k as LevelKey].label} ${n} (${c.questions.length ? Math.round((n as number) * 100 / c.questions.length) : 0}%)`).join(" · ")} — mục tiêu 40/30/20/10%.</p>
          <table className="tbl">
            <thead><tr><th>#</th><th>Mức</th><th>Câu hỏi</th><th></th></tr></thead>
            <tbody>{c.questions.map((q) => (
              <tr key={q.id}><td>{q.order}</td><td>{LEVELS[q.level].short}</td><td>{q.stem.slice(0, 110)}</td><td><Link href={`/quan-tri/cau-hoi/${q.id}`}>Sửa</Link></td></tr>
            ))}</tbody>
          </table>
          <form action={deleteChapter} className="danger-zone">
            <input type="hidden" name="id" value={c.id} />
            <ConfirmButton message="Xoá chương sẽ xoá toàn bộ mục và câu hỏi của chương. Tiếp tục?">Xoá chương</ConfirmButton>
          </form>
        </>
      )}
    </div>
  );
}
