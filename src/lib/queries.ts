import { prisma } from "./db";
import type { Mechanism, Reagent, Scene } from "./chem/types";

export const getChapters = (part?: number) =>
  prisma.chapter.findMany({
    where: { published: true, ...(part ? { part } : {}) },
    orderBy: [{ part: "asc" }, { order: "asc" }],
    include: { _count: { select: { entries: true, questions: true } } },
  });

export async function getChapter(slug: string) {
  return prisma.chapter.findUnique({
    where: { slug },
    include: { entries: { where: { published: true }, orderBy: { order: "asc" } }, _count: { select: { questions: true } } },
  });
}

export async function getEntry(slug: string) {
  const e = await prisma.entry.findUnique({ where: { slug }, include: { chapter: true } });
  if (!e) return null;
  return {
    ...e,
    scheme: e.scheme as unknown as Scene | null,
    reagents: e.reagents as unknown as Reagent[],
    mechanisms: e.mechanisms as unknown as Mechanism[],
    examples: e.examples as unknown as string[],
  };
}

export async function searchEntries(q: string) {
  const terms = q.trim();
  if (!terms) return [];
  return prisma.entry.findMany({
    where: {
      published: true,
      OR: [
        { title: { contains: terms, mode: "insensitive" } },
        { titleEn: { contains: terms, mode: "insensitive" } },
        { keywords: { contains: terms, mode: "insensitive" } },
        { summary: { contains: terms, mode: "insensitive" } },
        { category: { contains: terms, mode: "insensitive" } },
        { body: { contains: terms, mode: "insensitive" } },
      ],
    },
    include: { chapter: { select: { title: true, order: true, part: true } } },
    orderBy: { order: "asc" },
    take: 50,
  });
}

export async function stats() {
  const [entries, questions, chapters, mechRows] = await Promise.all([
    prisma.entry.count({ where: { published: true } }),
    prisma.question.count({ where: { published: true } }),
    prisma.chapter.count({ where: { published: true } }),
    prisma.entry.findMany({ where: { published: true }, select: { mechanisms: true } }),
  ]);
  const mechanisms = mechRows.reduce((n, r) => n + ((r.mechanisms as unknown[]) ?? []).length, 0);
  return { entries, questions, chapters, mechanisms };
}
