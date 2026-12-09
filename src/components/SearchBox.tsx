"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBox({ initial = "", big = false }: { initial?: string; big?: boolean }) {
  const [q, setQ] = useState(initial);
  const r = useRouter();
  return (
    <form className={"search" + (big ? " search-big" : "")} onSubmit={(e) => { e.preventDefault(); if (q.trim()) r.push(`/tim-kiem?q=${encodeURIComponent(q.trim())}`); }}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm phản ứng, tác nhân, cơ chế… (vd: Wittig, NaBH4, acetal)" aria-label="Tìm kiếm" />
      <button type="submit">Tìm</button>
    </form>
  );
}
