import Link from "next/link";
import { notFound } from "next/navigation";
import { getChapter } from "@/lib/queries";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { Rich } from "@/components/Rich";
import Tabs, { type Tab } from "@/components/Tabs";
import QuizRunner from "@/components/QuizRunner";
import { LEVEL_ORDER } from "@/lib/levels";
import { colorAt } from "@/lib/palette";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getChapter((await params).slug);
  return { title: c?.title ?? "Chương" };
}

/** Gộp các nhóm nhỏ thành vài phần lớn để thanh chuyển phần gọn */
const groupOf = (cat: string) => (/^(Cộng nucleophile|Khử C=O)/.test(cat) ? "Cộng nucleophile" : cat);
const slugify = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getChapter((await params).slug);
  if (!c) notFound();
  const [s, qs] = await Promise.all([
    auth(),
    prisma.question.findMany({ where: { chapterId: c.id, published: true }, orderBy: { order: "asc" } }),
  ]);
  const groups = new Map<string, typeof c.entries>();
  for (const e of c.entries) {
    const g = groupOf(e.category);
    groups.set(g, [...(groups.get(g) ?? []), e]);
  }

  const tabs: Tab[] = [...groups.entries()].map(([g, list], gi) => ({
    id: slugify(g),
    label: g,
    color: colorAt(gi),
    content: (
      <div className="tile-grid">
        {list.map((e) => (
          <Link key={e.id} href={`/muc/${e.slug}`} className="tile tile-entry" style={{ "--tc": colorAt(gi) } as React.CSSProperties}>
            <span className="tile-name"><Rich t={e.title} /></span>
          </Link>
        ))}
      </div>
    ),
  }));
  if (qs.length) {
    const sorted = [...qs].sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level) || a.order - b.order);
    tabs.push({
      id: "cung-co",
      label: "Củng cố",
      color: "#be123c",
      content: <QuizRunner chapterId={c.id} loggedIn={!!s?.user} questions={sorted.map((q) => ({ id: q.id, level: q.level, stem: q.stem, options: q.options as string[], answer: q.answer, explanation: q.explanation }))} />,
    });
  }

  return (
    <>
      <section className="page-band" style={{ background: c.color }}>
        <div className="container">
          <Link href="/huu-co-2" className="back">← Hữu cơ 2</Link>
          <h1>Chương {c.order}. {c.title.split(":")[0]}</h1>
        </div>
      </section>
      <div className="container section">
        <Tabs tabs={tabs} big />
      </div>
    </>
  );
}
