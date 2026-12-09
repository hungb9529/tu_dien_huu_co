import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import EntryForm from "@/components/admin/EntryForm";
import { saveEntry, deleteEntry } from "../../actions";
import ConfirmButton from "@/components/admin/ConfirmButton";
export const dynamic = "force-dynamic";

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ chapter?: string; saved?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  const e = id === "moi" ? null : await prisma.entry.findUnique({ where: { id } });
  if (id !== "moi" && !e) notFound();
  const chapters = await prisma.chapter.findMany({ orderBy: [{ part: "asc" }, { order: "asc" }], select: { id: true, title: true, part: true, order: true } });
  const chapterId = e?.chapterId ?? sp.chapter ?? chapters[0]?.id;
  const count = chapterId ? await prisma.entry.count({ where: { chapterId } }) : 0;
  return (
    <div>
      <h1>{e ? `Sửa mục: ${e.title}` : "Mục mới"}</h1>
      {sp.saved && <p className="ok-msg">Đã lưu.</p>}
      <EntryForm
        action={saveEntry}
        chapters={chapters}
        init={{
          id: e?.id ?? "", chapterId: chapterId ?? "", slug: e?.slug ?? "", order: e?.order ?? count + 1, title: e?.title ?? "", titleEn: e?.titleEn ?? "",
          category: e?.category ?? "", summary: e?.summary ?? "", body: e?.body ?? "", references: e?.references ?? "", keywords: e?.keywords ?? "",
          reagents: JSON.stringify(e?.reagents ?? [], null, 2), mechanisms: JSON.stringify(e?.mechanisms ?? [], null, 2),
          scheme: e?.scheme ? JSON.stringify(e.scheme, null, 2) : "", examples: ((e?.examples as string[]) ?? []).join("\n"), published: e?.published ?? true,
        }}
      />
      {e && (
        <form action={deleteEntry} className="danger-zone">
          <input type="hidden" name="id" value={e.id} />
          <ConfirmButton message="Xoá mục này?">Xoá mục</ConfirmButton>
        </form>
      )}
    </div>
  );
}
