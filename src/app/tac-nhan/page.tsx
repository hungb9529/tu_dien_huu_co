import Link from "next/link";
import { prisma } from "@/lib/db";
import type { Reagent } from "@/lib/chem/types";
import { Rich } from "@/components/Rich";
export const dynamic = "force-dynamic";
export const metadata = { title: "Tra cứu tác nhân" };

export default async function Page() {
  const entries = await prisma.entry.findMany({ where: { published: true }, orderBy: { order: "asc" }, select: { slug: true, title: true, reagents: true, chapter: { select: { order: true } } } });
  const rows = entries.flatMap((e) => (e.reagents as unknown as Reagent[]).map((r) => ({ ...r, entry: e })));
  rows.sort((a, b) => a.name.localeCompare(b.name, "vi"));
  return (
    <div className="container section">
      <h1>Tra cứu tác nhân</h1>
      <p className="muted">Tổng hợp {rows.length} tác nhân xuất hiện trong các mục: công thức, vai trò, đặc điểm và phản ứng liên quan.</p>
      <div className="table-wrap">
        <table className="tbl">
          <thead><tr><th>Tác nhân</th><th>Công thức / điều kiện</th><th>Vai trò</th><th>Đặc điểm</th><th>Mục</th></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td><b>{r.name}</b></td>
                <td className="formula"><Rich t={r.formula ?? ""} /></td>
                <td>{r.role}</td>
                <td><Rich t={r.notes} /></td>
                <td><Link href={`/muc/${r.entry.slug}`}><Rich t={r.entry.title} /></Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
