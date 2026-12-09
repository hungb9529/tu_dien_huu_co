import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import QuizRunner from "@/components/QuizRunner";
import { LEVEL_ORDER } from "@/lib/levels";
export const dynamic = "force-dynamic";
export const metadata = { title: "Luyện tập" };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = await prisma.chapter.findUnique({ where: { slug }, include: { questions: { where: { published: true }, orderBy: { order: "asc" } } } });
  if (!c) notFound();
  const s = await auth();
  const qs = [...c.questions].sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level) || a.order - b.order);
  return (
    <div className="container section narrow">
      <div className="crumbs dark"><Link href="/huu-co-2">Hữu cơ 2</Link> › <Link href={`/chuong/${c.slug}`}>Chương {c.order}</Link> › Luyện tập</div>
      <h1>Bài củng cố: {c.title}</h1>
      <p className="muted">{qs.length} câu, sắp xếp từ nhận biết đến vận dụng cao. Chọn đáp án rồi nộp bài để xem lời giải.</p>
      <QuizRunner chapterId={c.id} loggedIn={!!s?.user} questions={qs.map((q) => ({ id: q.id, level: q.level, stem: q.stem, options: q.options as string[], answer: q.answer, explanation: q.explanation }))} />
    </div>
  );
}
