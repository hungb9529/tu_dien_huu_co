import Link from "next/link";
import { notFound } from "next/navigation";
import { getEntry } from "@/lib/queries";
import { prisma } from "@/lib/db";
import Markdown from "@/components/Markdown";
import { Rich } from "@/components/Rich";
import ChemScene from "@/components/chem/ChemScene";
import MechanismPlayer from "@/components/chem/MechanismPlayer";
import MiniQuiz from "@/components/MiniQuiz";
import Tabs, { type Tab } from "@/components/Tabs";
import { colorAt } from "@/lib/palette";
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
  const prev = siblings[idx - 1];
  const next = siblings[idx + 1];

  const tabs: Tab[] = [
    {
      id: "tong-quan",
      label: "Tổng quan",
      content: (
        <>
          <div className="summary-box"><Rich t={e.summary} /></div>
          {e.scheme && <div className="card scheme"><ChemScene scene={e.scheme} /></div>}
        </>
      ),
    },
    { id: "li-thuyet", label: "Lí thuyết", content: <div className="card"><Markdown>{e.body}</Markdown></div> },
  ];
  if (e.reagents.length)
    tabs.push({
      id: "tac-nhan",
      label: "Tác nhân",
      content: (
        <div className="reagents">
          {e.reagents.map((r, i) => (
            <div key={i} className="reagent">
              <div className="r-name">{r.formula ? <Rich t={r.formula} /> : r.name}</div>
              {r.formula && <div className="r-sub">{r.name}</div>}
              <div className="r-role">{r.role}</div>
              <div className="r-notes"><Rich t={r.notes} /></div>
            </div>
          ))}
        </div>
      ),
    });
  e.mechanisms.forEach((m, i) =>
    tabs.push({ id: `co-che-${i + 1}`, label: e.mechanisms.length > 1 ? `Cơ chế ${i + 1}` : "Cơ chế", content: <div className="card mech-card"><MechanismPlayer mech={m} /></div> }),
  );
  if (e.examples.length)
    tabs.push({ id: "vi-du", label: "Ví dụ", content: <div className="card"><ul className="examples">{e.examples.map((x, i) => <li key={i}><Rich t={x} /></li>)}</ul></div> });
  if (qs.length)
    tabs.push({
      id: "cau-hoi",
      label: "Câu hỏi",
      content: <MiniQuiz questions={qs.map((q) => ({ id: q.id, level: q.level, stem: q.stem, options: q.options as string[], answer: q.answer, explanation: q.explanation }))} />,
    });

  tabs.forEach((t, i) => (t.color = colorAt(i)));

  return (
    <>
      <section className="page-band" style={{ background: e.chapter.color }}>
        <div className="container">
          <Link href={`/chuong/${e.chapter.slug}`} className="back">← Chương {e.chapter.order}</Link>
          <h1><Rich t={e.title} /></h1>
        </div>
      </section>
      <div className="container section">
        <Tabs tabs={tabs} />
        <nav className="pager">
          {prev ? <Link href={`/muc/${prev.slug}`}>← <Rich t={prev.title} /></Link> : <span />}
          {next ? <Link href={`/muc/${next.slug}`}><Rich t={next.title} /> →</Link> : <Link href={`/chuong/${e.chapter.slug}#cung-co`}>Củng cố chương →</Link>}
        </nav>
      </div>
    </>
  );
}
