import type { Atom, Bond, RxnArrow, Scene, SceneText } from "./types";

export interface Frag {
  atoms: Atom[];
  bonds: Bond[];
  texts?: SceneText[];
  rxn?: RxnArrow[];
}

export const at = (id: string, x: number, y: number, label?: string, o: Partial<Atom> = {}): Atom => ({ id, x, y, label, ...o });
export const bd = (a: string, b: string, o = 1, x: Partial<Bond> = {}): Bond => ({ id: `${a}-${b}`, a, b, o, ...x });
export const tx = (x: number, y: number, t: string, o: Partial<SceneText> = {}): SceneText => ({ x, y, t, ...o });
export const rx = (x1: number, y: number, x2: number, above?: string, below?: string, kind: "fwd" | "eq" = "fwd"): RxnArrow => ({
  x1, y1: y, x2, y2: y, above, below, kind,
});

export function scene(w: number, h: number, ...frags: (Frag | Atom | Bond | SceneText | RxnArrow)[]): Scene {
  const s: Scene = { w, h, atoms: [], bonds: [], texts: [], rxn: [] };
  for (const f of frags) {
    if ("atoms" in f) {
      s.atoms.push(...f.atoms);
      s.bonds.push(...f.bonds);
      if (f.texts) s.texts!.push(...f.texts);
      if (f.rxn) s.rxn!.push(...f.rxn);
    } else if ("t" in f) s.texts!.push(f);
    else if ("x1" in f) s.rxn!.push(f);
    else if ("a" in f) s.bonds.push(f);
    else s.atoms.push(f as Atom);
  }
  return s;
}

export type Sub = string | { label: string; o?: Partial<Atom> };
const lab = (s: Sub) => (typeof s === "string" ? { label: s, o: {} } : { label: s.label, o: s.o ?? {} });

/** Nhóm carbonyl: C ở (x,y), O ở trên, R1 dưới-trái, R2 dưới-phải. id: pC, pO, pR1, pR2 */
export function carbonyl(p: string, x: number, y: number, r1: Sub = "R", r2: Sub = "R′", oOpt: Partial<Atom> = {}): Frag {
  const a = lab(r1);
  const b = lab(r2);
  return {
    atoms: [
      at(p + "C", x, y, "C"),
      at(p + "O", x, y - 44, "O", { lp: [40, 140], ...oOpt }),
      at(p + "R1", x - 38, y + 22, a.label, { al: "r", ...a.o }),
      at(p + "R2", x + 38, y + 22, b.label, { al: "l", ...b.o }),
    ],
    bonds: [bd(p + "C", p + "O", 2), bd(p + "C", p + "R1"), bd(p + "C", p + "R2")],
  };
}

/** Carbon tứ diện dạng chữ thập: trên/trái/phải/dưới. id: pC, pU, pL, pR, pD */
export function tetra(p: string, x: number, y: number, up: Sub, left: Sub, right: Sub, down: Sub, cLabel = "C"): Frag {
  const u = lab(up), l = lab(left), r = lab(right), d = lab(down);
  return {
    atoms: [
      at(p + "C", x, y, cLabel),
      at(p + "U", x, y - 44, u.label, { al: "l", ...u.o }),
      at(p + "L", x - 44, y, l.label, { al: "r", ...l.o }),
      at(p + "R", x + 44, y, r.label, { al: "l", ...r.o }),
      at(p + "D", x, y + 44, d.label, { al: "l", ...d.o }),
    ],
    bonds: [bd(p + "C", p + "U"), bd(p + "C", p + "L"), bd(p + "C", p + "R"), bd(p + "C", p + "D")],
  };
}

export const NEW = "#0f766e"; // màu nguyên tử/nhóm vừa gắn vào

/** Dời một nguyên tử trong mảnh */
export function shift<T extends Frag>(f: T, id: string, dx: number, dy: number): T {
  return { ...f, atoms: f.atoms.map((a) => (a.id === id ? { ...a, x: a.x + dx, y: a.y + dy } : a)) };
}
