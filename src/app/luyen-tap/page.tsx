import Link from "next/link";
import { getChapters } from "@/lib/queries";
export const dynamic = "force-dynamic";
export const metadata = { title: "Luyện tập" };
export default async function Page() {
  const chapters = await getChapters();
  return (
    <div className="container section narrow">
      <h1>Luyện tập củng cố</h1>
      <p className="muted">Mỗi chương khoảng 20 câu: 40% nhận biết, 30% thông hiểu, 20% vận dụng, 10% vận dụng cao.</p>
      <div className="chapter-list">
        {chapters.map((c) => (
          <Link key={c.id} href={`/chuong/${c.slug}/luyen-tap`} className="chapter-row" style={{ borderLeftColor: c.color }}>
            <div className="ch-big">{String(c.order).padStart(2, "0")}</div>
            <div><h3>{c.title}</h3><div className="muted small">Hữu cơ {c.part}</div></div>
            <div className="ch-meta-col"><span>{c._count.questions} câu</span></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
