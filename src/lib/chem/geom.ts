import type { Atom, ArrowEnd, Bond, Scene } from "./types";

export const FONT = 16;
export const CHAR_W = FONT * 0.64;

export function atomMap(scene: Scene) {
  const m = new Map<string, Atom>();
  for (const a of scene.atoms) m.set(a.id, a);
  return m;
}

export function bondMap(scene: Scene) {
  const m = new Map<string, Bond>();
  scene.bonds.forEach((b, i) => m.set(b.id ?? `${b.a}-${b.b}`, b));
  scene.bonds.forEach((b) => {
    if (!m.has(`${b.b}-${b.a}`)) m.set(`${b.b}-${b.a}`, b);
  });
  return m;
}

export function hasLabel(a: Atom) {
  return !!a.label && a.label.length > 0;
}

/** Vector đơn vị theo góc (độ), y hướng lên */
export function dirOf(angDeg: number): [number, number] {
  const r = (angDeg * Math.PI) / 180;
  return [Math.cos(r), -Math.sin(r)];
}

function endPoint(
  end: ArrowEnd,
  atoms: Map<string, Atom>,
  bonds: Map<string, Bond>,
): { p: [number, number]; atom?: Atom } {
  if ("lp" in end) {
    const a = atoms.get(end.lp);
    if (!a) throw new Error(`Không thấy nguyên tử ${end.lp}`);
    const [dx, dy] = dirOf(end.ang);
    return { p: [a.x + dx * 13, a.y + dy * 13] };
  }
  if ("bond" in end) {
    const b = bonds.get(end.bond);
    if (!b) throw new Error(`Không thấy liên kết ${end.bond}`);
    const A = atoms.get(b.a)!;
    const B = atoms.get(b.b)!;
    return { p: [(A.x + B.x) / 2, (A.y + B.y) / 2] };
  }
  if ("atom" in end) {
    const a = atoms.get(end.atom);
    if (!a) throw new Error(`Không thấy nguyên tử ${end.atom}`);
    return { p: [a.x, a.y], atom: a };
  }
  if ("mid" in end) {
    const A = atoms.get(end.mid[0]);
    const B = atoms.get(end.mid[1]);
    if (!A || !B) throw new Error(`Không thấy nguyên tử ${end.mid.join(",")}`);
    return { p: [(A.x + B.x) / 2, (A.y + B.y) / 2] };
  }
  return { p: end.pt };
}

export interface ArrowGeom {
  d: string;
  head: string;
  label: [number, number];
  start: [number, number];
  end: [number, number];
}

export function arrowGeom(
  scene: Scene,
  from: ArrowEnd,
  to: ArrowEnd,
  bend = 30,
  half = false,
): ArrowGeom {
  const atoms = atomMap(scene);
  const bonds = bondMap(scene);
  const s = endPoint(from, atoms, bonds);
  const e = endPoint(to, atoms, bonds);
  let [x1, y1] = s.p;
  let [x2, y2] = e.p;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = (x1 + x2) / 2 + nx * bend;
  const cy = (y1 + y2) / 2 + ny * bend;
  // Khi kết thúc tại nguyên tử: lùi lại một khoảng theo tiếp tuyến
  if (e.atom) {
    const tx = x2 - cx;
    const ty = y2 - cy;
    const tl = Math.hypot(tx, ty) || 1;
    const back = hasLabel(e.atom) ? 12 : 6;
    x2 -= (tx / tl) * back;
    y2 -= (ty / tl) * back;
  }
  if (s.atom) {
    const tx = cx - x1;
    const ty = cy - y1;
    const tl = Math.hypot(tx, ty) || 1;
    const off = hasLabel(s.atom) ? 11 : 4;
    x1 += (tx / tl) * off;
    y1 += (ty / tl) * off;
  }
  // Tiếp tuyến tại điểm cuối của Bézier bậc 2
  let tx = x2 - cx;
  let ty = y2 - cy;
  const tl = Math.hypot(tx, ty) || 1;
  tx /= tl;
  ty /= tl;
  const L = 8;
  const W = 3.2;
  const bx = x2 - tx * L;
  const by = y2 - ty * L;
  const px = -ty;
  const py = tx;
  const head = half
    ? `M${x2},${y2} L${bx + px * W * 1.2},${by + py * W * 1.2} L${bx + tx * 2},${by + ty * 2} Z`
    : `M${x2},${y2} L${bx + px * W},${by + py * W} L${bx + tx * 2.2},${by + ty * 2.2} L${bx - px * W},${by - py * W} Z`;
  // đường cong dừng ngay chân đầu mũi tên để nét không lòi ra
  const ex = x2 - tx * 5;
  const ey = y2 - ty * 5;
  const d = `M${x1.toFixed(1)},${y1.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`;
  // điểm đặt số thứ tự: đỉnh cong
  const lx = 0.25 * x1 + 0.5 * cx + 0.25 * x2 + nx * 11 * Math.sign(bend || 1);
  const ly = 0.25 * y1 + 0.5 * cy + 0.25 * y2 + ny * 11 * Math.sign(bend || 1);
  return { d, head, label: [lx, ly], start: [x1, y1], end: [x2, y2] };
}

/** Tách nhãn nguyên tử thành đoạn thường / chỉ số dưới (chữ số) */
export function labelSegments(label: string): { t: string; sub: boolean }[] {
  const out: { t: string; sub: boolean }[] = [];
  for (const ch of label) {
    const sub = /[0-9]/.test(ch);
    const last = out[out.length - 1];
    if (last && last.sub === sub) last.t += ch;
    else out.push({ t: ch, sub });
  }
  return out;
}

export function labelWidth(label: string) {
  let w = 0;
  for (const seg of labelSegments(label))
    for (const ch of seg.t) w += /[′″‴]/.test(ch) ? CHAR_W * 0.4 : /[il()\-]/.test(ch) ? CHAR_W * 0.5 : seg.sub ? CHAR_W * 0.72 : CHAR_W;
  return w;
}

/** Cú pháp văn bản: _x, _{..}, ^x, ^{..} */
export function textSegments(t: string): { t: string; k: "n" | "sub" | "sup" }[] {
  const out: { t: string; k: "n" | "sub" | "sup" }[] = [];
  let i = 0;
  let buf = "";
  const flush = () => {
    if (buf) out.push({ t: buf, k: "n" });
    buf = "";
  };
  while (i < t.length) {
    const c = t[i];
    if ((c === "_" || c === "^") && i + 1 < t.length) {
      flush();
      const k = c === "_" ? "sub" : "sup";
      if (t[i + 1] === "{") {
        const j = t.indexOf("}", i + 2);
        out.push({ t: t.slice(i + 2, j < 0 ? t.length : j), k });
        i = j < 0 ? t.length : j + 1;
      } else {
        out.push({ t: t[i + 1], k });
        i += 2;
      }
      continue;
    }
    buf += c;
    i++;
  }
  flush();
  return out;
}

/** Khung nhìn vừa khít nội dung (gồm cả mũi tên) */
export function fitBox(scene: Scene, arrows: { from: ArrowEnd; to: ArrowEnd; bend?: number; half?: boolean }[] = [], pad = 22): [number, number, number, number] {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const add = (x: number, y: number) => {
    x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
  };
  for (const a of scene.atoms) {
    const w = a.label ? labelWidth(a.label) : 0;
    const al = a.al ?? (a.label && a.label.length > 1 ? "l" : "c");
    const left = al === "c" ? a.x - w / 2 : al === "l" ? a.x - CHAR_W / 2 : a.x + CHAR_W / 2 - w;
    add(left - 6, a.y - 14);
    add(left + w + 6, a.y + 14);
  }
  for (const t of scene.texts ?? []) {
    const w = t.t.replace(/[_^{}]/g, "").length * (t.size ?? 15) * 0.55;
    const left = t.anchor === "end" ? t.x - w : t.anchor === "start" ? t.x : t.x - w / 2;
    add(left, t.y - (t.size ?? 15));
    add(left + w, t.y + 5);
  }
  for (const r of scene.rxn ?? []) {
    const n1 = r.above ? r.above.split("\n").length : 0;
    const n2 = r.below ? r.below.split("\n").length : 0;
    const lw = Math.max(...[r.above ?? "", r.below ?? ""].flatMap((s) => s.split("\n")).map((s) => s.replace(/[_^{}]/g, "").length * 6.6));
    const mx = (r.x1 + r.x2) / 2;
    add(Math.min(r.x1, mx - lw / 2), r.y1 - 12 - n1 * 15);
    add(Math.max(r.x2, mx + lw / 2), r.y2 + 8 + n2 * 15);
  }
  for (const a of arrows) {
    try {
      const g = arrowGeom(scene, a.from, a.to, a.bend ?? 30, a.half);
      add(g.label[0] - 8, g.label[1] - 8);
      add(g.label[0] + 8, g.label[1] + 8);
      add(...g.start);
      add(...g.end);
    } catch {}
  }
  if (!isFinite(x0)) return [0, 0, scene.w, scene.h];
  return [x0 - pad, y0 - pad, x1 - x0 + 2 * pad, y1 - y0 + 2 * pad];
}
