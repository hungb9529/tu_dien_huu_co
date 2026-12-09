// Bố cục chương Aldehyde – ketone theo hai nhánh: Aldehyde | Ketone.
// Mỗi nhánh có 4 phần: Đặc điểm cấu tạo, tính chất vật lý, danh pháp | Điều chế | Tính chất hóa học | Luyện tập.
// Mỗi phản ứng: phương trình tổng quát (eq); nếu có cơ chế thì ký hiệu cơ chế nằm trên mũi tên.
import type { Mechanism, Scene } from "@/lib/chem/types";
import { fig, mol, named, rxn } from "@/lib/chem/fig";
import { bd, carbonyl, rx, scene } from "@/lib/chem/build";
import { mechCyanohydrin, mechGrignard, mechNaBH4 } from "./mech-a";
import { mechAcetal, mechEnamine, mechImine } from "./mech-b";
import { mechBaeyerVilliger, mechDIBAL, mechWittig, mechWolffKishner } from "./mech-c";
import { mechHydrate } from "./mech-d";

export interface Rxn {
  name: string;
  eq: Scene;
  note?: string;
  mech?: Mechanism;
  /** mũi tên mang ký hiệu cơ chế (mặc định 0) */
  mechAt?: number;
}
export interface Sub { id: string; label: string; body: string }
export interface Branch {
  key: "aldehyde" | "ketone";
  title: string;
  color: string;
  intro: Sub[];
  prep: Rxn[];
  chem: Rxn[];
  /** số thứ tự câu hỏi (order) dùng cho phần Luyện tập */
  quiz: number[];
}

const A = (above: string, below?: string) => ({ above, below });
const EQ = (above: string, below?: string) => ({ above, below, eq: true });

/* Hai dạng cộng hưởng của C=O (vẽ tay để cùng hướng) */
function resonance(r1: string, r2: string) {
  const c1 = carbonyl("a", 60, 100, r1, r2);
  const c2 = carbonyl("b", 230, 100, r1, r2);
  c2.bonds[0] = bd("bC", "bO", 1);
  c2.atoms[0] = { ...c2.atoms[0], charge: "+", ca: 0, cd: 12 };
  c2.atoms[1] = { ...c2.atoms[1], charge: "-", ca: 0, cd: 13, lp: [40, 140, 180] };
  const s = scene(300, 160, c1, rx(120, 82, 168, undefined, undefined), c2);
  s.rxn![0].kind = "res";
  return s;
}
const delta = { 1: { c: "δ+", ca: 0, cd: 14 }, 2: { c: "δ−", ca: 0, cd: 22 } };

/* Gốc dùng lại */
const ALD = () => mol("[1*]C=O");
const KET = () => mol("[1*]C([2*])=O");

/* ======================= ALDEHYDE ======================= */
const aldehyde: Branch = {
  key: "aldehyde",
  title: "Aldehyde",
  color: "#0f766e",
  quiz: [2, 3, 4, 5, 6, 9, 10, 12, 15, 17],
  intro: [
    {
      id: "cau-tao",
      label: "Đặc điểm cấu tạo",
      body: `Nhóm chức **–CHO**: C carbonyl liên kết với ít nhất một nguyên tử H.
${fig(named(ALD(), "aldehyde"), named(mol("C=O"), "methanal"), named(mol("O=Cc1ccccc1"), "benzaldehyde"))}
C carbonyl lai hoá sp^2, nhóm –CHO phẳng, góc liên kết ≈ 120°. Liên kết C=O phân cực: C mang δ+, O mang δ−.
${fig(named(mol("[1*][CH:1]=[O:2]", { charge: delta }), "C là trung tâm electrophile"), resonance("H", "R"))}
Aldehyde hoạt động hơn ketone: chỉ một nhóm thế nên ít cản trở không gian, C mang δ+ lớn hơn.`,
    },
    {
      id: "tinh-chat-vat-ly",
      label: "Tính chất vật lý",
      body: `Không có liên kết hydrogen giữa các phân tử, chỉ có tương tác lưỡng cực: nhiệt độ sôi nằm giữa alkane và alcohol có phân tử khối tương đương.
${fig(
  named(mol("CCCC"), "butane · −0,5 °C"),
  named(mol("CCC=O"), "propanal · 49 °C"),
  named(mol("CCCO"), "propan-1-ol · 97 °C"),
)}
O carbonyl nhận liên kết hydrogen từ nước, nên aldehyde mạch ngắn tan tốt:
${fig(named(mol("C=O"), "HCHO · khí, tan tốt"), named(mol("CC=O"), "CH_3CHO · tan vô hạn"), named(mol("CCCCCC=O"), "hexanal · ít tan"))}`,
    },
    {
      id: "danh-phap",
      label: "Danh pháp",
      body: `1. Chọn mạch dài nhất chứa –CHO; C của –CHO là **C1**.
2. Đổi đuôi *-e* của alkane thành **-al**.
${fig(
  named(mol("[CH3:5][CH2:4][CH2:3][CH2:2][CH:1]=O", { num: true }), "pentanal"),
  named(mol("[CH3:4][CH:3](C)[CH2:2][CH:1]=O", { num: true }), "3-methylbutanal"),
  named(mol("Cl[CH2:5][CH2:4][CH2:3][CH2:2][CH:1]=O", { num: true }), "5-chloropentanal"),
)}
Có C=C: ghi vị trí nối đôi trước **-en-**. Hai nhóm –CHO: đuôi **-dial**.
${fig(
  named(mol("[CH3:4]/[CH:3]=[CH:2]/[CH:1]=O", { num: true }), "(E)-but-2-enal"),
  named(mol("O=[CH:1][CH2:2][CH2:3][CH2:4][CH:5]=O", { num: true }), "pentanedial"),
)}
–CHO gắn vào vòng: tên vòng + **carbaldehyde**.
${fig(
  named(mol("O=CC1CCCCC1"), "cyclohexanecarbaldehyde"),
  named(mol("O=C[CH:1]1[CH:2](C)[CH2:3][CH2:4][CH2:5]1", { num: true }), "2-methylcyclopentane-1-carbaldehyde"),
  named(mol("O=Cc1ccccc1"), "benzaldehyde"),
)}
Nhiều nhóm chức: acid > **aldehyde** > ketone > alcohol. Khi –CHO kém ưu tiên thì gọi là **formyl-**.
${fig(
  named(mol("[CH3:4][C:3](=O)[CH2:2][CH:1]=O", { num: true }), "3-oxobutanal"),
  named(mol("O=Cc1ccc(cc1)C(=O)O"), "4-formylbenzoic acid"),
)}
Tên thông thường:
${fig(named(mol("C=O"), "formaldehyde"), named(mol("CC=O"), "acetaldehyde"), named(mol("C=CC=O"), "acrolein"))}`,
    },
  ],
  prep: [
    {
      name: "Oxi hoá alcohol bậc I",
      eq: rxn([mol("[1*]CO")], A("PCC", "CH_2Cl_2"), [ALD()]),
      note: "Dùng chất oxi hoá êm dịu (PCC, Swern). KMnO_4, H_2CrO_4 oxi hoá tiếp thành carboxylic acid.",
    },
    {
      name: "Ozon phân alkene",
      eq: rxn([mol("[1*]C=C([2*])[3*]")], A("1) O_3", "2) Me_2S"), [ALD(), mol("[2*]C([3*])=O")]),
      note: "C của C=C mang H cho aldehyde.",
    },
    {
      name: "Khử acyl chloride",
      eq: rxn([mol("[1*]C(=O)Cl")], A("LiAlH(O-t-Bu)_3", "−78 °C"), [ALD()]),
    },
    {
      name: "Khử ester bằng DIBAL-H",
      eq: rxn([mol("[1*]C(=O)O[2*]")], A("1) DIBAL-H, −78 °C", "2) H_2O"), [ALD(), "R′OH"]),
      mech: mechDIBAL,
    },
    {
      name: "Khử nitrile bằng DIBAL-H",
      eq: rxn([mol("[1*]C#N")], A("1) DIBAL-H", "2) H_2O"), [ALD()]),
    },
  ],
  chem: [
    {
      name: "Khử thành alcohol bậc I",
      eq: rxn([ALD()], A("NaBH_4", "EtOH"), [mol("[1*]CO")]),
      note: "LiAlH_4 (rồi H_3O^+) cho cùng sản phẩm.",
      mech: mechNaBH4,
    },
    {
      name: "Cộng Grignard: alcohol bậc II",
      eq: rxn([ALD()], A("1) R′MgBr, Et_2O", "2) H_3O^+"), [mol("[1*]C([2*])O")]),
      note: "HCHO cho alcohol bậc I.",
      mech: mechGrignard,
    },
    {
      name: "Cộng HCN: cyanohydrin",
      eq: rxn([ALD()], EQ("HCN", "CN^-"), [mol("[1*]C(O)C#N")]),
      mech: mechCyanohydrin,
    },
    {
      name: "Cộng nước: hydrate",
      eq: rxn([ALD()], EQ("H_2O", "HO^-"), [mol("[1*]C(O)O")]),
      note: "Cân bằng lệch về aldehyde, trừ HCHO và Cl_3CCHO.",
      mech: mechHydrate,
    },
    {
      name: "Cộng alcohol: hemiacetal, acetal",
      eq: rxn([ALD()], EQ("R′OH", "H^+"), [mol("[1*]C(O)O[2*]")], EQ("R′OH, H^+", "− H_2O"), [mol("[1*]C(O[2*])O[2*]")]),
      mech: mechAcetal,
    },
    {
      name: "Cộng amine bậc I: imine",
      eq: rxn([ALD()], EQ("R′NH_2, H^+", "− H_2O"), [mol("[1*]C=N[2*]")]),
      note: "pH 4–5. Với H_2N–OH: oxime; H_2N–NH_2: hydrazone; 2,4-DNPH: kết tủa vàng cam.",
      mech: mechImine,
    },
    {
      name: "Cộng amine bậc II: enamine",
      eq: rxn([mol("[1*]CC=O")], EQ("R′_2NH, H^+", "− H_2O"), [mol("[1*]C=CN([2*])[2*]")]),
      mech: mechEnamine,
    },
    {
      name: "Phản ứng Wittig",
      eq: rxn([ALD()], A("Ph_3P=CR″_2"), [mol("[1*]C=C([3*])[3*]"), "Ph_3P=O"]),
      mech: mechWittig,
    },
    {
      name: "Khử Wolff–Kishner",
      eq: rxn([ALD()], A("H_2NNH_2, KOH", "đun nóng"), ["R–CH_3"]),
      mech: mechWolffKishner,
    },
    {
      name: "Oxi hoá: thuốc thử Tollens",
      eq: rxn([ALD()], A("Ag(NH_3)_2^+", "HO^-"), [mol("[1*]C(=O)[O-]"), "Ag↓"]),
      note: "Tạo gương bạc. KMnO_4, H_2CrO_4 cũng oxi hoá aldehyde thành RCOOH; ketone không phản ứng.",
    },
  ],
};

/* ======================= KETONE ======================= */
const ketone: Branch = {
  key: "ketone",
  title: "Ketone",
  color: "#b45309",
  quiz: [1, 2, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  intro: [
    {
      id: "cau-tao",
      label: "Đặc điểm cấu tạo",
      body: `Nhóm C=O liên kết với **hai gốc hydrocarbon**.
${fig(named(KET(), "ketone"), named(mol("CC(C)=O"), "acetone"), named(mol("O=C1CCCCC1"), "cyclohexanone"))}
C carbonyl lai hoá sp^2, phẳng, góc ≈ 120°. C mang δ+, O mang δ−.
${fig(named(mol("[1*][C:1]([2*])=[O:2]", { charge: delta }), "C là trung tâm electrophile"), resonance("R", "R′"))}
Ketone kém hoạt động hơn aldehyde: hai gốc R cản trở không gian và đẩy electron làm giảm δ+ ở C.
${fig(named(mol("CC=O"), "CH_3CHO"), named(mol("CC(C)=O"), "CH_3COCH_3"), named(mol("CC(C)(C)C(=O)C(C)(C)C"), "(CH_3)_3CCOC(CH_3)_3"))}
Khả năng cộng nucleophile giảm dần từ trái sang phải.`,
    },
    {
      id: "tinh-chat-vat-ly",
      label: "Tính chất vật lý",
      body: `Tương tác lưỡng cực, không có liên kết hydrogen giữa các phân tử:
${fig(
  named(mol("CCCC"), "butane · −0,5 °C"),
  named(mol("CC(C)=O"), "acetone · 56 °C"),
  named(mol("CC(C)O"), "propan-2-ol · 82 °C"),
)}
Acetone tan vô hạn trong nước, là dung môi phổ biến; độ tan giảm khi mạch carbon dài ra.
${fig(named(mol("CC(C)=O"), "acetone · tan vô hạn"), named(mol("CCC(C)=O"), "butanone · 26 g/100 mL"), named(mol("CCCCC(C)=O"), "hexan-2-one · ít tan"))}`,
    },
    {
      id: "danh-phap",
      label: "Danh pháp",
      body: `1. Chọn mạch dài nhất chứa C=O.
2. Đánh số từ đầu gần C=O hơn; ghi số chỉ vị trí trước **-one**.
${fig(
  named(mol("[CH3:1][C:2](=O)[CH2:3][CH2:4][CH3:5]", { num: true }), "pentan-2-one"),
  named(mol("[CH3:1][CH2:2][C:3](=O)[CH2:4][CH3:5]", { num: true }), "pentan-3-one"),
  named(mol("[CH3:1][C:2](=O)[CH2:3][CH:4](C)[CH3:5]", { num: true }), "4-methylpentan-2-one"),
)}
C=O được ưu tiên số nhỏ hơn C=C. Hai nhóm C=O: đuôi **-dione**.
${fig(
  named(mol("[CH3:1][C:2](=O)[CH2:3][CH:4]=[CH2:5]", { num: true }), "pent-4-en-2-one"),
  named(mol("[CH3:1][C:2](=O)[CH2:3][C:4](=O)[CH3:5]", { num: true }), "pentane-2,4-dione"),
)}
Ketone vòng: C=O là **C1** của vòng.
${fig(
  named(mol("O=C1CCCCC1"), "cyclohexanone"),
  named(mol("O=[C:1]1[CH:2](C)[CH2:3][CH2:4][CH2:5][CH2:6]1", { num: true }), "2-methylcyclohexan-1-one"),
  named(mol("O=[C:1]1[CH:2]=[CH:3][CH2:4][CH2:5]1", { num: true }), "cyclopent-2-en-1-one"),
)}
Aryl ketone:
${fig(
  named(mol("CC(=O)c1ccccc1"), "1-phenylethan-1-one (acetophenone)"),
  named(mol("O=C(c1ccccc1)c1ccccc1"), "diphenylmethanone (benzophenone)"),
)}
Nhiều nhóm chức: acid > aldehyde > **ketone** > alcohol. Khi C=O kém ưu tiên thì gọi là **oxo-**.
${fig(
  named(mol("[CH3:4][C:3](=O)[CH2:2][CH:1]=O", { num: true }), "3-oxobutanal"),
  named(mol("[CH3:1][C:2](=O)[CH2:3][CH2:4]O", { num: true }), "4-hydroxybutan-2-one"),
)}
Tên gốc–chức: hai gốc theo vần chữ cái + **ketone**.
${fig(named(mol("CC(C)=O"), "dimethyl ketone (acetone)"), named(mol("CCC(C)=O"), "ethyl methyl ketone"), named(mol("O=C(C1CCCCC1)c1ccccc1"), "cyclohexyl phenyl ketone"))}`,
    },
  ],
  prep: [
    {
      name: "Oxi hoá alcohol bậc II",
      eq: rxn([mol("[1*]C(O)[2*]")], A("PCC hoặc H_2CrO_4"), [KET()]),
      note: "Ketone bền với chất oxi hoá thường nên không bị oxi hoá tiếp.",
    },
    {
      name: "Ozon phân alkene",
      eq: rxn([mol("[1*]C([2*])=C([1*])[2*]")], A("1) O_3", "2) Me_2S"), [KET(), KET()]),
      note: "C của C=C mang hai nhóm thế cho ketone.",
    },
    {
      name: "Hydrat hoá alkyne",
      eq: rxn([mol("[1*]C#C")], A("H_2SO_4, H_2O", "HgSO_4"), [mol("[1*]C(C)=O")]),
      note: "Theo quy tắc Markovnikov: alkyne đầu mạch cho methyl ketone.",
    },
    {
      name: "Acyl hoá Friedel–Crafts",
      eq: rxn([mol("c1ccccc1")], A("RCOCl", "AlCl_3"), [mol("[1*]C(=O)c1ccccc1")]),
    },
    {
      name: "Nitrile + Grignard",
      eq: rxn([mol("[1*]C#N")], A("1) R′MgBr", "2) H_3O^+"), [KET()]),
      note: "Chỉ cộng một lần vì sản phẩm trung gian là anion imine.",
    },
    {
      name: "Acyl chloride + Gilman",
      eq: rxn([mol("[1*]C(=O)Cl")], A("R′_2CuLi", "−78 °C"), [KET()]),
      note: "Cuprate không cộng tiếp vào ketone (khác Grignard).",
    },
  ],
  chem: [
    {
      name: "Khử thành alcohol bậc II",
      eq: rxn([KET()], A("NaBH_4", "EtOH"), [mol("[1*]C([2*])O")]),
      note: "LiAlH_4 (rồi H_3O^+) cho cùng sản phẩm, nhưng khử cả ester; NaBH_4 thì không.",
      mech: mechNaBH4,
    },
    {
      name: "Cộng Grignard: alcohol bậc III",
      eq: rxn([KET()], A("1) R″MgBr, Et_2O", "2) H_3O^+"), [mol("[1*]C([2*])([3*])O")]),
      mech: mechGrignard,
    },
    {
      name: "Cộng HCN: cyanohydrin",
      eq: rxn([KET()], EQ("HCN", "CN^-"), [mol("[1*]C([2*])(O)C#N")]),
      mech: mechCyanohydrin,
    },
    {
      name: "Cộng alcohol: hemiacetal, acetal",
      eq: rxn([KET()], EQ("R″OH", "H^+"), [mol("[1*]C([2*])(O)O[3*]")], EQ("R″OH, H^+", "− H_2O"), [mol("[1*]C([2*])(O[3*])O[3*]")]),
      note: "Ethylene glycol tạo acetal vòng, dùng bảo vệ nhóm C=O.",
      mech: mechAcetal,
    },
    {
      name: "Cộng amine bậc I: imine",
      eq: rxn([KET()], EQ("R″NH_2, H^+", "− H_2O"), [mol("[1*]C([2*])=N[3*]")]),
      note: "pH 4–5. 2,4-DNPH cho kết tủa vàng cam (nhận biết C=O).",
      mech: mechImine,
    },
    {
      name: "Cộng amine bậc II: enamine",
      eq: rxn([mol("[1*]CC([2*])=O")], EQ("R″_2NH, H^+", "− H_2O"), [mol("[1*]C=C([2*])N([3*])[3*]")]),
      mech: mechEnamine,
    },
    {
      name: "Phản ứng Wittig",
      eq: rxn([KET()], A("Ph_3P=CR″_2"), [mol("[1*]C([2*])=C([3*])[3*]"), "Ph_3P=O"]),
      mech: mechWittig,
    },
    {
      name: "Khử Wolff–Kishner",
      eq: rxn([KET()], A("H_2NNH_2, KOH", "đun nóng"), [mol("[1*]C[2*]")]),
      note: "Môi trường acid dùng Clemmensen (Zn(Hg), HCl); trung tính dùng thioacetal rồi Raney Ni.",
      mech: mechWolffKishner,
    },
    {
      name: "Thioacetal và Raney Ni",
      eq: rxn([KET()], A("HSCH_2CH_2SH", "BF_3"), [mol("[1*]C1([2*])SCCS1")], A("H_2, Raney Ni"), [mol("[1*]C[2*]")]),
    },
    {
      name: "Oxi hoá Baeyer–Villiger",
      eq: rxn([KET()], A("RCO_3H (mCPBA)"), [mol("[1*]C(=O)O[2*]")]),
      note: "Nhóm chuyển sang O: H > phenyl > alkyl bậc III > bậc II > bậc I > methyl.",
      mech: mechBaeyerVilliger,
    },
  ],
};

export const BRANCHES: Branch[] = [aldehyde, ketone];
