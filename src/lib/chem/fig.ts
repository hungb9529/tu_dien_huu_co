// Dựng hình (công thức khung, sơ đồ phản ứng) cho phần lí thuyết.
// Toạ độ phân tử lấy từ src/data/mols.json (sinh bằng scripts/gen-mols.py).
import MOLS from "@/data/mols.json";
import type { Atom, Bond, Scene, SceneText } from "./types";
import { CHAR_W, labelWidth } from "./geom";

type RawMol = { atoms: Atom[]; bonds: Bond[]; nums: { n: number; x: number; y: number }[] };
const DB = MOLS as unknown as Record<string, RawMol>;

export interface Piece {
  atoms: Atom[];
  bonds: Bond[];
  texts: SceneText[];
  /** hộp bao: x0, y0, x1, y1 */
  box: [number, number, number, number];
}

export interface MolOpt {
  /** hiện số chỉ vị trí (số map trong SMILES) */
  num?: boolean;
  flipX?: boolean;
  flipY?: boolean;
  /** xoay (độ, ngược chiều kim đồng hồ) */
  rot?: number;
  /** tô màu nguyên tử theo chỉ số SMILES */
  color?: Record<number, string>;
  /** đổi nhãn nguyên tử theo chỉ số */
  label?: Record<number, string>;
  /** điện tích/điện tích riêng phần theo chỉ số, ví dụ {1: "δ+"} */
  charge?: Record<number, string | { c: string; ca?: number; cd?: number }>;
}

const NUM_COLOR = "#be123c";
let uid = 0;

function boxOf(atoms: Atom[], texts: SceneText[]): [number, number, number, number] {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const a of atoms) {
    const w = a.label ? labelWidth(a.label) : 0;
    const al = a.al ?? "c";
    const left = al === "c" ? a.x - w / 2 : al === "l" ? a.x - CHAR_W / 2 : a.x + CHAR_W / 2 - w;
    x0 = Math.min(x0, left - 3); x1 = Math.max(x1, left + w + 3);
    y0 = Math.min(y0, a.y - 10); y1 = Math.max(y1, a.y + 10);
  }
  for (const t of texts) {
    x0 = Math.min(x0, t.x - 6); x1 = Math.max(x1, t.x + 6);
    y0 = Math.min(y0, t.y - 12); y1 = Math.max(y1, t.y + 3);
  }
  return [x0, y0, x1, y1];
}

/** Phân tử từ SMILES (đã có trong mols.json) */
export function mol(smiles: string, o: MolOpt = {}): Piece {
  const m = DB[smiles];
  if (!m) throw new Error(`Chưa có toạ độ cho "${smiles}". Chạy: python3 scripts/gen-mols.py`);
  const p = `m${uid++}_`;
  const r = ((o.rot ?? 0) * Math.PI) / 180;
  const tf = (x: number, y: number): [number, number] => {
    if (o.flipX) x = -x;
    if (o.flipY) y = -y;
    return [x * Math.cos(r) + y * Math.sin(r), -x * Math.sin(r) + y * Math.cos(r)];
  };
  const atoms = m.atoms.map((a) => {
    const [x, y] = tf(a.x, a.y);
    const i = +a.id;
    let label = o.label?.[i] ?? a.label;
    let al = a.al;
    // khi lật ngang, đảo thứ tự nhãn kiểu OH <-> HO
    if (o.flipX && label && al && !o.label?.[i]) {
      const mm = label.match(/^(H(?:_\d)?)([A-Z][a-z]?)$/) || label.match(/^([A-Z][a-z]?)(H(?:_\d)?)$/);
      if (mm) {
        label = al === "r" ? mm[2] + mm[1] : mm[2] + mm[1];
        al = al === "r" ? "l" : "r";
      }
    }
    const ch = o.charge?.[i];
    const chg = typeof ch === "string" ? { charge: ch } : ch ? { charge: ch.c, ca: ch.ca, cd: ch.cd } : {};
    return { ...a, id: p + a.id, x, y, label, al, color: o.color?.[i] ?? a.color, ...chg };
  });
  const bonds = m.bonds.map((b) => ({ ...b, id: p + b.a + "-" + b.b, a: p + b.a, b: p + b.b }));
  const texts: SceneText[] = o.num
    ? m.nums.map((n) => {
        const [x, y] = tf(n.x, n.y - 4);
        return { x, y: y + 4, t: String(n.n), size: 11, color: NUM_COLOR, bold: true };
      })
    : [];
  return { atoms, bonds, texts, box: boxOf(atoms, texts) };
}

/** Công thức viết dạng chữ (ví dụ "CH_3MgBr") */
export function txt(t: string, size = 15): Piece {
  const w = t.replace(/[_^{}]/g, "").length * size * 0.56;
  return { atoms: [], bonds: [], texts: [{ x: 0, y: 5, t, size }], box: [-w / 2, -12, w / 2, 8] };
}

function move(pc: Piece, dx: number, dy: number): Piece {
  return {
    atoms: pc.atoms.map((a) => ({ ...a, x: a.x + dx, y: a.y + dy })),
    bonds: pc.bonds,
    texts: pc.texts.map((t) => ({ ...t, x: t.x + dx, y: t.y + dy })),
    box: [pc.box[0] + dx, pc.box[1] + dy, pc.box[2] + dx, pc.box[3] + dy],
  };
}

type Item = Piece | string;
const asPiece = (i: Item) => (typeof i === "string" ? txt(i) : i);

export interface Step { above?: string; below?: string; eq?: boolean; res?: boolean; retro?: boolean }

/**
 * Sơ đồ phản ứng: [chất đầu], {tác nhân trên/dưới mũi tên}, [sản phẩm], {...}, [...]
 * Ví dụ: rxn([mol("CCO")], { above: "PCC", below: "CH_2Cl_2" }, [mol("CC=O")])
 */
export function rxn(...parts: (Item[] | Step)[]): Scene {
  const s: Scene = { w: 0, h: 0, atoms: [], bonds: [], texts: [], rxn: [] };
  let x = 0;
  const GAP = 16;
  for (const part of parts) {
    if (Array.isArray(part)) {
      part.forEach((it, k) => {
        if (k > 0) {
          s.texts!.push({ x: x + 10, y: 6, t: "+", size: 18 });
          x += 20 + GAP / 2;
        }
        const pc = asPiece(it);
        const cy = (pc.box[1] + pc.box[3]) / 2;
        const placed = move(pc, x - pc.box[0], -cy);
        s.atoms.push(...placed.atoms);
        s.bonds.push(...placed.bonds);
        s.texts!.push(...placed.texts);
        x = placed.box[2] + GAP;
      });
    } else {
      const longest = Math.max(0, ...[part.above ?? "", part.below ?? ""].flatMap((t) => t.split("\n")).map((t) => t.replace(/[_^{}]/g, "").length));
      const len = part.res || part.retro ? 50 : Math.max(70, longest * 7.4 + 24);
      s.rxn!.push({ x1: x, y1: 0, x2: x + len, y2: 0, above: part.above, below: part.below, kind: part.retro ? "retro" : part.res ? "res" : part.eq ? "eq" : "fwd" });
      x += len + GAP;
    }
  }
  s.w = x;
  s.h = 160;
  return s;
}

/** Một phân tử thành Scene riêng */
export function one(pc: Piece): Scene {
  return { w: pc.box[2] - pc.box[0], h: pc.box[3] - pc.box[1], atoms: pc.atoms, bonds: pc.bonds, texts: pc.texts, rxn: [] };
}

export interface FigItem { s: Scene; cap?: string }

/** Khối hình nhúng vào Markdown: một hàng các hình, mỗi hình có chú thích */
export function fig(...items: (FigItem | Scene | Piece)[]): string {
  const norm = items.map((i) => ("s" in i ? i : "box" in i ? { s: one(i) } : { s: i }));
  return "\n```chem\n" + JSON.stringify(norm) + "\n```\n";
}

/** Phân tử kèm tên bên dưới, dùng trong fig() */
export const named = (pc: Piece, cap: string): FigItem => ({ s: one(pc), cap });
