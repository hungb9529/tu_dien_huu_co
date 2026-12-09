import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
export const dynamic = "force-dynamic";
export const metadata = { title: "Tài khoản" };

export default async function Page() {
  const s = await auth();
  if (!s?.user) redirect("/dang-nhap?callbackUrl=/tai-khoan");
  const attempts = await prisma.quizAttempt.findMany({ where: { userId: s.user.id }, orderBy: { createdAt: "desc" }, take: 50, include: { chapter: { select: { title: true, slug: true, order: true } } } });
  return (
    <div className="container section narrow">
      <h1>Xin chào, {s.user.name ?? s.user.email}</h1>
      <p className="muted">{s.user.email} · Vai trò: {s.user.role === "ADMIN" ? "Quản trị viên" : "Người học"}</p>
      <h2 className="mt">Lịch sử làm bài</h2>
      {attempts.length === 0 ? <p className="muted">Chưa có lượt làm bài nào. <Link href="/luyen-tap">Bắt đầu luyện tập</Link></p> : (
        <table className="tbl">
          <thead><tr><th>Thời gian</th><th>Chương</th><th>Điểm</th></tr></thead>
          <tbody>{attempts.map((a) => (
            <tr key={a.id}><td>{a.createdAt.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</td><td><Link href={`/chuong/${a.chapter.slug}/luyen-tap`}>Chương {a.chapter.order}: {a.chapter.title}</Link></td><td><b>{a.score}/{a.total}</b></td></tr>
          ))}</tbody>
        </table>
      )}
    </div>
  );
}
