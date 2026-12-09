// Nội dung hiển thị (Tổng quan + các phần lí thuyết) của chương Aldehyde – ketone.
// Ưu tiên hình: công thức khung vẽ từ SMILES, tác nhân ghi trên/dưới mũi tên.
// Mỗi tiêu đề "## " là một tab riêng trên trang mục.
import { fig, mol, named, rxn } from "@/lib/chem/fig";
import { bd, carbonyl, rx, scene } from "@/lib/chem/build";

/** Hai dạng cộng hưởng của nhóm carbonyl (vẽ tay để hai hình cùng hướng) */
const c1 = carbonyl("a", 60, 100, "R", "R′");
const c2 = carbonyl("b", 230, 100, "R", "R′");
c2.bonds[0] = bd("bC", "bO", 1);
c2.atoms[0] = { ...c2.atoms[0], charge: "+", ca: 0, cd: 12 };
c2.atoms[1] = { ...c2.atoms[1], charge: "-", ca: 0, cd: 13, lp: [40, 140, 180] };
const RESONANCE = scene(300, 160, c1, rx(120, 82, 168, undefined, undefined), c2);
RESONANCE.rxn![0].kind = "res";

const A = (above: string, below?: string) => ({ above, below });
const EQ = (above: string, below?: string) => ({ above, below, eq: true });

export const CONTENT: Record<string, { summary: string; body: string }> = {
  "cau-truc-danh-phap-tinh-chat": {
    summary:
      "Nhóm carbonyl C=O: aldehyde có ít nhất một H gắn vào C carbonyl, ketone có hai gốc carbon." +
      fig(named(mol("[1*]C=O"), "aldehyde"), named(mol("[1*]C([2*])=O"), "ketone")),
    body: `## Cấu trúc
C carbonyl lai hoá sp^2, phân tử phẳng quanh C=O, góc liên kết khoảng 120°.
${fig(named(mol("CC(C)=O", { charge: { 1: { c: "δ+", ca: 0, cd: 14 }, 3: { c: "δ−", ca: 0, cd: 16 } } }), "C mang δ+, O mang δ−"))}
O âm điện hơn C, liên kết C=O phân cực. Dạng cộng hưởng bên phải cho thấy C là trung tâm electrophile.
${fig(RESONANCE)}

## Tính chất vật lí
Không có liên kết hydrogen giữa các phân tử nhưng có tương tác lưỡng cực, nên nhiệt độ sôi nằm giữa alkane và alcohol (cùng phân tử khối):
${fig(
  named(mol("CCCC"), "butane · −0,5 °C"),
  named(mol("CCC=O"), "propanal · 49 °C"),
  named(mol("CC(C)=O"), "acetone · 56 °C"),
  named(mol("CCCO"), "propan-1-ol · 97 °C"),
)}
O carbonyl nhận liên kết hydrogen từ nước: acetone, acetaldehyde tan vô hạn trong nước.

## Khả năng phản ứng
Aldehyde hoạt động hơn ketone: ít cản trở không gian hơn và C carbonyl mang δ+ lớn hơn (nhóm alkyl đẩy electron).
${fig(named(mol("C=O"), "HCHO"), named(mol("CC=O"), "CH_3CHO"), named(mol("CC(C)=O"), "CH_3COCH_3"))}
Thứ tự giảm dần từ trái sang phải. Nhóm hút electron (–CF_3, –CCl_3) làm tăng khả năng cộng.`,
  },

  "danh-phap": {
    summary:
      "",
    body: `## Aldehyde mạch hở
1. Chọn mạch dài nhất chứa nhóm –CHO.
2. C của –CHO là **C1** (không cần ghi số 1).
3. Đổi đuôi *-e* của alkane thành **-al**; nhóm thế ghi số và xếp theo vần chữ cái.
${fig(
  named(mol("[CH3:5][CH2:4][CH2:3][CH2:2][CH:1]=O", { num: true }), "pentanal"),
  named(mol("[CH3:4][CH:3](C)[CH2:2][CH:1]=O", { num: true }), "3-methylbutanal"),
  named(mol("Cl[CH2:5][CH2:4][CH2:3][CH2:2][CH:1]=O", { num: true }), "5-chloropentanal"),
)}
Có C=C trong mạch: ghi vị trí nối đôi trước **-en-**, C1 vẫn là C của –CHO.
${fig(
  named(mol("[CH3:4]/[CH:3]=[CH:2]/[CH:1]=O", { num: true }), "(E)-but-2-enal"),
  named(mol("O=[CH:1][CH2:2][CH2:3][CH2:4][CH:5]=O", { num: true }), "pentanedial"),
)}

## Ketone mạch hở
1. Chọn mạch dài nhất chứa C=O.
2. Đánh số từ đầu gần C=O hơn; ghi số chỉ vị trí trước **-one**.
${fig(
  named(mol("[CH3:1][C:2](=O)[CH2:3][CH2:4][CH3:5]", { num: true }), "pentan-2-one"),
  named(mol("[CH3:1][CH2:2][C:3](=O)[CH2:4][CH3:5]", { num: true }), "pentan-3-one"),
  named(mol("[CH3:1][C:2](=O)[CH2:3][CH:4](C)[CH3:5]", { num: true }), "4-methylpentan-2-one"),
)}
C=O được ưu tiên số nhỏ hơn C=C:
${fig(
  named(mol("[CH3:1][C:2](=O)[CH2:3][CH:4]=[CH2:5]", { num: true }), "pent-4-en-2-one"),
  named(mol("[CH3:1][C:2](=O)[CH2:3][C:4](=O)[CH3:5]", { num: true }), "pentane-2,4-dione"),
)}

## Vòng và vòng thơm
–CHO gắn vào vòng: tên vòng + **carbaldehyde**; C vòng mang –CHO là C1.
${fig(
  named(mol("O=CC1CCCCC1"), "cyclohexanecarbaldehyde"),
  named(mol("O=C[CH:1]1[CH:2](C)[CH2:3][CH2:4][CH2:5]1", { num: true }), "2-methylcyclopentane-1-carbaldehyde"),
  named(mol("O=Cc1ccccc1"), "benzaldehyde"),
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

## Nhiều nhóm chức
Thứ tự ưu tiên làm đuôi tên: **carboxylic acid > aldehyde > ketone > alcohol > amine**. Nhóm kém ưu tiên đọc thành tiền tố: C=O của ketone là **oxo-**, –CHO là **formyl-**, –OH là **hydroxy-**.
${fig(
  named(mol("[CH3:4][C:3](=O)[CH2:2][CH:1]=O", { num: true }), "3-oxobutanal"),
  named(mol("[CH3:1][C:2](=O)[CH2:3][CH2:4]O", { num: true }), "4-hydroxybutan-2-one"),
  named(mol("O=Cc1ccc(cc1)C(=O)O"), "4-formylbenzoic acid"),
)}

## Tên thông thường
IUPAC chấp nhận các tên sau:
${fig(
  named(mol("C=O"), "formaldehyde (methanal)"),
  named(mol("CC=O"), "acetaldehyde (ethanal)"),
  named(mol("CC(C)=O"), "acetone (propan-2-one)"),
)}
Tên gốc–chức của ketone: gọi hai gốc theo vần chữ cái + **ketone**.
${fig(named(mol("CCC(C)=O"), "ethyl methyl ketone"), named(mol("O=C(C1CCCCC1)c1ccccc1"), "cyclohexyl phenyl ketone"))}`,
  },

  "dieu-che-aldehyde": {
    summary:
      "Aldehyde dễ bị oxi hoá tiếp và dễ bị khử tiếp, nên cần tác nhân êm dịu hoặc nhiệt độ thấp để dừng lại ở aldehyde." +
      fig(rxn([mol("[1*]CO")], A("PCC", "CH_2Cl_2"), [mol("[1*]C=O")])),
    body: `## Oxi hoá alcohol bậc I
${fig(rxn([mol("CCCCCCCO")], A("PCC", "CH_2Cl_2"), [mol("CCCCCCC=O")]))}
${fig(rxn([mol("OCc1ccccc1")], A("1) DMSO, (COCl)_2, −78 °C", "2) Et_3N"), [mol("O=Cc1ccccc1")]))}
Không dùng KMnO_4 hay K_2Cr_2O_7/H_2SO_4: aldehyde bị oxi hoá tiếp thành carboxylic acid.

## Ozon phân alkene
Mỗi C của C=C thành một C=O; Me_2S khử ozonide nên aldehyde không bị oxi hoá tiếp.
${fig(rxn([mol("[1*]C=C([2*])[3*]")], A("1) O_3", "2) Me_2S"), [mol("[1*]C=O"), mol("[2*]C([3*])=O")]))}
${fig(rxn([mol("CC=C(C)C")], A("1) O_3, CH_2Cl_2, −78 °C", "2) Me_2S"), [mol("CC=O"), mol("CC(C)=O")]))}

## Khử dẫn xuất acid
Dùng tác nhân khử yếu, cồng kềnh, ở −78 °C để không khử tiếp thành alcohol.
${fig(rxn([mol("[1*]C(=O)[7*]")], A("chất khử yếu", "−78 °C"), [mol("[1*]C=O")]))}
Y = Cl (LiAlH(O-t-Bu)_3), OR′ (DIBAL-H). Nitrile R–C≡N cũng cho RCHO với DIBAL-H.
${fig(rxn([mol("CCCC(=O)Cl")], A("LiAlH(O-t-Bu)_3", "Et_2O, −78 °C"), [mol("CCCC=O")]))}
${fig(rxn([mol("CCCC(=O)OCC")], A("1) DIBAL-H, hexane, −78 °C", "2) H_2O"), [mol("CCCC=O"), mol("CCO")]))}
${fig(rxn([mol("CCCC#N")], A("1) DIBAL-H, hexane", "2) H_2O"), [mol("CCCC=O")]))}`,
  },

  "dieu-che-ketone": {
    summary:
      "Ketone bền với chất oxi hoá thường, nên dễ điều chế bằng oxi hoá alcohol bậc II; muốn tăng mạch carbon thì dùng nitrile, Gilman hoặc Friedel–Crafts." +
      fig(rxn([mol("[1*]C(O)[2*]")], A("PCC hoặc H_2CrO_4"), [mol("[1*]C([2*])=O")])),
    body: `## Oxi hoá alcohol bậc II
${fig(rxn([mol("CCC(C)O")], A("Na_2Cr_2O_7", "H_2SO_4, H_2O"), [mol("CCC(C)=O")]))}

## Từ alkene, alkyne
Ozon phân alkene có nhánh trên C của C=C:
${fig(rxn([mol("CC1=CCCCC1")], A("1) O_3, −78 °C", "2) Me_2S"), [mol("CC(=O)CCCCC=O")]))}
Hydrat hoá alkyne đầu mạch (Markovnikov) cho methyl ketone:
${fig(rxn([mol("[1*]C#C")], A("H_2SO_4, H_2O", "HgSO_4"), [mol("[1*]C(C)=O")]))}
${fig(rxn([mol("CCCCC#C")], A("H_2SO_4, H_2O", "HgSO_4"), [mol("CCCCC(C)=O")]))}

## Tạo liên kết C–C
Acyl hoá Friedel–Crafts:
${fig(rxn([mol("c1ccccc1")], A("RCOCl", "AlCl_3"), [mol("[1*]C(=O)c1ccccc1")]))}
${fig(rxn([mol("c1ccccc1")], A("CH_3COCl", "AlCl_3"), [mol("CC(=O)c1ccccc1")]))}
Nitrile + Grignard (chỉ cộng một lần):
${fig(rxn([mol("[1*]C#N")], A("1) R′MgBr", "2) H_3O^+"), [mol("[1*]C([2*])=O")]))}
${fig(rxn([mol("CCC#N")], A("1) C_6H_5MgBr, Et_2O", "2) H_3O^+"), [mol("CCC(=O)c1ccccc1")]))}
Acyl chloride + Gilman (không cộng tiếp vào ketone, khác Grignard):
${fig(rxn([mol("[1*]C(=O)Cl")], A("R′_2CuLi"), [mol("[1*]C([2*])=O")]))}
${fig(rxn([mol("CCCC(=O)Cl")], A("(CH_3)_2CuLi", "Et_2O, −78 °C"), [mol("CCCC(C)=O")]))}`,
  },

  "cong-nucleophile-tong-quat": {
    summary:
      "Nucleophile cộng vào C carbonyl, C chuyển từ sp^2 (phẳng) sang sp^3 (tứ diện)." +
      fig(rxn([mol("[1*]C([2*])=O")], A("1) Nu^-", "2) H^+"), [mol("[1*]C([2*])([5*])O")])),
    body: `## Nucleophile mạnh
Ví dụ: H^- , R^- , ^-CN. Nu^- tấn công trực tiếp, sau đó alkoxide nhận proton.
${fig(rxn([mol("[1*]C([2*])=O")], A("Nu^-"), [mol("[1*]C([2*])([5*])[O-]")], A("H–A"), [mol("[1*]C([2*])([5*])O")]))}

## Nucleophile yếu, xúc tác acid
Ví dụ: H_2O, ROH, RNH_2. Acid proton hoá O trước, làm C carbonyl electrophile hơn.
${fig(rxn([mol("[1*]C([2*])=O")], EQ("H^+"), [mol("[1*]C([2*])=[OH+]")], A("H–Nu", "− H^+"), [mol("[1*]C([2*])([5*])O")]))}

## Thuận nghịch và lập thể
- Nhiều phản ứng cộng vào C=O là thuận nghịch.
- Nu tấn công được cả hai mặt của C=O phẳng: nếu tạo tâm lập thể mới thì thu hỗn hợp racemic.
- Sản phẩm cộng có thể tách nước tiếp (imine, enamine, alkene).`,
  },

  "khu-bang-hydride": {
    summary:
      "Aldehyde → alcohol bậc I, ketone → alcohol bậc II." +
      fig(rxn([mol("[1*]C=O")], A("NaBH_4 hoặc LiAlH_4"), [mol("[1*]CO")]), rxn([mol("[1*]C([2*])=O")], A("NaBH_4 hoặc LiAlH_4"), [mol("[1*]C([2*])O")])) +
      fig(
        rxn([mol("CCCC=O")], A("NaBH_4", "EtOH"), [mol("CCCCO")]),
      ) +
      fig(rxn([mol("O=C1CCCCC1")], A("1) LiAlH_4, Et_2O", "2) H_3O^+"), [mol("OC1CCCCC1")])),
    body: `## NaBH₄ và LiAlH₄
| | NaBH_4 | LiAlH_4 |
|---|---|---|
| Độ mạnh | êm dịu | rất mạnh |
| Dung môi | EtOH, MeOH, H_2O | Et_2O, THF khan |
| Khử ester, acid | không | có |

Al kém âm điện hơn B, liên kết Al–H phân cực mạnh hơn, nên LiAlH_4 mạnh hơn.

## Chọn lọc
Cùng một chất đầu có ketone và ester:
${fig(rxn([mol("CCOC(=O)CCC(C)=O")], A("NaBH_4", "EtOH"), [mol("CCOC(=O)CCC(C)O")]))}
${fig(rxn([mol("CCOC(=O)CCC(C)=O")], A("1) LiAlH_4, Et_2O", "2) H_3O^+"), [mol("OCCCC(C)O"), mol("CCO")]))}`,
  },

  "cong-grignard-organolithium": {
    summary:
      "Tạo liên kết C–C mới; bậc của alcohol phụ thuộc loại carbonyl." +
      fig(rxn([mol("[1*]C([2*])=O")], A("1) R″MgBr, Et_2O", "2) H_3O^+"), [mol("[1*]C([2*])([3*])O")])),
    body: `## Bậc của alcohol
Formaldehyde → alcohol bậc I:
${fig(rxn([mol("C=O")], A("1) R″MgBr", "2) H_3O^+"), [mol("[3*]CO")]))}
${fig(rxn([mol("C=O")], A("1) CH_3CH_2MgBr, Et_2O", "2) H_3O^+"), [mol("CCCO")]))}
Aldehyde khác → alcohol bậc II:
${fig(rxn([mol("[1*]C=O")], A("1) R″MgBr", "2) H_3O^+"), [mol("[1*]C([3*])O")]))}
${fig(rxn([mol("CC=O")], A("1) CH_3MgBr, Et_2O", "2) H_3O^+"), [mol("CC(C)O")]))}
Ketone → alcohol bậc III:
${fig(rxn([mol("O=C1CCCCC1")], A("1) C_6H_5MgBr, Et_2O", "2) H_3O^+"), [mol("OC1(c2ccccc2)CCCCC1")]))}

## Lưu ý
- RMgX là base rất mạnh: bị phá huỷ bởi H_2O, ROH, RCOOH, N–H, C≡C–H. Dung môi phải khan.
- Phân tích ngược: cắt liên kết C–C gắn với C mang –OH để tìm cặp carbonyl + Grignard.
${fig(rxn([mol("CCC(C)(O)c1ccccc1")], { retro: true }, [mol("CCC(C)=O"), "C_6H_5MgBr"]))}`,
  },

  "hydrate-hemiacetal-acetal": {
    summary:
      "Alcohol cộng vào C=O tạo hemiacetal, rồi acetal (xúc tác acid, tách nước)." +
      fig(rxn([mol("[1*]C([2*])=O")], EQ("R″OH", "H^+"), [mol("[1*]C([2*])(O)O[3*]")], EQ("R″OH, H^+", "− H_2O"), [mol("[1*]C([2*])(O[3*])O[3*]")])),
    body: `## Hydrate
${fig(rxn([mol("[1*]C([2*])=O")], EQ("H_2O", "H^+ hoặc HO^-"), [mol("[1*]C([2*])(O)O")]))}
${fig(rxn([mol("CC=O")], EQ("H_2O", "H^+ hoặc HO^-"), [mol("CC(O)O")]))}
Cân bằng thường lệch về carbonyl, trừ HCHO và carbonyl có nhóm hút electron mạnh:
${fig(rxn([mol("ClC(Cl)(Cl)C=O")], EQ("H_2O"), [mol("ClC(Cl)(Cl)C(O)O")]))}

## Acetal vòng
1,2-diol tạo acetal vòng 5 cạnh, thuận lợi hơn về entropy:
${fig(rxn([mol("[1*]C([2*])=O")], EQ("HOCH_2CH_2OH, H^+", "− H_2O"), [mol("[1*]C1([2*])OCCO1")]))}
${fig(rxn([mol("O=C1CCCCC1")], EQ("HOCH_2CH_2OH, TsOH", "− H_2O"), [mol("C1CCC2(CC1)OCCO2")]))}
Thuỷ phân acetal: H_3O^+, dư nước (đi ngược lại).

## Bảo vệ nhóm C=O
Acetal bền trong base, với hydride và Grignard. Ví dụ khử ester mà giữ ketone:
${fig(rxn(
  [mol("CCOC(=O)CCC(C)=O")], A("HOCH_2CH_2OH", "TsOH"),
  [mol("CCOC(=O)CCC1(C)OCCO1")], A("1) LiAlH_4", "2) H_2O"),
  [mol("OCCCC1(C)OCCO1")], A("H_3O^+"),
  [mol("OCCCC(C)=O")],
))}`,
  },

  "thioacetal-raney-ni": {
    summary:
      "Dithiol tạo thioacetal; Raney Ni cắt liên kết C–S, chuyển C=O thành CH_2 trong điều kiện trung tính." +
      fig(rxn([mol("[1*]C([2*])=O")], A("HSCH_2CH_2SH", "BF_3"), [mol("[1*]C1([2*])SCCS1")], A("H_2, Raney Ni"), [mol("[1*]C[2*]")])),
    body: `## Ba cách chuyển C=O thành CH₂
Môi trường acid (Clemmensen):
${fig(rxn([mol("CC(=O)c1ccccc1")], A("Zn(Hg), HCl", "đun nóng"), [mol("CCc1ccccc1")]))}
Môi trường base (Wolff–Kishner):
${fig(rxn([mol("CC(=O)c1ccccc1")], A("H_2NNH_2, KOH", "đun nóng"), [mol("CCc1ccccc1")]))}
Trung tính (thioacetal):
${fig(rxn([mol("CC(=O)c1ccccc1")], A("1) HSCH_2CH_2SH, BF_3", "2) H_2, Raney Ni"), [mol("CCc1ccccc1")]))}
Chọn cách theo nhóm chức khác trong phân tử: nhạy acid thì tránh Clemmensen, nhạy base thì tránh Wolff–Kishner.`,
  },

  "imine-oxime-hydrazone": {
    summary:
      "Amine bậc I cộng vào C=O rồi tách nước, tạo liên kết C=N (imine). pH tối ưu khoảng 4–5." +
      fig(rxn([mol("[1*]C([2*])=O")], EQ("R″NH_2, H^+ (pH 4–5)", "− H_2O"), [mol("[1*]C([2*])=N[3*]")])) +
      fig(rxn([mol("O=Cc1ccccc1")], EQ("CH_3NH_2, H^+", "− H_2O"), [mol("C/N=C/c1ccccc1")])),
    body: `## Các dẫn xuất H₂N–Z
${fig(rxn([mol("[1*]C([2*])=O")], EQ("H_2N–Z, H^+", "− H_2O"), [mol("[1*]C([2*])=N[6*]")]))}
Z = OH (oxime), NH_2 (hydrazone), NHAr (arylhydrazone), NHCONH_2 (semicarbazone):
${fig(rxn([mol("O=C1CCCCC1")], EQ("NH_2OH, H^+"), [mol("ON=C1CCCCC1")]))}
${fig(rxn([mol("O=C1CCCCC1")], EQ("H_2NNH_2, H^+"), [mol("NN=C1CCCCC1")]))}
${fig(rxn([mol("O=C1CCCCC1")], EQ("2,4-(NO_2)_2C_6H_3NHNH_2", "H^+"), [mol("O=[N+]([O-])c1ccc(NN=C2CCCCC2)c([N+](=O)[O-])c1")]))}
${fig(rxn([mol("O=C1CCCCC1")], EQ("H_2NNHCONH_2, H^+"), [mol("NC(=O)NN=C1CCCCC1")]))}
Lần lượt: oxime, hydrazone, 2,4-dinitrophenylhydrazone (kết tủa vàng cam, dùng nhận biết C=O), semicarbazone.

## Vì sao pH 4–5?
- Acid quá mạnh: amine bị proton hoá thành RNH_3^+, mất tính nucleophile.
- Acid quá yếu: không proton hoá được –OH để tách nước.
Imine bị thuỷ phân trong H_3O^+ về carbonyl và amine.`,
  },

  enamine: {
    summary:
      "Amine bậc II cộng vào aldehyde/ketone có H ở C α, tách nước tạo enamine." +
      fig(rxn([mol("[1*]CC([2*])=O")], EQ("R″_2NH, H^+", "− H_2O"), [mol("[1*]C=C([2*])N([3*])[3*]")])) +
      fig(rxn([mol("O=C1CCCCC1")], EQ("pyrrolidine, TsOH", "− H_2O"), [mol("C1CCN(C1)C1=CCCCC1")])),
    body: `## Imine hay enamine?
Cả hai đi qua ion iminium. Khác nhau ở chỗ mất H^+:
${fig(
  named(mol("[1*]C([2*])=[NH+][3*]"), "iminium từ amine bậc I: mất H trên N → imine"),
  named(mol("[1*]C(C[2*])=[N+]([3*])[3*]"), "iminium từ amine bậc II: mất H ở C α → enamine"),
)}
Amine bậc III không tạo sản phẩm cộng bền.

## Ứng dụng
Enamine là nucleophile ở C α (tổng hợp Stork), học ở chương enol và enolate.`,
  },

  "wolff-kishner": {
    summary:
      "Đun với hydrazine và KOH: C=O → CH_2, qua hydrazone và giải phóng N_2." +
      fig(rxn([mol("[1*]C([2*])=O")], A("H_2NNH_2, KOH", "đun nóng"), [mol("[1*]C[2*]"), "N_2"])) +
      fig(rxn([mol("O=C(c1ccccc1)c1ccccc1")], A("H_2NNH_2, KOH", "ethylene glycol, 200 °C"), [mol("C(c1ccccc1)c1ccccc1")])),
    body: `## Ứng dụng: gắn mạch alkyl thẳng vào vòng benzene
Friedel–Crafts alkyl hoá trực tiếp bị chuyển vị carbocation. Acyl hoá rồi khử thì không:
${fig(rxn([mol("c1ccccc1")], A("CH_3CH_2COCl", "AlCl_3"), [mol("CCC(=O)c1ccccc1")], A("H_2NNH_2, KOH", "đun nóng"), [mol("CCCc1ccccc1")]))}

## Chọn phương pháp
- Chất nhạy acid: Wolff–Kishner (base).
- Chất nhạy base: Clemmensen, Zn(Hg)/HCl (acid).`,
  },

  cyanohydrin: {
    summary:
      "HCN cộng vào C=O (xúc tác CN^-), tạo cyanohydrin, thêm một carbon." +
      fig(rxn([mol("[1*]C([2*])=O")], EQ("HCN", "CN^- (xúc tác)"), [mol("[1*]C([2*])(O)C#N")])) +
      fig(rxn([mol("CC(C)=O")], EQ("HCN", "CN^-"), [mol("CC(C)(O)C#N")])),
    body: `## Chuyển hoá tiếp
Thuỷ phân –CN thành –COOH:
${fig(rxn([mol("[1*]C([2*])(O)C#N")], A("H_3O^+", "đun nóng"), [mol("[1*]C([2*])(O)C(=O)O")]))}
${fig(rxn([mol("O=Cc1ccccc1")], EQ("HCN", "CN^-"), [mol("N#CC(O)c1ccccc1")], A("H_3O^+", "đun nóng"), [mol("OC(=O)C(O)c1ccccc1")]))}
Khử –CN thành –CH_2NH_2:
${fig(rxn([mol("CC(C)(O)C#N")], A("1) LiAlH_4", "2) H_2O"), [mol("CC(C)(O)CN")]))}

## Lưu ý
HCN là acid yếu, bản thân HCN là nucleophile kém; cần một lượng nhỏ CN^- để phản ứng xảy ra.`,
  },

  "phan-ung-wittig": {
    summary:
      "Ylide phosphorus + aldehyde/ketone → alkene + Ph_3P=O; C=C nằm đúng vị trí C=O cũ." +
      fig(rxn([mol("[1*]C([2*])=O")], A("Ph_3P=CR″_2", "THF"), [mol("[1*]C([2*])=C([3*])[3*]"), "Ph_3P=O"])) +
      fig(rxn([mol("O=C1CCCCC1")], A("Ph_3P=CH_2", "THF"), [mol("C=C1CCCCC1"), "Ph_3P=O"])),
    body: `## Điều chế ylide
${fig(rxn(["Ph_3P", "CH_3Br"], A("S_N2"), ["Ph_3P^+–CH_3 Br^-"], A("BuLi"), ["Ph_3P=CH_2"]))}
Alkyl halide nên là bậc I (bậc II kém hơn) vì bước đầu là S_N2.

## Phân tích ngược
Cắt C=C của sản phẩm: một nửa là carbonyl, nửa kia là ylide.
${fig(rxn([mol("CC(C)=CC")], { retro: true }, [mol("CC(C)=O"), "Ph_3P=CHCH_3"]))}

## Biến thể HWE
Dùng phosphonate, thường cho alkene (E):
${fig(rxn([mol("O=Cc1ccccc1")], A("(EtO)_2P(O)CH_2CO_2Et", "NaH"), [mol("CCOC(=O)/C=C/c1ccccc1")]))}`,
  },

  "oxi-hoa-aldehyde-tollens": {
    summary:
      "Aldehyde dễ bị oxi hoá thành carboxylic acid; ketone thì không (trong điều kiện êm dịu)." +
      fig(rxn([mol("[1*]C=O")], A("[O]"), [mol("[1*]C(=O)O")])) +
      fig(rxn([mol("CCCC=O")], A("H_2CrO_4", "hoặc KMnO_4"), [mol("CCCC(=O)O")])),
    body: `## Thuốc thử Tollens
${fig(rxn([mol("[1*]C=O")], A("Ag(NH_3)_2^+, HO^-"), [mol("[1*]C(=O)[O-]"), "Ag↓"]))}
${fig(rxn([mol("CCC=O")], A("Ag(NH_3)_2^+, HO^-"), [mol("CCC(=O)[O-]"), "Ag↓"]))}
Ketone âm tính (trừ α-hydroxy ketone).

## Cắt mạch ketone vòng
Chất oxi hoá mạnh, đun nóng:
${fig(rxn([mol("O=C1CCCC1")], A("1) KMnO_4, HO^-, đun nóng", "2) H_3O^+"), [mol("OC(=O)CCCC(=O)O")]))}

## Nhận biết
| Thuốc thử | Aldehyde | Ketone |
|---|---|---|
| Tollens | gương bạc | không |
| 2,4-DNPH | kết tủa vàng cam | kết tủa vàng cam |`,
  },

  "baeyer-villiger": {
    summary:
      "Peroxy acid chèn O vào giữa C carbonyl và một nhóm thế: ketone → ester." +
      fig(rxn([mol("[1*]C(=O)[2*]")], A("RCO_3H (mCPBA)"), [mol("[1*]C(=O)O[2*]")])) +
      fig(rxn([mol("CC(=O)c1ccccc1")], A("mCPBA", "CH_2Cl_2"), [mol("CC(=O)Oc1ccccc1")])),
    body: `## Nhóm nào chuyển sang O?
**H > phenyl > alkyl bậc III > bậc II > bậc I > methyl**
${fig(rxn([mol("CC(=O)C(C)C")], A("mCPBA"), [mol("CC(=O)OC(C)C")]))}
Ketone vòng thành lactone (vòng lớn hơn một nguyên tử):
${fig(rxn([mol("O=C1CCCCC1")], A("mCPBA"), [mol("O=C1CCCCCO1")]))}
Nhóm chuyển vị giữ nguyên cấu hình.`,
  },

  "pho-nhan-dien": {
    summary:
      "Dấu hiệu nhận ra C=O: IR ~1700 cm^{-1}; aldehyde có thêm H ở δ 9–10 (^1H NMR)." +
      fig(named(mol("CCCC=O"), "butanal: IR 1730 cm^{-1}; δ_H 9,8")),
    body: `## IR
| Liên kết | Số sóng (cm^{-1}) |
|---|---|
| C=O aldehyde no | ~1730 |
| C=O ketone no | ~1715 |
| C=O liên hợp | thấp hơn ~40 |
| C–H aldehyde | 2700–2775 và 2820–2900 |

Ketone vòng căng hấp thụ cao hơn:
${fig(named(mol("O=C1CCCCC1"), "1715"), named(mol("O=C1CCCC1"), "1751"), named(mol("O=C1CCC1"), "1785"))}

## NMR
| | δ (ppm) |
|---|---|
| ^1H của –CHO | 9–12 |
| ^1H ở C α | 2,0–2,3 |
| ^{13}C carbonyl | 180–220 |`,
  },
};
