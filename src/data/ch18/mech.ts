// Cơ chế chương Enol và enolate (phản ứng ở carbon α).
import type { Atom, Mechanism } from "@/lib/chem/types";
import type { Frag } from "@/lib/chem/build";
import { at, bd, NEW, scene, tx } from "@/lib/chem/build";
import { hydronium, water } from "../ch16/mech-a";

const OMINUS = (lp = [30, 150, 210]): Partial<Atom> => ({ charge: "-", ca: 90, cd: 15, lp });

/* ---------- Khung carbonyl có carbon α ----------
   C carbonyl ở (x,y); O phía trên; R dưới-trái; Cα dưới-phải.
   Cα mang: Hα (hướng xuống, H có tính acid), R′ bên phải, H phía trên.
   id: pC, pO, pR, pA, pHa, pR2, pH2, pOH */
type Form = "keto" | "oxonium" | "enol" | "enolate";
interface KOpt {
  r?: string;
  /** nhóm thế bên phải và phía trên của Cα */
  r2?: string;
  h2?: string;
  /** còn Hα (dạng keto/oxonium) */
  hA?: boolean;
  aOpt?: Partial<Atom>;
  oOpt?: Partial<Atom>;
  r2Opt?: Partial<Atom>;
}
function kf(p: string, x: number, y: number, form: Form, o: KOpt = {}): Frag {
  const A = { x: x + 38, y: y + 22 };
  const atoms: Atom[] = [
    at(p + "C", x, y, "C"),
    at(p + "R", x - 38, y + 22, o.r ?? "R", { al: "r" }),
    at(p + "A", A.x, A.y, "C", o.aOpt),
    at(p + "R2", A.x + 44, A.y, o.r2 ?? "R′", { al: "l", ...o.r2Opt }),
    at(p + "H2", A.x, A.y - 44, o.h2 ?? "H", { al: "c" }),
  ];
  const dbl = form === "keto" || form === "oxonium";
  const bonds = [bd(p + "C", p + "R"), bd(p + "C", p + "A", dbl ? 1 : 2), bd(p + "A", p + "R2"), bd(p + "A", p + "H2")];
  if (form === "keto") atoms.push(at(p + "O", x, y - 44, "O", { lp: [40, 140], ...o.oOpt }));
  if (form === "oxonium") {
    atoms.push(at(p + "O", x, y - 44, "O", { charge: "+", ca: 30, cd: 15, lp: [90], ...o.oOpt }), at(p + "OH", x - 34, y - 70, "H"));
    bonds.push(bd(p + "O", p + "OH"));
  }
  if (form === "enol") {
    atoms.push(at(p + "O", x, y - 44, "O", { lp: [30, 330], ...o.oOpt }), at(p + "OH", x - 34, y - 70, "H"));
    bonds.push(bd(p + "O", p + "OH"));
  }
  if (form === "enolate") atoms.push(at(p + "O", x, y - 44, "O", { ...OMINUS([0, 90, 180]), ca: 135, ...o.oOpt }));
  bonds.push(bd(p + "C", p + "O", dbl ? 2 : 1));
  if (o.hA ?? dbl) {
    atoms.push(at(p + "Ha", A.x, A.y + 44, "H"));
    bonds.push(bd(p + "A", p + "Ha"));
  }
  return { atoms, bonds };
}

// Ion hydroxide / alkoxide: O⁻ ở (x,y), nhóm thế bên phải
const anion = (p: string, x: number, y: number, sub = "H", lp = [90, 180, 270]) => ({
  atoms: [at(p + "O", x, y, "O", { charge: "-", ca: 60, cd: 15, lp }), at(p + "S", x + 36, y + 18, sub, { al: "l" })],
  bonds: [bd(p + "O", p + "S")],
});
// Phân tử X–X nằm dọc: X1 ở (x,y), X2 ở (x, y+44)
const halogen = (p: string, x: number, y: number, X = "X") => ({
  atoms: [at(p + "1", x, y, X, { lp: [0, 90, 180] }), at(p + "2", x, y + 44, X, { lp: [0, 270, 180] })],
  bonds: [bd(p + "1", p + "2")],
});

/* =============== 1. Enol hoá xúc tác base =============== */
export const mechEnolBase: Mechanism = {
  title: "Enol hoá xúc tác base",
  conditions: "HO^- (hoặc RO^-), H_2O",
  steps: [
    {
      title: "Base tách Hα, tạo ion enolate",
      note: "Hα có pK_a ≈ 19–20, axit hơn nhiều so với H của alkane (pK_a ≈ 50) vì ion enolate được giải tỏa điện tích sang O.",
      scene: scene(520, 260, kf("k", 180, 120, "keto"), anion("b", 300, 210)),
      arrows: [
        { from: { lp: "bO", ang: 180 }, to: { atom: "kHa" }, bend: -24,
          action: "HO^- nhận proton Hα.",
          source: "Cặp electron không liên kết của O trong HO^-." },
        { from: { bond: "kA-kHa" }, to: { mid: ["kC", "kA"] }, bend: -26,
          action: "Cặp electron liên kết Cα–H tạo liên kết π C=C.",
          source: "Electron liên kết σ Cα–H." },
        { from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Electron π của C=O chuyển về O: tạo ion enolate (điện tích âm trên O).",
          source: "Electron π của liên kết C=O." },
      ],
    },
    {
      title: "O của enolate nhận proton của nước",
      note: "Enolate nhận proton ở C thì quay về dạng keto; nhận proton ở O thì tạo enol. Cả hai đều thuận nghịch.",
      scene: scene(520, 240, kf("e", 200, 150, "enolate"), water("w", 300, 80, [150, 210])),
      arrows: [
        { from: { lp: "eO", ang: 0 }, to: { atom: "wH1" }, bend: -20,
          action: "O^- của enolate nhận proton từ nước.",
          source: "Cặp electron không liên kết của O^- (sinh ra ở giai đoạn 1). H^+ lấy từ H_2O (dung môi)." },
        { from: { bond: "wO-wH1" }, to: { atom: "wO" }, bend: 18,
          action: "Liên kết O–H của nước đứt, tái tạo HO^- (xúc tác).",
          source: "Electron liên kết σ O–H của H_2O." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: enol",
    scene: scene(520, 200, kf("f", 180, 130, "enol"), tx(300, 135, "+  HO^-", { size: 15, anchor: "start" })),
    note: "Enol và enolate đều phẳng ở Cα, nên khi quay lại dạng keto, H gắn vào từ hai phía với xác suất như nhau: Cα bất đối bị racemic hoá.",
  },
};

/* =============== 2. Enol hoá xúc tác acid =============== */
export const mechEnolAcid: Mechanism = {
  title: "Enol hoá xúc tác acid",
  conditions: "H_3O^+ (xúc tác)",
  steps: [
    {
      title: "Proton hoá oxygen carbonyl",
      note: "Bước nhanh. Nhóm C=O^+H hút electron mạnh, làm Hα linh động hơn.",
      scene: scene(520, 240, kf("k", 180, 140, "keto"), hydronium("h", 236, 70)),
      arrows: [
        { from: { lp: "kO", ang: 40 }, to: { atom: "hH" }, bend: -22,
          action: "O carbonyl nhận proton.",
          source: "Cặp electron không liên kết của O carbonyl. H^+ lấy từ H_3O^+." },
        { from: { bond: "hH-hO" }, to: { atom: "hO" }, bend: 18,
          action: "H_3O^+ trở thành H_2O.",
          source: "Electron liên kết σ O–H của H_3O^+." },
      ],
    },
    {
      title: "Nước tách Hα, tạo enol",
      note: "Bước chậm (quyết định tốc độ).",
      scene: scene(520, 260, kf("k", 180, 120, "oxonium"), water("w", 300, 200, [150, 210])),
      arrows: [
        { from: { lp: "wO", ang: 180 }, to: { atom: "kHa" }, bend: -20,
          action: "Nước nhận proton Hα.",
          source: "Cặp electron không liên kết của O trong H_2O." },
        { from: { bond: "kA-kHa" }, to: { mid: ["kC", "kA"] }, bend: -26,
          action: "Cặp electron Cα–H tạo liên kết π C=C.",
          source: "Electron liên kết σ Cα–H." },
        { from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Electron π của C=O^+ chuyển về O, trung hoà điện tích; H_3O^+ được tái tạo.",
          source: "Electron π của liên kết C=O^+." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: enol",
    scene: scene(520, 200, kf("f", 180, 130, "enol"), tx(300, 135, "+  H_3O^+", { size: 15, anchor: "start" })),
    note: "Ở trạng thái cân bằng, dạng keto chiếm ưu thế với hợp chất monocarbonyl (acetone chỉ có khoảng 1,5×10^{-4}% enol) vì liên kết π C=O (≈ 364 kJ/mol) bền hơn π C=C (≈ 250 kJ/mol).",
  },
};

/* =============== 3. Halogen hoá α trong base =============== */
export const mechHalBase: Mechanism = {
  title: "Halogen hoá α trong môi trường base",
  conditions: "X_2 (Cl_2, Br_2, I_2), HO^-",
  steps: [
    {
      title: "Base tách Hα, tạo enolate (chậm)",
      note: "Tốc độ không phụ thuộc nồng độ X_2: halogen chỉ tham gia sau bước chậm này.",
      scene: scene(520, 260, kf("k", 180, 120, "keto"), anion("b", 300, 210)),
      arrows: [
        { from: { lp: "bO", ang: 180 }, to: { atom: "kHa" }, bend: -24,
          action: "HO^- nhận proton Hα.",
          source: "Cặp electron không liên kết của O trong HO^-." },
        { from: { bond: "kA-kHa" }, to: { mid: ["kC", "kA"] }, bend: -26,
          action: "Cặp electron Cα–H tạo liên kết π C=C.",
          source: "Electron liên kết σ Cα–H." },
        { from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Electron π của C=O chuyển về O: tạo enolate.",
          source: "Electron π của liên kết C=O." },
      ],
    },
    {
      title: "Enolate tấn công X₂ (nhanh)",
      scene: scene(520, 260, kf("e", 180, 120, "enolate"), halogen("x", 218, 196)),
      arrows: [
        { from: { lp: "eO", ang: 0 }, to: { mid: ["eC", "eO"] }, bend: -26,
          action: "Cặp electron của O^- quay lại tạo liên kết π C=O.",
          source: "Cặp electron không liên kết của O^- trong enolate." },
        { from: { bond: "eC-eA" }, to: { atom: "x1" }, bend: 24,
          action: "Electron π C=C tạo liên kết Cα–X.",
          source: "Electron π của liên kết C=C (Cα là tâm nucleophile)." },
        { from: { bond: "x1-x2" }, to: { atom: "x2" }, bend: -22,
          action: "Liên kết X–X đứt dị li, tách ion X^-.",
          source: "Electron liên kết σ X–X." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: α-halo ketone",
    scene: scene(520, 220, kf("f", 180, 120, "keto", { hA: false }), at("fX", 218, 186, "X", { color: NEW }), bd("fA", "fX"), tx(300, 125, "+  X^-  +  H_2O", { size: 15, anchor: "start" })),
    note: "X hút electron làm Hα còn lại axit hơn, nên phản ứng thế tiếp rất nhanh: khó dừng ở sản phẩm monohalogen. Base bị tiêu hao (gọi là \"base thúc đẩy\", không phải xúc tác).",
  },
};

/* =============== 4. Halogen hoá α trong acid =============== */
export const mechHalAcid: Mechanism = {
  title: "Halogen hoá α xúc tác acid",
  conditions: "X_2, CH_3COOH (hoặc H_3O^+)",
  steps: [
    {
      title: "Proton hoá oxygen carbonyl (nhanh)",
      scene: scene(520, 240, kf("k", 180, 140, "keto"), hydronium("h", 236, 70)),
      arrows: [
        { from: { lp: "kO", ang: 40 }, to: { atom: "hH" }, bend: -22,
          action: "O carbonyl nhận proton.",
          source: "Cặp electron không liên kết của O carbonyl. H^+ lấy từ acid (H_3O^+ hoặc HX)." },
        { from: { bond: "hH-hO" }, to: { atom: "hO" }, bend: 18,
          action: "H_3O^+ trở thành H_2O.",
          source: "Electron liên kết σ O–H của H_3O^+." },
      ],
    },
    {
      title: "Tạo enol (chậm)",
      scene: scene(520, 260, kf("k", 180, 120, "oxonium"), water("w", 300, 200, [150, 210])),
      arrows: [
        { from: { lp: "wO", ang: 180 }, to: { atom: "kHa" }, bend: -20,
          action: "Nước nhận proton Hα.",
          source: "Cặp electron không liên kết của O trong H_2O." },
        { from: { bond: "kA-kHa" }, to: { mid: ["kC", "kA"] }, bend: -26,
          action: "Cặp electron Cα–H tạo liên kết π C=C.",
          source: "Electron liên kết σ Cα–H." },
        { from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Electron π của C=O^+ chuyển về O: tạo enol.",
          source: "Electron π của liên kết C=O^+." },
      ],
    },
    {
      title: "Enol tấn công X₂ (nhanh)",
      scene: scene(520, 260, kf("e", 180, 120, "enol"), halogen("x", 218, 196)),
      arrows: [
        { from: { lp: "eO", ang: 0 }, to: { mid: ["eC", "eO"] }, bend: -26,
          action: "Cặp electron của O tạo liên kết π C=O^+.",
          source: "Cặp electron không liên kết của O trong nhóm –OH của enol." },
        { from: { bond: "eC-eA" }, to: { atom: "x1" }, bend: 24,
          action: "Electron π C=C tạo liên kết Cα–X.",
          source: "Electron π của liên kết C=C trong enol." },
        { from: { bond: "x1-x2" }, to: { atom: "x2" }, bend: -22,
          action: "Liên kết X–X đứt, tách ion X^-.",
          source: "Electron liên kết σ X–X." },
      ],
    },
    {
      title: "Tách proton khỏi O",
      scene: scene(520, 240,
        kf("k", 180, 130, "oxonium", { hA: false }), at("kX", 218, 196, "X", { color: NEW }), bd("kA", "kX"),
        at("bX", 80, 40, "X", { charge: "-", ca: 90, cd: 14, lp: [0, 180, 270] }),
      ),
      arrows: [
        { from: { lp: "bX", ang: 0 }, to: { atom: "kOH" }, bend: -18,
          action: "X^- nhận proton gắn trên O^+.",
          source: "Cặp electron không liên kết của X^- (sinh ra ở giai đoạn 3)." },
        { from: { bond: "kO-kOH" }, to: { atom: "kO" }, bend: 18,
          action: "Cặp electron O–H ở lại trên O, trung hoà điện tích.",
          source: "Electron liên kết σ O–H." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: α-halo ketone",
    scene: scene(520, 220, kf("f", 180, 120, "keto", { hA: false }), at("fX", 218, 186, "X", { color: NEW }), bd("fA", "fX"), tx(300, 125, "+  HX", { size: 15, anchor: "start" })),
    note: "Trong acid, nhóm X hút electron làm O khó proton hoá hơn, nên enol hoá lần hai chậm: dừng được ở sản phẩm monohalogen. Ketone bất đối xứng bị halogen hoá chủ yếu ở Cα nhiều nhóm thế hơn (qua enol bền hơn).",
  },
};

/* =============== 5. Phản ứng haloform =============== */
export const mechHaloform: Mechanism = {
  title: "Phản ứng haloform",
  conditions: "3 X_2, HO^- (dư)",
  steps: [
    {
      title: "Tạo enolate ở nhóm CH₃",
      scene: scene(520, 260, kf("k", 180, 120, "keto", { r2: "H", h2: "H" }), anion("b", 300, 210)),
      arrows: [
        { from: { lp: "bO", ang: 180 }, to: { atom: "kHa" }, bend: -24,
          action: "HO^- nhận proton của nhóm CH_3.",
          source: "Cặp electron không liên kết của O trong HO^-." },
        { from: { bond: "kA-kHa" }, to: { mid: ["kC", "kA"] }, bend: -26,
          action: "Cặp electron C–H tạo liên kết π C=C.",
          source: "Electron liên kết σ C–H." },
        { from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Electron π của C=O chuyển về O: tạo enolate.",
          source: "Electron π của liên kết C=O." },
      ],
    },
    {
      title: "Enolate tấn công X₂ (lặp lại thêm 2 lần)",
      note: "Mỗi X gắn vào làm H còn lại trên cùng carbon axit hơn, nên cả 3 H của nhóm CH_3 lần lượt bị thế: tạo R–CO–CX_3.",
      scene: scene(520, 260, kf("e", 180, 120, "enolate", { r2: "H", h2: "H" }), halogen("x", 218, 196)),
      arrows: [
        { from: { lp: "eO", ang: 0 }, to: { mid: ["eC", "eO"] }, bend: -26,
          action: "Cặp electron của O^- tạo lại liên kết π C=O.",
          source: "Cặp electron không liên kết của O^- trong enolate." },
        { from: { bond: "eC-eA" }, to: { atom: "x1" }, bend: 24,
          action: "Electron π C=C tạo liên kết C–X.",
          source: "Electron π của liên kết C=C." },
        { from: { bond: "x1-x2" }, to: { atom: "x2" }, bend: -22,
          action: "Liên kết X–X đứt, tách X^-.",
          source: "Electron liên kết σ X–X." },
      ],
    },
    {
      title: "HO⁻ cộng vào carbon carbonyl",
      scene: scene(520, 240,
        kf("t", 200, 140, "keto", { hA: false, r2: "X", h2: "X", aOpt: { label: "C" } }), at("tX3", 238, 206, "X"), bd("tA", "tX3"),
        anion("b", 70, 70),
      ),
      arrows: [
        { from: { lp: "bO", ang: 270 }, to: { atom: "tC" }, bend: 30,
          action: "HO^- tạo liên kết với C carbonyl.",
          source: "Cặp electron không liên kết của HO^- (base dùng dư)." },
        { from: { bond: "tC-tO" }, to: { atom: "tO" }, bend: 22,
          action: "Electron π C=O chuyển về O, tạo trung gian tứ diện.",
          source: "Electron π của liên kết C=O." },
      ],
    },
    {
      title: "Tách ion ⁻CX₃",
      note: "Hiếm gặp: carbanion làm nhóm rời. ^-CX_3 đủ bền nhờ 3 nguyên tử X hút electron (CHCl_3 có pK_a = 13,6).",
      scene: scene(520, 240,
        at("C", 200, 130, "C"), at("O", 200, 86, "O", { charge: "-", ca: 30, cd: 15, lp: [90, 150, 210] }),
        at("R", 156, 130, "R", { al: "r" }), at("OH", 200, 174, "OH", { al: "l", color: NEW }),
        at("A", 252, 130, "C"), at("X1", 252, 86, "X"), at("X2", 296, 130, "X"), at("X3", 252, 174, "X"),
        bd("C", "O"), bd("C", "R"), bd("C", "OH"), bd("C", "A"), bd("A", "X1"), bd("A", "X2"), bd("A", "X3"),
      ),
      arrows: [
        { from: { lp: "O", ang: 150 }, to: { mid: ["C", "O"] }, bend: 26,
          action: "Cặp electron của O^- tạo lại liên kết π C=O.",
          source: "Cặp electron không liên kết của O^- trong trung gian tứ diện." },
        { from: { bond: "C-A" }, to: { atom: "A" }, bend: -24,
          action: "Liên kết C–C đứt, ^-CX_3 tách ra mang theo cặp electron.",
          source: "Electron liên kết σ C–C." },
      ],
    },
    {
      title: "Trao đổi proton",
      scene: scene(520, 220,
        at("C", 150, 140, "C"), at("O", 150, 96, "O", { lp: [40, 140] }), at("R", 112, 162, "R", { al: "r" }),
        at("O2", 188, 162, "O", { lp: [270, 330] }), at("H", 226, 140, "H"),
        bd("C", "O", 2), bd("C", "R"), bd("C", "O2"), bd("O2", "H"),
        at("A", 300, 140, "C", { charge: "-", ca: 90, cd: 15, lp: [180] }), at("X1", 340, 116, "X"), at("X2", 340, 164, "X"), at("X3", 300, 184, "X"),
        bd("A", "X1"), bd("A", "X2"), bd("A", "X3"),
      ),
      arrows: [
        { from: { lp: "A", ang: 180 }, to: { atom: "H" }, bend: 20,
          action: "^-CX_3 nhận proton của nhóm –COOH, tạo haloform CHX_3.",
          source: "Cặp electron không liên kết trên C của ^-CX_3." },
        { from: { bond: "O2-H" }, to: { atom: "O2" }, bend: 18,
          action: "Cặp electron O–H ở lại trên O: tạo ion carboxylate.",
          source: "Electron liên kết σ O–H của carboxylic acid." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: carboxylate + haloform",
    scene: scene(520, 200,
      at("C", 150, 120, "C"), at("O", 150, 76, "O", { lp: [40, 140] }), at("R", 112, 142, "R", { al: "r" }),
      at("O2", 188, 142, "O", { charge: "-", ca: 0, cd: 14, color: NEW }), bd("C", "O", 2), bd("C", "R"), bd("C", "O2"),
      tx(240, 125, "+  CHX_3", { size: 15, anchor: "start" }),
    ),
    note: "Với X = I, iodoform CHI_3 là kết tủa vàng: dùng nhận biết methyl ketone (R–CO–CH_3) và alcohol R–CH(OH)–CH_3.",
  },
};

/* =============== 6. Hell–Volhard–Zelinski =============== */
export const mechHVZ: Mechanism = {
  title: "Phản ứng Hell–Volhard–Zelinski (HVZ)",
  conditions: "Br_2, P (tạo PBr_3); sau đó H_2O",
  steps: [
    {
      title: "Enol của acyl bromide tấn công Br₂",
      note: "PBr_3 chuyển RCOOH thành acyl bromide. Acyl bromide không có H linh động trên O nên enol hoá được (xúc tác HBr), còn carboxylic acid thì bị tách H của –COOH trước.",
      scene: scene(520, 260, kf("e", 180, 120, "enol", { r: "Br", h2: "H" }), halogen("x", 218, 196, "Br")),
      arrows: [
        { from: { lp: "eO", ang: 0 }, to: { mid: ["eC", "eO"] }, bend: -26,
          action: "Cặp electron của O tạo liên kết π C=O^+.",
          source: "Cặp electron không liên kết của O trong nhóm –OH của enol." },
        { from: { bond: "eC-eA" }, to: { atom: "x1" }, bend: 24,
          action: "Electron π C=C tạo liên kết Cα–Br.",
          source: "Electron π của liên kết C=C trong enol." },
        { from: { bond: "x1-x2" }, to: { atom: "x2" }, bend: -22,
          action: "Liên kết Br–Br đứt, tách Br^-.",
          source: "Electron liên kết σ Br–Br." },
      ],
    },
    {
      title: "Tách proton khỏi O",
      scene: scene(520, 240,
        kf("k", 180, 130, "oxonium", { hA: false, r: "Br" }), at("kX", 218, 196, "Br", { color: NEW }), bd("kA", "kX"),
        at("bX", 76, 40, "Br", { charge: "-", ca: 90, cd: 15, lp: [0, 180, 270] }),
      ),
      arrows: [
        { from: { lp: "bX", ang: 0 }, to: { atom: "kOH" }, bend: -18,
          action: "Br^- nhận proton gắn trên O^+, tạo HBr.",
          source: "Cặp electron không liên kết của Br^-." },
        { from: { bond: "kO-kOH" }, to: { atom: "kO" }, bend: 18,
          action: "Cặp electron O–H ở lại trên O.",
          source: "Electron liên kết σ O–H." },
      ],
    },
  ],
  final: {
    title: "α-bromo acyl bromide → α-bromo acid",
    scene: scene(560, 200,
      kf("f", 120, 120, "keto", { hA: false, r: "Br" }), at("fX", 158, 186, "Br", { color: NEW }), bd("fA", "fX"),
      tx(250, 125, "H_2O ⟶  R′–CHBr–COOH  +  HBr", { size: 15, anchor: "start" }),
    ),
    note: "Bước cuối là thuỷ phân acyl bromide (thế acyl). Dùng dư Br_2 thu được α,α-dibromo acid.",
  },
};

/* =============== 7. Alkyl hoá qua enolate lithium (LDA) =============== */
export const mechLDA: Mechanism = {
  title: "Alkyl hoá ketone qua enolate lithium",
  conditions: "1) LDA, THF, −78 °C; 2) R″–X (bậc I)",
  steps: [
    {
      title: "LDA tách Hα, tạo enolate lithium",
      note: "LDA là base rất mạnh (pK_a của (i-Pr)_2NH ≈ 38) nên cân bằng chuyển hẳn sang enolate. LDA cồng kềnh nên tách H ở Cα ít nhóm thế hơn (enolate động học).",
      scene: scene(540, 260,
        kf("k", 180, 120, "keto"),
        at("N", 300, 210, "N", { charge: "-", ca: 90, cd: 15, lp: [150, 210] }), at("N1", 336, 188, "i-Pr", { al: "l" }), at("N2", 336, 232, "i-Pr", { al: "l" }),
        bd("N", "N1"), bd("N", "N2"), tx(296, 250, "Li^+", { size: 13 }),
      ),
      arrows: [
        { from: { lp: "N", ang: 180 }, to: { atom: "kHa" }, bend: -24,
          action: "N^- của LDA nhận proton Hα.",
          source: "Cặp electron không liên kết trên N của ion diisopropylamide." },
        { from: { bond: "kA-kHa" }, to: { mid: ["kC", "kA"] }, bend: -26,
          action: "Cặp electron Cα–H tạo liên kết π C=C.",
          source: "Electron liên kết σ Cα–H." },
        { from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Electron π C=O chuyển về O: tạo enolate lithium (O^- Li^+).",
          source: "Electron π của liên kết C=O." },
      ],
    },
    {
      title: "Enolate tấn công alkyl halide (SN2)",
      note: "Chỉ dùng halide methyl, bậc I, allyl, benzyl. Halide bậc II, III chủ yếu bị tách (E2) vì enolate là base mạnh.",
      scene: scene(540, 280,
        kf("e", 180, 120, "enolate"),
        at("M", 218, 200, "CH2R″", { al: "l" }), at("X", 218, 248, "X", { lp: [0, 180, 270] }), bd("M", "X"),
      ),
      arrows: [
        { from: { lp: "eO", ang: 0 }, to: { mid: ["eC", "eO"] }, bend: -26,
          action: "Cặp electron của O^- tạo lại liên kết π C=O.",
          source: "Cặp electron không liên kết của O^- trong enolate." },
        { from: { bond: "eC-eA" }, to: { atom: "M" }, bend: 24,
          action: "Electron π C=C tấn công carbon mang halogen từ phía đối diện nhóm rời.",
          source: "Electron π của liên kết C=C (Cα nucleophile)." },
        { from: { bond: "M-X" }, to: { atom: "X" }, bend: -22,
          action: "Liên kết C–X đứt, tách X^-.",
          source: "Electron liên kết σ C–X." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: ketone được alkyl hoá ở Cα",
    scene: scene(520, 220, kf("f", 180, 120, "keto", { hA: false }), at("fM", 218, 186, "CH2R″", { al: "l", color: NEW }), bd("fA", "fM"), tx(320, 125, "+  LiX", { size: 15, anchor: "start" })),
  },
};

/* =============== 8–9. Alkyl hoá hợp chất methylene hoạt động =============== */
function activeMethylene(kind: "aceto" | "malon"): Mechanism {
  const left = kind === "aceto" ? "H3C" : "EtO";
  const name = kind === "aceto" ? "ethyl acetoacetate" : "diethyl malonate";
  // khung Z–C(=O)–CH(H)–C(=O)–OEt; C1 (180,130), Cα (220,152), C2 (260,130)
  const core = (p: string, form: "keto" | "enolate", hA = true, sub?: string) => {
    const atoms: Atom[] = [
      at(p + "C1", 180, 130, "C"), at(p + "L", 142, 152, left, { al: "r" }),
      at(p + "A", 220, 152, "C", form === "enolate" ? {} : {}),
      at(p + "C2", 260, 130, "C"), at(p + "O2", 260, 86, "O", { lp: [40, 140] }), at(p + "E", 298, 152, "OEt", { al: "l" }),
    ];
    const bonds = [bd(p + "C1", p + "L"), bd(p + "C1", p + "A", form === "enolate" ? 2 : 1), bd(p + "A", p + "C2"), bd(p + "C2", p + "O2", 2), bd(p + "C2", p + "E")];
    if (form === "keto") atoms.push(at(p + "O1", 180, 86, "O", { lp: [40, 140] }));
    else atoms.push(at(p + "O1", 180, 86, "O", { charge: "-", ca: 135, cd: 15, lp: [0, 90, 180] }));
    bonds.push(bd(p + "C1", p + "O1", form === "keto" ? 2 : 1));
    if (hA) { atoms.push(at(p + "Ha", 220, 196, "H")); bonds.push(bd(p + "A", p + "Ha")); }
    if (sub) { atoms.push(at(p + "S", 220, 196, sub, { al: "l", color: NEW })); bonds.push(bd(p + "A", p + "S")); }
    if (form === "keto" && hA) { atoms.push(at(p + "H2", 220, 108, "H")); bonds.push(bd(p + "A", p + "H2")); }
    if (form === "keto" && !hA) { atoms.push(at(p + "H2", 220, 108, "H")); bonds.push(bd(p + "A", p + "H2")); }
    if (form === "enolate") { atoms.push(at(p + "H2", 220, 108, "H")); bonds.push(bd(p + "A", p + "H2")); }
    return { atoms, bonds };
  };
  return {
    title: kind === "aceto" ? "Alkyl hoá ethyl acetoacetate" : "Alkyl hoá diethyl malonate",
    conditions: "1) NaOEt, EtOH; 2) R–X (bậc I)",
    steps: [
      {
        title: "EtO⁻ tách H của nhóm CH₂ giữa hai C=O",
        note: `H nằm giữa hai nhóm C=O có pK_a ≈ ${kind === "aceto" ? "11" : "13"}, nên base yếu hơn LDA như EtO^- cũng tách gần hoàn toàn. Dùng NaOEt (cùng gốc Et với ester) để tránh chuyển vị ester.`,
        scene: scene(540, 270, core("k", "keto"), anion("b", 330, 220, "Et")),
        arrows: [
          { from: { lp: "bO", ang: 180 }, to: { atom: "kHa" }, bend: -24,
            action: "EtO^- nhận proton của nhóm CH_2.",
            source: "Cặp electron không liên kết của O trong ion ethoxide (từ NaOEt)." },
          { from: { bond: "kA-kHa" }, to: { mid: ["kC1", "kA"] }, bend: -26,
            action: "Cặp electron C–H tạo liên kết π C=C.",
            source: "Electron liên kết σ Cα–H." },
          { from: { bond: "kC1-kO1" }, to: { atom: "kO1" }, bend: -22,
            action: "Electron π C=O chuyển về O. Điện tích âm còn được giải tỏa sang O của nhóm C=O thứ hai.",
            source: "Electron π của liên kết C=O." },
        ],
      },
      {
        title: "Enolate tấn công alkyl halide (SN2)",
        note: "Dùng halide methyl, bậc I, allyl, benzyl; bậc II hiệu suất thấp, bậc III chỉ cho sản phẩm tách.",
        scene: scene(540, 290, core("e", "enolate", false), at("M", 220, 210, "CH2R", { al: "l" }), at("X", 220, 256, "X", { lp: [0, 180, 270] }), bd("M", "X")),
        arrows: [
          { from: { lp: "eO1", ang: 0 }, to: { mid: ["eC1", "eO1"] }, bend: -26,
            action: "Cặp electron của O^- tạo lại liên kết π C=O.",
            source: `Cặp electron không liên kết của O^- trong enolate của ${name}.` },
          { from: { bond: "eC1-eA" }, to: { atom: "M" }, bend: 24,
            action: "Electron π C=C tấn công carbon mang halogen.",
            source: "Electron π của liên kết C=C (Cα nucleophile)." },
          { from: { bond: "M-X" }, to: { atom: "X" }, bend: -22,
            action: "Liên kết C–X đứt, tách X^-.",
            source: "Electron liên kết σ C–X." },
        ],
      },
    ],
    final: {
      title: kind === "aceto" ? "Sản phẩm: ethyl 2-alkylacetoacetate" : "Sản phẩm: diethyl alkylmalonate",
      scene: scene(540, 220, core("f", "keto", false, "CH2R"), tx(370, 135, "+  NaX", { size: 15, anchor: "start" })),
      note: kind === "aceto"
        ? "Còn 1 H linh động: có thể alkyl hoá lần hai (thường dùng t-BuOK, base mạnh hơn). Thuỷ phân rồi đun nóng (decarboxyl hoá) cho methyl ketone."
        : "Còn 1 H linh động: có thể alkyl hoá lần hai. Thuỷ phân rồi đun nóng (decarboxyl hoá) cho acetic acid thế.",
    },
  };
}
export const mechAcetoAlk = activeMethylene("aceto");
export const mechMalonAlk = activeMethylene("malon");

/* =============== 10–11. Phản ứng enamine Stork =============== */
// Enamine: C1 (170,150) gắn N phía dưới; Cα (210,128) phía trên-phải.
const enamine = (p: string, charged = false, newSub?: string) => {
  const atoms: Atom[] = [
    at(p + "C1", 170, 150, "C"), at(p + "R", 130, 128, "R", { al: "r" }),
    at(p + "N", 170, 194, "N", charged ? { charge: "+", ca: 0, cd: 14 } : { lp: [0] }),
    at(p + "N1", 140, 218, "R″", { al: "r" }), at(p + "N2", 200, 218, "R″", { al: "l" }),
    at(p + "A", 210, 128, "C"), at(p + "R2", 210, 84, "R′", { al: "c" }),
  ];
  const bonds = [bd(p + "C1", p + "R"), bd(p + "C1", p + "N", charged ? 2 : 1), bd(p + "N", p + "N1"), bd(p + "N", p + "N2"),
    bd(p + "C1", p + "A", charged ? 1 : 2), bd(p + "A", p + "R2")];
  atoms.push(at(p + "H", charged ? 180 : 246, charged ? 96 : 106, "H"));
  bonds.push(bd(p + "A", p + "H"));
  if (newSub) { atoms.push(at(p + "S", 252, 140, newSub, { al: "l", color: NEW })); bonds.push(bd(p + "A", p + "S")); }
  return { atoms, bonds };
};

export const mechStorkAcyl: Mechanism = {
  title: "Acyl hoá enamine (Stork)",
  conditions: "1) R‴COCl; 2) H_3O^+",
  steps: [
    {
      title: "Cα của enamine cộng vào carbon acyl",
      note: "Cặp electron của N đẩy vào liên kết C=C nên Cα giàu electron, đóng vai trò như Cα của enolate nhưng trung hoà điện tích.",
      scene: scene(560, 260, enamine("n"),
        at("C", 300, 150, "C"), at("O", 300, 194, "O", { lp: [200, 340] }), at("Cl", 338, 128, "Cl", { lp: [0] }), at("Rq", 300, 106, "R‴", { al: "c" }),
        bd("C", "O", 2), bd("C", "Cl"), bd("C", "Rq"),
      ),
      arrows: [
        { from: { lp: "nN", ang: 0 }, to: { mid: ["nC1", "nN"] }, bend: 24,
          action: "Cặp electron của N tạo liên kết π C=N^+.",
          source: "Cặp electron không liên kết trên N của enamine." },
        { from: { bond: "nC1-nA" }, to: { atom: "C" }, bend: 30,
          action: "Electron π C=C tạo liên kết Cα–C(acyl).",
          source: "Electron π của liên kết C=C (Cα nucleophile)." },
        { from: { bond: "C-O" }, to: { atom: "O" }, bend: -22,
          action: "Electron π C=O chuyển về O, tạo trung gian tứ diện.",
          source: "Electron π của liên kết C=O trong acyl chloride." },
      ],
    },
    {
      title: "Tách Cl⁻, tạo lại C=O",
      scene: scene(560, 260, enamine("n", true),
        at("C", 270, 150, "C"), at("O", 270, 194, "O", { charge: "-", ca: 0, cd: 15, lp: [150, 210, 270] }), at("Cl", 314, 150, "Cl", { lp: [0, 90, 270] }), at("Rq", 270, 106, "R‴", { al: "c" }),
        bd("nA", "C"), bd("C", "O"), bd("C", "Cl"), bd("C", "Rq"),
      ),
      arrows: [
        { from: { lp: "O", ang: 150 }, to: { mid: ["C", "O"] }, bend: -24,
          action: "Cặp electron của O^- tạo lại liên kết π C=O.",
          source: "Cặp electron không liên kết của O^- trong trung gian tứ diện." },
        { from: { bond: "C-Cl" }, to: { atom: "Cl" }, bend: -22,
          action: "Liên kết C–Cl đứt, tách Cl^-.",
          source: "Electron liên kết σ C–Cl (Cl^- là nhóm rời tốt)." },
      ],
    },
  ],
  final: {
    title: "Ion iminium → (H₃O⁺) → 1,3-diketone",
    scene: scene(600, 220,
      at("C1", 120, 120, "C"), at("O1", 120, 76, "O", { lp: [40, 140] }), at("R", 82, 142, "R", { al: "r" }),
      at("A", 158, 142, "CH", { al: "l" }), at("R2", 158, 186, "R′", { al: "c" }),
      at("C2", 206, 120, "C"), at("O2", 206, 76, "O", { lp: [40, 140], color: NEW }), at("Rq", 244, 142, "R‴", { al: "l", color: NEW }),
      bd("C1", "O1", 2), bd("C1", "R"), bd("C1", "A"), bd("A", "R2"), bd("A", "C2"), bd("C2", "O2", 2), bd("C2", "Rq"),
      tx(300, 125, "+  R″_2NH_2^+", { size: 15, anchor: "start" }),
    ),
    note: "Thuỷ phân ion iminium trong H_3O^+ (ngược với tạo imine) trả lại nhóm C=O. Kết quả: acyl hoá Cα của ketone ban đầu.",
  },
};

export const mechStorkAlk: Mechanism = {
  title: "Alkyl hoá enamine (Stork)",
  conditions: "1) R‴–X (allyl, benzyl, α-halo ester); 2) H_3O^+",
  steps: [
    {
      title: "Cα của enamine tấn công alkyl halide (SN2)",
      note: "Dùng halide hoạt động: allyl, benzyl, α-halo ester, methyl. Có thể tạo sản phẩm N-alkyl, nhưng với halide allyl/benzyl đun nóng sẽ chuyển thành sản phẩm C-alkyl.",
      scene: scene(560, 260, enamine("n"),
        at("M", 300, 128, "CH2R‴", { al: "l" }), at("X", 300, 84, "X", { lp: [0, 90, 180] }), bd("M", "X"),
      ),
      arrows: [
        { from: { lp: "nN", ang: 0 }, to: { mid: ["nC1", "nN"] }, bend: 24,
          action: "Cặp electron của N tạo liên kết π C=N^+.",
          source: "Cặp electron không liên kết trên N của enamine." },
        { from: { bond: "nC1-nA" }, to: { atom: "M" }, bend: 30,
          action: "Electron π C=C tạo liên kết Cα–C với carbon mang halogen.",
          source: "Electron π của liên kết C=C (Cα nucleophile)." },
        { from: { bond: "M-X" }, to: { atom: "X" }, bend: -22,
          action: "Liên kết C–X đứt, tách X^-.",
          source: "Electron liên kết σ C–X." },
      ],
    },
  ],
  final: {
    title: "Ion iminium → (H₃O⁺) → ketone alkyl hoá ở Cα",
    scene: scene(600, 220,
      at("C1", 140, 120, "C"), at("O1", 140, 76, "O", { lp: [40, 140] }), at("R", 102, 142, "R", { al: "r" }),
      at("A", 178, 142, "CH", { al: "l" }), at("R2", 178, 186, "R′", { al: "c" }), at("S", 230, 120, "CH2R‴", { al: "l", color: NEW }),
      bd("C1", "O1", 2), bd("C1", "R"), bd("C1", "A"), bd("A", "R2"), bd("A", "S"),
      tx(330, 125, "+  R″_2NH_2^+", { size: 15, anchor: "start" }),
    ),
    note: "Enamine là \"đương lượng tổng hợp\" của enolate: cho cùng sản phẩm alkyl hoá nhưng không cần base mạnh.",
  },
};
