import { PrismaClient } from "@prisma/client";
import { createHash } from "crypto";
import { chapter16, entries16 } from "../src/data/ch16/entries";
import { questions16 } from "../src/data/ch16/questions";

const prisma = new PrismaClient();

async function main() {
  const force = process.argv.includes("--force");
  const hash = createHash("sha256").update(JSON.stringify({ chapter16, entries16, questions16 })).digest("hex");
  const existing = await prisma.chapter.findUnique({ where: { slug: chapter16.slug } });
  if (existing && existing.contentHash === hash && !force) {
    console.log("Nội dung chương không đổi, bỏ qua.");
    return;
  }
  let ch;
  if (existing) {
    // Cập nhật tại chỗ để giữ lịch sử làm bài (QuizAttempt) của người dùng
    await prisma.question.deleteMany({ where: { chapterId: existing.id } });
    await prisma.entry.deleteMany({ where: { chapterId: existing.id } });
    ch = await prisma.chapter.update({ where: { id: existing.id }, data: { ...chapter16, contentHash: hash } });
  } else {
    ch = await prisma.chapter.create({ data: { ...chapter16, contentHash: hash } });
  }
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
