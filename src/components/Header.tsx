import Link from "next/link";
import { auth } from "@/lib/auth";
import UserMenu from "./UserMenu";

export default async function Header() {
  const s = await auth();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">C=O</span>
          <span>
            <span className="brand-name">Từ điển Hoá Hữu cơ</span>
            <span className="brand-sub">Phản ứng · Cơ chế · Tác nhân</span>
          </span>
        </Link>
        <nav className="main-nav">
          <Link href="/huu-co-1">Hữu cơ 1</Link>
          <Link href="/huu-co-2">Hữu cơ 2</Link>
          <Link href="/tac-nhan">Tác nhân</Link>
          <Link href="/luyen-tap">Luyện tập</Link>
          {s?.user.role === "ADMIN" && <Link href="/quan-tri" className="nav-admin">Quản trị</Link>}
        </nav>
        <UserMenu user={s?.user ?? null} />
      </div>
    </header>
  );
}
