import { PrismaClient } from "@prisma/client";
import { chapter16, entries16 } from "../src/data/ch16/entries";
import { questions16 } from "../src/data/ch16/questions";

const prisma = new PrismaClient();

async function main() {
  const force = process.argv.includes("--force");
  const existing = await prisma.chapter.findUnique({ where: { slug: chapter16.slug } });
  if (existing && !force) {
    console.log("Chương đã có trong CSDL, bỏ qua (dùng --force để ghi đè).");
    return;
  }
  if (existing) await prisma.chapter.delete({ where: { id: existing.id } });
  const ch = await prisma.chapter.create({ data: chapter16 });
  const ids = new Map<string, string>();
  for (const [i, e] of entries16.entries()) {
    const row = await prisma.entry.create({
      data: {
        chapterId: ch.id, order: i + 1, slug: e.slug, title: e.title, titleEn: e.titleEn, category: e.category,
        summary: e.summary, scheme: (e.scheme ?? undefined) as object | undefined, reagents: e.reagents as object[], body: e.body,
        mechanisms: e.mechanisms as unknown as object[], examples: e.examples, references: e.references, keywords: e.keywords,
      },
    });
    ids.set(e.slug, row.id);
  }
  for (const [i, q] of questions16.entries()) {
    await prisma.question.create({
      data: { chapterId: ch.id, entryId: q.entry ? ids.get(q.entry) : undefined, order: i + 1, level: q.level, stem: q.stem, options: q.options, answer: q.answer, explanation: q.explanation },
    });
  }
  console.log(`Đã nạp: ${entries16.length} mục, ${questions16.length} câu hỏi.`);
}
main().finally(() => prisma.$disconnect());
