import type { Scene } from "@/lib/chem/types";
import { at, bd, carbonyl, NEW, rx, scene, tetra, tx, type Frag } from "@/lib/chem/build";

const shiftFrag = (f: Frag, dx: number): Frag => ({ ...f, atoms: f.atoms.map((a) => ({ ...a, x: a.x + dx })) });

/** carbonyl (trái) → sản phẩm (phải) */
function co(product: Frag, above: string, below?: string, eq = false, r2 = "R′"): Scene {
  return scene(620, 200, carbonyl("a", 90, 120, "R", r2, { lp: [] }), rx(160, 105, 330, above, below, eq ? "eq" : "fwd"), shiftFrag(product, 0));
}

export const schemeReduction = co(tetra("p", 430, 105, "OH", "R", "R′", { label: "H", o: { color: NEW } }), "1) NaBH_4, EtOH", "hoặc 1) LiAlH_4, ether; 2) H_3O^+");
export const schemeGrignard = co(tetra("p", 430, 105, "OH", "R", "R′", { label: "R″", o: { color: NEW } }), "1) R″MgBr, Et_2O", "2) H_3O^+");
export const schemeCyanohydrin = co(tetra("p", 430, 105, "OH", "R", "R′", { label: "CN", o: { color: NEW } }), "HCN", "(CN^- xúc tác)", true);
export const schemeAcetal = co(tetra("p", 430, 105, { label: "OR″", o: { color: NEW } }, "R", "R′", { label: "OR″", o: { color: NEW } }), "2 R″OH, H^+", "− H_2O", true);
export const schemeHydrate = co(tetra("p", 430, 105, "OH", "R", "R′", "OH"), "H_2O", "(H^+ hoặc HO^-)", true);
export const schemeImine = scene(620, 200, carbonyl("a", 90, 120, "R", "R′", { lp: [] }), rx(160, 105, 330, "R″NH_2, H^+ (pH 4–5)", "− H_2O", "eq"),
  at("c", 440, 120, "C"), at("n", 440, 76, "N"), at("n2", 472, 56, "R″", { al: "l", color: NEW }), at("r1", 402, 142, "R", { al: "r" }), at("r2", 478, 142, "R′", { al: "l" }),
  bd("c", "n", 2), bd("n", "n2"), bd("c", "r1"), bd("c", "r2"));
export const schemeEnamine = scene(640, 210, carbonyl("a", 100, 130, "R2CH", "R′", { lp: [] }), rx(170, 115, 340, "R″_2NH, H^+", "− H_2O", "eq"),
  at("c", 470, 130, "C"), at("ca", 430, 108, "C"), at("n", 470, 174, "N", { color: NEW }), at("n1", 440, 196, "R″", { al: "r" }), at("n2", 500, 196, "R″", { al: "l" }),
  at("r2", 508, 108, "R′", { al: "l" }), at("ra", 392, 130, "R", { al: "r" }), at("rb", 430, 66, "R", { al: "c" }),
  bd("c", "ca", 2), bd("c", "n"), bd("n", "n1"), bd("n", "n2"), bd("c", "r2"), bd("ca", "ra"), bd("ca", "rb"));
export const schemeWK = co(tetra("p", 430, 105, "H", "R", "R′", "H"), "H_2NNH_2, KOH", "đun nóng");
export const schemeWittig = scene(640, 200, carbonyl("a", 90, 120, "R", "R′", { lp: [] }), rx(160, 105, 340, "Ph_3P=CR″_2", "THF"),
  at("c1", 430, 110, "C"), at("c2", 476, 110, "C"), at("a1", 392, 88, "R", { al: "r" }), at("a2", 392, 132, "R′", { al: "r" }),
  at("b1", 514, 88, "R″", { al: "l", color: NEW }), at("b2", 514, 132, "R″", { al: "l", color: NEW }),
  bd("c1", "c2", 2), bd("c1", "a1"), bd("c1", "a2"), bd("c2", "b1"), bd("c2", "b2"), tx(590, 115, "+ Ph_3P=O", { size: 13 }));
export const schemeBV = co(carbonyl("p", 440, 120, "R", { label: "OR′", o: { color: NEW } }, { lp: [] }), "RCO_3H (mCPBA)", "CH_2Cl_2");
export const schemeOxidation = scene(620, 200, carbonyl("a", 90, 120, "R", "H", { lp: [] }), rx(160, 105, 330, "[O]: Ag(NH_3)_2^+, CrO_3/H_3O^+,", "KMnO_4..."),
  carbonyl("p", 440, 120, "R", { label: "OH", o: { color: NEW } }, { lp: [] }));
export const schemeDIBAL = scene(620, 200, carbonyl("a", 90, 120, "R", "OR′", { lp: [] }), rx(160, 105, 330, "1) DIBAL-H, −78 °C", "2) H_2O"),
  carbonyl("p", 440, 120, "R", { label: "H", o: { color: NEW } }, { lp: [] }));
void tx;
