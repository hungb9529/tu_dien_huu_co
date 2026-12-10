import Link from "next/link";
import Deco from "@/components/Deco";
import { Rich } from "@/components/Rich";
import { notFound } from "next/navigation";
import { getChapter } from "@/lib/queries";
import { branchesOf } from "@/data/registry";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getChapter((await params).slug);
  return { title: c?.title ?? "Chương" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getChapter((await params).slug);
  if (!c) notFound();
  const BRANCHES = branchesOf(c.slug);
  return (
    <>
      <section className="page-band" style={{ background: c.color }}>
        <Deco />
        <div className="container">
          <Link href="/huu-co-2" className="back">← Hữu cơ 2</Link>
          <h1>Chương {c.order}. {c.title.split(":")[0]}</h1>
        </div>
      </section>
      <div className="container section">
        <div className="branch-grid">
          {BRANCHES.map((b) => (
            <Link key={b.key} href={`/chuong/${c.slug}/${b.key}`} className="branch-tile" style={{ "--tc": b.color } as React.CSSProperties}>
              {b.formula && <span className="branch-formula"><Rich t={b.formula} /></span>}
              <span className="branch-name">{b.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
