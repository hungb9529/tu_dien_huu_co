import Link from "next/link";
import { notFound } from "next/navigation";
import { getChapter } from "@/lib/queries";
import Markdown from "@/components/Markdown";
import { Rich } from "@/components/Rich";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getChapter((await params).slug);
  return { title: c?.title ?? "Chương" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getChapter((await params).slug);
  if (!c) notFound();
  const groups = new Map<string, typeof c.entries>();
  for (const e of c.entries) groups.set(e.category, [...(groups.get(e.category) ?? []), e]);
  return (
    <>
      <section className="chapter-hero" style={{ background: `linear-gradient(135deg, ${c.color}, #2b5aa0)` }}>
        <div className="container">
          <div className="crumbs"><Link href="/huu-co-2">Hữu cơ 2</Link> › Chương {c.order}</div>
          <h1>{c.title}</h1>
          <div className="en-light">{c.subtitle}</div>
          <div className="hero-actions">
            <Link className="btn btn-light" href={`/chuong/${c.slug}/luyen-tap`}>Làm bài củng cố ({c._count.questions} câu)</Link>
          </div>
        </div>
      </section>
      <div className="container section">
        <div className="intro-box"><Markdown>{c.intro}</Markdown><p className="muted small">Nguồn: {c.sourceRef}</p></div>
        {[...groups.entries()].map(([cat, list]) => (
          <div key={cat} className="cat-group">
            <h2 className="cat-title">{cat}</h2>
            <div className="grid-3">
              {list.map((e) => (
                <Link key={e.id} href={`/muc/${e.slug}`} className="entry-card">
                  <h4><Rich t={e.title} /></h4>
                  <div className="en">{e.titleEn}</div>
                  <p><Rich t={e.summary} /></p>
                  {(e.mechanisms as unknown[]).length > 0 && <span className="has-mech">▶ Cơ chế động</span>}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
