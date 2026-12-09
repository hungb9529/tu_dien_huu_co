import { prisma } from "@/lib/db";
import { setRole } from "../actions";
export const dynamic = "force-dynamic";

export default async function Page() {
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" }, include: { _count: { select: { attempts: true } }, accounts: { select: { provider: true } } } });
  return (
    <div>
      <h1>Người dùng ({users.length})</h1>
      <table className="tbl">
        <thead><tr><th>Tên</th><th>Email</th><th>Đăng nhập qua</th><th>Lượt làm bài</th><th>Vai trò</th></tr></thead>
        <tbody>{users.map((u) => (
          <tr key={u.id}>
            <td>{u.name}</td><td>{u.email}</td><td>{u.accounts.map((a) => a.provider).join(", ") || "—"}</td><td>{u._count.attempts}</td>
            <td>
              <form action={setRole} className="inline-form">
                <input type="hidden" name="id" value={u.id} />
                <select name="role" defaultValue={u.role}><option value="USER">Người học</option><option value="ADMIN">Quản trị</option></select>
                <button className="btn btn-sm btn-ghost">Lưu</button>
              </form>
            </td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
