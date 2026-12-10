import Link from "next/link";
import Deco from "@/components/Deco";
import { getChapters } from "@/lib/queries";
export const dynamic = "force-dynamic";
export const metadata = { title: "Hữu cơ 2" };

const SOON = ["Enol và enolate", "Ngưng tụ và cộng liên hợp", "Amine"];

export default async function Page() {
  const chapters = await getChapters(2);
  return (
    <>
    <section className="page-band" style={{ background: "#4338ca" }}>
      <Deco />
      <div className="container"><h1>Hóa học hữu cơ 2</h1></div>
    </section>
    <div className="container section">
      <div className="tile-grid">
        {chapters.map((c) => (
          <Link key={c.id} href={`/chuong/${c.slug}`} className="tile" style={{ "--tc": c.color } as React.CSSProperties}>
            <span className="tile-no">Chương {c.order}</span>
            <span className="tile-name">{c.title.split(":")[0]}</span>
          </Link>
        ))}
        {SOON.map((t, i) => (
          <div key={t} className="tile tile-off">
            <span className="tile-no">Chương {chapters.length + i + 1}</span>
            <span className="tile-name">{t}</span>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
