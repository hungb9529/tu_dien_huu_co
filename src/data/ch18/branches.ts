// Chương Enol và enolate: 4 nhánh theo Solomons 11e, mục 18.1–18.9.
import type { Branch } from "@/lib/branch";
import { fig, mol, named, rxn } from "@/lib/chem/fig";
import { mechDecarb, mechFischer } from "../ch17/mech";
import { mechEnamine } from "../ch16/mech-b";
import {
  mechAcetoAlk, mechEnolAcid, mechEnolBase, mechHalAcid, mechHalBase, mechHaloform, mechHVZ, mechLDA, mechMalonAlk,
  mechStorkAcyl, mechStorkAlk,
} from "./mech";

const A = (above: string, below?: string) => ({ above, below });
const EQ = (above: string, below?: string) => ({ above, below, eq: true });
const RES = { res: true };

const KETO = () => mol("[1*]C(=O)C[2*]");
const ENOL = () => mol("[1*]C(O)=C[2*]", { flipY: true });
const EAA = () => mol("CCOC(=O)CC(C)=O");
const EAA1 = () => mol("CCOC(=O)C([1*])C(C)=O");
const EAA2 = () => mol("CCOC(=O)C([1*])([2*])C(C)=O");
const DEM = () => mol("CCOC(=O)CC(=O)OCC");
const DEM1 = () => mol("CCOC(=O)C([1*])C(=O)OCC");
const DEM2 = () => mol("CCOC(=O)C([1*])([2*])C(=O)OCC");
const ENAM = () => mol("C1=C(N2CCCC2)CCCC1");
const MCH = () => mol("CC1CCCCC1=O");

/* ======================= ENOL VÀ ENOLATE ======================= */
const enol: Branch = {
  key: "enol-enolate",
  title: "Enol và enolate",
  formula: "C=C–OH",
  color: "#7c3aed",
  quiz: [1, 3, 4, 6, 7, 10, 11, 17],
  intro: [
    {
      id: "cau-tao",
      label: "Đặc điểm cấu tạo",
      body: `Carbon kề nhóm C=O là **Cα**, hydrogen trên Cα là **Hα**. Tách Hα tạo **ion enolate**, điện tích âm giải tỏa trên Cα và O (O mang phần lớn vì âm điện hơn).
${fig(rxn([KETO()], A("B^-", "− HB"), [mol("[1*]C([O-])=C[2*]", { flipY: true })], RES, [mol("[1*]C(=O)[CH-][2*]")]))}
Ba dạng liên quan:
${fig(named(mol("CC(C)=O"), "dạng keto"), named(mol("C=C(C)O"), "dạng enol"), named(mol("C=C(C)[O-]"), "ion enolate"))}
Enolate là base liên hợp của cả dạng keto lẫn dạng enol: nhận H^+ ở C thì về keto, ở O thì thành enol.`,
    },
    {
      id: "tinh-acid",
      label: "Tính acid của Hα",
      body: `Hα của aldehyde, ketone có pK_a ≈ 19–20: axit hơn nhiều so với H của hydrocarbon.
${fig(
  named(mol("CC"), "ethane · pK_a 50"),
  named(mol("C=C"), "ethene · pK_a 44"),
  named(mol("C#C"), "ethyne · pK_a 25"),
  named(mol("CC(C)=O"), "acetone · pK_a 19–20"),
)}
H nằm giữa **hai** nhóm C=O (hợp chất β-dicarbonyl) có pK_a ≈ 9–11, vì điện tích âm giải tỏa trên hai O.
${fig(rxn([mol("CC(=O)[CH-]C(C)=O")], RES, [mol("CC([O-])=CC(C)=O")], RES, [mol("CC(=O)C=C(C)[O-]")]))}
Chọn base theo pK_a: base yếu hơn enolate thì cân bằng lệch trái; LDA mạnh hơn nhiều nên tạo enolate hoàn toàn.
${fig(rxn([mol("CC(C)=O")], EQ("NaOEt", "EtOH (pK_a 16)"), [mol("C=C(C)[O-]")]))}
${fig(rxn([mol("CC(C)=O")], A("LiN(i-Pr)_2 (LDA)", "(i-Pr)_2NH: pK_a 38"), [mol("C=C(C)[O-].[Li+]")]))}`,
    },
    {
      id: "ho-bien",
      label: "Hỗ biến keto – enol",
      body: `Keto và enol là **đồng phân hỗ biến** (tautomer): chuyển hoá qua lại bằng chuyển proton, có xúc tác acid hoặc base. Đây là hai chất khác nhau ở cân bằng, **không phải** hai công thức cộng hưởng.
${fig(rxn([mol("CC=O")], EQ("H^+ hoặc HO^-"), [mol("C=CO")]))}
Với hợp chất monocarbonyl, dạng keto chiếm gần như toàn bộ (π C=O ≈ 364 kJ/mol bền hơn π C=C ≈ 250 kJ/mol):
${fig(
  named(mol("CC=O"), "acetaldehyde · ≈ 100% keto"),
  named(mol("CC(C)=O"), "acetone · enol 1,5×10^{-4}%"),
  named(mol("O=C1CCCCC1"), "cyclohexanone · enol 1,2%"),
)}
Với hợp chất β-dicarbonyl, enol bền nhờ liên hợp và liên kết hydrogen nội phân tử:
${fig(named(mol("CC(=O)CC(C)=O"), "pentane-2,4-dione · 24%"), named(mol("CC(O)=CC(C)=O"), "dạng enol · 76%"))}`,
    },
    {
      id: "danh-phap",
      label: "Danh pháp",
      body: `**Enol**: mạch chính chứa C=C và C–OH; đuôi **-en-ol**, nhóm –OH được ưu tiên số nhỏ.
${fig(
  named(mol("C=CO"), "ethenol (vinyl alcohol)"),
  named(mol("[CH2:1]=[C:2]([CH3:3])O", { num: true }), "prop-1-en-2-ol"),
  named(mol("O[C:1]1=[CH:2][CH2:3]CCC1", { num: true }), "cyclohex-1-en-1-ol"),
)}
**Enolate**: tên kim loại + gốc enol đổi đuôi *-ol* thành **-olate**.
${fig(
  named(mol("C=C(C)[O-].[Na+]"), "sodium prop-1-en-2-olate"),
  named(mol("[O-]C1=CCCCC1.[Li+]"), "lithium cyclohex-1-en-1-olate"),
)}
Ketone bất đối xứng có hai Cα khác nhau, cho hai enolate khác nhau:
${fig(named(mol("[O-][C:1]1=[C:2](C)[CH2:3]CCC1", { num: true }), "2-methylcyclohex-1-en-1-olate"), named(mol("[O-][C:1]1=[CH:2]CC[CH2:5][CH:6]1C", { num: true }), "6-methylcyclohex-1-en-1-olate"))}`,
    },
  ],
  prep: [
    {
      name: "Enol hoá xúc tác base",
      eq: rxn([KETO()], EQ("HO^-", "H_2O"), [mol("[1*]C([O-])=C[2*]", { flipY: true })], EQ("H_2O"), [ENOL()]),
      mech: mechEnolBase,
    },
    {
      name: "Enol hoá xúc tác acid",
      eq: rxn([KETO()], EQ("H_3O^+"), [ENOL()]),
      mech: mechEnolAcid,
    },
    {
      name: "Enolate động học",
      eq: rxn([MCH()], A("LDA", "THF, −78 °C"), [mol("CC1CCCC=C1[O-]"), "Li^+"]),
      note: "Base mạnh, cồng kềnh, dung môi aprotic: tách H ở Cα ít nhóm thế (nhanh hơn), không thuận nghịch.",
    },
    {
      name: "Enolate nhiệt động",
      eq: rxn([MCH()], EQ("NaOEt", "EtOH"), [mol("CC1=C([O-])CCCC1"), "Na^+"]),
      note: "Base là alkoxide hoặc HO^- trong dung môi protic: cân bằng cho enolate nhiều nhóm thế hơn (bền hơn, giống alkene).",
    },
    {
      name: "Điều chế LDA",
      eq: rxn(["HN(i-Pr)_2"], A("BuLi", "THF"), ["LiN(i-Pr)_2", "C_4H_{10}"]),
      note: "Butane (pK_a ≈ 50) là acid yếu hơn nhiều so với diisopropylamine (pK_a ≈ 38), nên phản ứng hoàn toàn.",
    },
  ],
  chem: [
    {
      name: "Racemic hoá Cα bất đối",
      eq: rxn([mol("CCC(C)C(=O)c1ccccc1")], EQ("HO^- hoặc H_3O^+"), [mol("CCC(C)=C(O)c1ccccc1")]),
      note: "Enol phẳng, không bất đối: khi quay về dạng keto tạo hỗn hợp racemic. Dùng NaOD/D_2O thì Hα được thay bằng D.",
      mech: mechEnolBase,
    },
    {
      name: "Halogen hoá α trong acid",
      eq: rxn([mol("O=C1CCCCC1")], A("Br_2", "CH_3COOH"), [mol("O=C1CCCCC1Br"), "HBr"]),
      note: "Tốc độ không phụ thuộc nồng độ và loại halogen: bước chậm là tạo enol. Dừng được ở sản phẩm monohalogen.",
      mech: mechHalAcid,
    },
    {
      name: "Halogen hoá α trong base",
      eq: rxn([KETO()], A("X_2, HO^-"), [mol("[1*]C(=O)C([2*])[8*]", { flipY: true }), "X^-"]),
      note: "Khó dừng ở monohalogen: Hα còn lại axit hơn nên bị thế tiếp.",
      mech: mechHalBase,
    },
    {
      name: "Phản ứng haloform",
      eq: rxn([mol("[1*]C(C)=O")], A("3 X_2, HO^- (dư)"), [mol("[1*]C(=O)[O-]"), "CHX_3"]),
      note: "Với I_2: kết tủa vàng CHI_3 (iodoform), nhận biết methyl ketone và alcohol R–CH(OH)–CH_3.",
      mech: mechHaloform,
    },
    {
      name: "Phản ứng Hell–Volhard–Zelinski",
      eq: rxn([mol("CCCC(=O)O")], A("1) Br_2, P", "2) H_2O"), [mol("CCC(Br)C(=O)O")]),
      note: "Butanoic acid → 2-bromobutanoic acid (77%). Brom hoá xảy ra qua enol của acyl bromide.",
      mech: mechHVZ,
    },
    {
      name: "Alkyl hoá ketone qua enolate lithium",
      eq: rxn([MCH()], A("1) LDA, THF, −78 °C", "2) CH_3I"), [mol("CC1CCCC(C)C1=O")]),
      note: "Alkyl hoá ở Cα ít nhóm thế (enolate động học). Chỉ dùng halide methyl, bậc I, allyl, benzyl.",
      mech: mechLDA,
    },
    {
      name: "Alkyl hoá trực tiếp ester",
      eq: rxn([mol("CCCC(=O)OC")], A("1) LDA, THF", "2) CH_3CH_2I"), [mol("CCC(CC)C(=O)OC")]),
      note: "Methyl butanoate → methyl 2-ethylbutanoate. Ester (kể cả lactone) cũng tạo enolate với LDA.",
    },
  ],
};

/* ======================= ETHYL ACETOACETATE ======================= */
const aceto: Branch = {
  key: "ethyl-acetoacetate",
  title: "Ethyl acetoacetate",
  formula: "CH_3COCH_2COOEt",
  color: "#0369a1",
  quiz: [1, 2, 12, 13, 15, 19],
  intro: [
    {
      id: "cau-tao",
      label: "Đặc điểm cấu tạo",
      body: `**β-keto ester**: nhóm CH_2 nằm giữa C=O ketone và C=O ester (**methylene hoạt động**), H có pK_a ≈ 11.
${fig(named(EAA(), "ethyl acetoacetate"))}
Enolate giải tỏa điện tích trên hai O:
${fig(rxn([mol("CCOC(=O)C=C(C)[O-]")], RES, [mol("CCOC(=O)[CH-]C(C)=O")], RES, [mol("CCOC([O-])=CC(C)=O")]))}
Ethyl acetoacetate là **đương lượng tổng hợp** của enolate acetone: sản phẩm cuối là dẫn xuất của acetone.
${fig(named(EAA(), "dùng thay cho"), named(mol("[CH2-]C(C)=O"), "enolate của acetone"))}`,
    },
    {
      id: "tinh-chat-vat-ly",
      label: "Tính chất vật lý",
      body: `Chất lỏng, sôi ở 181 °C. Tồn tại cân bằng keto – enol; dạng enol có liên kết hydrogen nội phân tử.
${fig(rxn([EAA()], EQ(""), [mol("CCOC(=O)C=C(C)O")]))}`,
    },
    {
      id: "danh-phap",
      label: "Danh pháp",
      body: `Gọi theo ester: mạch chính chứa C của –COO– (**C1**), nhóm C=O ketone là tiền tố **oxo**.
${fig(
  named(mol("CCOC(=O)CC(C)=O"), "ethyl 3-oxobutanoate (ethyl acetoacetate)"),
  named(mol("CCO[C:1](=O)[CH:2](C)[C:3](=O)[CH3:4]", { num: true }), "ethyl 2-methyl-3-oxobutanoate"),
)}
Khi nhóm alkyl dài hơn nhánh acetyl, mạch chính đi theo nhóm alkyl, nhóm CH_3CO– thành tiền tố **acetyl**:
${fig(named(mol("CCO[C:1](=O)[CH:2]([CH2:3][CH2:4][CH3:5])C(C)=O", { num: true }), "ethyl 2-acetylpentanoate"))}`,
    },
  ],
  prep: [
    {
      name: "Ngưng tụ Claisen ethyl acetate",
      eq: rxn([mol("CCOC(C)=O")], A("1) NaOEt, EtOH", "2) H_3O^+"), [EAA(), "EtOH"]),
      note: "Từ 2 phân tử ethyl acetate. Cơ chế ở chương Ngưng tụ.",
    },
  ],
  chem: [
    {
      name: "Alkyl hoá",
      eq: rxn([EAA()], A("1) NaOEt, EtOH", "2) RX"), [EAA1()]),
      note: "RX: methyl, bậc I, allyl, benzyl. Bậc II hiệu suất thấp, bậc III chỉ cho sản phẩm tách.",
      mech: mechAcetoAlk,
    },
    {
      name: "Alkyl hoá lần hai",
      eq: rxn([EAA1()], A("1) t-BuOK", "2) R′X"), [EAA2()]),
      note: "Sau lần alkyl hoá đầu, H còn lại kém acid hơn: dùng t-BuOK (base mạnh, cồng kềnh, không gây chuyển vị ester).",
    },
    {
      name: "Tổng hợp methyl ketone",
      eq: rxn([EAA1()], A("1) NaOH, đun nóng", "2) H_3O^+, đun (− CO_2)"), [mol("[1*]CC(C)=O")]),
      note: "Thuỷ phân ester tạo β-keto acid, đun nóng thì decarboxyl hoá.",
      mech: mechDecarb,
    },
    {
      name: "Ví dụ: heptan-2-one",
      eq: rxn([EAA()], A("1) NaOEt; CH_3(CH_2)_3Br", "2) NaOH; H_3O^+, đun"), [mol("CCCCCC(C)=O")]),
    },
    {
      name: "Acyl hoá: tạo β-diketone",
      eq: rxn([EAA()], A("1) NaH, DMF", "2) RCOCl"), [mol("CCOC(=O)C(C(C)=O)C([1*])=O")], A("H_3O^+, đun", "(− CO_2)"), [mol("CC(=O)CC([1*])=O")]),
      note: "Làm trong dung môi aprotic (DMF, DMSO): trong EtOH, acyl chloride bị ethanol phân thành ester.",
    },
    {
      name: "Với α-halo ester: γ-keto acid",
      eq: rxn([EAA()], A("1) NaOEt", "2) BrCH_2COOEt"), [mol("CCOC(=O)CC(C(C)=O)C(=O)OCC")], A("1) HO^-, đun", "2) H_3O^+, đun"), [mol("CC(=O)CCC(=O)O")]),
      note: "Sản phẩm: 4-oxopentanoic acid.",
    },
    {
      name: "Với α-halo ketone: γ-diketone",
      eq: rxn([EAA()], A("1) NaOEt", "2) BrCH_2COCH_3"), [mol("CCOC(=O)C(CC(C)=O)C(C)=O")], A("1) HO^-, đun", "2) H_3O^+, đun"), [mol("CC(=O)CCC(C)=O")]),
      note: "Sản phẩm: hexane-2,5-dione.",
    },
  ],
};

/* ======================= DIETHYL MALONATE ======================= */
const malon: Branch = {
  key: "diethyl-malonate",
  title: "Diethyl malonate",
  formula: "CH_2(COOEt)_2",
  color: "#15803d",
  quiz: [1, 8, 16, 18, 20],
  intro: [
    {
      id: "cau-tao",
      label: "Đặc điểm cấu tạo",
      body: `Diester của malonic acid: nhóm CH_2 nằm giữa hai nhóm C=O ester, H có pK_a ≈ 13.
${fig(named(DEM(), "diethyl malonate"))}
${fig(rxn([mol("CCOC(=O)C=C([O-])OCC")], RES, [mol("CCOC(=O)[CH-]C(=O)OCC")], RES, [mol("CCOC([O-])=CC(=O)OCC")]))}
**Hợp chất methylene hoạt động** Z–CH_2–Z′ (Z: –COR, –COOR, –CN, –NO_2) có pK_a 3–13.
${fig(named(mol("CCOC(=O)CC#N"), "ethyl cyanoacetate"), named(mol("CC(=O)CC(C)=O"), "pentane-2,4-dione"))}
Diethyl malonate là **đương lượng tổng hợp** của anion ^-CH_2COOH:
${fig(named(DEM(), "dùng thay cho"), named(mol("[CH2-]C(=O)O"), "anion của acetic acid"))}`,
    },
    {
      id: "tinh-chat-vat-ly",
      label: "Tính chất vật lý",
      body: `Chất lỏng, sôi ở 199 °C. Malonic acid tạo thành khi thuỷ phân dễ bị decarboxyl hoá khi đun:
${fig(rxn([mol("OC(=O)CC(=O)O")], A("đun nóng"), [mol("CC(=O)O"), "CO_2↑"]))}`,
    },
    {
      id: "danh-phap",
      label: "Danh pháp",
      body: `Tên IUPAC theo diester của **propanedioic acid**; tên thông thường theo malonic acid.
${fig(
  named(DEM(), "diethyl propanedioate (diethyl malonate)"),
  named(mol("CCOC(=O)C(CC)C(=O)OCC"), "diethyl 2-ethylpropanedioate"),
  named(mol("CCOC(=O)C(CC)(CCC)C(=O)OCC"), "diethyl 2-ethyl-2-propylpropanedioate"),
)}`,
    },
  ],
  prep: [
    {
      name: "Ester hoá malonic acid",
      eq: rxn([mol("OC(=O)CC(=O)O")], EQ("EtOH (dư), H^+", "đun nóng"), [DEM()]),
      mech: mechFischer,
    },
    {
      name: "Từ cyanoacetic acid",
      eq: rxn([mol("OC(=O)CCl")], A("NaCN"), [mol("OC(=O)CC#N")], A("EtOH, H_2SO_4", "đun nóng"), [DEM()]),
      note: "Nhóm –CN bị alcohol phân thành ester trong môi trường acid.",
    },
  ],
  chem: [
    {
      name: "Alkyl hoá",
      eq: rxn([DEM()], A("1) NaOEt, EtOH", "2) RX"), [DEM1()]),
      mech: mechMalonAlk,
    },
    {
      name: "Alkyl hoá lần hai",
      eq: rxn([DEM1()], A("1) t-BuOK", "2) R′X"), [DEM2()]),
    },
    {
      name: "Tổng hợp acetic acid thế",
      eq: rxn([DEM1()], A("1) HO^-, đun nóng", "2) H_3O^+, đun (− CO_2)"), [mol("[1*]CC(=O)O")]),
      note: "Từ dẫn xuất dialkyl thu được acid R(R′)CH–COOH.",
      mech: mechDecarb,
    },
    {
      name: "Ví dụ: hexanoic acid",
      eq: rxn([DEM()], A("1) NaOEt", "2) CH_3(CH_2)_3Br"), [mol("CCCCC(C(=O)OCC)C(=O)OCC")], A("1) KOH, đun", "2) H_2SO_4 loãng, đun"), [mol("CCCCCC(=O)O")]),
    },
    {
      name: "Đóng vòng với dihalide",
      eq: rxn([DEM()], A("1) NaOEt (1 đl)", "2) Br(CH_2)_3Br"), [mol("CCOC(=O)C(CCCBr)C(=O)OCC")], A("NaOEt"), [mol("CCOC(=O)C1(CCC1)C(=O)OCC")]),
      note: "Alkyl hoá nội phân tử tạo vòng 3–6 cạnh. Thuỷ phân, decarboxyl hoá thu cyclobutanecarboxylic acid.",
    },
    {
      name: "2 đương lượng với dihalide",
      eq: rxn([DEM()], A("1) NaOEt (2 đl)", "2) CH_2I_2"), [mol("CCOC(=O)C(CC(C(=O)OCC)C(=O)OCC)C(=O)OCC")], A("1) HO^-; H_3O^+", "2) đun (− 2 CO_2)"), [mol("OC(=O)CCCC(=O)O")]),
      note: "Sản phẩm: pentanedioic acid.",
    },
  ],
};

/* ======================= ENAMINE ======================= */
const enamine: Branch = {
  key: "enamine",
  title: "Enamine",
  formula: "C=C–NR_2",
  color: "#c2410c",
  quiz: [3, 5, 9, 14, 17],
  intro: [
    {
      id: "cau-tao",
      label: "Đặc điểm cấu tạo",
      body: `N gắn trực tiếp vào carbon của C=C. Cặp electron của N liên hợp với C=C nên Cα giàu electron, là tâm nucleophile.
${fig(rxn([ENAM()], RES, [mol("[CH-]1CCCCC1=[N+]1CCCC1")]))}
Enamine là **đương lượng tổng hợp** của enolate: phản ứng ở Cα, sau thuỷ phân cho cùng sản phẩm nhưng không cần base mạnh.`,
    },
    {
      id: "tinh-chat",
      label: "Độ bền",
      body: `Bị thuỷ phân nhanh trong acid loãng, trả lại ketone và amine:
${fig(rxn([ENAM()], A("H_3O^+"), [mol("O=C1CCCCC1"), mol("C1CCNC1")]))}
Vì vậy điều chế và dùng enamine trong điều kiện khan.`,
    },
    {
      id: "danh-phap",
      label: "Danh pháp",
      body: `Amine bậc II thường dùng là amine vòng:
${fig(named(mol("C1CCNC1"), "pyrrolidine"), named(mol("C1CCNCC1"), "piperidine"), named(mol("C1COCCN1"), "morpholine"))}
Gọi tên enamine theo amine, gốc alkenyl là nhóm thế trên N:
${fig(named(ENAM(), "1-(cyclohex-1-en-1-yl)pyrrolidine"), named(mol("CC=CN(C)C"), "N,N-dimethylprop-1-en-1-amine"))}`,
    },
  ],
  prep: [
    {
      name: "Ketone + amine bậc II",
      eq: rxn([mol("O=C1CCCCC1"), mol("C1CCNC1")], EQ("H^+ (vết)", "− H_2O"), [ENAM()]),
      note: "Tách nước liên tục (chưng đẳng phí hoặc chất hút nước) để cân bằng chuyển về enamine.",
      mech: mechEnamine,
    },
  ],
  chem: [
    {
      name: "Acyl hoá Stork: tạo β-diketone",
      eq: rxn([ENAM()], A("1) RCOCl", "2) H_3O^+"), [mol("O=C1CCCCC1C([1*])=O")]),
      note: "Sản phẩm N-acyl (nếu có) không bền, tự chuyển nhóm acyl, nên hiệu suất C-acyl cao.",
      mech: mechStorkAcyl,
    },
    {
      name: "Alkyl hoá Stork",
      eq: rxn([ENAM()], A("1) CH_2=CHCH_2Br", "2) H_3O^+"), [mol("C=CCC1CCCCC1=O")]),
      note: "Dùng halide hoạt động (allyl, benzyl, methyl). Sản phẩm: 2-(prop-2-en-1-yl)cyclohexan-1-one.",
      mech: mechStorkAlk,
    },
    {
      name: "Alkyl hoá bằng α-halo ester",
      eq: rxn([ENAM()], A("1) BrCH_2COOEt", "2) H_3O^+"), [mol("CCOC(=O)CC1CCCCC1=O")]),
      note: "Sản phẩm là γ-keto ester: ethyl 2-(2-oxocyclohexyl)acetate.",
      mech: mechStorkAlk,
    },
  ],
};

export const BRANCHES: Branch[] = [enol, aceto, malon, enamine];
