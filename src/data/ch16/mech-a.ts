import type { Mechanism } from "@/lib/chem/types";
import { at, bd, carbonyl, NEW, rx, scene, tetra, tx } from "@/lib/chem/build";

/* ---------- Phân tử nhỏ dùng lại ---------- */
// EtO–H nằm ngang: H ở (x,y), O ở (x+34,y), Et chếch lên phải
const ethanol = (p: string, x: number, y: number) => ({
  atoms: [at(p + "H", x, y, "H"), at(p + "O", x + 34, y, "O", { lp: [100, 300] }), at(p + "Et", x + 64, y - 18, "Et", { al: "l" })],
  bonds: [bd(p + "H", p + "O"), bd(p + "O", p + "Et")],
});

// H–O⁺H₂ (ion hydronium): H chuyển đi ở (x,y)
export const hydronium = (p: string, x: number, y: number) => ({
  atoms: [
    at(p + "H", x, y, "H"),
    at(p + "O", x + 34, y, "O", { charge: "+", ca: 112, cd: 15, lp: [0] }),
    at(p + "H2", x + 54, y - 26, "H"),
    at(p + "H3", x + 54, y + 26, "H"),
  ],
  bonds: [bd(p + "H", p + "O"), bd(p + "O", p + "H2"), bd(p + "O", p + "H3")],
});

// Nước: O ở (x,y), hai H bên phải-trên/dưới
export const water = (p: string, x: number, y: number, lp = [150, 210], flip = false) => ({
  atoms: [at(p + "O", x, y, "O", { lp }), at(p + "H1", x + (flip ? -22 : 22), y - 26, "H"), at(p + "H2", x + (flip ? -22 : 22), y + 26, "H")],
  bonds: [bd(p + "O", p + "H1"), bd(p + "O", p + "H2")],
});

/* ================= 1. Khử bằng NaBH4 ================= */
export const mechNaBH4: Mechanism = {
  title: "Khử aldehyde/ketone bằng NaBH₄ trong ethanol",
  conditions: "NaBH_4, EtOH (dung môi proton), 0–25 °C",
  steps: [
    {
      title: "Chuyển ion hydride vào carbon carbonyl",
      note: "BH_4^- không chứa H^- tự do; nó đóng vai trò nguồn cung cấp hydride. Carbon carbonyl mang điện tích dương riêng phần (δ+) nên là trung tâm electrophile.",
      scene: scene(
        520, 220,
        at("B", 110, 120, "B", { charge: "-", ca: 135, cd: 15 }),
        at("H1", 110, 78, "H"), at("H2", 68, 120, "H"), at("H3", 110, 162, "H"), at("Ht", 152, 120, "H", { color: NEW }),
        bd("B", "H1"), bd("B", "H2"), bd("B", "H3"), bd("B", "Ht"),
        tx(62, 200, "Na^+", { size: 14, color: "#64748b" }),
        carbonyl("k", 320, 140),
        tx(352, 98, "δ−", { size: 12, color: "#64748b", italic: true }),
        tx(342, 132, "δ+", { size: 12, color: "#64748b", italic: true }),
      ),
      arrows: [
        {
          from: { bond: "B-Ht" }, to: { atom: "kC" }, bend: -45,
          action: "Cặp electron của liên kết B–H mang theo nguyên tử H sang carbon carbonyl, tạo liên kết C–H mới (chuyển ion hydride H^-).",
          source: "Cặp electron σ của liên kết B–H trong anion BH_4^- (từ NaBH_4). B kém âm điện hơn H nên liên kết B–H phân cực về phía H.",
        },
        {
          from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Cặp electron π của C=O chuyển hẳn về O, tạo anion alkoxide; carbon chuyển từ sp^2 (phẳng) sang sp^3 (tứ diện).",
          source: "Electron π của chính liên kết C=O, vốn phân cực về phía O vì O âm điện hơn C.",
        },
      ],
    },
    {
      title: "Proton hoá alkoxide bằng dung môi ethanol",
      note: "Alkoxide là base mạnh (pK_a của alcohol ≈ 16–18) nên lấy proton của dung môi.",
      scene: scene(
        520, 220,
        tetra("t", 150, 125, { label: "O", o: { charge: "-", ca: 145, cd: 17, lp: [10, 100, 190] } }, "R", "R′", { label: "H", o: { color: NEW } }),
        ethanol("e", 260, 81),
        tx(130, 205, "alkoxide", { size: 12, color: "#64748b", italic: true }),
      ),
      arrows: [
        {
          from: { lp: "tU", ang: 10 }, to: { atom: "eH" }, bend: -22,
          action: "Cặp electron tự do của O mang điện tích âm tấn công nguyên tử H của ethanol, tạo liên kết O–H.",
          source: "Cặp electron không liên kết trên O^- của alkoxide (sinh ra ở giai đoạn 1). H^+ lấy từ phân tử dung môi EtO–H.",
        },
        {
          from: { bond: "eH-eO" }, to: { atom: "eO" }, bend: 18,
          action: "Cặp electron liên kết O–H của ethanol chuyển về O, giải phóng ion ethoxide EtO^-.",
          source: "Electron của liên kết σ O–H trong phân tử ethanol.",
        },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: alcohol",
    scene: scene(
      520, 220,
      tetra("t", 170, 120, "OH", "R", "R′", { label: "H", o: { color: NEW } }),
      tx(300, 125, "+   EtO^-", { size: 16 }),
    ),
    note: "Aldehyde (R′ = H) tạo alcohol bậc I, ketone tạo alcohol bậc II. Một BH_4^- có thể chuyển lần lượt cả bốn hydride (Solomons 11e, §12.3). Với LiAlH_4 phải dùng ether khan, sau đó mới thêm H_2O/H_3O^+ để proton hoá, vì LiAlH_4 phản ứng mãnh liệt với nước.",
  },
};

/* ================= 2. Cộng Grignard ================= */
export const mechGrignard: Mechanism = {
  title: "Cộng hợp chất Grignard vào aldehyde/ketone",
  conditions: "1) R″MgBr, ether khan (Et_2O hoặc THF); 2) H_3O^+",
  steps: [
    {
      title: "Carbon nucleophile tấn công carbon carbonyl",
      note: "Liên kết C–Mg phân cực mạnh về phía C (C âm điện hơn Mg), nên nhóm R″ có tính chất như một carbanion. Mg^{2+} đồng thời phối trí với O carbonyl (vai trò acid Lewis), làm C=O dễ bị tấn công hơn.",
      scene: scene(
        520, 220,
        at("Rg", 150, 140, "R″", { color: NEW, al: "c" }),
        at("Mg", 100, 140, "BrMg", { al: "r" }),
        bd("Rg", "Mg"),
        carbonyl("k", 330, 140),
        tx(152, 122, "δ−", { size: 12, color: "#64748b", italic: true }),
        tx(90, 122, "δ+", { size: 12, color: "#64748b", italic: true }),
      ),
      arrows: [
        {
          from: { bond: "Rg-Mg" }, to: { atom: "kC" }, bend: -50,
          action: "Cặp electron liên kết C–Mg mang nhóm R″ sang carbon carbonyl, tạo liên kết C–C mới.",
          source: "Cặp electron σ của liên kết C–Mg trong thuốc thử Grignard R″MgBr (điều chế từ R″Br + Mg trong ether khan).",
        },
        {
          from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Cặp electron π của C=O chuyển về O, tạo magnesium alkoxide (O^- ··· ^+MgBr).",
          source: "Electron π của liên kết C=O.",
        },
      ],
    },
    {
      title: "Thuỷ phân bằng acid loãng (bước 2, H₃O⁺)",
      note: "Bước này thực hiện riêng sau khi phản ứng cộng kết thúc, vì Grignard bị nước/acid phá huỷ ngay.",
      scene: scene(
        520, 220,
        tetra("t", 150, 125, { label: "O", o: { charge: "-", ca: 145, cd: 17, lp: [10, 100, 190] } }, "R", "R′", { label: "R″", o: { color: NEW } }),
        tx(118, 70, "^+MgBr", { size: 13, color: "#6a3fa0", anchor: "end" }),
        { ...hydronium("h", 250, 81) },
      ),
      arrows: [
        {
          from: { lp: "tU", ang: 10 }, to: { atom: "hH" }, bend: -22,
          action: "Cặp electron tự do của O^- (alkoxide) nhận proton, tạo nhóm –OH.",
          source: "Cặp electron không liên kết của O^- sinh ra ở giai đoạn 1. H^+ lấy từ ion H_3O^+ của dung dịch acid loãng thêm vào ở bước 2.",
        },
        {
          from: { bond: "hH-hO" }, to: { atom: "hO" }, bend: 18,
          action: "Cặp electron liên kết H–O chuyển về O, ion H_3O^+ trở thành phân tử H_2O.",
          source: "Electron liên kết σ O–H của H_3O^+.",
        },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: alcohol có thêm mạch carbon",
    scene: scene(520, 220, tetra("t", 170, 120, "OH", "R", "R′", { label: "R″", o: { color: NEW } }), tx(320, 125, "+  H_2O  +  Mg^{2+}, Br^-", { size: 15 })),
    note: "HCHO → alcohol bậc I; aldehyde khác → alcohol bậc II; ketone → alcohol bậc III. Mạch carbon tăng thêm số carbon của R″ (Solomons 11e, §12.8; Smith 3e, §20.10).",
  },
};

/* ================= 3. Cyanohydrin ================= */
export const mechCyanohydrin: Mechanism = {
  title: "Tạo cyanohydrin (cộng HCN)",
  conditions: "HCN với lượng nhỏ CN^- (thường dùng NaCN rồi thêm acid để tạo HCN tại chỗ)",
  steps: [
    {
      title: "Ion cyanide tấn công carbon carbonyl",
      note: "HCN là acid yếu (pK_a ≈ 9) và nucleophile kém; tác nhân tấn công thực sự là ion CN^-, vì vậy phản ứng cần xúc tác base (Solomons 11e, §16.9).",
      scene: scene(
        520, 220,
        at("N", 70, 125, "N", { lp: [180] }),
        at("Cc", 116, 125, "C", { charge: "-", ca: 90, cd: 15, lp: [0], color: NEW }),
        bd("N", "Cc", 3),
        carbonyl("k", 300, 140),
      ),
      arrows: [
        {
          from: { lp: "Cc", ang: 0 }, to: { atom: "kC" }, bend: -35,
          action: "Cặp electron tự do trên carbon của CN^- tạo liên kết C–C với carbon carbonyl.",
          source: "Cặp electron không liên kết trên nguyên tử C (mang điện tích âm) của ion cyanide, sinh ra khi base (CN^- dư hoặc OH^-) tách proton của HCN.",
        },
        {
          from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Electron π của C=O chuyển về O, tạo alkoxide tứ diện.",
          source: "Electron π của liên kết C=O.",
        },
      ],
    },
    {
      title: "Alkoxide lấy proton của HCN",
      scene: scene(
        520, 220,
        tetra("t", 150, 125, { label: "O", o: { charge: "-", ca: 145, cd: 17, lp: [10, 100, 190] } }, "R", "R′", { label: "CN", o: { color: NEW } }),
        at("hH", 250, 81, "H"), at("hC", 284, 81, "C"), at("hN", 328, 81, "N", { lp: [0] }),
        bd("hH", "hC"), bd("hC", "hN", 3),
      ),
      arrows: [
        {
          from: { lp: "tU", ang: 10 }, to: { atom: "hH" }, bend: -22,
          action: "O^- nhận proton từ HCN, tạo nhóm –OH của cyanohydrin.",
          source: "Cặp electron tự do của O^- (alkoxide). H^+ lấy từ phân tử HCN.",
        },
        {
          from: { bond: "hH-hC" }, to: { atom: "hC" }, bend: 18,
          action: "Cặp electron liên kết H–C ở lại trên carbon: tái tạo ion CN^- (xúc tác được hoàn trả).",
          source: "Electron liên kết σ H–C của HCN.",
        },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: cyanohydrin (α-hydroxynitrile)",
    scene: scene(520, 220, tetra("t", 170, 120, "OH", "R", "R′", { label: "CN", o: { color: NEW } }), tx(320, 125, "+  ^-C≡N (tái tạo)", { size: 15 })),
    note: "Phản ứng thuận nghịch; thuận lợi với aldehyde và ketone ít cản trở. Nhóm –CN có thể thuỷ phân thành –COOH hoặc khử thành –CH_2NH_2 (Solomons 11e, §16.9; Klein 4e, §19.10).",
  },
};
