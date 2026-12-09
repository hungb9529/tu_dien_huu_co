import type { Mechanism } from "@/lib/chem/types";
import { at, bd, carbonyl, NEW, scene, tetra, tx } from "@/lib/chem/build";

const G = "#64748b";
const hydroxide = (p: string, x: number, y: number, lp = [90, 180, 270]) => ({
  atoms: [at(p + "O", x, y, "O", { charge: "-", ca: 45, cd: 15, lp }), at(p + "H", x + 30, y + 18, "H")],
  bonds: [bd(p + "O", p + "H")],
});

/* ================= Wolff–Kishner ================= */
// Khung chung: C ở (120,130), R trên, R′ trái, N1 phải, N2 chếch lên
export const mechWolffKishner: Mechanism = {
  title: "Khử Wolff–Kishner (giai đoạn từ hydrazone)",
  conditions: "H_2NNH_2, KOH, đun nóng (thường trong ethylene glycol, ~200 °C)",
  steps: [
    {
      title: "Base tách proton của nhóm –NH₂",
      note: "Giai đoạn đầu (không vẽ) là tạo hydrazone R_2C=N–NH_2 từ carbonyl và hydrazine, cơ chế giống tạo imine (Solomons 11e, §16.8C; Klein 4e, Mechanism 19.8).",
      scene: scene(560, 230,
        at("C", 120, 130, "C"), at("R", 120, 86, "R", { al: "c" }), at("R2", 76, 130, "R′", { al: "r" }),
        at("N1", 164, 130, "N", { lp: [270] }), at("N2", 202, 108, "N", { lp: [150] }), at("Ha", 202, 66, "H"), at("Hb", 240, 126, "H"),
        bd("C", "R"), bd("C", "R2"), bd("C", "N1", 2), bd("N1", "N2"), bd("N2", "Ha"), bd("N2", "Hb"),
        hydroxide("b", 310, 150, [90, 180, 270]),
      ),
      arrows: [
        { from: { lp: "bO", ang: 180 }, to: { atom: "Hb" }, bend: -18,
          action: "Ion hydroxide nhận một proton của nhóm –NH_2.",
          source: "Cặp electron tự do của O trong HO^- (từ KOH). H trên N kề C=N có tính acid tăng do anion tạo thành được bền hoá cộng hưởng." },
        { from: { bond: "N2-Hb" }, to: { atom: "N2" }, bend: -16,
          action: "Cặp electron liên kết N–H ở lại trên N, tạo anion.",
          source: "Electron liên kết σ N–H." },
      ],
    },
    {
      title: "Proton hoá ở carbon (hỗ biến do base)",
      note: "Anion có cộng hưởng: điện tích âm phân bố trên N và trên C. Proton gắn vào C, chuyển C=N–N thành C–N=N (Solomons gọi đây là sự hỗ biến do base, chuyển H từ N sang C).",
      scene: scene(560, 260,
        at("C", 120, 130, "C"), at("R", 120, 86, "R", { al: "c" }), at("R2", 76, 130, "R′", { al: "r" }),
        at("N1", 164, 130, "N", { lp: [270] }), at("N2", 202, 108, "N", { charge: "-", ca: 30, cd: 15, lp: [330, 140] }), at("Ha", 202, 66, "H"),
        bd("C", "R"), bd("C", "R2"), bd("C", "N1", 2), bd("N1", "N2"), bd("N2", "Ha"),
        at("wO", 120, 214, "O", { lp: [180, 260] }), at("wH", 120, 180, "H"), at("wH2", 148, 230, "H"),
        bd("wH", "wO"), bd("wO", "wH2"),
      ),
      arrows: [
        { from: { lp: "N2", ang: 330 }, to: { mid: ["N1", "N2"] }, bend: -16,
          action: "Cặp electron tự do trên N^- tạo liên kết π N=N.",
          source: "Cặp electron không liên kết trên N mang điện tích âm (sinh ra ở giai đoạn 1)." },
        { from: { bond: "C-N1" }, to: { atom: "wH" }, bend: 18,
          action: "Electron π của C=N chuyển sang carbon và tạo liên kết C–H với proton của nước.",
          source: "Electron π của liên kết C=N. H^+ lấy từ phân tử nước (dung môi/sản phẩm phụ)." },
        { from: { bond: "wH-wO" }, to: { atom: "wO" }, bend: 18,
          action: "Liên kết H–O của nước đứt, tái tạo HO^-.",
          source: "Electron liên kết σ O–H của H_2O." },
      ],
    },
    {
      title: "Base tách proton thứ hai trên N",
      scene: scene(560, 230,
        at("C", 120, 130, "C"), at("R", 120, 86, "R", { al: "c" }), at("R2", 76, 130, "R′", { al: "r" }), at("Hc", 120, 174, "H", { color: NEW }),
        at("N1", 164, 130, "N", { lp: [270] }), at("N2", 202, 108, "N", { lp: [90] }), at("Ha", 240, 126, "H"),
        bd("C", "R"), bd("C", "R2"), bd("C", "Hc"), bd("C", "N1"), bd("N1", "N2", 2), bd("N2", "Ha"),
        hydroxide("b", 310, 150),
      ),
      arrows: [
        { from: { lp: "bO", ang: 180 }, to: { atom: "Ha" }, bend: -18,
          action: "HO^- tách proton còn lại trên N.",
          source: "Cặp electron tự do của O trong HO^-." },
        { from: { bond: "N2-Ha" }, to: { atom: "N2" }, bend: -16,
          action: "Cặp electron N–H ở lại trên N, tạo anion diazenide.",
          source: "Electron liên kết σ N–H." },
      ],
    },
    {
      title: "Tách khí N₂, tạo carbanion",
      note: "Động lực mạnh của bước này là tạo phân tử N_2 rất bền và thoát ra khỏi hệ (bước không thuận nghịch).",
      scene: scene(560, 230,
        at("C", 120, 130, "C"), at("R", 120, 86, "R", { al: "c" }), at("R2", 76, 130, "R′", { al: "r" }), at("Hc", 120, 174, "H", { color: NEW }),
        at("N1", 164, 130, "N", { lp: [270] }), at("N2", 202, 108, "N", { charge: "-", ca: 20, cd: 15, lp: [90, 330] }),
        bd("C", "R"), bd("C", "R2"), bd("C", "Hc"), bd("C", "N1"), bd("N1", "N2", 2),
      ),
      arrows: [
        { from: { lp: "N2", ang: 330 }, to: { mid: ["N1", "N2"] }, bend: -14,
          action: "Cặp electron tự do trên N^- tạo thêm một liên kết π: N=N trở thành N≡N.",
          source: "Cặp electron không liên kết trên N mang điện tích âm (sinh ra ở giai đoạn 3)." },
        { from: { bond: "C-N1" }, to: { atom: "C" }, bend: 20,
          action: "Liên kết C–N đứt, cặp electron ở lại trên carbon: tạo carbanion và giải phóng N_2.",
          source: "Electron liên kết σ C–N." },
      ],
    },
    {
      title: "Proton hoá carbanion",
      scene: scene(560, 230,
        at("C", 120, 130, "C", { charge: "-", ca: 315, cd: 14, lp: [0] }), at("R", 120, 86, "R", { al: "c" }), at("R2", 76, 130, "R′", { al: "r" }), at("Hc", 120, 174, "H", { color: NEW }),
        bd("C", "R"), bd("C", "R2"), bd("C", "Hc"),
        at("wH", 200, 130, "H"), at("wO", 234, 130, "O", { lp: [90, 270] }), at("wH2", 262, 112, "H"),
        bd("wH", "wO"), bd("wO", "wH2"),
        tx(330, 190, "+  N≡N↑", { size: 15, color: G }),
      ),
      arrows: [
        { from: { lp: "C", ang: 0 }, to: { atom: "wH" }, bend: -22,
          action: "Carbanion (base rất mạnh) nhận proton của nước.",
          source: "Cặp electron không liên kết trên carbon mang điện tích âm. H^+ lấy từ H_2O." },
        { from: { bond: "wH-wO" }, to: { atom: "wO" }, bend: 18,
          action: "Liên kết H–O đứt, tái tạo HO^-.",
          source: "Electron liên kết σ O–H của H_2O." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: alkane (C=O → CH₂)",
    scene: scene(520, 200, tetra("t", 150, 110, "R", "R′", { label: "H", o: { color: NEW } }, { label: "H", o: { color: NEW } }), tx(300, 115, "+  N_2  +  H_2O", { size: 15 })),
    note: "Wolff–Kishner thực hiện trong base mạnh, bổ trợ cho khử Clemmensen (Zn(Hg), HCl, môi trường acid) và khử thioacetal bằng Raney Ni (Solomons 11e, §16.8C; Smith 3e, §18.14B).",
  },
};

/* ================= Wittig ================= */
export const mechWittig: Mechanism = {
  title: "Phản ứng Wittig",
  conditions: "Ylide phosphorus Ph_3P=CR″_2 (từ Ph_3P + R″_2CHX, rồi base mạnh như BuLi), THF",
  steps: [
    {
      title: "Cộng vòng [2+2] tạo oxaphosphetane",
      note: "Theo nghiên cứu của Vedejs được Solomons trích dẫn, ylide và carbonyl kết hợp trực tiếp thành vòng bốn cạnh oxaphosphetane (Solomons 11e, §16.10).",
      scene: scene(520, 230,
        carbonyl("k", 150, 150, "R", "R′", { lp: [150, 90] }),
        at("Cy", 270, 150, "C", { charge: "-", ca: 315, cd: 15, lp: [180] }), at("P", 270, 106, "P", { charge: "+", ca: 135, cd: 15 }),
        at("Ph", 300, 86, "Ph3", { al: "l" }), at("y1", 308, 172, "R″", { al: "l" }), at("y2", 270, 194, "R″", { al: "c" }),
        bd("Cy", "P"), bd("P", "Ph"), bd("Cy", "y1"), bd("Cy", "y2"),
      ),
      arrows: [
        { from: { lp: "Cy", ang: 180 }, to: { atom: "kC" }, bend: 20,
          action: "Cặp electron tự do trên carbon của ylide tạo liên kết C–C mới với carbon carbonyl.",
          source: "Cặp electron không liên kết trên carbon mang điện âm của ylide (sinh ra khi BuLi tách H của muối phosphonium Ph_3P^+–CHR″_2)." },
        { from: { bond: "kC-kO" }, to: { mid: ["kO", "P"] }, bend: -26,
          action: "Electron π của C=O chuyển về O và O tạo liên kết với P mang điện dương: khép vòng bốn cạnh.",
          source: "Electron π của liên kết C=O; P^+ là trung tâm nhận electron." },
      ],
    },
    {
      title: "Oxaphosphetane phân huỷ (cộng vòng ngược)",
      note: "Động lực là liên kết P=O rất bền (DH° ≈ 540 kJ mol^{-1}) trong triphenylphosphine oxide (Solomons 11e, §16.10).",
      scene: scene(520, 230,
        at("C1", 150, 150, "C"), at("C2", 200, 150, "C"), at("O", 150, 104, "O", { lp: [180, 90] }), at("P", 200, 104, "P"),
        at("Ph", 228, 84, "Ph3", { al: "l" }),
        at("a1", 112, 172, "R", { al: "r" }), at("a2", 150, 194, "R′", { al: "c" }), at("b1", 238, 172, "R″", { al: "l" }), at("b2", 200, 194, "R″", { al: "c" }),
        bd("C1", "C2"), bd("C1", "O"), bd("O", "P"), bd("P", "C2"), bd("P", "Ph"), bd("C1", "a1"), bd("C1", "a2"), bd("C2", "b1"), bd("C2", "b2"),
      ),
      arrows: [
        { from: { bond: "P-C2" }, to: { mid: ["C1", "C2"] }, bend: -16,
          action: "Cặp electron liên kết P–C chuyển vào giữa hai carbon, tạo liên kết π C=C.",
          source: "Electron liên kết σ P–C trong vòng oxaphosphetane." },
        { from: { bond: "C1-O" }, to: { mid: ["O", "P"] }, bend: 16,
          action: "Cặp electron liên kết C–O chuyển vào giữa O và P, tạo liên kết P=O.",
          source: "Electron liên kết σ C–O trong vòng." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: alkene + triphenylphosphine oxide",
    scene: scene(560, 200,
      at("C1", 150, 110, "C"), at("C2", 196, 110, "C"),
      at("a1", 112, 88, "R", { al: "r" }), at("a2", 112, 132, "R′", { al: "r" }), at("b1", 234, 88, "R″", { al: "l" }), at("b2", 234, 132, "R″", { al: "l" }),
      bd("C1", "C2", 2), bd("C1", "a1"), bd("C1", "a2"), bd("C2", "b1"), bd("C2", "b2"),
      tx(340, 115, "+  Ph_3P=O", { size: 15 })),
    note: "C=O được thay bằng C=C đúng tại vị trí nhóm carbonyl ban đầu. Hai nhóm R″ trên ylide có thể giống hoặc khác nhau, kể cả là H (ví dụ Ph_3P=CH_2 cho nhóm =CH_2). Cách lập kế hoạch: tách C=C của sản phẩm thành phần carbonyl và phần ylide; ylide nên đi từ alkyl halide bậc I hoặc II vì bước tạo muối phosphonium là S_N2 (Solomons 11e, §16.10A; Klein 4e, §19.10; Clayden 2e, ch. 11 và 27).",
  },
};

/* ================= Baeyer–Villiger ================= */
const peracid = (p: string, x: number, y: number) => ({
  // H–O–O–C(=O)Ar : H ở (x,y)
  atoms: [
    at(p + "H", x, y, "H"), at(p + "O1", x + 34, y, "O", { lp: [90, 270] }), at(p + "O2", x + 66, y - 18, "O", { lp: [90, 270] }),
    at(p + "C", x + 100, y, "C"), at(p + "O3", x + 100, y + 42, "O", { lp: [200, 340] }), at(p + "Ar", x + 136, y - 18, "Ar", { al: "l" }),
  ],
  bonds: [bd(p + "H", p + "O1"), bd(p + "O1", p + "O2"), bd(p + "O2", p + "C"), bd(p + "C", p + "O3", 2), bd(p + "C", p + "Ar")],
});

export const mechBaeyerVilliger: Mechanism = {
  title: "Oxi hoá Baeyer–Villiger",
  conditions: "Peroxy acid RCO_3H, thường dùng mCPBA (Ar = 3-chlorophenyl), CH_2Cl_2",
  steps: [
    {
      title: "Proton hoá nhóm carbonyl",
      note: "Solomons mô tả peroxy acid tấn công carbonyl đã bị proton hoá. Ở đây proton lấy từ chính peroxy acid.",
      scene: scene(560, 220, carbonyl("k", 130, 150, "R", "R′", { lp: [20, 150] }), peracid("a", 214, 106)),
      arrows: [
        { from: { lp: "kO", ang: 20 }, to: { atom: "aH" }, bend: -22,
          action: "O carbonyl nhận proton, carbon carbonyl trở nên electrophile mạnh hơn.",
          source: "Cặp electron tự do của O carbonyl. H^+ lấy từ nhóm –O–O–H của peroxy acid (mCPBA)." },
        { from: { bond: "aH-aO1" }, to: { atom: "aO1" }, bend: 18,
          action: "Liên kết O–H của peroxy acid đứt, tạo anion peroxycarboxylate ArCO_3^-.",
          source: "Electron liên kết σ O–H." },
      ],
    },
    {
      title: "Anion peroxy cộng vào carbon carbonyl",
      scene: scene(560, 220,
        { atoms: [at("C", 130, 150, "C"), at("O", 130, 106, "O", { charge: "+", ca: 135, cd: 15, lp: [165 - 180 + 360] }), at("OH", 160, 86, "H"),
            at("R1", 92, 172, "R", { al: "r" }), at("R2", 168, 172, "R′", { al: "l" })],
          bonds: [bd("C", "O", 2), bd("O", "OH"), bd("C", "R1"), bd("C", "R2")] },
        at("O1", 248, 150, "O", { charge: "-", ca: 270, cd: 15, lp: [180, 90, 315] }), at("O2", 280, 132, "O", { lp: [90, 270] }),
        at("Cp", 314, 150, "C"), at("O3", 314, 192, "O", { lp: [200, 340] }), at("Ar", 350, 132, "Ar", { al: "l" }),
        bd("O1", "O2"), bd("O2", "Cp"), bd("Cp", "O3", 2), bd("Cp", "Ar"),
      ),
      arrows: [
        { from: { lp: "O1", ang: 180 }, to: { atom: "C" }, bend: -22,
          action: "O mang điện âm của ArCO_3^- tạo liên kết C–O với carbon carbonyl.",
          source: "Cặp electron không liên kết của O^- trong anion peroxycarboxylate (sinh ra ở giai đoạn 1)." },
        { from: { bond: "C-O" }, to: { atom: "O" }, bend: 22,
          action: "Electron π của C=O^+ chuyển về O: tạo chất trung gian tứ diện (chất trung gian Criegee).",
          source: "Electron π của liên kết C=O^+." },
      ],
    },
    {
      title: "Nhóm thế chuyển vị sang O, tách carboxylate",
      note: "Khả năng chuyển vị (migratory aptitude): H > phenyl > alkyl bậc III > bậc II > bậc I > methyl (Solomons 11e, §16.12). Nhóm chuyển vị giữ nguyên cấu hình.",
      scene: scene(560, 300,
        tetra("t", 150, 110, { label: "O", o: { lp: [20, 200] } }, "R", { label: "R′", o: { color: NEW } }, { label: "O", o: { lp: [180, 0] } }),
        at("uH", 126, 44, "H"), bd("tU", "uH"),
        at("O2", 150, 204, "O", { lp: [180, 250] }), at("Cp", 188, 226, "C"), at("O3", 188, 270, "O", { lp: [200, 340] }), at("Ar", 226, 204, "Ar", { al: "l" }),
        bd("tD", "O2"), bd("O2", "Cp"), bd("Cp", "O3", 2), bd("Cp", "Ar"),
      ),
      arrows: [
        { from: { lp: "tU", ang: 20 }, to: { mid: ["tC", "tU"] }, bend: -26,
          action: "Cặp electron tự do của O (nhóm –OH) tạo lại liên kết π C=O.",
          source: "Cặp electron không liên kết của O hydroxyl trong chất trung gian Criegee." },
        { from: { bond: "tC-tR" }, to: { atom: "tD" }, bend: -34,
          action: "Nhóm R′ dịch chuyển cùng cặp electron liên kết từ carbon sang O kề bên (chuyển vị 1,2).",
          source: "Electron liên kết σ C–R′. R′ là nhóm có khả năng chuyển vị lớn hơn." },
        { from: { bond: "tD-O2" }, to: { atom: "O2" }, bend: -22,
          action: "Liên kết O–O (yếu) đứt, cặp electron đi theo O của nhóm carboxylate: nhóm rời ArCO_2^-.",
          source: "Electron liên kết σ O–O của peroxide." },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: ester (ketone mạch vòng tạo lactone)",
    scene: scene(560, 200, carbonyl("k", 150, 120, "R", { label: "OR′", o: { color: NEW } }), tx(320, 125, "+  ArCO_2H", { size: 15 })),
    note: "Ester proton hoá mất H^+ cho anion carboxylate, thu ester và ArCO_2H. Ví dụ: acetophenone → phenyl acetate; cyclohexanone → lactone vòng 7 (Solomons 11e, §16.12; Klein 4e, §19.11). Với aldehyde, H chuyển vị nên sản phẩm là carboxylic acid.",
  },
};

/* ================= DIBAL-H khử ester ================= */
export const mechDIBAL: Mechanism = {
  title: "Khử ester thành aldehyde bằng DIBAL-H",
  conditions: "1) DIBAL-H (i-Bu_2AlH), hexane hoặc toluene, −78 °C; 2) H_2O",
  steps: [
    {
      title: "Al (acid Lewis) phối trí với O carbonyl",
      note: "Al trong DIBAL-H chỉ có 6 electron hoá trị nên là acid Lewis.",
      scene: scene(560, 220,
        carbonyl("k", 140, 150, "R", "OR′", { lp: [20, 150] }),
        at("Al", 250, 106, "Al"), at("H", 250, 150, "H", { color: NEW }), at("i1", 286, 86, "i-Bu", { al: "l" }), at("i2", 286, 126, "i-Bu", { al: "l" }),
        bd("Al", "H"), bd("Al", "i1"), bd("Al", "i2"),
      ),
      arrows: [
        { from: { lp: "kO", ang: 20 }, to: { atom: "Al" }, bend: -20,
          action: "Cặp electron tự do của O carbonyl tạo liên kết phối trí với Al.",
          source: "Cặp electron không liên kết của O carbonyl trong ester; Al có orbital trống." },
      ],
    },
    {
      title: "Chuyển hydride từ Al sang carbon carbonyl",
      note: "Điện tích hình thức trong phức: O mang ⊕ vì tạo ba liên kết (hai với C, một với Al) và còn một cặp electron tự do; Al mang ⊖ vì có bốn liên kết. Sau hai mũi tên, Al mất liên kết Al–H nên còn ba liên kết (O và hai nhóm i-Bu), trung hoà; O còn hai liên kết (C–O, O–Al) và hai cặp electron tự do, cũng trung hoà.",
      scene: scene(560, 220,
        { atoms: [at("C", 140, 150, "C"), at("O", 140, 106, "O", { charge: "+", ca: 100, cd: 15, lp: [165] }), at("R1", 102, 172, "R", { al: "r" }), at("R2", 178, 172, "OR′", { al: "l" }),
            at("Al", 196, 84, "Al", { charge: "-", ca: 90, cd: 15 }), at("H", 196, 128, "H", { color: NEW }), at("i1", 232, 64, "i-Bu", { al: "l" }), at("i2", 232, 104, "i-Bu", { al: "l" })],
          bonds: [bd("C", "O", 2), bd("O", "Al"), bd("Al", "H"), bd("Al", "i1"), bd("Al", "i2"), bd("C", "R1"), bd("C", "R2")] },
      ),
      arrows: [
        { from: { bond: "Al-H" }, to: { atom: "C" }, bend: -16,
          action: "Cặp electron liên kết Al–H mang hydride sang carbon carbonyl.",
          source: "Electron liên kết σ Al–H của DIBAL-H (đã phối trí với O)." },
        { from: { bond: "C-O" }, to: { atom: "O" }, bend: 22,
          action: "Electron π của C=O chuyển về O: tạo chất trung gian tứ diện O–Al bền ở −78 °C.",
          source: "Electron π của liên kết C=O." },
      ],
    },
  ],
  final: {
    title: "Chất trung gian tứ diện → aldehyde khi thuỷ phân",
    scene: scene(560, 200, tetra("t", 140, 110, "OAl(i-Bu)2", "R", "OR′", { label: "H", o: { color: NEW } }),
      tx(330, 100, "H_2O", { size: 14, color: "#0f6b6b" }), tx(330, 125, "⟶  RCHO + R′OH", { size: 15 })),
    note: "Ở −78 °C chất trung gian tứ diện không tách nhóm R′O^- nên aldehyde chưa hình thành và không bị khử tiếp. Khi thêm nước, chất trung gian bị thuỷ phân thành hemiacetal rồi tách R′OH cho aldehyde (Solomons 11e, §16.4C; Smith 3e, §20.7).",
  },
};
