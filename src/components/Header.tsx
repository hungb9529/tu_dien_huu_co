import Link from "next/link";
import { auth } from "@/lib/auth";
import UserMenu from "./UserMenu";

export default async function Header() {
  const s = await auth();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <svg className="brand-logo" viewBox="0 0 40 40" aria-hidden>
            <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#06b6d4" /><stop offset=".5" stopColor="#6366f1" /><stop offset="1" stopColor="#ec4899" /></linearGradient></defs>
            <polygon points="20,3 34.7,11.5 34.7,28.5 20,37 5.3,28.5 5.3,11.5" fill="url(#lg)" />
            <circle cx="20" cy="20" r="8" fill="none" stroke="#fff" strokeWidth="2.6" />
          </svg>
          <span className="brand-name">Hóa học hữu cơ</span>
        </Link>
        <nav className="main-nav">
          <Link href="/huu-co-1">Hữu cơ 1</Link>
          <Link href="/huu-co-2">Hữu cơ 2</Link>
          {s?.user.role === "ADMIN" && <Link href="/quan-tri" className="nav-admin">Quản trị</Link>}
        </nav>
        <UserMenu user={s?.user ?? null} />
      </div>
    </header>
  );
}
