"use client";
import { useState } from "react";
import ChemScene from "@/components/chem/ChemScene";
import MechanismPlayer from "@/components/chem/MechanismPlayer";
import { Rich } from "@/components/Rich";
import type { Rxn } from "@/data/ch16/branches";

/** Ký hiệu cơ chế: hình tròn có mũi tên cong, đặt trên mũi tên phản ứng */
function Badge({ x, y, on, onClick }: { x: number; y: number; on: boolean; onClick: () => void }) {
  return (
    <g className={"mech-badge" + (on ? " on" : "")} transform={`translate(${x},${y})`} onClick={onClick} role="button" tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick()}>
      <title>{on ? "Ẩn cơ chế" : "Xem cơ chế"}</title>
      <circle r="11" />
      <path d="M-5,3.5 A6,6 0 1 1 4.5,3.8" fill="none" strokeWidth="1.7" />
      <path d="M4.5,3.8 L6.8,-0.6 M4.5,3.8 L0.2,2.2" fill="none" strokeWidth="1.7" strokeLinecap="round" />
    </g>
  );
}

/** Danh sách phương trình tổng quát; cơ chế ẩn, bấm ký hiệu trên mũi tên để mở */
export default function RxnList({ items, color }: { items: Rxn[]; color: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const hasMech = items.some((r) => r.mech);
  return (
    <div className="rxn-list" style={{ "--tc": color } as React.CSSProperties}>
      {hasMech && (
        <p className="rxn-legend">
          Bấm
          <svg viewBox="-13 -13 26 26" width="24" height="24" className="mech-badge static"><circle r="11" /><path d="M-5,3.5 A6,6 0 1 1 4.5,3.8" fill="none" strokeWidth="1.7" /><path d="M4.5,3.8 L6.8,-0.6 M4.5,3.8 L0.2,2.2" fill="none" strokeWidth="1.7" strokeLinecap="round" /></svg>
          dưới mũi tên để xem cơ chế.
        </p>
      )}
      {items.map((r, i) => {
        const a = r.eq.rxn?.[r.mechAt ?? 0];
        const on = open === i;
        // ký hiệu cơ chế đặt ngay dưới chữ tác nhân phía dưới mũi tên
        const bx = a ? (a.x1 + a.x2) / 2 : 0;
        const by = a ? a.y1 + (a.below ? 38 : 22) : 0;
        const sc = r.mech && a ? { ...r.eq, texts: [...(r.eq.texts ?? []), { x: bx, y: by + 14, t: " " }] } : r.eq;
        return (
          <section key={i} className={"rxn-card" + (on ? " open" : "")}>
            <h3 className="rxn-name"><span className="rxn-no">{i + 1}</span><Rich t={r.name} /></h3>
            <div className="rxn-eq">
              <ChemScene scene={sc} scale={1.15}>
                {r.mech && a && <Badge x={bx} y={by} on={on} onClick={() => setOpen(on ? null : i)} />}
              </ChemScene>
            </div>
            {r.note && <p className="rxn-note"><Rich t={r.note} /></p>}
            {on && r.mech && (
              <div className="rxn-mech fade-in">
                <MechanismPlayer mech={r.mech} />
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
