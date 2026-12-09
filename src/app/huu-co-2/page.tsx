import Link from "next/link";
import { getChapters } from "@/lib/queries";
export const dynamic = "force-dynamic";
export const metadata = { title: "Hữu cơ 2" };

export default async function Page() {
  const chapters = await getChapters(2);
  return (
    <div className="container section">
      <div className="page-head">
        <div className="kicker-dark">Phần 2</div>
        <h1>Hoá Hữu cơ 2</h1>
        <p className="muted">Trình tự chương theo Solomons, Organic Chemistry 11e (bắt đầu từ chương 16), có đối chiếu Klein 4e, Smith 3e, Clayden 2e.</p>
      </div>
      <div className="chapter-list">
        {chapters.map((c) => (
          <Link key={c.id} href={`/chuong/${c.slug}`} className="chapter-row" style={{ borderLeftColor: c.color }}>
            <div className="ch-big">{String(c.order).padStart(2, "0")}</div>
            <div>
              <h3>{c.title}</h3>
              <div className="en">{c.subtitle}</div>
              <div className="muted small">{c.sourceRef}</div>
            </div>
            <div className="ch-meta-col"><span>{c._count.entries} mục</span><span>{c._count.questions} câu</span></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
