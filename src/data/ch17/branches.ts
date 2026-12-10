// Chương Carboxylic acid và dẫn xuất: 6 nhánh theo Solomons 11e, mục 17.2–17.13.
import type { Branch } from "@/lib/branch";
import { fig, mol, named, rxn } from "@/lib/chem/fig";
import { mechDIBAL } from "../ch16/mech-c";
import { mechNitrileBase } from "./mech";
import {
  mechAcylAlcohol, mechAcylAmine, mechAnhAlcohol, mechAnhAmine, mechDecarb, mechEsterGrignard, mechFischer, mechSaponification,
} from "./mech";

const A = (above: string, below?: string) => ({ above, below });
const EQ = (above: string, below?: string) => ({ above, below, eq: true });

const ACID = () => mol("[1*]C(=O)O");
const COCL = () => mol("[1*]C(=O)Cl");
const ANH = () => mol("[1*]C(=O)OC(=O)[1*]");
const ESTER = () => mol("[1*]C(=O)O[2*]");
const AMIDE = () => mol("[1*]C(=O)N");
const NITRILE = () => mol("[1*]C#N");

/** Bảng so sánh độ hoạt động, dùng chung ở phần cấu tạo các dẫn xuất */
const REACTIVITY = `Độ hoạt động với nucleophile giảm dần từ trái sang phải (nhóm rời càng kém base càng dễ tách):
${fig(named(COCL(), "acyl chloride"), named(ANH(), "anhydride"), named(ESTER(), "ester"), named(AMIDE(), "amide"))}`;

/* ======================= CARBOXYLIC ACID ======================= */
const acid: Branch = {
  key: "carboxylic-acid",
  title: "Carboxylic acid",
  formula: "–COOH",
  color: "#1d4ed8",
  quiz: [1, 2, 5, 6, 9, 10, 15, 16, 19, 20],
  intro: [
    {
      id: "cau-tao",
      label: "Đặc điểm cấu tạo",
      body: `Nhóm chức **carboxyl –COOH**: nhóm C=O và nhóm –OH gắn trên cùng một C.
${fig(named(ACID(), "carboxylic acid"), named(mol("O=CO"), "formic acid"), named(mol("CC(=O)O"), "acetic acid"), named(mol("O=C(O)c1ccccc1"), "benzoic acid"))}
C carboxyl lai hoá sp^2, nhóm –COOH phẳng. Ion carboxylate bền nhờ cộng hưởng: điện tích âm chia đều trên hai O.
${fig(rxn([mol("[1*]C(=O)[O-]")], { res: true }, [mol("[1*]C([O-])=O")]))}`,
    },
    {
      id: "tinh-chat-vat-ly",
      label: "Tính chất vật lý",
      body: `Hai phân tử acid tạo **dimer** bằng hai liên kết hydrogen, nên nhiệt độ sôi cao hơn alcohol có phân tử khối tương đương. Ở thể hơi ngay trên nhiệt độ sôi, acetic acid đo được phân tử khối ≈ 120 (gấp đôi 60).
${fig(
  named(mol("CCC=O"), "propanal · 49 °C"),
  named(mol("CCCO"), "propan-1-ol · 97 °C"),
  named(mol("CC(=O)O"), "acetic acid · 118 °C"),
)}
Acid mạch ngắn tan tốt trong nước; mạch carbon càng dài độ tan càng giảm. Muối sodium, potassium tan tốt, kể cả muối của acid mạch dài (xà phòng).`,
    },
    {
      id: "tinh-acid",
      label: "Tính acid",
      body: `Phần lớn carboxylic acid có pK_a = 4–5: mạnh hơn nước (pK_a ≈ 16) và H_2CO_3 (pK_a ≈ 7), nên tan trong dung dịch NaOH và NaHCO_3.
${fig(rxn([mol("O=C(O)c1ccccc1")], A("NaOH hoặc NaHCO_3", "H_2O"), [mol("O=C([O-])c1ccccc1.[Na+]")]))}
Nhóm hút electron làm tăng tính acid:
${fig(
  named(mol("ClC(Cl)(Cl)C(=O)O"), "pK_a 0,70"),
  named(mol("ClC(Cl)C(=O)O"), "pK_a 1,48"),
  named(mol("ClCC(=O)O"), "pK_a 2,86"),
  named(mol("CC(=O)O"), "pK_a 4,76"),
)}
Hiệu ứng giảm nhanh khi nhóm hút electron ở xa nhóm –COOH:
${fig(
  named(mol("CCC(Cl)C(=O)O"), "pK_a 2,85"),
  named(mol("CC(Cl)CC(=O)O"), "pK_a 4,05"),
  named(mol("ClCCCC(=O)O"), "pK_a 4,50"),
)}`,
    },
    {
      id: "danh-phap",
      label: "Danh pháp",
      body: `1. Mạch chính dài nhất chứa –COOH; C của –COOH là **C1**.
2. Đổi đuôi *-e* của alkane thành **-oic acid**.
${fig(
  named(mol("[CH3:6][CH2:5][CH:4](C)[CH2:3][CH2:2][C:1](=O)O", { num: true }), "4-methylhexanoic acid"),
  named(mol("[CH3:7][CH2:6][CH2:5]/[CH:4]=[CH:3]/[CH2:2][C:1](=O)O", { num: true }), "(E)-hept-3-enoic acid"),
  named(mol("[CH3:6][CH:5](Cl)[CH2:4]/[CH:3]=[CH:2]/[C:1](=O)O", { num: true }), "(E)-5-chlorohex-2-enoic acid"),
)}
–COOH gắn vào vòng: tên vòng + **carboxylic acid**.
${fig(named(mol("OC(=O)C1CCCCC1"), "cyclohexanecarboxylic acid"), named(mol("O=C(O)c1ccccc1"), "benzoic acid"), named(mol("Cc1ccc(cc1)C(=O)O"), "4-methylbenzoic acid"))}
Diacid: **-dioic acid**; muối: đổi *-ic acid* thành **-ate**.
${fig(
  named(mol("OC(=O)CC(=O)O"), "propanedioic acid (malonic acid)"),
  named(mol("OC(=O)CCC(=O)O"), "butanedioic acid (succinic acid)"),
  named(mol("CC(=O)[O-].[Na+]"), "sodium acetate"),
)}
Tên thông thường: formic (HCOOH), acetic (CH_3COOH), butyric (C_3H_7COOH), stearic (C_17H_35COOH).`,
    },
  ],
  prep: [
    {
      name: "Oxi hoá alcohol bậc I, aldehyde",
      eq: rxn([mol("[1*]CO")], A("KMnO_4 hoặc H_2CrO_4"), [ACID()]),
      note: "Aldehyde bị oxi hoá cả bởi chất oxi hoá êm dịu như Ag(NH_3)_2^+ (Tollens).",
    },
    {
      name: "Oxi hoá cắt mạch alkene",
      eq: rxn([mol("[1*]/C=C/[2*]")], A("1) KMnO_4, HO^-, đun nóng", "2) H_3O^+"), [ACID(), mol("[2*]C(=O)O")]),
    },
    {
      name: "Oxi hoá mạch nhánh của alkylbenzene",
      eq: rxn([mol("CCc1ccccc1")], A("1) KMnO_4, HO^-, đun nóng", "2) H_3O^+"), [mol("O=C(O)c1ccccc1")]),
      note: "Áp dụng cho nhóm alkyl bậc I, bậc II gắn trực tiếp vào vòng benzene; nhóm bậc III không bị oxi hoá.",
    },
    {
      name: "Thuỷ phân nitrile",
      eq: rxn([mol("[1*]Br")], A("NaCN", "S_N2"), [NITRILE()], A("H_3O^+", "đun nóng"), [ACID()]),
      note: "Mạch tăng thêm 1 C. Chỉ dùng alkyl halide bậc I (bậc II, III bị tách E2).",
      mechAt: 1,
      mech: mechNitrileBase,
    },
    {
      name: "Carboxyl hoá thuốc thử Grignard",
      eq: rxn([mol("[1*]Br")], A("Mg", "Et_2O"), ["RMgBr"], A("1) CO_2", "2) H_3O^+"), [ACID()]),
      note: "Mạch tăng 1 C. Dùng được cho halide bậc I, II, III, aryl.",
    },
    {
      name: "Thuỷ phân ester",
      eq: rxn([ESTER()], A("1) NaOH, H_2O, đun nóng", "2) H_3O^+"), [ACID(), "R′OH"]),
      mech: mechSaponification,
    },
  ],
  chem: [
    {
      name: "Tính acid: tác dụng với base",
      eq: rxn([ACID()], A("NaHCO_3"), [mol("[1*]C(=O)[O-].[Na+]"), "CO_2↑ + H_2O"]),
      note: "Sủi bọt CO_2 với NaHCO_3: dùng nhận biết –COOH (phenol không phản ứng).",
    },
    {
      name: "Chuyển thành acyl chloride",
      eq: rxn([ACID()], A("SOCl_2", "(hoặc PCl_3, PCl_5)"), [COCL(), "SO_2 + HCl"]),
    },
    {
      name: "Ester hoá Fischer",
      eq: rxn([ACID()], EQ("R′OH, H^+", "đun nóng"), [ESTER(), "H_2O"]),
      note: "Thuận nghịch: dùng dư alcohol hoặc tách nước để tăng hiệu suất.",
      mech: mechFischer,
    },
    {
      name: "Tạo amide",
      eq: rxn([ACID()], A("NH_3"), [mol("[1*]C(=O)[O-].[NH4+]")], A("đun nóng", "− H_2O"), [AMIDE()]),
      note: "Cách này cần nhiệt độ cao. Ở điều kiện êm dịu dùng DCC (dicyclohexylcarbodiimide) làm chất hoạt hoá.",
    },
    {
      name: "Khử thành alcohol bậc I",
      eq: rxn([ACID()], A("1) LiAlH_4", "2) H_3O^+"), [mol("[1*]CO")]),
      note: "NaBH_4 không khử được carboxylic acid.",
    },
    {
      name: "Decarboxyl hoá β-keto acid",
      eq: rxn([mol("[1*]C(=O)CC(=O)O")], A("đun nóng"), [mol("[1*]C(C)=O"), "CO_2↑"]),
      note: "Malonic acid cũng bị decarboxyl hoá khi đun: HOOC–CH_2–COOH → CH_3COOH + CO_2.",
      mech: mechDecarb,
    },
  ],
};

/* ======================= ACYL CHLORIDE ======================= */
const acylChloride: Branch = {
  key: "acyl-chloride",
  title: "Acyl chloride",
  formula: "–COCl",
  color: "#dc2626",
  quiz: [3, 7, 8, 11, 12, 17],
  intro: [
    {
      id: "cau-tao",
      label: "Đặc điểm cấu tạo",
      body: `Nhóm **–COCl**: nhóm acyl gắn với Cl. Cl hút electron mạnh và Cl^- là nhóm rời rất tốt, nên acyl chloride là dẫn xuất hoạt động nhất.
${fig(named(COCL(), "acyl chloride"), named(mol("CC(=O)Cl"), "acetyl chloride"), named(mol("O=C(Cl)c1ccccc1"), "benzoyl chloride"))}
${REACTIVITY}`,
    },
    {
      id: "tinh-chat-vat-ly",
      label: "Tính chất vật lý",
      body: `Không có liên kết hydrogen giữa các phân tử: nhiệt độ sôi gần ester có phân tử khối tương đương, thấp hơn nhiều so với acid.
${fig(named(mol("CC(=O)Cl"), "acetyl chloride · 51 °C"), named(mol("CCC(=O)Cl"), "propanoyl chloride · 80 °C"), named(mol("O=C(Cl)c1ccccc1"), "benzoyl chloride · 197 °C"))}
Bốc khói trong không khí ẩm do bị thuỷ phân tạo HCl.`,
    },
    {
      id: "danh-phap",
      label: "Danh pháp",
      body: `Đổi *-ic acid* (hoặc *-oic acid*) thành **-yl chloride**; –COCl gắn vào vòng: **-carbonyl chloride**.
${fig(
  named(mol("CC(=O)Cl"), "acetyl chloride (ethanoyl chloride)"),
  named(mol("[CH3:3][CH2:2][C:1](=O)Cl", { num: true }), "propanoyl chloride"),
  named(mol("[CH3:3][CH:2](Br)[C:1](=O)Br", { num: true }), "2-bromopropanoyl bromide"),
)}
${fig(named(mol("O=C(Cl)c1ccccc1"), "benzoyl chloride"), named(mol("O=C(Cl)C1CCCCC1"), "cyclohexanecarbonyl chloride"))}`,
    },
  ],
  prep: [
    {
      name: "Từ carboxylic acid",
      eq: rxn([ACID()], A("SOCl_2"), [COCL(), "SO_2 + HCl"]),
      note: "Cũng dùng PCl_3 (sản phẩm phụ H_3PO_3) hoặc PCl_5 (sản phẩm phụ POCl_3 + HCl). SO_2 và HCl là khí nên dễ tách.",
    },
  ],
  chem: [
    {
      name: "Thuỷ phân",
      eq: rxn([COCL()], A("H_2O"), [ACID(), "HCl"]),
    },
    {
      name: "Tạo ester",
      eq: rxn([COCL()], A("R′OH", "pyridine"), [ESTER()]),
      mech: mechAcylAlcohol,
    },
    {
      name: "Tạo amide",
      eq: rxn([COCL()], A("R′NH_2 (dư)"), [mol("[1*]C(=O)N[2*]"), "R′NH_3^+ Cl^-"]),
      note: "Ammonia cho amide không thế; amine bậc I, bậc II cho amide thế N.",
      mech: mechAcylAmine,
    },
    {
      name: "Tạo anhydride",
      eq: rxn([COCL()], A("R′COO^- Na^+"), [mol("[1*]C(=O)OC(=O)[2*]"), "NaCl"]),
    },
    {
      name: "Acyl hoá Friedel–Crafts",
      eq: rxn([mol("c1ccccc1")], A("RCOCl", "AlCl_3"), [mol("[1*]C(=O)c1ccccc1")]),
    },
    {
      name: "Khử thành aldehyde",
      eq: rxn([COCL()], A("1) LiAlH(O-t-Bu)_3, −78 °C", "2) H_3O^+"), [mol("[1*]C=O")]),
    },
    {
      name: "Tạo ketone với Gilman",
      eq: rxn([COCL()], A("R′_2CuLi", "−78 °C"), [mol("[1*]C([2*])=O")]),
    },
  ],
};

/* ======================= ANHYDRIDE ======================= */
const anhydride: Branch = {
  key: "anhydride",
  title: "Anhydride",
  formula: "(RCO)_2O",
  color: "#9333ea",
  quiz: [4, 7, 11, 17],
  intro: [
    {
      id: "cau-tao",
      label: "Đặc điểm cấu tạo",
      body: `Hai nhóm acyl nối qua một nguyên tử O: **R–CO–O–CO–R**. Nhóm rời là ion carboxylate RCOO^- (bền nhờ cộng hưởng).
${fig(named(ANH(), "anhydride"), named(mol("CC(=O)OC(C)=O"), "acetic anhydride"), named(mol("O=C1CCC(=O)O1"), "succinic anhydride"))}
${REACTIVITY}`,
    },
    {
      id: "tinh-chat-vat-ly",
      label: "Tính chất vật lý",
      body: `Nhiệt độ sôi gần ester có phân tử khối tương đương. Anhydride vòng là chất rắn:
${fig(
  named(mol("O=C1CCC(=O)O1"), "succinic anhydride · nc 121 °C"),
  named(mol("O=C1OC(=O)c2ccccc12"), "phthalic anhydride · nc 131 °C"),
  named(mol("O=C1C=CC(=O)O1"), "maleic anhydride · nc 53 °C"),
)}
Bị nước thuỷ phân chậm hơn acyl chloride.`,
    },
    {
      id: "danh-phap",
      label: "Danh pháp",
      body: `Bỏ chữ *acid* trong tên acid, thêm **anhydride**. Anhydride hỗn tạp: gọi hai acid theo vần chữ cái.
${fig(
  named(mol("CC(=O)OC(C)=O"), "acetic anhydride (ethanoic anhydride)"),
  named(mol("CCC(=O)OC(C)=O"), "acetic propanoic anhydride"),
)}
${fig(named(mol("O=C1CCC(=O)O1"), "succinic anhydride"), named(mol("O=C1OC(=O)c2ccccc12"), "phthalic anhydride"), named(mol("O=C1C=CC(=O)O1"), "maleic anhydride"))}`,
    },
  ],
  prep: [
    {
      name: "Acyl chloride + carboxylic acid",
      eq: rxn([COCL()], A("R′COOH", "pyridine"), [mol("[1*]C(=O)OC(=O)[2*]")]),
      note: "Pyridine tách proton của R′COOH, làm tăng tính nucleophile. Có thể dùng muối R′COONa.",
    },
    {
      name: "Đun nóng diacid (anhydride vòng)",
      eq: rxn([mol("OC(=O)CCC(=O)O")], A("đun nóng", "− H_2O"), [mol("O=C1CCC(=O)O1")]),
      note: "Chỉ thành công khi tạo vòng 5 hoặc 6 cạnh (succinic acid, phthalic acid).",
    },
  ],
  chem: [
    {
      name: "Thuỷ phân",
      eq: rxn([ANH()], A("H_2O"), ["2"], [ACID()]),
    },
    {
      name: "Tạo ester",
      eq: rxn([ANH()], A("R′OH"), [ESTER(), ACID()]),
      mech: mechAnhAlcohol,
    },
    {
      name: "Tạo amide",
      eq: rxn([ANH()], A("2 R′NH_2"), [mol("[1*]C(=O)N[2*]"), "RCOO^- R′NH_3^+"]),
      mech: mechAnhAmine,
    },
    {
      name: "Acyl hoá Friedel–Crafts",
      eq: rxn([mol("c1ccccc1")], A("(RCO)_2O", "AlCl_3"), [mol("[1*]C(=O)c1ccccc1"), ACID()]),
    },
  ],
};

/* ======================= ESTER ======================= */
const ester: Branch = {
  key: "ester",
  title: "Ester",
  formula: "–COOR′",
  color: "#059669",
  quiz: [4, 6, 9, 13, 14, 18, 19, 20],
  intro: [
    {
      id: "cau-tao",
      label: "Đặc điểm cấu tạo",
      body: `Nhóm **–COOR′**: nhóm acyl gắn với nhóm alkoxy. Ester vòng gọi là **lactone**.
${fig(named(ESTER(), "ester"), named(mol("CCOC(C)=O"), "ethyl acetate"), named(mol("O=C1CCCO1"), "γ-butyrolactone"))}
${REACTIVITY}`,
    },
    {
      id: "tinh-chat-vat-ly",
      label: "Tính chất vật lý",
      body: `Không có H gắn vào O nên không tạo liên kết hydrogen với nhau: nhiệt độ sôi thấp hơn acid và alcohol có phân tử khối tương đương, gần aldehyde, ketone.
${fig(named(mol("COC(C)=O"), "methyl acetate · 57 °C"), named(mol("CCCCO"), "butan-1-ol · 118 °C"), named(mol("CCC(=O)O"), "propanoic acid · 141 °C"))}
Ester thường có mùi thơm của hoa quả:
${fig(named(mol("CC(C)CCOC(C)=O"), "isopentyl acetate · mùi chuối"), named(mol("CCCCC(=O)OCCC(C)C"), "isopentyl pentanoate · mùi táo"))}`,
    },
    {
      id: "danh-phap",
      label: "Danh pháp",
      body: `Tên gốc alkyl của alcohol (**-yl**) + tên acid đổi *-ic acid* thành **-ate** (*-oate*).
${fig(
  named(mol("CCOC(C)=O"), "ethyl acetate (ethyl ethanoate)"),
  named(mol("CCC(=O)OC(C)(C)C"), "tert-butyl propanoate"),
  named(mol("C=COC(C)=O"), "vinyl acetate (ethenyl ethanoate)"),
)}
${fig(named(mol("COC(=O)c1ccc(Cl)cc1"), "methyl 4-chlorobenzoate"), named(mol("CCOC(=O)CC(=O)OCC"), "diethyl malonate"), named(mol("O=C1CCCO1"), "oxolan-2-one (γ-butyrolactone)"))}`,
    },
  ],
  prep: [
    {
      name: "Ester hoá Fischer",
      eq: rxn([ACID()], EQ("R′OH, H^+", "đun nóng"), [ESTER(), "H_2O"]),
      mech: mechFischer,
    },
    {
      name: "Từ acyl chloride",
      eq: rxn([COCL()], A("R′OH", "pyridine"), [ESTER()]),
      mech: mechAcylAlcohol,
    },
    {
      name: "Từ anhydride",
      eq: rxn([ANH()], A("R′OH"), [ESTER(), ACID()]),
      mech: mechAnhAlcohol,
    },
    {
      name: "Lactone hoá hydroxy acid",
      eq: rxn([mol("OCCCC(=O)O")], EQ("H^+", "− H_2O"), [mol("O=C1CCCO1")]),
      note: "Thuận lợi khi tạo vòng 5 (γ-lactone) hoặc 6 cạnh (δ-lactone).",
    },
  ],
  chem: [
    {
      name: "Thuỷ phân trong acid",
      eq: rxn([ESTER()], EQ("H_2O, H^+", "đun nóng"), [ACID(), "R′OH"]),
      note: "Thuận nghịch, là quá trình ngược của ester hoá Fischer (dùng dư nước).",
      mech: mechFischer,
    },
    {
      name: "Xà phòng hoá",
      eq: rxn([ESTER()], A("NaOH, H_2O", "đun nóng"), [mol("[1*]C(=O)[O-].[Na+]"), "R′OH"]),
      note: "Không thuận nghịch.",
      mech: mechSaponification,
    },
    {
      name: "Chuyển vị ester (transesterification)",
      eq: rxn([ESTER()], EQ("R″OH", "H^+ hoặc R″O^-"), [mol("[1*]C(=O)O[3*]"), "R′OH"]),
    },
    {
      name: "Tạo amide",
      eq: rxn([ESTER()], A("R″NH_2"), [mol("[1*]C(=O)N[3*]"), "R′OH"]),
    },
    {
      name: "Cộng 2 RMgX: alcohol bậc III",
      eq: rxn([ESTER()], A("1) 2 R″MgBr, Et_2O", "2) H_3O^+"), [mol("[1*]C([3*])([3*])O"), "R′OH"]),
      mech: mechEsterGrignard,
    },
    {
      name: "Khử bằng LiAlH₄",
      eq: rxn([ESTER()], A("1) LiAlH_4", "2) H_3O^+"), [mol("[1*]CO"), "R′OH"]),
    },
    {
      name: "Khử thành aldehyde bằng DIBAL-H",
      eq: rxn([ESTER()], A("1) DIBAL-H, −78 °C", "2) H_2O"), [mol("[1*]C=O"), "R′OH"]),
      mech: mechDIBAL,
    },
  ],
};

/* ======================= AMIDE ======================= */
const amide: Branch = {
  key: "amide",
  title: "Amide",
  formula: "–CONH_2",
  color: "#d97706",
  quiz: [3, 8, 12, 14, 18],
  intro: [
    {
      id: "cau-tao",
      label: "Đặc điểm cấu tạo",
      body: `Nhóm **–CONH_2**, –CONHR′, –CONR′R″. Cặp electron của N liên hợp với C=O: liên kết C–N có một phần liên kết đôi, nhóm amide phẳng.
${fig(rxn([AMIDE()], { res: true }, [mol("[1*]C([O-])=[NH2+]", { flipY: true })]))}
Hệ quả: amide là base rất yếu (yếu hơn nhiều so với amine) và là dẫn xuất kém hoạt động nhất. Amide vòng gọi là **lactam**.
${fig(named(mol("CC(N)=O"), "acetamide"), named(mol("O=C1CCCN1"), "γ-butyrolactam"))}`,
    },
    {
      id: "tinh-chat-vat-ly",
      label: "Tính chất vật lý",
      body: `Amide có H trên N tạo liên kết hydrogen mạnh với nhau, nên nhiệt độ nóng chảy, nhiệt độ sôi cao. Amide N,N-thế không có H trên N nên thấp hơn:
${fig(
  named(mol("CC(N)=O"), "acetamide · nc 82 °C, s 221 °C"),
  named(mol("CCNC(C)=O"), "N-ethylacetamide · s 205 °C"),
  named(mol("CN(C)C(C)=O"), "N,N-dimethylacetamide · s 166 °C"),
)}
Liên kết hydrogen giữa các nhóm amide quyết định cách protein gấp cuộn.`,
    },
    {
      id: "danh-phap",
      label: "Danh pháp",
      body: `Đổi *-ic acid* / *-oic acid* thành **-amide**. Nhóm thế trên N ghi **N-** hoặc **N,N-**.
${fig(
  named(mol("CC(N)=O"), "acetamide (ethanamide)"),
  named(mol("CCNC(C)=O"), "N-ethylacetamide"),
  named(mol("CN(C)C(C)=O"), "N,N-dimethylacetamide"),
)}
${fig(named(mol("NC(=O)c1ccccc1"), "benzamide"), named(mol("CN(C)C=O"), "N,N-dimethylformamide (DMF)"), named(mol("CCN(CC)C(=O)c1cccc(C)c1"), "N,N-diethyl-3-methylbenzamide (DEET)"))}`,
    },
  ],
  prep: [
    {
      name: "Từ acyl chloride",
      eq: rxn([COCL()], A("R′NH_2 (dư)"), [mol("[1*]C(=O)N[2*]"), "R′NH_3^+ Cl^-"]),
      mech: mechAcylAmine,
    },
    {
      name: "Từ anhydride",
      eq: rxn([ANH()], A("2 R′NH_2"), [mol("[1*]C(=O)N[2*]"), "RCOO^- R′NH_3^+"]),
      mech: mechAnhAmine,
    },
    {
      name: "Từ ester",
      eq: rxn([ESTER()], A("R″NH_2"), [mol("[1*]C(=O)N[3*]"), "R′OH"]),
    },
    {
      name: "Từ carboxylic acid",
      eq: rxn([ACID()], A("R′NH_2", "DCC"), [mol("[1*]C(=O)N[2*]")]),
      note: "Không dùng DCC thì phải đun nóng muối ammonium ở nhiệt độ cao.",
    },
  ],
  chem: [
    {
      name: "Thuỷ phân trong acid",
      eq: rxn([mol("[1*]C(=O)N[2*]")], A("H_3O^+", "đun nóng"), [ACID(), "R′NH_3^+"]),
      note: "Amide bền nên cần đun lâu.",
    },
    {
      name: "Thuỷ phân trong base",
      eq: rxn([mol("[1*]C(=O)N[2*]")], A("HO^-, H_2O", "đun nóng"), [mol("[1*]C(=O)[O-]"), "R′NH_2"]),
    },
    {
      name: "Tách nước tạo nitrile",
      eq: rxn([AMIDE()], A("P_4O_10", "đun nóng"), [NITRILE()]),
      note: "Chỉ amide không thế (–CONH_2).",
    },
    {
      name: "Khử thành amine",
      eq: rxn([mol("[1*]C(=O)N[2*]")], A("1) LiAlH_4", "2) H_2O"), [mol("[1*]CN[2*]")]),
      note: "C=O chuyển thành CH_2.",
    },
  ],
};

/* ======================= NITRILE ======================= */
const nitrile: Branch = {
  key: "nitrile",
  title: "Nitrile",
  formula: "–C≡N",
  color: "#0891b2",
  quiz: [5, 10, 13, 16],
  intro: [
    {
      id: "cau-tao",
      label: "Đặc điểm cấu tạo",
      body: `Nhóm **–C≡N**: C và N lai hoá sp, nhóm R–C≡N thẳng hàng (180°). Liên kết C≡N phân cực, C mang δ+.
${fig(named(NITRILE(), "nitrile"), named(mol("CC#N"), "acetonitrile"), named(mol("N#Cc1ccccc1"), "benzonitrile"))}
Nitrile có cùng mức oxi hoá với carboxylic acid: thuỷ phân cho RCOOH.`,
    },
    {
      id: "tinh-chat-vat-ly",
      label: "Tính chất vật lý",
      body: `Phân tử rất phân cực. Acetonitrile (s 82 °C) tan vô hạn trong nước, là dung môi phân cực không proton thường dùng.
${fig(named(mol("CC#N"), "acetonitrile · 82 °C"), named(mol("C=CC#N"), "acrylonitrile"))}
Phổ IR: dải hấp thụ mạnh gần 2250 cm^{-1} (C≡N).`,
    },
    {
      id: "danh-phap",
      label: "Danh pháp",
      body: `Tên hydrocarbon (tính cả C của –C≡N) + **-nitrile**; C của –C≡N là **C1**. Gắn vào vòng: **-carbonitrile**.
${fig(
  named(mol("CC#N"), "ethanenitrile (acetonitrile)"),
  named(mol("[CH2:3]=[CH:2][C:1]#N", { num: true }), "propenenitrile (acrylonitrile)"),
  named(mol("[CH3:5][CH2:4][CH2:3][CH2:2][C:1]#N", { num: true }), "pentanenitrile"),
)}
${fig(named(mol("N#Cc1ccccc1"), "benzonitrile"), named(mol("N#CC1CCCCC1"), "cyclohexanecarbonitrile"))}`,
    },
  ],
  prep: [
    {
      name: "S_N2: alkyl halide + cyanide",
      eq: rxn([mol("[1*]CBr")], A("NaCN", "DMSO"), [mol("[1*]CC#N"), "NaBr"]),
      note: "Chỉ dùng halide bậc I; halide bậc II, III chủ yếu bị tách E2.",
    },
    {
      name: "Tách nước amide",
      eq: rxn([AMIDE()], A("P_4O_10", "đun nóng"), [NITRILE()]),
    },
    {
      name: "Cộng HCN vào aldehyde (cyanohydrin)",
      eq: rxn([mol("[1*]C=O")], EQ("HCN", "CN^-"), [mol("[1*]C(O)C#N")]),
    },
  ],
  chem: [
    {
      name: "Thuỷ phân trong acid",
      eq: rxn([NITRILE()], A("H_3O^+", "đun nóng"), [ACID(), "NH_4^+"]),
    },
    {
      name: "Thuỷ phân trong base",
      eq: rxn([NITRILE()], A("HO^-, H_2O", "đun nóng"), [mol("[1*]C(=O)[O-]"), "NH_3"]),
      mech: mechNitrileBase,
    },
    {
      name: "Khử thành aldehyde",
      eq: rxn([NITRILE()], A("1) DIBAL-H", "2) H_2O"), [mol("[1*]C=O")]),
    },
    {
      name: "Cộng Grignard: ketone",
      eq: rxn([NITRILE()], A("1) R′MgBr", "2) H_3O^+"), [mol("[1*]C([2*])=O")]),
      note: "Chỉ cộng một lần vì trung gian là anion imine.",
    },
    {
      name: "Khử thành amine bậc I",
      eq: rxn([NITRILE()], A("1) LiAlH_4", "2) H_2O"), [mol("[1*]CN")]),
    },
  ],
};

export const BRANCHES: Branch[] = [acid, acylChloride, anhydride, ester, amide, nitrile];
