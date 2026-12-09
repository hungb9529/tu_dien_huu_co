"use client";
import Link from "next/link";
import { signOut } from "next-auth/react";

export default function UserMenu({ user }: { user: { name?: string | null; email?: string | null; image?: string | null; role: string } | null }) {
  if (!user) return <Link href="/dang-nhap" className="btn btn-primary btn-sm">Đăng nhập</Link>;
  return (
    <div className="user-menu">
      <Link href="/tai-khoan" className="user-chip" title={user.email ?? ""}>
        {user.image ? <img src={user.image} alt="" /> : <span className="avatar">{(user.name ?? user.email ?? "?")[0].toUpperCase()}</span>}
        <span className="user-name">{user.name ?? user.email}</span>
      </Link>
      <button className="btn btn-ghost btn-sm" onClick={() => signOut({ callbackUrl: "/" })}>Đăng xuất</button>
    </div>
  );
}
