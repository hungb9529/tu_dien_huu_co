import Link from "next/link";
import Deco from "@/components/Deco";
import { notFound } from "next/navigation";
import { getChapter } from "@/lib/queries";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import Markdown from "@/components/Markdown";
import Tabs, { type Tab } from "@/components/Tabs";
import RxnList from "@/components/RxnList";
import QuizRunner from "@/components/QuizRunner";
import { LEVEL_ORDER } from "@/lib/levels";
import { branchesOf } from "@/data/registry";
export const dynamic = "force-dynamic";

type P = { params: Promise<{ slug: string; nhanh: string }> };

export async function generateMetadata({ params }: P) {
  const { slug, nhanh } = await params;
  const b = branchesOf(slug).find((x) => x.key === nhanh);
  return { title: b?.title ?? "Chương" };
}

export default async function Page({ params }: P) {
  const { slug, nhanh } = await params;
  const [c, s] = await Promise.all([getChapter(slug), auth()]);
  const BRANCHES = branchesOf(slug);
  const b = BRANCHES.find((x) => x.key === nhanh);
  if (!c || !b) notFound();
  const qs = await prisma.question.findMany({ where: { chapterId: c.id, published: true, order: { in: b.quiz } }, orderBy: { order: "asc" } });
  const sorted = [...qs].sort((x, y) => LEVEL_ORDER.indexOf(x.level) - LEVEL_ORDER.indexOf(y.level) || x.order - y.order);

  const tabs: Tab[] = [
    {
      id: "cau-tao",
      label: "Đặc điểm cấu tạo, tính chất vật lý, danh pháp",
      color: "#1e3a8a",
      content: (
        <Tabs sub tabs={b.intro.map((x) => ({ id: x.id, label: x.label, color: b.color, content: <div className="panel"><Markdown>{x.body}</Markdown></div> }))} />
      ),
    },
    { id: "dieu-che", label: "Điều chế", color: "#0f766e", content: <RxnList items={b.prep} color="#0f766e" /> },
    { id: "tinh-chat", label: "Tính chất hóa học", color: "#7c3aed", content: <RxnList items={b.chem} color="#7c3aed" /> },
    {
      id: "luyen-tap",
      label: "Luyện tập",
      color: "#be123c",
      content: <QuizRunner chapterId={c.id} loggedIn={!!s?.user} questions={sorted.map((q) => ({ id: q.id, level: q.level, stem: q.stem, options: q.options as string[], answer: q.answer, explanation: q.explanation }))} />,
    },
  ];

  return (
    <>
      <section className="page-band" style={{ background: b.color }}>
        <Deco />
        <div className="container">
          <Link href={`/chuong/${c.slug}`} className="back">← {c.title.split(":")[0]}</Link>
          <div className="branch-head">
            <h1>{b.title}</h1>
            <nav className="branch-switch">
              {BRANCHES.map((x) => (
                <Link key={x.key} href={`/chuong/${c.slug}/${x.key}`} className={x.key === b.key ? "on" : ""}>{x.title}</Link>
              ))}
            </nav>
          </div>
        </div>
      </section>
      <div className="container section">
        <Tabs tabs={tabs} big />
      </div>
    </>
  );
}
