import { PrismaClient } from "@prisma/client";
import { createHash } from "crypto";
import { CHAPTERS } from "../src/data/registry";

const prisma = new PrismaClient();

async function seedChapter({ chapter, entries, questions }: (typeof CHAPTERS)[number], force: boolean) {
  const hash = createHash("sha256").update(JSON.stringify({ chapter, entries, questions })).digest("hex");
  const existing = await prisma.chapter.findUnique({ where: { slug: chapter.slug } });
  if (existing && existing.contentHash === hash && !force) {
    console.log(`${chapter.slug}: không đổi, bỏ qua.`);
    return;
  }
  let ch;
  if (existing) {
    // Cập nhật tại chỗ để giữ lịch sử làm bài (QuizAttempt) của người dùng
    await prisma.question.deleteMany({ where: { chapterId: existing.id } });
    await prisma.entry.deleteMany({ where: { chapterId: existing.id } });
    ch = await prisma.chapter.update({ where: { id: existing.id }, data: { ...chapter, contentHash: hash } });
  } else {
    ch = await prisma.chapter.create({ data: { ...chapter, contentHash: hash } });
  }
  const ids = new Map<string, string>();
  for (const [i, e] of entries.entries()) {
    const row = await prisma.entry.create({
      data: {
        chapterId: ch.id, order: i + 1, slug: e.slug, title: e.title, titleEn: e.titleEn, category: e.category,
        summary: e.summary, scheme: (e.scheme ?? undefined) as object | undefined, reagents: e.reagents as object[], body: e.body,
        mechanisms: e.mechanisms as unknown as object[], examples: e.examples, references: e.references, keywords: e.keywords,
      },
    });
    ids.set(e.slug, row.id);
  }
  for (const [i, q] of questions.entries()) {
    await prisma.question.create({
      data: { chapterId: ch.id, entryId: q.entry ? ids.get(q.entry) : undefined, order: i + 1, level: q.level, stem: q.stem, options: q.options, answer: q.answer, explanation: q.explanation },
    });
  }
  console.log(`${chapter.slug}: đã nạp ${entries.length} mục, ${questions.length} câu hỏi.`);
}

async function main() {
  const force = process.argv.includes("--force");
  for (const c of CHAPTERS) await seedChapter(c, force);
}
main().finally(() => prisma.$disconnect());
