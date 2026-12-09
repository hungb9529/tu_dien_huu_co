import Link from "next/link";
import { auth } from "@/lib/auth";
export const dynamic = "force-dynamic";
export const metadata = { title: "Quản trị" };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const s = await auth();
  if (!s?.user) return <div className="container section narrow"><h1>Quản trị</h1><p>Vui lòng <Link href="/dang-nhap?callbackUrl=/quan-tri">đăng nhập</Link> bằng tài khoản quản trị.</p></div>;
  if (s.user.role !== "ADMIN") return <div className="container section narrow"><h1>Quản trị</h1><p>Tài khoản {s.user.email} chưa có quyền quản trị. Thêm email này vào biến môi trường ADMIN_EMAILS hoặc nhờ quản trị viên cấp quyền.</p></div>;
  return (
    <div className="container admin">
      <nav className="admin-nav">
        <Link href="/quan-tri">Chương & nội dung</Link>
        <Link href="/quan-tri/chuong/moi">+ Chương mới</Link>
        <Link href="/quan-tri/nguoi-dung">Người dùng</Link>
      </nav>
      {children}
    </div>
  );
}
