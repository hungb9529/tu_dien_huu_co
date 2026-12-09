import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

const Body = z.object({ chapterId: z.string(), answers: z.record(z.string(), z.number().int().min(0).max(3)) });

export async function POST(req: Request) {
  const s = await auth();
  if (!s?.user?.id) return NextResponse.json({ error: "Chưa đăng nhập" }, { status: 401 });
  const parsed = Body.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  const { chapterId, answers } = parsed.data;
  const qs = await prisma.question.findMany({ where: { chapterId, published: true }, select: { id: true, answer: true } });
  const score = qs.filter((q) => answers[q.id] === q.answer).length;
  const a = await prisma.quizAttempt.create({ data: { userId: s.user.id, chapterId, score, total: qs.length, answers } });
  return NextResponse.json({ id: a.id, score, total: qs.length });
}
