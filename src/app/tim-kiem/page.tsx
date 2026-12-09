import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import { searchEntries } from "@/lib/queries";
import { Rich } from "@/components/Rich";
export const dynamic = "force-dynamic";
export const metadata = { title: "Tìm kiếm" };

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = (await searchParams).q ?? "";
  // chuẩn hoá vài cách gõ phổ biến
  const norm = q.replace(/[₀-₉]/g, (d) => String("₀₁₂₃₄₅₆₇₈₉".indexOf(d))).replace(/-/g, " ").trim();
  const res = q ? await searchEntries(q) : [];
  const res2 = q && res.length === 0 && norm !== q ? await searchEntries(norm) : [];
  const list = res.length ? res : res2;
  return (
    <div className="container section narrow">
      <SearchBox initial={q} />
      <h1 className="mt">Kết quả cho “{q}”</h1>
      {list.length === 0 && <p className="muted">Không tìm thấy mục nào. Thử từ khoá khác, ví dụ: acetal, Grignard, NaBH4, Wittig.</p>}
      <div className="results">
        {list.map((e) => (
          <Link key={e.id} href={`/muc/${e.slug}`} className="result">
            <div className="r-meta">Hữu cơ {e.chapter.part} · Chương {e.chapter.order} · {e.category}</div>
            <h3><Rich t={e.title} /> <span className="en">{e.titleEn}</span></h3>
            <p><Rich t={e.summary} /></p>
          </Link>
        ))}
      </div>
    </div>
  );
}
