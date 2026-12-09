import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import { getChapters, stats } from "@/lib/queries";
import { prisma } from "@/lib/db";
import { Rich } from "@/components/Rich";

export const dynamic = "force-dynamic";

const QUICK = ["NaBH4", "Grignard", "acetal", "imine", "enamine", "Wittig", "Baeyer-Villiger", "Wolff-Kishner", "cyanohydrin", "DIBAL-H"];

export default async function Home() {
  const [chapters, st, featured] = await Promise.all([
    getChapters(2),
    stats(),
    prisma.entry.findMany({ where: { published: true }, orderBy: { order: "asc" }, take: 8, select: { slug: true, title: true, titleEn: true, category: true, summary: true, mechanisms: true } }),
  ]);
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="kicker">Nền tảng học Hoá Hữu cơ · SP KHTN & chuyên Hoá</div>
          <h1>Từ điển phản ứng và cơ chế Hoá Hữu cơ</h1>
          <p className="lead">Tra cứu từng phản ứng như tra một mục từ: tác nhân và đặc điểm tác nhân, cơ chế mũi tên cong hiện theo từng bước, ví dụ và câu hỏi củng cố. Nội dung đối chiếu Klein, Solomons, J. Smith, Clayden.</p>
          <SearchBox big />
          <div className="quick-tags">
            {QUICK.map((q) => <Link key={q} href={`/tim-kiem?q=${encodeURIComponent(q)}`} className="tag">{q}</Link>)}
          </div>
        </div>
        <div className="hero-deco" aria-hidden>
          <svg viewBox="0 0 400 220"><g fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="2"><path d="M60 160 l40-23 40 23 40-23" /><path d="M140 160 v-46 M136 114 v-40 M144 114 v-40" /><path d="M220 137 q60-60 120-10" strokeDasharray="0" /><path d="M334 120 l8 8 -11 2" /></g><text x="128" y="70" fill="#fff" fontSize="22" fontFamily="Arial">O</text></svg>
        </div>
      </section>

      <section className="container section">
        <div className="section-head"><span className="num">01</span><h2>Hai phần học</h2></div>
        <div className="grid-2">
          <Link href="/huu-co-1" className="part-card part-1">
            <div className="part-label">Phần 1</div>
            <h3>Hoá Hữu cơ 1</h3>
            <p>Cấu trúc, liên kết, đồng phân lập thể, alkane, alkene, alkyne, dẫn xuất halogen, alcohol, hợp chất thơm.</p>
            <span className="badge badge-soon">Đang biên soạn</span>
          </Link>
          <Link href="/huu-co-2" className="part-card part-2">
            <div className="part-label">Phần 2</div>
            <h3>Hoá Hữu cơ 2</h3>
            <p>Aldehyde, ketone, carboxylic acid và dẫn xuất, enol và enolate, phản ứng ngưng tụ, amine… theo trình tự Solomons.</p>
            <span className="badge">{st.chapters} chương · {st.entries} mục · {st.mechanisms} cơ chế</span>
          </Link>
        </div>
      </section>

      <section className="container section">
        <div className="section-head"><span className="num">02</span><h2>Các chương Hữu cơ 2</h2></div>
        <div className="grid-3">
          {chapters.map((c) => (
            <Link key={c.id} href={`/chuong/${c.slug}`} className="chapter-card" style={{ borderTopColor: c.color }}>
              <div className="ch-num">Chương {c.order}</div>
              <h3>{c.title}</h3>
              <p className="muted small">{c.sourceRef}</p>
              <div className="ch-meta"><span>{c._count.entries} mục</span><span>{c._count.questions} câu hỏi</span></div>
            </Link>
          ))}
          <div className="chapter-card placeholder">
            <div className="ch-num">Chương 2</div>
            <h3>Carboxylic acid và dẫn xuất: cộng – tách tại carbon acyl</h3>
            <p className="muted small">Solomons 11e, chương 17 · đang biên soạn</p>
          </div>
          <div className="chapter-card placeholder">
            <div className="ch-num">Chương 3</div>
            <h3>Phản ứng tại carbon α: enol và enolate</h3>
            <p className="muted small">Solomons 11e, chương 18 · đang biên soạn</p>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-head"><span className="num">03</span><h2>Mục từ nổi bật</h2></div>
        <div className="grid-4">
          {featured.map((e) => (
            <Link key={e.slug} href={`/muc/${e.slug}`} className="entry-card">
              <span className="cat">{e.category}</span>
              <h4><Rich t={e.title} /></h4>
              <div className="en">{e.titleEn}</div>
              <p><Rich t={e.summary.length > 140 ? e.summary.slice(0, 140) + "…" : e.summary} /></p>
              {(e.mechanisms as unknown[]).length > 0 && <span className="has-mech">▶ Có cơ chế động</span>}
            </Link>
          ))}
        </div>
      </section>

      <section className="container section stats">
        <div><strong>{st.entries}</strong><span>mục phản ứng</span></div>
        <div><strong>{st.mechanisms}</strong><span>cơ chế động</span></div>
        <div><strong>{st.questions}</strong><span>câu trắc nghiệm</span></div>
        <div><strong>4</strong><span>giáo trình đối chiếu</span></div>
      </section>

      <section className="container section how">
        <div className="section-head"><span className="num">04</span><h2>Cách học với một mục từ</h2></div>
        <ol className="steps">
          <li><b>Đọc tóm tắt và sơ đồ phản ứng</b> để nắm chất đầu, tác nhân, sản phẩm.</li>
          <li><b>Xem bảng tác nhân</b>: vai trò (nucleophile, electrophile, acid Lewis, chất khử…) và điều kiện dùng.</li>
          <li><b>Chạy cơ chế</b>: nhấp chuột để từng mũi tên xuất hiện, đọc chú thích electron đến từ đâu.</li>
          <li><b>Làm câu hỏi củng cố</b> theo 4 mức độ, xem lời giải và lưu kết quả khi đăng nhập.</li>
        </ol>
      </section>
    </>
  );
}
