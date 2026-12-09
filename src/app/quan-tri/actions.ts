"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import type { Level, Role } from "@prisma/client";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const json = (f: FormData, k: string, fallback: unknown) => {
  const t = str(f, k);
  if (!t) return fallback;
  try {
    return JSON.parse(t);
  } catch {
    throw new Error(`Trường "${k}" không phải JSON hợp lệ.`);
  }
};

export async function saveChapter(f: FormData) {
  await requireAdmin();
  const id = str(f, "id");
  const data = {
    slug: str(f, "slug"), part: Number(str(f, "part") || 2), order: Number(str(f, "order") || 1), title: str(f, "title"),
    subtitle: str(f, "subtitle") || null, sourceRef: str(f, "sourceRef") || null, intro: str(f, "intro"), color: str(f, "color") || "#1f3a68",
    published: f.get("published") === "on",
  };
  const c = id ? await prisma.chapter.update({ where: { id }, data }) : await prisma.chapter.create({ data });
  revalidatePath("/", "layout");
  redirect(`/quan-tri/chuong/${c.id}`);
}

export async function deleteChapter(f: FormData) {
  await requireAdmin();
  await prisma.chapter.delete({ where: { id: str(f, "id") } });
  revalidatePath("/", "layout");
  redirect("/quan-tri");
}

export async function saveEntry(f: FormData) {
  await requireAdmin();
  const id = str(f, "id");
  const data = {
    chapterId: str(f, "chapterId"), slug: str(f, "slug"), order: Number(str(f, "order") || 1), title: str(f, "title"), titleEn: str(f, "titleEn") || null,
    category: str(f, "category"), summary: str(f, "summary"), body: str(f, "body"), references: str(f, "references") || null, keywords: str(f, "keywords") || null,
    reagents: json(f, "reagents", []), mechanisms: json(f, "mechanisms", []), scheme: json(f, "scheme", null) ?? undefined,
    examples: str(f, "examples").split("\n").map((s) => s.trim()).filter(Boolean),
    published: f.get("published") === "on",
  };
  const e = id ? await prisma.entry.update({ where: { id }, data }) : await prisma.entry.create({ data });
  revalidatePath("/", "layout");
  redirect(`/quan-tri/muc/${e.id}?saved=1`);
}

export async function deleteEntry(f: FormData) {
  await requireAdmin();
  const e = await prisma.entry.delete({ where: { id: str(f, "id") } });
  revalidatePath("/", "layout");
  redirect(`/quan-tri/chuong/${e.chapterId}`);
}

export async function saveQuestion(f: FormData) {
  await requireAdmin();
  const id = str(f, "id");
  const options = [0, 1, 2, 3].map((i) => str(f, `opt${i}`));
  if (options.some((o) => !o)) throw new Error("Cần đủ 4 phương án.");
  const data = {
    chapterId: str(f, "chapterId"), entryId: str(f, "entryId") || null, order: Number(str(f, "order") || 1), level: str(f, "level") as Level,
    stem: str(f, "stem"), options, answer: Number(str(f, "answer")), explanation: str(f, "explanation"), published: f.get("published") === "on",
  };
  const q = id ? await prisma.question.update({ where: { id }, data }) : await prisma.question.create({ data });
  revalidatePath("/", "layout");
  redirect(`/quan-tri/chuong/${q.chapterId}#cau-hoi`);
}

export async function deleteQuestion(f: FormData) {
  await requireAdmin();
  const q = await prisma.question.delete({ where: { id: str(f, "id") } });
  revalidatePath("/", "layout");
  redirect(`/quan-tri/chuong/${q.chapterId}#cau-hoi`);
}

export async function setRole(f: FormData) {
  await requireAdmin();
  await prisma.user.update({ where: { id: str(f, "id") }, data: { role: str(f, "role") as Role } });
  revalidatePath("/quan-tri/nguoi-dung");
}
