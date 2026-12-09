"use client";
import { useEffect, useState } from "react";

export type Tab = { id: string; label: React.ReactNode; color?: string; content: React.ReactNode };

/** Mỗi lần chỉ hiện một phần; bấm tab mới chuyển. Tab đang mở được ghi vào #hash để tải lại vẫn giữ. */
export default function Tabs({ tabs, big = false, sub = false }: { tabs: Tab[]; big?: boolean; sub?: boolean }) {
  const [cur, setCur] = useState(tabs[0]?.id);
  useEffect(() => {
    if (sub) return;
    const h = decodeURIComponent(location.hash.slice(1));
    if (h && tabs.some((t) => t.id === h)) setCur(h);
  }, [tabs, sub]);
  const pick = (id: string) => {
    setCur(id);
    if (!sub) history.replaceState(null, "", "#" + id);
  };
  const i = Math.max(0, tabs.findIndex((t) => t.id === cur));
  const t = tabs[i];
  return (
    <div className={"tabs" + (sub ? " sub" : "")}>
      <div className={"tab-bar" + (big ? " big" : "")} role="tablist">
        {tabs.map((x) => (
          <button key={x.id} role="tab" aria-selected={x.id === t.id} className={"tab" + (x.id === t.id ? " on" : "")}
            style={x.color ? ({ "--tc": x.color } as React.CSSProperties) : undefined} onClick={() => pick(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <div key={t.id} className="tab-panel fade-in" role="tabpanel">{t.content}</div>
      {tabs.length > 1 && !sub && (
        <div className="tab-nav">
          {i > 0 ? <button className="btn btn-ghost" onClick={() => pick(tabs[i - 1].id)}>← {tabs[i - 1].label}</button> : <span />}
          {i < tabs.length - 1 ? <button className="btn btn-primary" onClick={() => pick(tabs[i + 1].id)}>{tabs[i + 1].label} →</button> : <span />}
        </div>
      )}
    </div>
  );
}
