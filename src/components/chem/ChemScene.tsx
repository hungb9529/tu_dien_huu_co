"use client";
import React from "react";
import type { Atom, Bond, RxnArrow, Scene, SceneText } from "@/lib/chem/types";
import { atomMap, CHAR_W, dirOf, fitBox, FONT, hasLabel, labelSegments, labelWidth, textSegments } from "@/lib/chem/geom";

const INK = "#1b2333";

export function atomColor(label?: string) {
  if (!label) return INK;
  const main = label.replace(/[^A-Za-z]/g, "");
  if (/^O|^HO$|^H2O|^H3O/.test(main) || main === "OH" || main === "HO") return "#c0262d";
  if (/^N|^HN|^H2N|^H3N/.test(main)) return "#1d4fa3";
  if (/^S/.test(main) || main === "HS") return "#a07800";
  if (/^P|^Ph3P/.test(main) && main !== "Ph") return "#b35400";
  if (/^(Cl|Br|I|F)$/.test(main)) return "#2e7d32";
  if (/^(Mg|Li|Na|K|B|Al)/.test(main)) return "#6a3fa0";
  return INK;
}

/** Hộp bao nhãn (để rút ngắn liên kết) */
function labelBox(a: Atom) {
  const w = labelWidth(a.label!);
  const al = a.al ?? (a.label!.length === 1 ? "c" : "l");
  let x0: number;
  if (al === "c") x0 = a.x - w / 2;
  else if (al === "l") x0 = a.x - CHAR_W / 2;
  else x0 = a.x + CHAR_W / 2 - w;
  return { x0, x1: x0 + w, y0: a.y - FONT * 0.48, y1: a.y + FONT * 0.48, al };
}

function shrink(a: Atom, toward: [number, number]): number {
  if (!hasLabel(a)) return 0;
  const b = labelBox(a);
  const dx = toward[0] - a.x;
  const dy = toward[1] - a.y;
  // khoảng cách từ tâm nguyên tử ra cạnh hộp theo hướng (dx,dy)
  let t = Infinity;
  if (dx > 0) t = Math.min(t, (b.x1 - a.x) / dx);
  if (dx < 0) t = Math.min(t, (b.x0 - a.x) / dx);
  if (dy > 0) t = Math.min(t, (b.y1 - a.y) / dy);
  if (dy < 0) t = Math.min(t, (b.y0 - a.y) / dy);
  const len = Math.hypot(dx, dy);
  return Math.min(t * len + 2.5, len * 0.45);
}

function BondView({ b, atoms }: { b: Bond; atoms: Map<string, Atom> }) {
  const A = atoms.get(b.a);
  const B = atoms.get(b.b);
  if (!A || !B) return null;
  const dx = B.x - A.x;
  const dy = B.y - A.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const sa = shrink(A, [B.x, B.y]);
  const sb = shrink(B, [A.x, A.y]);
  const x1 = A.x + ux * sa;
  const y1 = A.y + uy * sa;
  const x2 = B.x - ux * sb;
  const y2 = B.y - uy * sb;
  const px = -uy;
  const py = ux;
  const color = b.color ?? INK;
  const o = b.o ?? 1;
  const line = (off: number, key: string, dash?: string) => (
    <line key={key} x1={x1 + px * off} y1={y1 + py * off} x2={x2 + px * off} y2={y2 + py * off}
      stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeDasharray={dash} />
  );
  if (b.s === "wedge") {
    return <polygon points={`${x1},${y1} ${x2 + px * 3.5},${y2 + py * 3.5} ${x2 - px * 3.5},${y2 - py * 3.5}`} fill={color} />;
  }
  if (b.s === "hash") {
    const n = 6;
    return (
      <g stroke={color} strokeWidth={1.3}>
        {Array.from({ length: n }, (_, i) => {
          const t = (i + 1) / n;
          const cx = x1 + (x2 - x1) * t;
          const cy = y1 + (y2 - y1) * t;
          const w = 3.6 * t;
          return <line key={i} x1={cx + px * w} y1={cy + py * w} x2={cx - px * w} y2={cy - py * w} />;
        })}
      </g>
    );
  }
  if (o === 0.5) return line(0, "p", "3 3");
  if (o === 1.5) return <g>{line(-1.8, "a")}{line(1.8, "b", "3 3")}</g>;
  if (o === 2) return <g>{line(-2.6, "a")}{line(2.6, "b")}</g>;
  if (o === 3) return <g>{line(-3.6, "a")}{line(0, "b")}{line(3.6, "c")}</g>;
  return line(0, "s");
}

function AtomLabel({ a }: { a: Atom }) {
  if (!hasLabel(a)) return null;
  const box = labelBox(a);
  const segs = labelSegments(a.label!);
  const color = a.color ?? atomColor(a.label);
  return (
    <g>
      <rect x={box.x0 - 1} y={box.y0} width={box.x1 - box.x0 + 2} height={box.y1 - box.y0} fill="var(--scene-bg, #fff)" opacity={0} />
      <text x={box.x0} y={a.y + FONT * 0.35} fontSize={FONT} fill={color} fontFamily="var(--font-chem)" textAnchor="start">
        {segs.map((s, i) => (
          <tspan key={i} fontSize={s.sub ? FONT * 0.72 : FONT} dy={s.sub ? 4 : i > 0 && segs[i - 1].sub ? -4 : 0}>
            {s.t}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function Charge({ a }: { a: Atom }) {
  if (!a.charge) return null;
  const ang = a.ca ?? 45;
  const [dx, dy] = dirOf(ang);
  const dist = a.cd ?? (hasLabel(a) ? 13 : 9);
  const cx = a.x + dx * dist;
  const cy = a.y + dy * dist;
  if (a.charge === "+" || a.charge === "-") {
    return (
      <g stroke={a.charge === "+" ? "#1d4fa3" : "#c0262d"} strokeWidth={1.1} fill="#fff">
        <circle cx={cx} cy={cy} r={5.2} />
        <line x1={cx - 3} y1={cy} x2={cx + 3} y2={cy} />
        {a.charge === "+" && <line x1={cx} y1={cy - 3} x2={cx} y2={cy + 3} />}
      </g>
    );
  }
  return (
    <text x={cx} y={cy + 4.5} fontSize={13} textAnchor="middle" fill={a.charge.includes("+") ? "#1d4fa3" : "#c0262d"} fontStyle="italic">
      {a.charge.replace("-", "−")}
    </text>
  );
}

function LonePairs({ a }: { a: Atom }) {
  if (!a.lp?.length) return null;
  const dist = hasLabel(a) ? 11.5 : 8;
  return (
    <g fill={a.color ?? atomColor(a.label)}>
      {a.lp.map((ang, i) => {
        const [dx, dy] = dirOf(ang);
        const cx = a.x + dx * dist;
        const cy = a.y + dy * dist;
        const px = -dy * 3;
        const py = dx * 3;
        return (
          <g key={i}>
            <circle cx={cx + px} cy={cy + py} r={1.55} />
            <circle cx={cx - px} cy={cy - py} r={1.55} />
          </g>
        );
      })}
    </g>
  );
}

export function RichText({ t }: { t: string }) {
  const segs = textSegments(t);
  let shift = 0;
  return (
    <>
      {segs.map((s, i) => {
        const target = s.k === "sub" ? 4 : s.k === "sup" ? -6 : 0;
        const dy = target - shift;
        shift = target;
        return (
          <tspan key={i} dy={dy} fontSize={s.k === "n" ? undefined : "72%"}>
            {s.t}
          </tspan>
        );
      })}
    </>
  );
}

function TextView({ t }: { t: SceneText }) {
  return (
    <text x={t.x} y={t.y} fontSize={t.size ?? 15} fill={t.color ?? INK} textAnchor={t.anchor ?? "middle"}
      fontStyle={t.italic ? "italic" : undefined} fontWeight={t.bold ? 600 : undefined} fontFamily="var(--font-chem)">
      <RichText t={t.t} />
    </text>
  );
}

function RxnView({ r }: { r: RxnArrow }) {
  const dx = r.x2 - r.x1;
  const dy = r.y2 - r.y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const c = "#334155";
  const mx = (r.x1 + r.x2) / 2;
  const my = (r.y1 + r.y2) / 2;
  const lbl = (txt: string | undefined, off: number) =>
    txt
      ? txt.split("\n").map((ln, i, arr) => (
          <text key={off + i} x={mx} y={off < 0 ? my - 8 - (arr.length - 1 - i) * 15 : my + 18 + i * 15} fontSize={13.5}
            textAnchor="middle" fill="#0f6b6b" fontFamily="var(--font-chem)">
            <RichText t={ln} />
          </text>
        ))
      : null;
  if (r.kind === "eq") {
    const o = 3;
    return (
      <g stroke={c} strokeWidth={1.3} fill="none">
        <line x1={r.x1 + px * -o} y1={r.y1 + py * -o} x2={r.x2 + px * -o} y2={r.y2 + py * -o} />
        <polyline points={`${r.x2 - ux * 8 + px * -8},${r.y2 - uy * 8 + py * -8} ${r.x2 + px * -o},${r.y2 + py * -o}`} />
        <line x1={r.x1 + px * o} y1={r.y1 + py * o} x2={r.x2 + px * o} y2={r.y2 + py * o} />
        <polyline points={`${r.x1 + ux * 8 + px * 8},${r.y1 + uy * 8 + py * 8} ${r.x1 + px * o},${r.y1 + py * o}`} />
        <g stroke="none">{lbl(r.above, -1)}{lbl(r.below, 100)}</g>
      </g>
    );
  }
  const head = (x: number, y: number, sx: number, sy: number) =>
    `M${x},${y} L${x - sx * 9 + px * 3.6},${y - sy * 9 + py * 3.6} L${x - sx * 7},${y - sy * 7} L${x - sx * 9 - px * 3.6},${y - sy * 9 - py * 3.6} Z`;
  if (r.kind === "retro") {
    const o = 3.2;
    return (
      <g stroke={c} strokeWidth={1.3} fill="none" strokeLinecap="round">
        <line x1={r.x1} y1={r.y1 - o} x2={r.x2 - 4} y2={r.y2 - o} />
        <line x1={r.x1} y1={r.y1 + o} x2={r.x2 - 4} y2={r.y2 + o} />
        <polyline points={`${r.x2 - 10},${r.y2 - 9} ${r.x2},${r.y2} ${r.x2 - 10},${r.y2 + 9}`} />
      </g>
    );
  }
  if (r.kind === "res") {
    return (
      <g>
        <line x1={r.x1 + ux * 6} y1={r.y1 + uy * 6} x2={r.x2 - ux * 6} y2={r.y2 - uy * 6} stroke={c} strokeWidth={1.3} />
        <path d={head(r.x2, r.y2, ux, uy)} fill={c} />
        <path d={head(r.x1, r.y1, -ux, -uy)} fill={c} />
      </g>
    );
  }
  return (
    <g>
      <line x1={r.x1} y1={r.y1} x2={r.x2 - ux * 6} y2={r.y2 - uy * 6} stroke={c} strokeWidth={1.3} />
      <path d={`M${r.x2},${r.y2} L${r.x2 - ux * 9 + px * 3.6},${r.y2 - uy * 9 + py * 3.6} L${r.x2 - ux * 7},${r.y2 - uy * 7} L${r.x2 - ux * 9 - px * 3.6},${r.y2 - uy * 9 - py * 3.6} Z`} fill={c} />
      {lbl(r.above, -1)}
      {lbl(r.below, 100)}
    </g>
  );
}

export function SceneLayers({ scene, highlight }: { scene: Scene; highlight?: string[] }) {
  const atoms = atomMap(scene);
  return (
    <g>
      {highlight?.map((id) => {
        const a = atoms.get(id);
        return a ? <circle key={id} cx={a.x} cy={a.y} r={13} className="atom-halo" /> : null;
      })}
      {scene.bonds.map((b, i) => <BondView key={i} b={b} atoms={atoms} />)}
      {scene.atoms.map((a) => <AtomLabel key={a.id} a={a} />)}
      {scene.atoms.map((a) => <LonePairs key={"lp" + a.id} a={a} />)}
      {scene.atoms.map((a) => <Charge key={"c" + a.id} a={a} />)}
      {scene.texts?.map((t, i) => <TextView key={i} t={t} />)}
      {scene.rxn?.map((r, i) => <RxnView key={i} r={r} />)}
    </g>
  );
}

export default function ChemScene({ scene, className, children, highlight, scale }: {
  scene: Scene; className?: string; children?: React.ReactNode; highlight?: string[];
  /** cố định tỉ lệ (px trên đơn vị toạ độ) để các hình cùng cỡ */
  scale?: number;
}) {
  const vb = fitBox(scene);
  const style = scale ? { width: vb[2] * scale, maxWidth: "100%", height: "auto" } : { width: "100%", height: "auto", maxWidth: vb[2] * 1.5 };
  return (
    <svg viewBox={vb.join(" ")} className={className} role="img" style={style}>
      <SceneLayers scene={scene} highlight={highlight} />
      {children}
    </svg>
  );
}
