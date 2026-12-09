import type { Mechanism } from "@/lib/chem/types";
import { at, bd, carbonyl, NEW, scene, shift, tetra, tx } from "@/lib/chem/build";
import { hydronium, water } from "./mech-a";

const G = "#64748b";

// R″–O⁺H–H (alcohol bị proton hoá): H chuyển đi ở (x,y)
const protAlc = (p: string, x: number, y: number) => ({
  atoms: [
    at(p + "H", x, y, "H"),
    at(p + "O", x + 34, y, "O", { charge: "+", ca: 112, cd: 15, lp: [0] }),
    at(p + "H2", x + 54, y - 26, "H"),
    at(p + "R", x + 54, y + 26, "R″", { al: "l" }),
  ],
  bonds: [bd(p + "H", p + "O"), bd(p + "O", p + "H2"), bd(p + "O", p + "R")],
});
// R″–O–H trung hoà, O ở (x,y), cặp e hướng sang trái
const alcohol = (p: string, x: number, y: number, lp = [180, 270]) => ({
  atoms: [at(p + "O", x, y, "O", { lp }), at(p + "H", x + 22, y - 26, "H"), at(p + "R", x + 24, y + 26, "R″", { al: "l" })],
  bonds: [bd(p + "O", p + "H"), bd(p + "O", p + "R")],
});

/* ================= Acetal (xúc tác acid) ================= */
export const mechAcetal: Mechanism = {
  title: "Tạo hemiacetal và acetal (xúc tác acid)",
  conditions: "2 R″OH (dư), xúc tác acid khan (HCl khí, TsOH); tách nước để chuyển dịch cân bằng",
  steps: [
    {
      title: "Proton hoá oxygen carbonyl",
      note: "Trong alcohol khan, HCl proton hoá alcohol tạo R″OH_2^+; đây là dạng acid thực sự trong dung dịch (Solomons 11e, §16.7B).",
      scene: scene(520, 220, carbonyl("k", 150, 150, "R", "R′", { lp: [20, 150] }), protAlc("a", 236, 106)),
      arrows: [
        { from: { lp: "kO", ang: 20 }, to: { atom: "aH" }, bend: -22,
          action: "Cặp electron tự do của O carbonyl nhận proton, tạo cation oxonium (carbonyl bị proton hoá).",
          source: "Cặp electron không liên kết của O carbonyl. H^+ lấy từ R″OH_2^+, ion sinh ra khi xúc tác HCl proton hoá alcohol dung môi." },
        { from: { bond: "aH-aO" }, to: { atom: "aO" }, bend: 18,
          action: "Cặp electron liên kết H–O chuyển về O, giải phóng phân tử R″OH trung hoà.",
          source: "Electron liên kết σ O–H của R″OH_2^+." },
      ],
    },
    {
      title: "Alcohol (nucleophile yếu) cộng vào carbon carbonyl",
      note: "Proton hoá làm carbon carbonyl mang điện tích dương lớn hơn, nên nucleophile yếu như alcohol vẫn tấn công được.",
      scene: scene(520, 220,
        { atoms: [at("C", 150, 150, "C"), at("O", 150, 106, "O", { charge: "+", ca: 100, cd: 15, lp: [165] }), at("OH", 180, 84, "H"),
            at("R1", 112, 172, "R", { al: "r" }), at("R2", 188, 172, "R′", { al: "l" })],
          bonds: [bd("C", "O", 2), bd("O", "OH"), bd("C", "R1"), bd("C", "R2")] },
        alcohol("n", 250, 150),
      ),
      arrows: [
        { from: { lp: "nO", ang: 180 }, to: { atom: "C" }, bend: 24,
          action: "Cặp electron tự do của O trong alcohol tạo liên kết C–O mới với carbon carbonyl.",
          source: "Cặp electron không liên kết của O trong phân tử R″OH (alcohol dùng dư, đồng thời là dung môi)." },
        { from: { bond: "C-O" }, to: { atom: "O" }, bend: 22,
          action: "Electron π của C=O^+ chuyển về O, trung hoà điện tích dương trên O, tạo nhóm –OH.",
          source: "Electron π của liên kết C=O^+." },
      ],
    },
    {
      title: "Tách proton tạo hemiacetal",
      scene: scene(520, 260,
        tetra("t", 150, 110, "OH", "R", "R′", { label: "O", o: { charge: "+", ca: 30, cd: 14, lp: [270] } }),
        at("dH", 112, 176, "H"), at("dR", 190, 176, "R″", { al: "l" }), bd("tD", "dH"), bd("tD", "dR"),
        alcohol("b", 40, 214, [0, 90]),
      ),
      arrows: [
        { from: { lp: "bO", ang: 0 }, to: { atom: "dH" }, bend: 20,
          action: "Một phân tử alcohol (base yếu) nhận proton gắn trên O mang điện dương.",
          source: "Cặp electron tự do của O trong một phân tử R″OH khác của dung môi." },
        { from: { bond: "tD-dH" }, to: { atom: "tD" }, bend: 16,
          action: "Cặp electron liên kết O–H ở lại trên O, trung hoà điện tích: thu được hemiacetal; xúc tác R″OH_2^+ được tái tạo.",
          source: "Electron liên kết σ O–H của oxonium." },
      ],
    },
    {
      title: "Proton hoá nhóm –OH của hemiacetal",
      note: "–OH là nhóm rời kém; sau khi proton hoá, nhóm rời là H_2O (base yếu, nhóm rời tốt).",
      scene: scene(520, 220,
        tetra("t", 150, 130, { label: "O", o: { lp: [20, 210] } }, "R", "R′", "OR″"),
        at("uH", 126, 64, "H"), bd("tU", "uH"),
        protAlc("a", 236, 86),
      ),
      arrows: [
        { from: { lp: "tU", ang: 20 }, to: { atom: "aH" }, bend: -22,
          action: "Cặp electron tự do của O (nhóm –OH) nhận proton, biến –OH thành –OH_2^+.",
          source: "Cặp electron không liên kết của O hydroxyl trong hemiacetal. H^+ lấy từ R″OH_2^+ (xúc tác acid)." },
        { from: { bond: "aH-aO" }, to: { atom: "aO" }, bend: 18,
          action: "Liên kết H–O đứt, giải phóng R″OH.",
          source: "Electron liên kết σ O–H của R″OH_2^+." },
      ],
    },
    {
      title: "Tách nước, tạo cation oxocarbenium",
      note: "Cặp electron của O trong nhóm –OR″ \"đẩy\" nhóm rời H_2O ra; cation tạo thành được bền hoá bằng cộng hưởng (điện tích dương trên O, mọi nguyên tử đủ bát tử).",
      scene: scene(520, 240,
        shift(tetra("t", 150, 110, { label: "O", o: { charge: "+", ca: 340, cd: 14, lp: [90] } }, "R", "R′", { label: "O", o: { lp: [180, 0] } }), "tD", 0, 12),
        at("u1", 120, 48, "H"), at("u2", 180, 48, "H"), bd("tU", "u1"), bd("tU", "u2"),
        at("dR", 150, 210, "R″", { al: "c" }), bd("tD", "dR"),
      ),
      arrows: [
        { from: { lp: "tD", ang: 180 }, to: { mid: ["tC", "tD"] }, bend: 30,
          action: "Cặp electron tự do của O (–OR″) tạo liên kết π C=O^+ mới.",
          source: "Cặp electron không liên kết trên O của nhóm alkoxy –OR″ (gắn vào hemiacetal ở giai đoạn 2)." },
        { from: { bond: "tC-tU" }, to: { atom: "tU" }, bend: -22,
          action: "Liên kết C–O đứt dị li, cặp electron đi theo O: phân tử H_2O tách ra.",
          source: "Electron liên kết σ C–O của nhóm –OH_2^+." },
      ],
    },
    {
      title: "Phân tử alcohol thứ hai cộng vào",
      scene: scene(520, 240,
        { atoms: [at("C", 150, 110, "C"), at("O", 150, 154, "O", { charge: "+", ca: 0, cd: 14, lp: [200] }), at("OR", 150, 198, "R″", { al: "c" }),
            at("R1", 112, 88, "R", { al: "r" }), at("R2", 188, 88, "R′", { al: "l" })],
          bonds: [bd("C", "O", 2), bd("O", "OR"), bd("C", "R1"), bd("C", "R2")] },
        alcohol("n", 250, 110),
        tx(300, 200, "+ H_2O", { size: 14, color: G }),
      ),
      arrows: [
        { from: { lp: "nO", ang: 180 }, to: { atom: "C" }, bend: -22,
          action: "Cặp electron tự do của O trong alcohol thứ hai tạo liên kết C–O với carbon mang điện dương.",
          source: "Cặp electron không liên kết của O trong một phân tử R″OH khác." },
        { from: { bond: "C-O" }, to: { atom: "O" }, bend: 20,
          action: "Electron π của C=O^+ chuyển về O, trung hoà nhóm –OR″.",
          source: "Electron π của liên kết C=O^+ trong cation oxocarbenium." },
      ],
    },
    {
      title: "Tách proton, tạo acetal",
      scene: scene(520, 240,
        tetra("t", 150, 130, { label: "O", o: { charge: "+", ca: 90, cd: 14, lp: [205] } }, "R", "R′", "OR″"),
        at("uR", 118, 64, "R″", { al: "r" }), at("uH", 182, 64, "H"), bd("tU", "uR"), bd("tU", "uH"),
        alcohol("b", 270, 64, [180, 270]),
      ),
      arrows: [
        { from: { lp: "bO", ang: 180 }, to: { atom: "uH" }, bend: -20,
          action: "Một phân tử alcohol nhận proton của O mang điện dương.",
          source: "Cặp electron tự do của O trong R″OH (dung môi)." },
        { from: { bond: "tU-uH" }, to: { atom: "tU" }, bend: -16,
          action: "Cặp electron liên kết O–H ở lại trên O, tạo acetal trung hoà; R″OH_2^+ (xúc tác) được tái tạo.",
          source: "Electron liên kết σ O–H." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: acetal",
    scene: scene(520, 220, tetra("t", 150, 120, "OR″", "R", "R′", "OR″"), tx(300, 125, "+  H_2O", { size: 15 })),
    note: "Mọi giai đoạn đều thuận nghịch. Dùng dư alcohol và tách nước để thu acetal; ngược lại, đun acetal với H_3O^+ dư nước sẽ thuỷ phân về aldehyde/ketone. Acetal bền trong môi trường base nên được dùng để bảo vệ nhóm C=O (Solomons 11e, §16.7B–C; Klein 4e, §19.5; Clayden 2e, ch. 11).",
  },
};

/* ================= Imine và enamine ================= */
function amineMech(kind: "imine" | "enamine"): Mechanism {
  const en = kind === "enamine";
  const Rl = en ? "R_2HC" : "R";
  const leftLab = en ? "R2HC" : "R";
  const amineSub = en ? "R″" : "H";
  const steps: Mechanism["steps"] = [
    {
      title: en ? "Amine bậc II cộng vào nhóm carbonyl" : "Amine bậc I cộng vào nhóm carbonyl",
      note: en ? "Cần ít nhất một H ở carbon α (cạnh C=O) để tạo được enamine." : "pH tối ưu khoảng 4–5: acid quá mạnh sẽ proton hoá hết amine (mất tính nucleophile), acid quá yếu thì bước tách nước chậm (Solomons 11e, §16.8A).",
      scene: scene(520, 220,
        carbonyl("k", 150, 150, leftLab, "R′"),
        at("N", 250, 150, "N", { lp: [180] }), at("Na", 272, 120, en ? "R″" : "H", { al: "l" }), at("Nb", 272, 180, "R″", { al: "l" }), at("Nh", 300, 150, "H"),
        bd("N", "Na"), bd("N", "Nb"), bd("N", "Nh"),
      ),
      arrows: [
        { from: { lp: "N", ang: 180 }, to: { atom: "kC" }, bend: 24,
          action: "Cặp electron tự do của N tạo liên kết C–N với carbon carbonyl.",
          source: `Cặp electron không liên kết trên N của amine ${en ? "bậc II (R″_2NH)" : "bậc I (R″NH_2)"}.` },
        { from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Electron π của C=O chuyển về O: tạo chất trung gian lưỡng cực (O^- và N^+).",
          source: "Electron π của liên kết C=O." },
      ],
    },
    {
      title: "Chuyển proton từ N sang O",
      note: "Solomons mô tả đây là chuyển proton giữa các phân tử (intermolecular): proton được \"chuyền\" qua dung môi, không nhảy trực tiếp từ N sang O.",
      scene: scene(560, 270,
        tetra("t", 170, 120, { label: "O", o: { charge: "-", ca: 145, cd: 17, lp: [10, 100, 190] } }, leftLab, "R′", { label: "N", o: { charge: "+", ca: 45, cd: 14 } }),
        at("nH", 126, 164, "H"), at("nR", 214, 164, amineSub, { al: "l" }), at("nR2", 170, 208, "R″", { al: "c" }),
        bd("tD", "nH"), bd("tD", "nR"), bd("tD", "nR2"),
        hydronium("h", 262, 76),
        water("w", 60, 224, [30, 330], true),
      ),
      arrows: [
        { from: { lp: "tU", ang: 10 }, to: { atom: "hH" }, bend: -22,
          action: "O^- nhận proton, tạo nhóm –OH.",
          source: "Cặp electron tự do của O^- (sinh ra ở giai đoạn 1). H^+ lấy từ H_3O^+ của môi trường acid nhẹ (xúc tác)." },
        { from: { bond: "hH-hO" }, to: { atom: "hO" }, bend: 18,
          action: "H_3O^+ trở thành H_2O.",
          source: "Electron liên kết σ O–H của H_3O^+." },
        { from: { lp: "wO", ang: 30 }, to: { atom: "nH" }, bend: -18,
          action: "Một phân tử nước lấy proton gắn trên N^+.",
          source: "Cặp electron tự do của O trong phân tử H_2O (dung môi)." },
        { from: { bond: "tD-nH" }, to: { atom: "tD" }, bend: -14,
          action: "Cặp electron liên kết N–H ở lại trên N, trung hoà điện tích: tạo aminoalcohol (carbinolamine).",
          source: "Electron liên kết σ N–H." },
      ],
    },
    {
      title: "Proton hoá nhóm –OH",
      scene: scene(560, 240,
        tetra("t", 150, 110, { label: "O", o: { lp: [20, 160] } }, leftLab, "R′", { label: "N", o: { lp: [0] } }),
        at("uH", 126, 44, "H"), bd("tU", "uH"),
        at("nH", 106, 154, amineSub === "H" ? "H" : "R″", { al: "r" }), at("nR2", 150, 198, "R″", { al: "c" }), bd("tD", "nH"), bd("tD", "nR2"),
        hydronium("h", 236, 66),
      ),
      arrows: [
        { from: { lp: "tU", ang: 20 }, to: { atom: "hH" }, bend: -22,
          action: "O của nhóm –OH nhận proton, tạo nhóm rời tốt –OH_2^+.",
          source: "Cặp electron tự do của O hydroxyl. H^+ lấy từ H_3O^+ (xúc tác acid)." },
        { from: { bond: "hH-hO" }, to: { atom: "hO" }, bend: 18,
          action: "H_3O^+ trở thành H_2O.",
          source: "Electron liên kết σ O–H của H_3O^+." },
      ],
    },
    {
      title: "Tách nước, tạo ion iminium",
      scene: scene(560, 240,
        tetra("t", 150, 110, { label: "O", o: { charge: "+", ca: 340, cd: 14, lp: [90] } }, leftLab, "R′", { label: "N", o: { lp: [0] } }),
        at("u1", 120, 48, "H"), at("u2", 180, 48, "H"), bd("tU", "u1"), bd("tU", "u2"),
        at("nH", 106, 154, amineSub === "H" ? "H" : "R″", { al: "r" }), at("nR2", 150, 198, "R″", { al: "c" }), bd("tD", "nH"), bd("tD", "nR2"),
      ),
      arrows: [
        { from: { lp: "tD", ang: 0 }, to: { mid: ["tC", "tD"] }, bend: 26,
          action: "Cặp electron tự do của N tạo liên kết π C=N^+.",
          source: "Cặp electron không liên kết trên N (của nhóm amino trong aminoalcohol)." },
        { from: { bond: "tC-tU" }, to: { atom: "tU" }, bend: -22,
          action: "Liên kết C–O đứt, H_2O tách ra (nhóm rời).",
          source: "Electron liên kết σ C–O của nhóm –OH_2^+." },
      ],
    },
  ];

  if (!en) {
    steps.push({
      title: "Nước tách proton trên N, tạo imine",
      scene: scene(520, 240,
        { atoms: [at("C", 170, 100, "C"), at("N", 170, 144, "N", { charge: "+", ca: 0, cd: 14 }), at("R1", 132, 78, "R", { al: "r" }), at("R2", 208, 78, "R′", { al: "l" }),
            at("H", 140, 168, "H"), at("R3", 200, 170, "R″", { al: "l" })],
          bonds: [bd("C", "N", 2), bd("C", "R1"), bd("C", "R2"), bd("N", "H"), bd("N", "R3")] },
        water("w", 70, 200, [30, 330], true),
      ),
      arrows: [
        { from: { lp: "wO", ang: 30 }, to: { atom: "H" }, bend: -18,
          action: "Nước nhận proton gắn trên N^+ của ion iminium.",
          source: "Cặp electron tự do của O trong H_2O." },
        { from: { bond: "N-H" }, to: { atom: "N" }, bend: -16,
          action: "Cặp electron N–H ở lại trên N: tạo imine trung hoà, H_3O^+ được tái tạo (xúc tác).",
          source: "Electron liên kết σ N–H." },
      ],
    });
  } else {
    steps.push({
      title: "Nước tách proton ở carbon α, tạo enamine",
      note: "Ion iminium từ amine bậc II không còn H trên N, nên proton bị tách ở carbon α (Solomons 11e, §16.8D).",
      scene: scene(560, 260,
        { atoms: [at("C", 200, 120, "C"), at("N", 200, 164, "N", { charge: "+", ca: 0, cd: 14 }), at("Ca", 156, 96, "C"), at("R2", 238, 98, "R′", { al: "l" }),
            at("Ha", 156, 48, "H"), at("Ra", 112, 96, "R", { al: "r" }), at("Rb", 156, 142, "R", { al: "c" }),
            at("N1", 170, 190, "R″", { al: "r" }), at("N2", 230, 190, "R″", { al: "l" })],
          bonds: [bd("C", "N", 2), bd("C", "Ca"), bd("C", "R2"), bd("Ca", "Ha"), bd("Ca", "Ra"), bd("Ca", "Rb"), bd("N", "N1"), bd("N", "N2")] },
        water("w", 270, 30, [210, 150]),
      ),
      arrows: [
        { from: { lp: "wO", ang: 210 }, to: { atom: "Ha" }, bend: 18,
          action: "Nước nhận proton ở carbon α (carbon kề C=N^+).",
          source: "Cặp electron tự do của O trong H_2O. H ở carbon α có tính acid tăng lên nhờ nhóm iminium hút electron." },
        { from: { bond: "Ca-Ha" }, to: { mid: ["Ca", "C"] }, bend: -22,
          action: "Cặp electron C–H tạo liên kết π C=C mới.",
          source: "Electron liên kết σ Cα–H." },
        { from: { bond: "C-N" }, to: { atom: "N" }, bend: -20,
          action: "Electron π của C=N^+ chuyển về N, trung hoà điện tích: tạo enamine; H_3O^+ được tái tạo.",
          source: "Electron π của liên kết C=N^+." },
      ],
    });
  }
  void Rl;
  return {
    title: en ? "Tạo enamine (aldehyde/ketone + amine bậc II)" : "Tạo imine (aldehyde/ketone + amine bậc I)",
    conditions: "Xúc tác acid nhẹ (pH ≈ 4–5), tách nước",
    steps,
    final: en
      ? {
          title: "Sản phẩm: enamine",
          scene: scene(520, 220,
            { atoms: [at("C", 200, 110, "C"), at("N", 200, 154, "N", { lp: [0] }), at("Ca", 160, 88, "C"), at("R2", 238, 88, "R′", { al: "l" }),
                at("Ra", 120, 110, "R", { al: "r" }), at("Rb", 160, 44, "R", { al: "c" }), at("N1", 170, 178, "R″", { al: "r" }), at("N2", 230, 178, "R″", { al: "l" })],
              bonds: [bd("C", "N"), bd("C", "Ca", 2), bd("C", "R2"), bd("Ca", "Ra"), bd("Ca", "Rb"), bd("N", "N1"), bd("N", "N2")] },
            tx(340, 120, "+  H_3O^+", { size: 15 })),
          note: "Enamine = \"ene\" + \"amine\": N gắn trực tiếp vào carbon của C=C. Phản ứng thuận nghịch; enamine bị thuỷ phân trong H_3O^+ về carbonyl ban đầu (Klein 4e, §19.6–19.7; Smith 3e, §21.12).",
        }
      : {
          title: "Sản phẩm: imine (base Schiff)",
          scene: scene(520, 220,
            { atoms: [at("C", 170, 100, "C"), at("N", 170, 144, "N", { lp: [330] }), at("R1", 132, 78, "R", { al: "r" }), at("R2", 208, 78, "R′", { al: "l" }), at("R3", 140, 168, "R″", { al: "r" })],
              bonds: [bd("C", "N", 2), bd("C", "R1"), bd("C", "R2"), bd("N", "R3")] },
            tx(320, 120, "+  H_3O^+", { size: 15 })),
          note: "Imine tồn tại dạng đồng phân (E) và (Z). Với NH_2OH thu được oxime, với H_2NNH_2 thu được hydrazone, cơ chế tương tự (Solomons 11e, §16.8A–B).",
        },
  };
}

export const mechImine = amineMech("imine");
export const mechEnamine = amineMech("enamine");
