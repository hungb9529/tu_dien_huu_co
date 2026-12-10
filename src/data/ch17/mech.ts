// Cơ chế chương Carboxylic acid và dẫn xuất (thế acyl theo kiểu cộng – tách).
import type { Atom, Mechanism } from "@/lib/chem/types";
import { at, bd, carbonyl, NEW, scene, shift, tetra, tx } from "@/lib/chem/build";
import { hydronium } from "../ch16/mech-a";

const G = "#64748b";
const OMINUS = { label: "O", o: { charge: "-", ca: 145, cd: 17, lp: [10, 100, 190] } };

// R′–O⁺H–H (alcohol bị proton hoá): H chuyển đi ở (x,y)
const protAlc = (p: string, x: number, y: number) => ({
  atoms: [
    at(p + "H", x, y, "H"),
    at(p + "O", x + 34, y, "O", { charge: "+", ca: 112, cd: 15, lp: [0] }),
    at(p + "H2", x + 54, y - 26, "H"),
    at(p + "R", x + 54, y + 26, "R′", { al: "l" }),
  ],
  bonds: [bd(p + "H", p + "O"), bd(p + "O", p + "H2"), bd(p + "O", p + "R")],
});
// R′–O–H trung hoà, O ở (x,y)
const alcohol = (p: string, x: number, y: number, lp = [180, 270]) => ({
  atoms: [at(p + "O", x, y, "O", { lp }), at(p + "H", x + 22, y - 26, "H"), at(p + "R", x + 24, y + 26, "R′", { al: "l" })],
  bonds: [bd(p + "O", p + "H"), bd(p + "O", p + "R")],
});

/* =============== 1. Thế acyl: cộng – tách (khuôn chung) =============== */
interface AcylOpt {
  title: string;
  conditions: string;
  /** nhóm rời gắn vào C acyl */
  leave: string;
  leaveIon: string;
  /** nucleophile: amine R′NH₂ hay alcohol R′OH */
  nu: "N" | "O";
  base: string;
  product: string;
  note: string;
}
function acylSub(o: AcylOpt): Mechanism {
  const isN = o.nu === "N";
  // nucleophile bên trái
  const nuAtoms: Atom[] = isN
    ? [at("N", 116, 125, "N", { lp: [0], color: NEW }), at("n1", 116, 85, "H"), at("n2", 116, 165, "H"), at("n3", 76, 125, "R′", { al: "r" })]
    : [at("N", 116, 125, "O", { lp: [0, 270], color: NEW }), at("n1", 116, 85, "H"), at("n3", 76, 125, "R′", { al: "r" })];
  const nuBonds = isN ? [bd("N", "n1"), bd("N", "n2"), bd("N", "n3")] : [bd("N", "n1"), bd("N", "n3")];
  const nuName = isN ? "amine R′NH_2" : "alcohol R′OH";
  return {
    title: o.title,
    conditions: o.conditions,
    steps: [
      {
        title: "Cộng nucleophile vào carbon acyl",
        note: "C acyl mang δ+ và nối với nhóm hút electron " + o.leave + " nên rất electrophile. Đây là bước cộng, giống aldehyde/ketone.",
        scene: scene(520, 220, { atoms: nuAtoms, bonds: nuBonds }, carbonyl("k", 300, 140, "R", o.leave)),
        arrows: [
          { from: { lp: "N", ang: 0 }, to: { atom: "kC" }, bend: -35,
            action: "Cặp electron tự do trên " + o.nu + " tạo liên kết mới với C acyl.",
            source: "Cặp electron không liên kết của " + o.nu + " trong " + nuName + "." },
          { from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
            action: "Electron π của C=O chuyển về O, tạo trung gian tứ diện.",
            source: "Electron π của liên kết C=O." },
        ],
      },
      {
        title: "Tách nhóm rời, tái tạo C=O",
        note: "Khác aldehyde/ketone: trung gian tứ diện có nhóm rời tốt nên không dừng ở sản phẩm cộng mà tách ra. Kết quả chung là phản ứng thế.",
        scene: scene(520, 260,
          tetra("t", 170, 110, OMINUS, "R", { label: o.leave, o: { lp: o.leave === "Cl" ? [0, 300] : undefined } },
            { label: o.nu, o: { charge: "+", ca: 30, cd: 14, color: NEW } }),
          ...(isN
            ? [at("d1", 132, 176, "H"), at("d2", 210, 176, "R′", { al: "l" }), at("d3", 170, 200, "H"), bd("tD", "d1"), bd("tD", "d2"), bd("tD", "d3")]
            : [at("d1", 132, 176, "H"), at("d2", 210, 176, "R′", { al: "l" }), bd("tD", "d1"), bd("tD", "d2")]),
        ),
        arrows: [
          { from: { lp: "tU", ang: 10 }, to: { mid: ["tC", "tU"] }, bend: -26,
            action: "Cặp electron của O^- quay lại tạo liên kết π C=O.",
            source: "Cặp electron không liên kết của O^- trong trung gian tứ diện (sinh ra ở giai đoạn 1)." },
          { from: { bond: "tC-tR" }, to: { atom: "tR" }, bend: -22,
            action: "Liên kết C–" + o.leave + " đứt dị li, nhóm rời mang cặp electron đi ra dưới dạng " + o.leaveIon + ".",
            source: "Electron liên kết σ C–" + o.leave + ". " + o.leaveIon + " là base yếu nên là nhóm rời tốt." },
        ],
      },
      {
        title: "Base tách proton",
        note: "Base trung hoà acid sinh ra; nếu không, " + (isN ? "amine bị proton hoá mất tính nucleophile, nên dùng dư amine." : "HCl sinh ra có thể gây phản ứng phụ."),
        scene: scene(520, 230,
          carbonyl("k", 130, 140, "R", { label: o.nu, o: { charge: "+", ca: 300, cd: 15, color: NEW } }),
          at("nH", 206, 140, "H"), at("nR", 168, 206, "R′", { al: "c" }), bd("kR2", "nH"), bd("kR2", "nR"),
          at("bN", 276, 140, o.base, { al: "l", lp: [180] }),
        ),
        arrows: [
          { from: { lp: "bN", ang: 180 }, to: { atom: "nH" }, bend: 20,
            action: "Base nhận proton gắn trên " + o.nu + " mang điện dương.",
            source: "Cặp electron không liên kết trên N của base (" + o.base.replace(/(\d)/g, "_$1") + ")." },
          { from: { bond: "kR2-nH" }, to: { atom: "kR2" }, bend: 16,
            action: "Cặp electron liên kết " + o.nu + "–H ở lại trên " + o.nu + ", trung hoà điện tích.",
            source: "Electron liên kết σ " + o.nu + "–H." },
        ],
      },
    ],
    final: {
      title: "Sản phẩm: " + o.product,
      scene: scene(520, 200, carbonyl("f", 160, 130, "R", { label: isN ? "NHR′" : "OR′", o: { color: NEW } }), tx(232, 135, "+  " + o.leaveIon + "  (muối với base)", { size: 15, anchor: "start" })),
      note: o.note,
    },
  };
}

export const mechAcylAmine = acylSub({
  title: "Acyl chloride + amine: tạo amide",
  conditions: "R′NH_2 (dư, ≥ 2 đương lượng), 0–25 °C",
  leave: "Cl", leaveIon: "Cl^-", nu: "N", base: "NH2R′", product: "amide",
  note: "Phân tử amine thứ hai đóng vai trò base nhận HCl. Có thể thay amine dư bằng pyridine hoặc NaOH loãng.",
});
export const mechAcylAlcohol = acylSub({
  title: "Acyl chloride + alcohol: tạo ester",
  conditions: "R′OH, pyridine",
  leave: "Cl", leaveIon: "Cl^-", nu: "O", base: "NC5H5", product: "ester",
  note: "Pyridine trung hoà HCl, tạo pyridinium chloride.",
});
export const mechAnhAlcohol = acylSub({
  title: "Anhydride + alcohol: tạo ester",
  conditions: "R′OH, pyridine (hoặc đun nóng)",
  leave: "OCOR", leaveIon: "RCOO^-", nu: "O", base: "NC5H5", product: "ester",
  note: "Nhóm rời là ion carboxylate RCOO^- (base yếu, bền nhờ cộng hưởng). Sản phẩm phụ là RCOOH.",
});
export const mechAnhAmine = acylSub({
  title: "Anhydride + amine: tạo amide",
  conditions: "R′NH_2 (2 đương lượng)",
  leave: "OCOR", leaveIon: "RCOO^-", nu: "N", base: "NH2R′", product: "amide",
  note: "Sản phẩm phụ là muối carboxylate R′NH_3^+ RCOO^-.",
});

/* =============== 2. Ester hoá Fischer =============== */
export const mechFischer: Mechanism = {
  title: "Ester hoá Fischer (xúc tác acid)",
  conditions: "R′OH (dư), H_2SO_4 hoặc HCl đặc (xúc tác), đun nóng",
  steps: [
    {
      title: "Proton hoá oxygen carbonyl",
      note: "Mọi giai đoạn đều thuận nghịch. Dùng dư alcohol hoặc tách nước để cân bằng chuyển về phía ester.",
      scene: scene(520, 220, carbonyl("k", 150, 150, "R", "OH", { lp: [20, 150] }), protAlc("a", 236, 106)),
      arrows: [
        { from: { lp: "kO", ang: 20 }, to: { atom: "aH" }, bend: -22,
          action: "Cặp electron tự do của O carbonyl nhận proton.",
          source: "Cặp electron không liên kết của O carbonyl. H^+ lấy từ R′OH_2^+ (acid xúc tác proton hoá alcohol dung môi)." },
        { from: { bond: "aH-aO" }, to: { atom: "aO" }, bend: 18,
          action: "Liên kết H–O đứt, giải phóng R′OH.",
          source: "Electron liên kết σ O–H của R′OH_2^+." },
      ],
    },
    {
      title: "Alcohol cộng vào carbon carbonyl",
      note: "Proton hoá làm C carbonyl electrophile hơn, nên nucleophile yếu như alcohol vẫn tấn công được.",
      scene: scene(520, 220,
        { atoms: [at("C", 150, 150, "C"), at("O", 150, 106, "O", { charge: "+", ca: 100, cd: 15, lp: [165] }), at("OH", 180, 84, "H"),
            at("R1", 112, 172, "R", { al: "r" }), at("R2", 188, 172, "OH", { al: "l" })],
          bonds: [bd("C", "O", 2), bd("O", "OH"), bd("C", "R1"), bd("C", "R2")] },
        alcohol("n", 260, 150),
      ),
      arrows: [
        { from: { lp: "nO", ang: 180 }, to: { atom: "C" }, bend: 24,
          action: "Cặp electron tự do của O trong alcohol tạo liên kết C–O mới.",
          source: "Cặp electron không liên kết của O trong R′OH (dùng dư, đồng thời là dung môi)." },
        { from: { bond: "C-O" }, to: { atom: "O" }, bend: 22,
          action: "Electron π của C=O^+ chuyển về O, tạo nhóm –OH.",
          source: "Electron π của liên kết C=O^+." },
      ],
    },
    {
      title: "Tách proton khỏi O vừa gắn vào",
      scene: scene(520, 260,
        tetra("t", 150, 110, "OH", "R", "OH", { label: "O", o: { charge: "+", ca: 30, cd: 14, lp: [270], color: NEW } }),
        at("dH", 112, 176, "H"), at("dR", 190, 176, "R′", { al: "l" }), bd("tD", "dH"), bd("tD", "dR"),
        alcohol("b", 40, 214, [0, 90]),
      ),
      arrows: [
        { from: { lp: "bO", ang: 0 }, to: { atom: "dH" }, bend: 20,
          action: "Một phân tử alcohol nhận proton gắn trên O mang điện dương.",
          source: "Cặp electron tự do của O trong một phân tử R′OH khác." },
        { from: { bond: "tD-dH" }, to: { atom: "tD" }, bend: 16,
          action: "Cặp electron liên kết O–H ở lại trên O: thu trung gian tứ diện trung hoà.",
          source: "Electron liên kết σ O–H của ion oxonium." },
      ],
    },
    {
      title: "Proton hoá một nhóm –OH",
      note: "–OH là nhóm rời kém; sau khi proton hoá, nhóm rời là H_2O (nhóm rời tốt).",
      scene: scene(520, 220,
        tetra("t", 150, 130, { label: "O", o: { lp: [20, 210] } }, "R", "OR′", "OH"),
        at("uH", 126, 64, "H"), bd("tU", "uH"),
        protAlc("a", 236, 86),
      ),
      arrows: [
        { from: { lp: "tU", ang: 20 }, to: { atom: "aH" }, bend: -22,
          action: "Cặp electron tự do của O (nhóm –OH) nhận proton, tạo –OH_2^+.",
          source: "Cặp electron không liên kết của O hydroxyl. H^+ lấy từ R′OH_2^+ (xúc tác)." },
        { from: { bond: "aH-aO" }, to: { atom: "aO" }, bend: 18,
          action: "Liên kết H–O đứt, giải phóng R′OH.",
          source: "Electron liên kết σ O–H của R′OH_2^+." },
      ],
    },
    {
      title: "Tách nước",
      note: "Cặp electron của nhóm –OH còn lại đẩy nhóm rời H_2O ra, tạo lại liên kết C=O (dạng proton hoá).",
      scene: scene(520, 240,
        shift(tetra("t", 150, 110, { label: "O", o: { charge: "+", ca: 340, cd: 14, lp: [90] } }, "R", "OR′", { label: "O", o: { lp: [180, 0] } }), "tD", 0, 12),
        at("u1", 120, 48, "H"), at("u2", 180, 48, "H"), bd("tU", "u1"), bd("tU", "u2"),
        at("dH", 150, 210, "H", { al: "c" }), bd("tD", "dH"),
      ),
      arrows: [
        { from: { lp: "tD", ang: 180 }, to: { mid: ["tC", "tD"] }, bend: 30,
          action: "Cặp electron tự do của O (nhóm –OH) tạo liên kết π C=O^+.",
          source: "Cặp electron không liên kết trên O của nhóm –OH còn lại." },
        { from: { bond: "tC-tU" }, to: { atom: "tU" }, bend: -22,
          action: "Liên kết C–O đứt, cặp electron đi theo O: phân tử H_2O tách ra.",
          source: "Electron liên kết σ C–O của nhóm –OH_2^+." },
      ],
    },
    {
      title: "Tách proton, tạo ester",
      scene: scene(520, 220,
        { atoms: [at("C", 150, 150, "C"), at("O", 150, 106, "O", { charge: "+", ca: 150, cd: 15, lp: [165] }), at("OH", 184, 84, "H"),
            at("R1", 112, 172, "R", { al: "r" }), at("R2", 188, 172, "OR′", { al: "l" })],
          bonds: [bd("C", "O", 2), bd("O", "OH"), bd("C", "R1"), bd("C", "R2")] },
        alcohol("b", 270, 84, [180, 270]),
        tx(330, 190, "+ H_2O", { size: 14, color: G }),
      ),
      arrows: [
        { from: { lp: "bO", ang: 180 }, to: { atom: "OH" }, bend: -20,
          action: "Alcohol nhận proton từ O carbonyl.",
          source: "Cặp electron tự do của O trong R′OH." },
        { from: { bond: "O-OH" }, to: { atom: "O" }, bend: -16,
          action: "Cặp electron liên kết O–H ở lại trên O: thu ester; xúc tác R′OH_2^+ được tái tạo.",
          source: "Electron liên kết σ O–H." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: ester + nước",
    scene: scene(520, 200, carbonyl("f", 160, 130, "R", { label: "OR′", o: { color: NEW } }), tx(232, 135, "+  H_2O", { size: 15, anchor: "start" })),
    note: "O trong nhóm –OR′ của ester đến từ alcohol (chứng minh bằng đồng vị ^{18}O). Đi ngược toàn bộ các giai đoạn là cơ chế thuỷ phân ester trong acid.",
  },
};

/* =============== 3. Xà phòng hoá =============== */
export const mechSaponification: Mechanism = {
  title: "Thuỷ phân ester trong base (xà phòng hoá)",
  conditions: "NaOH, H_2O, đun nóng; sau đó H_3O^+ nếu cần acid",
  steps: [
    {
      title: "Ion hydroxide cộng vào carbon acyl",
      scene: scene(520, 220,
        at("Hh", 70, 125, "H"), at("Oh", 112, 125, "O", { charge: "-", ca: 90, cd: 15, lp: [0, 220], color: NEW }), bd("Hh", "Oh"),
        carbonyl("k", 300, 140, "R", "OR′"),
      ),
      arrows: [
        { from: { lp: "Oh", ang: 0 }, to: { atom: "kC" }, bend: -35,
          action: "Cặp electron tự do trên O của HO^- tạo liên kết C–O với C acyl.",
          source: "Cặp electron không liên kết trên O mang điện âm của HO^- (từ NaOH)." },
        { from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Electron π của C=O chuyển về O, tạo trung gian tứ diện.",
          source: "Electron π của liên kết C=O." },
      ],
    },
    {
      title: "Tách ion alkoxide",
      scene: scene(520, 230, tetra("t", 170, 115, OMINUS, "R", { label: "OR′", o: { lp: [270] } }, { label: "OH", o: { color: NEW } })),
      arrows: [
        { from: { lp: "tU", ang: 10 }, to: { mid: ["tC", "tU"] }, bend: -26,
          action: "Cặp electron của O^- quay lại tạo liên kết π C=O.",
          source: "Cặp electron không liên kết của O^- trong trung gian tứ diện." },
        { from: { bond: "tC-tR" }, to: { atom: "tR" }, bend: -22,
          action: "Liên kết C–OR′ đứt, ion alkoxide R′O^- tách ra.",
          source: "Electron liên kết σ C–O của nhóm –OR′." },
      ],
    },
    {
      title: "Chuyển proton (không thuận nghịch)",
      note: "R′O^- là base mạnh (pK_a của R′OH ≈ 16), RCOOH là acid (pK_a ≈ 5): cân bằng lệch hẳn về carboxylate. Vì vậy xà phòng hoá không thuận nghịch.",
      scene: scene(520, 220,
        carbonyl("k", 130, 140, "R", { label: "O", o: { lp: [270, 330] } }),
        at("oH", 214, 162, "H"), bd("kR2", "oH"),
        at("bO", 290, 162, "O", { charge: "-", ca: 90, cd: 15, lp: [180, 270] }), at("bR", 324, 162, "R′", { al: "l" }), bd("bO", "bR"),
      ),
      arrows: [
        { from: { lp: "bO", ang: 180 }, to: { atom: "oH" }, bend: 18,
          action: "R′O^- nhận proton của nhóm –COOH.",
          source: "Cặp electron không liên kết trên O^- của ion alkoxide vừa tách ra." },
        { from: { bond: "kR2-oH" }, to: { atom: "kR2" }, bend: 16,
          action: "Cặp electron liên kết O–H ở lại trên O: tạo ion carboxylate.",
          source: "Electron liên kết σ O–H của carboxylic acid." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: muối carboxylate + alcohol",
    scene: scene(520, 200, carbonyl("f", 160, 130, "R", { label: "O", o: { charge: "-", ca: 0, cd: 14 } }), tx(232, 135, "Na^+   +  R′OH", { size: 15, anchor: "start" })),
    note: "Muối sodium của acid béo mạch dài là xà phòng. Thêm H_3O^+ để thu carboxylic acid.",
  },
};

/* =============== 4. Ester + Grignard =============== */
export const mechEsterGrignard: Mechanism = {
  title: "Ester + 2 RMgX: tạo alcohol bậc III",
  conditions: "1) 2 R″MgBr, Et_2O khan; 2) H_3O^+",
  steps: [
    {
      title: "Grignard cộng vào carbon acyl",
      note: "Liên kết C–Mg phân cực về phía C, nhóm R″ hoạt động như carbanion.",
      scene: scene(520, 220,
        at("Rg", 150, 140, "R″", { color: NEW, al: "c" }), at("Mg", 100, 140, "BrMg", { al: "r" }), bd("Rg", "Mg"),
        carbonyl("k", 330, 140, "R", "OR′"),
      ),
      arrows: [
        { from: { bond: "Rg-Mg" }, to: { atom: "kC" }, bend: -50,
          action: "Cặp electron liên kết C–Mg mang R″ sang C acyl, tạo liên kết C–C.",
          source: "Electron σ của liên kết C–Mg trong R″MgBr." },
        { from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Electron π của C=O chuyển về O, tạo trung gian tứ diện.",
          source: "Electron π của liên kết C=O." },
      ],
    },
    {
      title: "Tách R′O⁻, tạo ketone",
      note: "Ketone sinh ra phản ứng với Grignard nhanh hơn ester, nên không dừng lại ở ketone.",
      scene: scene(520, 230, tetra("t", 170, 115, OMINUS, "R", { label: "OR′", o: { lp: [270] } }, { label: "R″", o: { color: NEW } }), tx(138, 60, "^+MgBr", { size: 13, color: "#6a3fa0", anchor: "end" })),
      arrows: [
        { from: { lp: "tU", ang: 10 }, to: { mid: ["tC", "tU"] }, bend: -26,
          action: "Cặp electron của O^- tạo lại liên kết π C=O.",
          source: "Cặp electron không liên kết của O^-." },
        { from: { bond: "tC-tR" }, to: { atom: "tR" }, bend: -22,
          action: "Nhóm R′O^- tách ra (dưới dạng R′OMgBr).",
          source: "Electron liên kết σ C–OR′." },
      ],
    },
    {
      title: "Phân tử Grignard thứ hai cộng vào ketone",
      scene: scene(520, 220,
        at("Rg", 150, 140, "R″", { color: NEW, al: "c" }), at("Mg", 100, 140, "BrMg", { al: "r" }), bd("Rg", "Mg"),
        carbonyl("k", 330, 140, "R", { label: "R″", o: { color: NEW } }),
      ),
      arrows: [
        { from: { bond: "Rg-Mg" }, to: { atom: "kC" }, bend: -50,
          action: "R″ thứ hai cộng vào C carbonyl của ketone.",
          source: "Electron σ C–Mg của phân tử R″MgBr thứ hai." },
        { from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Electron π của C=O về O, tạo magnesium alkoxide.",
          source: "Electron π của liên kết C=O." },
      ],
    },
    {
      title: "Thuỷ phân bằng acid loãng",
      scene: scene(520, 220,
        tetra("t", 150, 125, OMINUS, "R", { label: "R″", o: { color: NEW } }, { label: "R″", o: { color: NEW } }),
        hydronium("h", 250, 81),
      ),
      arrows: [
        { from: { lp: "tU", ang: 10 }, to: { atom: "hH" }, bend: -22,
          action: "O^- nhận proton, tạo nhóm –OH.",
          source: "Cặp electron của O^- (alkoxide). H^+ lấy từ H_3O^+ thêm vào ở bước 2." },
        { from: { bond: "hH-hO" }, to: { atom: "hO" }, bend: 18,
          action: "H_3O^+ trở thành H_2O.",
          source: "Electron liên kết σ O–H của H_3O^+." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: alcohol bậc III có hai nhóm R″ giống nhau",
    scene: scene(520, 200, tetra("t", 170, 100, "OH", "R", { label: "R″", o: { color: NEW } }, { label: "R″", o: { color: NEW } }), tx(240, 105, "+  R′OH", { size: 15, anchor: "start" })),
    note: "Formate ester HCOOR′ cho alcohol bậc II.",
  },
};

/* =============== 5. Thuỷ phân nitrile trong base =============== */
export const mechNitrileBase: Mechanism = {
  title: "Thuỷ phân nitrile trong base (giai đoạn tạo amide)",
  conditions: "NaOH, H_2O, đun nóng",
  steps: [
    {
      title: "HO⁻ cộng vào carbon nitrile",
      scene: scene(520, 200,
        at("Hh", 60, 110, "H"), at("Oh", 102, 110, "O", { charge: "-", ca: 90, cd: 15, lp: [0, 220], color: NEW }), bd("Hh", "Oh"),
        at("R", 210, 110, "R", { al: "r" }), at("C", 260, 110, "C"), at("N", 310, 110, "N", { lp: [0] }),
        bd("R", "C"), bd("C", "N", 3),
      ),
      arrows: [
        { from: { lp: "Oh", ang: 0 }, to: { atom: "C" }, bend: -40,
          action: "HO^- tạo liên kết C–O với C của nhóm –C≡N.",
          source: "Cặp electron không liên kết của O^- trong HO^-." },
        { from: { bond: "C-N" }, to: { atom: "N" }, bend: 22,
          action: "Một liên kết π của C≡N chuyển về N, tạo anion N^-.",
          source: "Electron π của liên kết C≡N (N âm điện hơn C)." },
      ],
    },
    {
      title: "N⁻ nhận proton của nước",
      scene: scene(520, 220,
        at("R", 110, 140, "R", { al: "r" }), at("C", 150, 140, "C"), at("O", 150, 96, "OH", { al: "l", color: NEW }),
        at("N", 194, 162, "N", { charge: "-", ca: 90, cd: 14, lp: [0, 270] }),
        bd("R", "C"), bd("C", "O"), bd("C", "N", 2),
        at("wH", 250, 162, "H"), at("wO", 288, 162, "O", { lp: [60, 300] }), at("wH2", 312, 136, "H"), bd("wH", "wO"), bd("wO", "wH2"),
      ),
      arrows: [
        { from: { lp: "N", ang: 0 }, to: { atom: "wH" }, bend: -18,
          action: "N^- nhận proton từ nước, tạo imidic acid R–C(OH)=NH.",
          source: "Cặp electron không liên kết của N^-. H^+ lấy từ H_2O (dung môi)." },
        { from: { bond: "wH-wO" }, to: { atom: "wO" }, bend: 16,
          action: "Liên kết O–H của nước đứt, tái tạo HO^-.",
          source: "Electron liên kết σ O–H của H_2O." },
      ],
    },
    {
      title: "Hỗ biến: HO⁻ tách H của nhóm –OH",
      note: "Imidic acid kém bền, chuyển thành amide (C=O bền hơn C=N).",
      scene: scene(520, 230,
        at("R", 150, 150, "R", { al: "r" }), at("C", 190, 150, "C"), at("O", 190, 106, "O", { lp: [180] }), at("OH", 222, 84, "H"),
        at("N", 234, 172, "N", { lp: [270] }), at("NH", 272, 150, "H"),
        bd("R", "C"), bd("C", "O"), bd("O", "OH"), bd("C", "N", 2), bd("N", "NH"),
        at("bH", 340, 70, "H"), at("bO", 300, 70, "O", { charge: "-", ca: 90, cd: 15, lp: [180, 240] }), bd("bH", "bO"),
      ),
      arrows: [
        { from: { lp: "bO", ang: 180 }, to: { atom: "OH" }, bend: 18,
          action: "HO^- nhận proton của nhóm –OH.",
          source: "Cặp electron không liên kết của HO^-." },
        { from: { bond: "O-OH" }, to: { mid: ["C", "O"] }, bend: 22,
          action: "Cặp electron O–H tạo liên kết π C=O.",
          source: "Electron liên kết σ O–H của imidic acid." },
        { from: { bond: "C-N" }, to: { atom: "N" }, bend: -22,
          action: "Electron π của C=N chuyển về N, tạo anion amide.",
          source: "Electron π của liên kết C=N." },
      ],
    },
    {
      title: "N⁻ nhận proton của nước",
      scene: scene(520, 220,
        carbonyl("k", 150, 150, "R", { label: "N", o: { charge: "-", ca: 330, cd: 14, lp: [0, 270] } }),
        at("nH", 188, 214, "H"), bd("kR2", "nH"),
        at("wH", 246, 172, "H"), at("wO", 284, 172, "O", { lp: [60, 300] }), at("wH2", 308, 146, "H"), bd("wH", "wO"), bd("wO", "wH2"),
      ),
      arrows: [
        { from: { lp: "kR2", ang: 0 }, to: { atom: "wH" }, bend: -18,
          action: "N^- nhận proton từ nước, tạo amide trung hoà.",
          source: "Cặp electron không liên kết của N^-. H^+ lấy từ H_2O." },
        { from: { bond: "wH-wO" }, to: { atom: "wO" }, bend: 16,
          action: "Tái tạo HO^-.",
          source: "Electron liên kết σ O–H của H_2O." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm trung gian: amide",
    scene: scene(520, 200, carbonyl("f", 160, 130, "R", "NH2"), tx(236, 135, "→  (HO^-, H_2O, đun nóng)  →  RCOO^- + NH_3", { size: 14, anchor: "start" })),
    note: "Đun tiếp, amide bị thuỷ phân (cộng – tách HO^-) thành ion carboxylate và NH_3. Acid hoá bằng H_3O^+ thu RCOOH.",
  },
};

/* =============== 6. Decarboxyl hoá β-keto acid =============== */
export const mechDecarb: Mechanism = {
  title: "Decarboxyl hoá β-keto acid",
  conditions: "Đun nóng (100–150 °C)",
  steps: [
    {
      title: "Trạng thái chuyển tiếp vòng 6 cạnh",
      note: "Ba cặp electron dịch chuyển đồng thời qua vòng 6 cạnh (có liên kết hydrogen nội phân tử), tách CO_2 và tạo enol.",
      scene: scene(520, 240,
        at("H", 200, 70, "H"),
        at("O3", 244, 96, "O", { lp: [60] }),
        at("C2", 244, 146, "C"),
        at("O2", 286, 170, "O", { lp: [0, 270] }),
        at("Ca", 200, 172, "CH2"),
        at("C1", 156, 146, "C"),
        at("O1", 156, 96, "O", { lp: [120, 180] }),
        at("R", 114, 170, "R", { al: "r" }),
        bd("H", "O3"), bd("O3", "C2"), bd("C2", "O2", 2), bd("C2", "Ca"), bd("Ca", "C1"), bd("C1", "O1", 2), bd("C1", "R"),
        bd("O1", "H", 0.5),
      ),
      arrows: [
        { from: { bond: "C1-O1" }, to: { atom: "H" }, bend: 26,
          action: "Electron π của C=O (nhóm ketone) tạo liên kết O–H với proton của nhóm –COOH.",
          source: "Electron π của liên kết C=O ketone; H lấy từ nhóm –COOH trong cùng phân tử." },
        { from: { bond: "H-O3" }, to: { mid: ["O3", "C2"] }, bend: 22,
          action: "Cặp electron O–H tạo liên kết π C=O thứ hai: phân tử CO_2 hình thành.",
          source: "Electron liên kết σ O–H của nhóm –COOH." },
        { from: { bond: "Ca-C2" }, to: { mid: ["Ca", "C1"] }, bend: 24,
          action: "Liên kết C–C đứt, cặp electron tạo liên kết π C=C của enol.",
          source: "Electron liên kết σ giữa C_α và C carboxyl." },
      ],
    },
  ],
  final: {
    title: "Enol + CO₂ → ketone",
    scene: scene(520, 200,
      at("C", 120, 120, "C"), at("O", 120, 76, "OH", { al: "l" }), at("R", 82, 142, "R", { al: "r" }), at("Cb", 158, 142, "CH2", { al: "l" }),
      bd("C", "O"), bd("C", "R"), bd("C", "Cb", 2),
      tx(200, 125, "+  CO_2   ⟶   R–CO–CH_3", { size: 15, anchor: "start" }),
    ),
    note: "Enol hỗ biến ngay thành methyl ketone. Malonic acid và β-keto acid dễ decarboxyl hoá; acid thường thì không.",
  },
};

