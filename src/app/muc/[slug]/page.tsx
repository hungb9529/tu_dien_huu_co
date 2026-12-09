import Link from "next/link";
import { notFound } from "next/navigation";
import { getEntry } from "@/lib/queries";
import { prisma } from "@/lib/db";
import Markdown from "@/components/Markdown";
import { Rich } from "@/components/Rich";
import ChemScene from "@/components/chem/ChemScene";
import MechanismPlayer from "@/components/chem/MechanismPlayer";
import MiniQuiz from "@/components/MiniQuiz";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const e = await getEntry((await params).slug);
  return { title: e?.title ?? "Mục từ" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const e = await getEntry((await params).slug);
  if (!e) notFound();
  const [siblings, qs] = await Promise.all([
    prisma.entry.findMany({ where: { chapterId: e.chapterId, published: true }, orderBy: { order: "asc" }, select: { slug: true, title: true } }),
    prisma.question.findMany({ where: { entryId: e.id, published: true }, orderBy: { order: "asc" } }),
  ]);
  const idx = siblings.findIndex((s) => s.slug === e.slug);
  return (
    <div className="container entry-layout">
      <aside className="entry-side">
        <div className="side-title">Chương {e.chapter.order}</div>
        <Link href={`/chuong/${e.chapter.slug}`} className="side-chapter">{e.chapter.title}</Link>
        <ol>
          {siblings.map((s) => (
            <li key={s.slug} className={s.slug === e.slug ? "on" : ""}><Link href={`/muc/${s.slug}`}><Rich t={s.title} /></Link></li>
          ))}
        </ol>
      </aside>
      <article className="entry-main">
        <div className="crumbs dark"><Link href="/huu-co-2">Hữu cơ 2</Link> › <Link href={`/chuong/${e.chapter.slug}`}>Chương {e.chapter.order}</Link></div>
        <header className="entry-head">
          <span className="cat">{e.category}</span>
          <h1><Rich t={e.title} /></h1>
          {e.titleEn && <div className="en">{e.titleEn}</div>}
        </header>
        <div className="summary-box"><Rich t={e.summary} /></div>

        {e.scheme && (
          <section className="card">
            <h2 className="h-sec">Sơ đồ tổng quát</h2>
            <div className="scheme"><ChemScene scene={e.scheme} /></div>
          </section>
        )}

        {e.reagents.length > 0 && (
          <section className="card">
            <h2 className="h-sec">Tác nhân và đặc điểm</h2>
            <div className="reagents">
              {e.reagents.map((r, i) => (
                <div key={i} className="reagent">
                  <div className="r-top"><b>{r.name}</b>{r.formula && <span className="formula"><Rich t={r.formula} /></span>}</div>
                  <div className="r-role">{r.role}</div>
                  <div className="r-notes"><Rich t={r.notes} /></div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="card"><h2 className="h-sec">Lí thuyết</h2><Markdown>{e.body}</Markdown></section>

        {e.mechanisms.map((m, i) => (
          <section key={i} className="card mech-card"><MechanismPlayer mech={m} /></section>
        ))}

        {e.examples.length > 0 && (
          <section className="card">
            <h2 className="h-sec">Ví dụ</h2>
            <ul className="examples">{e.examples.map((x, i) => <li key={i}><Rich t={x} /></li>)}</ul>
          </section>
        )}

        {qs.length > 0 && (
          <section className="card">
            <h2 className="h-sec">Câu hỏi nhanh</h2>
            <MiniQuiz questions={qs.map((q) => ({ id: q.id, level: q.level, stem: q.stem, options: q.options as string[], answer: q.answer, explanation: q.explanation }))} />
          </section>
        )}

        {e.references && <p className="refs"><b>Tài liệu tham khảo:</b> {e.references}</p>}

        <nav className="pager">
          {idx > 0 ? <Link href={`/muc/${siblings[idx - 1].slug}`}>← <Rich t={siblings[idx - 1].title} /></Link> : <span />}
          {idx < siblings.length - 1 ? <Link href={`/muc/${siblings[idx + 1].slug}`}><Rich t={siblings[idx + 1].title} /> →</Link> : <Link href={`/chuong/${e.chapter.slug}/luyen-tap`}>Làm bài củng cố →</Link>}
        </nav>
      </article>
    </div>
  );
}
