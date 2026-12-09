import Link from "next/link";
import { prisma } from "@/lib/db";
export const dynamic = "force-dynamic";

export default async function Page() {
  const chapters = await prisma.chapter.findMany({ orderBy: [{ part: "asc" }, { order: "asc" }], include: { _count: { select: { entries: true, questions: true } } } });
  const users = await prisma.user.count();
  const attempts = await prisma.quizAttempt.count();
  return (
    <div>
      <h1>Bảng quản trị</h1>
      <div className="stats admin-stats">
        <div><strong>{chapters.length}</strong><span>chương</span></div>
        <div><strong>{chapters.reduce((n, c) => n + c._count.entries, 0)}</strong><span>mục</span></div>
        <div><strong>{chapters.reduce((n, c) => n + c._count.questions, 0)}</strong><span>câu hỏi</span></div>
        <div><strong>{users}</strong><span>người dùng · {attempts} lượt làm bài</span></div>
      </div>
      <table className="tbl">
        <thead><tr><th>Phần</th><th>#</th><th>Chương</th><th>Mục</th><th>Câu hỏi</th><th>Trạng thái</th><th></th></tr></thead>
        <tbody>{chapters.map((c) => (
          <tr key={c.id}><td>HC{c.part}</td><td>{c.order}</td><td>{c.title}</td><td>{c._count.entries}</td><td>{c._count.questions}</td><td>{c.published ? "Hiển thị" : "Ẩn"}</td><td><Link href={`/quan-tri/chuong/${c.id}`}>Sửa</Link></td></tr>
        ))}</tbody>
      </table>
    </div>
  );
}
