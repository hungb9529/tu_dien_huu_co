import type { Mechanism, Reagent, Scene } from "@/lib/chem/types";
import { mechCyanohydrin, mechGrignard, mechNaBH4 } from "./mech-a";
import { mechAcetal, mechEnamine, mechImine } from "./mech-b";
import { mechBaeyerVilliger, mechDIBAL, mechWittig, mechWolffKishner } from "./mech-c";
import * as S from "./schemes";
import { CONTENT } from "./content";

export interface EntrySeed {
  slug: string;
  title: string;
  titleEn: string;
  category: string;
  summary: string;
  scheme?: Scene;
  reagents: Reagent[];
  body: string;
  mechanisms: Mechanism[];
  examples: string[];
  references: string;
  keywords: string;
}

export const chapter16 = {
  slug: "aldehyde-ketone",
  part: 2,
  order: 1,
  title: "Aldehyde và ketone: phản ứng cộng nucleophile vào nhóm carbonyl",
  subtitle: "Aldehydes and Ketones: Nucleophilic Addition to the Carbonyl Group",
  sourceRef: "Solomons 11e, chương 16 (tr. 720–770); đối chiếu Klein 4e ch. 19, Smith 3e ch. 20–21, Clayden 2e ch. 6, 9, 11",
  color: "#1f3a68",
  intro:
    "Nhóm carbonyl C=O phân cực: carbon mang điện tích dương riêng phần (δ+) nên là trung tâm electrophile, oxygen mang δ− và có hai cặp electron tự do nên là trung tâm base/nucleophile. Phản ứng đặc trưng nhất của aldehyde và ketone là **cộng nucleophile vào liên kết C=O**. Chương này hệ thống: cách gọi tên, tính chất vật lí, điều chế, các phản ứng cộng với nucleophile H, C, O, N, S, phản ứng Wittig, oxi hoá và cách nhận biết.",
};

const BASE: EntrySeed[] = [
  {
    slug: "cau-truc-danh-phap-tinh-chat",
    title: "Cấu trúc và tính chất vật lí",
    titleEn: "Structure, nomenclature and physical properties",
    category: "Đại cương",
    summary: "Aldehyde RCHO có nhóm C=O ở đầu mạch; ketone RCOR′ có C=O nối với hai carbon. C=O phân cực nên nhiệt độ sôi cao hơn hydrocarbon, nhưng thấp hơn alcohol cùng phân tử khối.",
    reagents: [],
    body: `### Cấu trúc nhóm carbonyl
- Carbon carbonyl lai hoá sp^2, ba liên kết σ nằm trong một mặt phẳng, góc liên kết xấp xỉ 120°. Liên kết π tạo bởi xen phủ orbital p của C và O.
- O âm điện hơn C nên liên kết C=O phân cực: C mang δ+, O mang δ−.

### Danh pháp IUPAC
- **Aldehyde**: thay đuôi *-e* của alkane bằng *-al*; carbon của –CHO luôn là C1, không cần ghi số chỉ vị trí. Ví dụ: methanal (formaldehyde), ethanal (acetaldehyde), 5-chloropentanal.
- Nhóm –CHO gắn vào vòng: dùng hậu tố *carbaldehyde*, ví dụ cyclohexanecarbaldehyde; C_6H_5CHO thường gọi là benzaldehyde.
- **Ketone**: thay đuôi *-e* bằng *-one*, đánh số sao cho C carbonyl có số nhỏ nhất. Ví dụ: butanone, pentan-2-one, pent-4-en-2-one (không gọi 1-penten-4-one).
- Tên thông thường được IUPAC chấp nhận: acetone (propanone), acetophenone (1-phenylethanone), benzophenone (diphenylmethanone).
- Khi là nhóm thế: –CHO là *formyl* (methanoyl), CH_3CO– là *acetyl* (ethanoyl).

### Tính chất vật lí
- Phân tử aldehyde/ketone không tạo liên kết hydrogen với nhau nhưng có tương tác lưỡng cực mạnh, nên nhiệt độ sôi: alkane < aldehyde, ketone < alcohol (cùng phân tử khối). Ví dụ: butane −0,5 °C; propanal 49 °C; acetone 56,1 °C; propan-1-ol 97,2 °C.
- O carbonyl nhận liên kết hydrogen từ nước, nên aldehyde/ketone phân tử khối nhỏ tan tốt; acetone và acetaldehyde tan vô hạn trong nước.

### Khả năng phản ứng: aldehyde > ketone
- **Không gian**: aldehyde có một nhóm là H nên sản phẩm tứ diện ít chen chúc hơn.
- **Điện tử**: nhóm alkyl đẩy electron làm giảm δ+ ở carbon carbonyl; ketone có hai nhóm alkyl nên kém hoạt động hơn. Nhóm hút electron như –CF_3, –CCl_3 làm tăng khả năng cộng.`,
    mechanisms: [],
    examples: [
      "CH_3CH_2CH_2CHO: butanal; CH_3COCH_2CH_3: butanone; (CH_3)_2CHCHO: 2-methylpropanal (ba đồng phân C_4H_8O có nhóm C=O).",
      "Nhiệt độ sôi: pentan-1-ol > pentanal > pentane.",
      "Thứ tự hoạt động với nucleophile: HCHO > CH_3CHO > CH_3COCH_3.",
    ],
    references: "Solomons 11e §16.1–16.3, 16.6B; Klein 4e §19.1–19.2, 19.4; Smith 3e §21.1–21.3",
    keywords: "danh pháp, nomenclature, nhiệt độ sôi, phân cực, carbonyl, aldehyde, ketone",
  },
  {
    slug: "danh-phap",
    title: "Danh pháp aldehyde và ketone",
    titleEn: "Nomenclature of aldehydes and ketones",
    category: "Đại cương",
    summary: "",
    reagents: [],
    body: "",
    mechanisms: [],
    examples: [],
    references: "Solomons 11e §16.2; Klein 4e §19.2; Smith 3e §21.2; IUPAC 2013 (P-64, P-66.6)",
    keywords: "danh pháp, nomenclature, IUPAC, -al, -one, carbaldehyde, oxo, formyl",
  },
  {
    slug: "dieu-che-aldehyde",
    title: "Điều chế aldehyde",
    titleEn: "Synthesis of aldehydes",
    category: "Điều chế",
    summary: "Oxi hoá alcohol bậc I bằng PCC hoặc Swern; ozon phân alkene; khử acyl chloride bằng LiAlH(O-t-Bu)_3, khử ester và nitrile bằng DIBAL-H ở −78 °C.",
    scheme: S.schemeDIBAL,
    reagents: [
      { name: "PCC (pyridinium chlorochromate)", formula: "C_5H_5NH^+ CrO_3Cl^-", role: "Chất oxi hoá êm dịu", notes: "Dùng trong CH_2Cl_2 khan, dừng ở aldehyde, không oxi hoá tiếp thành acid." },
      { name: "Oxi hoá Swern", formula: "(1) DMSO, (COCl)_2, −78 °C; (2) Et_3N", role: "Chất oxi hoá không chứa kim loại", notes: "Alcohol bậc I → aldehyde, bậc II → ketone." },
      { name: "Ozone + dimethyl sulfide", formula: "(1) O_3, CH_2Cl_2, −78 °C; (2) Me_2S", role: "Cắt liên kết C=C", notes: "Mỗi carbon của C=C trở thành C=O; Me_2S khử ozonide (khử hoá trung tính) nên aldehyde không bị oxi hoá tiếp." },
      { name: "Lithium tri-tert-butoxyaluminum hydride", formula: "LiAlH(O-t-Bu)_3", role: "Chất khử yếu, cồng kềnh", notes: "Khử acyl chloride thành aldehyde ở −78 °C." },
      { name: "DIBAL-H", formula: "(i-Bu)_2AlH", role: "Chất khử, acid Lewis", notes: "Khử ester và nitrile thành aldehyde; cần nhiệt độ thấp (−78 °C) và kiểm soát lượng." },
    ],
    body: `### Vì sao không khử trực tiếp carboxylic acid thành aldehyde?
LiAlH_4 khử carboxylic acid đến tận alcohol bậc I, vì aldehyde sinh ra dễ bị khử hơn chất ban đầu và LiAlH_4 vẫn còn dư trong hỗn hợp. Giải pháp là dùng dẫn xuất dễ khử hơn (acyl chloride, ester, nitrile) và chất khử yếu, cồng kềnh hơn.

### Các phương pháp chính
1. **Oxi hoá alcohol bậc I**: PCC/CH_2Cl_2 hoặc Swern. Không dùng K_2Cr_2O_7/H_2SO_4 hay KMnO_4 vì sẽ oxi hoá tiếp thành acid.
2. **Ozon phân alkene**: (1) O_3; (2) Me_2S. Ví dụ: alkene đầu mạch RCH=CH_2 cho RCHO + HCHO.
3. **Khử acyl chloride**: RCOCl → RCHO bằng LiAlH(O-t-Bu)_3, −78 °C.
4. **Khử ester**: RCOOR′ → RCHO + R′OH bằng DIBAL-H, −78 °C; chất trung gian tứ diện bền ở nhiệt độ thấp nên không bị khử tiếp.
5. **Khử nitrile**: RC≡N → (imine trung gian) → RCHO sau thuỷ phân, bằng DIBAL-H.`,
    mechanisms: [mechDIBAL],
    examples: [
      "Heptan-1-ol + PCC (CH_2Cl_2) → heptanal.",
      "Benzyl alcohol + (1) DMSO, (COCl)_2; (2) Et_3N → benzaldehyde.",
      "Ethyl butanoate + (1) DIBAL-H, hexane, −78 °C; (2) H_2O → butanal + ethanol.",
    ],
    references: "Solomons 11e §16.4; Klein 4e §19.3; Smith 3e §20.7; Clayden 2e ch. 23 (DIBAL)",
    keywords: "PCC, Swern, ozonolysis, ozon phân, DIBAL-H, LiAlH(OtBu)3, điều chế aldehyde",
  },
  {
    slug: "dieu-che-ketone",
    title: "Điều chế ketone",
    titleEn: "Synthesis of ketones",
    category: "Điều chế",
    summary: "Oxi hoá alcohol bậc II, ozon phân alkene, hydrat hoá alkyne, acyl hoá Friedel–Crafts, nitrile + Grignard/RLi, acyl chloride + Gilman (R_2CuLi).",
    reagents: [
      { name: "Chromic acid / PCC / Swern", formula: "H_2CrO_4 hoặc PCC", role: "Oxi hoá alcohol bậc II", notes: "Ketone không bị oxi hoá tiếp trong điều kiện thường." },
      { name: "Hydrat hoá alkyne", formula: "H_2SO_4, H_2O, HgSO_4", role: "Cộng nước theo Markovnikov", notes: "Enol sinh ra hỗ biến thành methyl ketone (alkyne đầu mạch)." },
      { name: "Acyl hoá Friedel–Crafts", formula: "RCOCl, AlCl_3", role: "Thế electrophile vào vòng thơm", notes: "Tạo aryl ketone; ion acylium là tác nhân electrophile." },
      { name: "Grignard hoặc organolithium + nitrile", formula: "R′MgBr (R′Li); sau đó H_3O^+", role: "Cộng carbon nucleophile vào C≡N", notes: "Tạo muối imine, thuỷ phân cho ketone; chỉ cộng một lần vì anion imine không phản ứng tiếp." },
      { name: "Lithium dialkylcuprate (Gilman)", formula: "R′_2CuLi", role: "Nucleophile carbon \"mềm\", kém hoạt động", notes: "Phản ứng với acyl chloride ở −78 °C cho ketone, không cộng tiếp vào ketone." },
    ],
    body: `### Các phương pháp
1. **Oxi hoá alcohol bậc II**: H_2CrO_4, PCC hoặc Swern.
2. **Ozon phân alkene** có nhóm thế trên carbon của C=C.
3. **Hydrat hoá alkyne** (HgSO_4/H_2SO_4): theo quy tắc Markovnikov, alkyne đầu mạch cho methyl ketone.
4. **Acyl hoá Friedel–Crafts**: ArH + RCOCl/AlCl_3 → ArCOR.
5. **Từ nitrile**: R–C≡N + R′MgBr → muối imine → (H_3O^+) → RCOR′.
6. **Từ acyl chloride + Gilman**: RCOCl + R′_2CuLi → RCOR′. Grignard không dùng được vì cộng tiếp vào ketone tạo alcohol bậc III.

### Lưu ý khi chọn phương pháp
- Muốn tăng mạch carbon: dùng nitrile + Grignard, Gilman + acyl chloride, hoặc Friedel–Crafts.
- Muốn giữ nguyên mạch: oxi hoá alcohol bậc II.`,
    mechanisms: [],
    examples: [
      "Butan-2-ol + PCC → butanone.",
      "Benzene + CH_3COCl/AlCl_3 → acetophenone.",
      "Propanenitrile + C_6H_5MgBr, sau đó H_3O^+ → 1-phenylpropan-1-one (ethyl phenyl ketone).",
      "Butanoyl chloride + (CH_3)_2CuLi → pentan-2-one.",
    ],
    references: "Solomons 11e §16.5; Klein 4e §19.3; Smith 3e §20.13–20.14",
    keywords: "điều chế ketone, Friedel-Crafts, nitrile, Gilman, cuprate, hydrat hoá alkyne",
  },
  {
    slug: "cong-nucleophile-tong-quat",
    title: "Phản ứng cộng nucleophile vào C=O: hai kiểu cơ chế",
    titleEn: "Nucleophilic addition to the carbonyl group",
    category: "Cộng nucleophile",
    summary: "Nucleophile mạnh (anion) cộng trực tiếp rồi alkoxide nhận proton. Nucleophile yếu cần xúc tác acid: proton hoá O trước để tăng tính electrophile của carbon carbonyl.",
    reagents: [
      { name: "Nucleophile mạnh", formula: "H^- (NaBH_4, LiAlH_4), R^- (RMgX, RLi), ^-CN, ^-OH, RO^-", role: "Tấn công trực tiếp", notes: "Bước cộng thường nhanh, nhiều trường hợp không thuận nghịch (H^-, R^-)." },
      { name: "Nucleophile yếu", formula: "H_2O, ROH, RNH_2, R_2NH", role: "Cần xúc tác acid", notes: "Acid proton hoá O carbonyl tạo cation oxonium, carbon mang điện tích dương lớn hơn." },
    ],
    body: `### Kiểu 1: nucleophile mạnh (môi trường trung tính/base)
1. Nu^- tấn công carbon carbonyl từ phía trên hoặc phía dưới mặt phẳng phân tử; cặp electron π chuyển về O. Carbon chuyển sp^2 → sp^3, tạo alkoxide tứ diện.
2. Alkoxide (base mạnh) nhận proton từ H–Nu hoặc acid khác.

### Kiểu 2: nucleophile yếu, xúc tác acid
1. O carbonyl nhận H^+ (hoặc phối trí với acid Lewis) → cation oxonium.
2. Nucleophile yếu cộng vào carbon.
3. Base tách proton khỏi nguyên tử mang điện dương, tái tạo xúc tác.

### Tính thuận nghịch và lập thể
- Nhiều phản ứng cộng vào C=O thuận nghịch, sản phẩm phụ thuộc vị trí cân bằng.
- Vì nucleophile tấn công được hai mặt của nhóm C=O phẳng, nếu sản phẩm có tâm lập thể mới và chất đầu không có tâm lập thể nào khác thì thu được hỗn hợp racemic.
- Sản phẩm cộng có thể phản ứng tiếp, phổ biến nhất là **tách nước** (tạo imine, enamine, alkene...).`,
    mechanisms: [],
    examples: [
      "Acetaldehyde + HCN/CN^- → 2-hydroxypropanenitrile (racemic).",
      "Hexafluoroacetone tạo hydrate gần như hoàn toàn trong nước, acetone thì rất ít, do nhóm –CF_3 hút electron mạnh.",
    ],
    references: "Solomons 11e §16.6; Klein 4e §19.4; Smith 3e §21.7; Clayden 2e ch. 6",
    keywords: "cộng nucleophile, nucleophilic addition, xúc tác acid, alkoxide, oxonium, Bürgi–Dunitz",
  },
  {
    slug: "khu-bang-hydride",
    title: "Khử bằng hydride: NaBH₄ và LiAlH₄",
    titleEn: "Reduction by hydride reagents",
    category: "Cộng nucleophile H",
    summary: "Aldehyde → alcohol bậc I, ketone → alcohol bậc II. NaBH_4 êm dịu, dùng được trong alcohol/nước; LiAlH_4 mạnh hơn, cần ether khan rồi mới thuỷ phân.",
    scheme: S.schemeReduction,
    reagents: [
      { name: "Sodium borohydride", formula: "NaBH_4", role: "Nguồn hydride, chất khử êm dịu", notes: "Dùng trong EtOH, MeOH hoặc nước; khử aldehyde, ketone; thường không khử ester, carboxylic acid, C=C cô lập." },
      { name: "Lithium aluminum hydride", formula: "LiAlH_4 (LAH)", role: "Nguồn hydride, chất khử mạnh", notes: "Phản ứng mãnh liệt với nước và alcohol, phải dùng Et_2O/THF khan; khử cả ester, acid, amide, nitrile. Thuỷ phân bằng H_2O/H_3O^+ ở bước riêng." },
    ],
    body: `### Đặc điểm tác nhân
- Liên kết B–H và Al–H phân cực về phía H (B, Al kém âm điện hơn H), nên H được chuyển đi cùng cặp electron, tức đóng vai trò **ion hydride H^-**.
- Al kém âm điện hơn B, liên kết Al–H phân cực mạnh hơn, nên **LiAlH_4 hoạt động mạnh hơn NaBH_4**.

### Phản ứng
- R–CHO → R–CH_2OH (alcohol bậc I); R–CO–R′ → R–CH(OH)–R′ (alcohol bậc II).
- Phản ứng không làm tăng số carbon.
- Tính chọn lọc: NaBH_4 khử được aldehyde, ketone khi có mặt ester trong cùng phân tử.

### Lập thể
Ketone không đối xứng (R ≠ R′, không có tâm lập thể khác) tạo alcohol racemic vì H^- tấn công hai mặt với xác suất như nhau.`,
    mechanisms: [mechNaBH4],
    examples: [
      "CH_3CHO + NaBH_4/EtOH → CH_3CH_2OH.",
      "Cyclohexanone + NaBH_4/MeOH → cyclohexanol.",
      "Ethyl 4-oxopentanoate + NaBH_4 → ethyl 4-hydroxypentanoate (ester không bị khử).",
    ],
    references: "Solomons 11e §12.3, §16.6 (Practice Problem 16.6); Klein 4e §19.9; Smith 3e §20.4; Clayden 2e ch. 6",
    keywords: "NaBH4, LiAlH4, LAH, hydride, khử, reduction, alcohol bậc I, alcohol bậc II",
  },
  {
    slug: "cong-grignard-organolithium",
    title: "Cộng thuốc thử Grignard và organolithium",
    titleEn: "Addition of Grignard and organolithium reagents",
    category: "Cộng nucleophile C",
    summary: "Tạo liên kết C–C mới: HCHO → alcohol bậc I, aldehyde khác → alcohol bậc II, ketone → alcohol bậc III. Cần dung môi ether khan, thuỷ phân bằng H_3O^+ ở bước sau.",
    scheme: S.schemeGrignard,
    reagents: [
      { name: "Thuốc thử Grignard", formula: "RMgX (X = Cl, Br, I)", role: "Carbon nucleophile, base rất mạnh", notes: "Điều chế từ RX + Mg trong Et_2O/THF khan. Bị phá huỷ bởi H_2O, ROH, RCOOH, NH, C≡C–H đầu mạch (acid–base)." },
      { name: "Organolithium", formula: "RLi", role: "Carbon nucleophile mạnh hơn RMgX", notes: "Điều chế từ RX + 2Li; cùng kiểu phản ứng với carbonyl." },
    ],
    body: `### Đặc điểm tác nhân
- C âm điện hơn Mg và Li, liên kết C–M phân cực về phía C nên carbon có tính chất như carbanion: vừa là **nucleophile mạnh** vừa là **base rất mạnh**.
- Mg^{2+} đóng vai trò acid Lewis, phối trí với O carbonyl.

### Sơ đồ sản phẩm
| Chất carbonyl | Sản phẩm sau H_3O^+ |
|---|---|
| HCHO | alcohol bậc I (RCH_2OH) |
| R′CHO | alcohol bậc II |
| R′COR″ | alcohol bậc III |

### Lưu ý tổng hợp
- Phân tử chứa nhóm có H linh động (–OH, –NH, –COOH) phải bảo vệ trước, ví dụ chuyển C=O khác thành acetal (xem mục *Acetal*).
- Phân tích ngược (retrosynthesis): cắt một liên kết C–C gắn với carbon mang –OH để tìm cặp carbonyl + Grignard.`,
    mechanisms: [mechGrignard],
    examples: [
      "HCHO + CH_3MgBr, sau đó H_3O^+ → ethanol.",
      "CH_3CHO + CH_3MgBr, sau đó H_3O^+ → propan-2-ol.",
      "Acetone + CH_3MgBr, sau đó H_3O^+ → 2-methylpropan-2-ol (tert-butyl alcohol).",
      "Cyclohexanone + C_6H_5MgBr, sau đó H_3O^+ → 1-phenylcyclohexan-1-ol.",
    ],
    references: "Solomons 11e §12.7–12.8; Klein 4e §19.10; Smith 3e §20.9–20.11; Clayden 2e ch. 9",
    keywords: "Grignard, RMgBr, organolithium, RLi, alcohol bậc III, tạo liên kết C-C",
  },
  {
    slug: "hydrate-hemiacetal-acetal",
    title: "Cộng nước và alcohol: hydrate, hemiacetal, acetal",
    titleEn: "Hydrates, hemiacetals and acetals",
    category: "Cộng nucleophile O",
    summary: "Nước và alcohol cộng thuận nghịch tạo hydrate và hemiacetal. Với 2 đương lượng alcohol và xúc tác acid, có tách nước, thu acetal, dùng để bảo vệ nhóm C=O.",
    scheme: S.schemeAcetal,
    reagents: [
      { name: "Nước", formula: "H_2O", role: "Nucleophile yếu", notes: "Xúc tác acid hoặc base; cân bằng thường lệch về carbonyl, trừ HCHO và carbonyl có nhóm hút electron mạnh (Cl_3CCHO tạo chloral hydrate)." },
      { name: "Alcohol", formula: "R″OH (dư) hoặc HOCH_2CH_2OH", role: "Nucleophile yếu, dung môi", notes: "1,2-diol tạo acetal vòng 5 cạnh, thuận lợi về entropy." },
      { name: "Xúc tác acid khan", formula: "HCl (khí), TsOH", role: "Proton hoá O", notes: "Acid được tái tạo ở cuối; tách nước (Dean–Stark) để chuyển dịch cân bằng." },
    ],
    body: `### Các sản phẩm
- **Hydrate** (gem-diol) R_2C(OH)_2: cộng H_2O, xúc tác acid hoặc base.
- **Hemiacetal** R_2C(OH)(OR″): một –OH và một –OR″ trên cùng một carbon. Hemiacetal mạch hở thường không bền; hemiacetal vòng 5 và 6 cạnh (đường) bền.
- **Acetal** R_2C(OR″)_2: hai nhóm –OR″ trên cùng một carbon (tên cũ: ketal khi đi từ ketone).

### Điều kiện
- Tạo acetal: alcohol dư, xúc tác acid khan, tách nước.
- Thuỷ phân acetal: H_3O^+ dư nước (đảo ngược mọi giai đoạn).
- Acetal **bền trong base**, với nucleophile, chất khử hydride, Grignard, nên dùng làm **nhóm bảo vệ** C=O.

### Ví dụ chiến lược bảo vệ
Muốn khử ester mà giữ nguyên ketone trong cùng phân tử: (1) chuyển ketone thành acetal vòng bằng ethylene glycol/H^+; (2) LiAlH_4 khử ester; (3) H_3O^+ gỡ bảo vệ.`,
    mechanisms: [mechAcetal],
    examples: [
      "Benzaldehyde + 2 CH_3OH (HCl khan) ⇌ benzaldehyde dimethyl acetal (dimethoxymethylbenzene) + H_2O.",
      "Cyclohexanone + HOCH_2CH_2OH (TsOH, tách nước) → acetal vòng (1,4-dioxaspiro[4.5]decane).",
      "Acetal + H_3O^+ (dư nước) → aldehyde/ketone + alcohol.",
    ],
    references: "Solomons 11e §16.7A–C; Klein 4e §19.5, 19.7; Smith 3e §21.13–21.16; Clayden 2e ch. 6, 11",
    keywords: "acetal, hemiacetal, hydrate, ketal, bảo vệ nhóm chức, protecting group, ethylene glycol",
  },
  {
    slug: "thioacetal-raney-ni",
    title: "Thioacetal và khử bằng Raney nickel",
    titleEn: "Thioacetals and desulfurization",
    category: "Cộng nucleophile S",
    summary: "Thiol hoặc 1,2-ethanedithiol cộng vào C=O (xúc tác acid Lewis) tạo thioacetal; khử thioacetal bằng H_2/Raney Ni biến C=O thành CH_2.",
    reagents: [
      { name: "1,2-Ethanedithiol", formula: "HSCH_2CH_2SH", role: "Nucleophile S", notes: "S là nucleophile tốt hơn O; xúc tác acid Lewis như BF_3." },
      { name: "Raney nickel", formula: "Ni (có H_2 hấp phụ)", role: "Khử tách lưu huỳnh", notes: "Cắt liên kết C–S, thay bằng C–H." },
    ],
    body: `### Phản ứng
- R_2C=O + HSCH_2CH_2SH (BF_3) → thioacetal vòng (1,3-dithiolane) + H_2O. Cơ chế tương tự tạo acetal.
- Thioacetal + H_2/Raney Ni → R_2CH_2 + NiS + ...

### Ý nghĩa
Ba cách chuyển C=O thành CH_2 bổ trợ nhau theo môi trường:
- **Clemmensen**: Zn(Hg), HCl, môi trường acid.
- **Wolff–Kishner**: NH_2NH_2, KOH, môi trường base, đun nóng.
- **Thioacetal + Raney Ni**: điều kiện trung tính.`,
    mechanisms: [],
    examples: ["Cyclohexanone + HSCH_2CH_2SH (BF_3), sau đó H_2/Raney Ni → cyclohexane."],
    references: "Solomons 11e §16.7D; Klein 4e §19.8; Clayden 2e ch. 23",
    keywords: "thioacetal, dithiane, Raney nickel, desulfurization, khử C=O thành CH2",
  },
  {
    slug: "imine-oxime-hydrazone",
    title: "Cộng amine bậc I: imine, oxime, hydrazone",
    titleEn: "Imines, oximes and hydrazones",
    category: "Cộng nucleophile N",
    summary: "Amine bậc I và các dẫn xuất H_2N–Z cộng vào C=O rồi tách nước tạo liên kết C=N. pH tối ưu khoảng 4–5.",
    scheme: S.schemeImine,
    reagents: [
      { name: "Amine bậc I", formula: "R″NH_2", role: "Nucleophile N", notes: "Tạo imine (base Schiff), có đồng phân (E)/(Z)." },
      { name: "Hydroxylamine", formula: "NH_2OH", role: "Nucleophile N", notes: "Tạo oxime, thường là chất rắn không màu." },
      { name: "Hydrazine, phenylhydrazine, 2,4-DNPH", formula: "H_2NNH_2, C_6H_5NHNH_2, 2,4-(NO_2)_2C_6H_3NHNH_2", role: "Nucleophile N", notes: "Tạo hydrazone; 2,4-dinitrophenylhydrazone thường kết tủa màu cam, dùng nhận biết carbonyl." },
      { name: "Semicarbazide", formula: "H_2NNHCONH_2", role: "Nucleophile N", notes: "Tạo semicarbazone. Chỉ –NH_2 ở đầu hydrazine phản ứng (N kia liên hợp với C=O amide)." },
    ],
    body: `### Vì sao pH khoảng 4–5?
- Acid quá mạnh: amine bị proton hoá thành R″NH_3^+, mất cặp electron tự do, không còn là nucleophile.
- Acid quá yếu: bước proton hoá –OH (tạo nhóm rời H_2O) chậm.
Vì vậy tốc độ cực đại ở pH trung gian.

### Các dẫn xuất
| Tác nhân | Sản phẩm |
|---|---|
| R″NH_2 | imine R_2C=NR″ |
| NH_2OH | oxime R_2C=NOH |
| NH_2NH_2 | hydrazone R_2C=NNH_2 |
| C_6H_5NHNH_2 | phenylhydrazone |
| H_2NNHCONH_2 | semicarbazone |

### Thuỷ phân
Imine bị thuỷ phân trong H_3O^+ về carbonyl và amine (đảo ngược cơ chế).`,
    mechanisms: [mechImine],
    examples: [
      "Benzaldehyde + CH_3NH_2 → N-methyl-1-phenylmethanimine + H_2O.",
      "Acetone + NH_2OH → acetone oxime (propan-2-one oxime).",
      "Cyclohexanone + 2,4-DNPH → 2,4-dinitrophenylhydrazone (kết tủa màu cam).",
    ],
    references: "Solomons 11e §16.8A–B, Bảng 16.2; Klein 4e §19.6–19.7; Smith 3e §21.11; Clayden 2e ch. 11",
    keywords: "imine, base Schiff, oxime, hydrazone, 2,4-DNPH, semicarbazone, amine bậc I",
  },
  {
    slug: "enamine",
    title: "Cộng amine bậc II: enamine",
    titleEn: "Enamines",
    category: "Cộng nucleophile N",
    summary: "Amine bậc II cộng vào aldehyde/ketone có H ở carbon α, tách nước tạo enamine R_2C=CR–NR″_2. Proton bị tách ở carbon α vì N của ion iminium không còn H.",
    scheme: S.schemeEnamine,
    reagents: [
      { name: "Amine bậc II", formula: "R″_2NH (pyrrolidine, piperidine, morpholine...)", role: "Nucleophile N", notes: "Amine vòng hay được dùng nhất." },
      { name: "Xúc tác acid", formula: "TsOH", role: "Proton hoá –OH", notes: "Tách nước bằng Dean–Stark." },
    ],
    body: `### So sánh với imine
- Hai cơ chế giống nhau đến ion iminium.
- Iminium từ amine bậc I còn H trên N → mất H^+ ở N → **imine**.
- Iminium từ amine bậc II không còn H trên N → mất H^+ ở **carbon α** → **enamine**.
- Amine bậc III không tạo sản phẩm cộng bền vì điện tích dương trên N không thể trung hoà bằng cách mất proton.

### Ứng dụng
Enamine là nucleophile ở carbon α (tổng hợp Stork), học kĩ ở chương enol/enolate.`,
    mechanisms: [mechEnamine],
    examples: [
      "Cyclohexanone + pyrrolidine (TsOH, tách nước) → 1-(cyclohex-1-en-1-yl)pyrrolidine.",
    ],
    references: "Solomons 11e §16.8D; Klein 4e §19.6–19.7; Smith 3e §21.12; Clayden 2e ch. 11",
    keywords: "enamine, amine bậc II, pyrrolidine, iminium, Stork",
  },
  {
    slug: "wolff-kishner",
    title: "Khử Wolff–Kishner",
    titleEn: "Wolff–Kishner reduction",
    category: "Khử C=O thành CH₂",
    summary: "Đun carbonyl với hydrazine và KOH: tạo hydrazone rồi tách N_2, chuyển C=O thành CH_2 trong môi trường base.",
    scheme: S.schemeWK,
    reagents: [
      { name: "Hydrazine", formula: "H_2NNH_2", role: "Nucleophile N, tạo hydrazone", notes: "Thường dùng hydrazine hydrate." },
      { name: "Potassium hydroxide", formula: "KOH", role: "Base mạnh", notes: "Dung môi sôi cao như ethylene glycol hoặc diethylene glycol để đạt nhiệt độ ~200 °C." },
    ],
    body: `### Các giai đoạn
1. Carbonyl + H_2NNH_2 → hydrazone (như tạo imine).
2. HO^- tách H trên N; anion proton hoá ở C (hỗ biến).
3. HO^- tách H thứ hai trên N.
4. Tách N_2 (khí, bền) tạo carbanion.
5. Carbanion nhận proton của nước.

### Chọn phương pháp khử C=O → CH_2
- Chất nhạy với acid: dùng Wolff–Kishner.
- Chất nhạy với base: dùng Clemmensen (Zn(Hg), HCl).
- Ứng dụng quan trọng: acyl hoá Friedel–Crafts rồi khử để gắn mạch alkyl thẳng vào vòng benzene mà không bị chuyển vị carbocation.`,
    mechanisms: [mechWolffKishner],
    examples: [
      "Benzophenone + H_2NNH_2, KOH, đun nóng → diphenylmethane + N_2 + H_2O.",
      "Acetone → propane (theo file tổng hợp lí thuyết).",
    ],
    references: "Solomons 11e §16.8C; Klein 4e §19.6 (Mechanism 19.8); Smith 3e §18.14B",
    keywords: "Wolff-Kishner, hydrazine, KOH, khử, Clemmensen, CH2",
  },
  {
    slug: "cyanohydrin",
    title: "Cộng HCN: cyanohydrin",
    titleEn: "Cyanohydrin formation",
    category: "Cộng nucleophile C",
    summary: "HCN cộng vào aldehyde và ketone ít cản trở, xúc tác CN^-, tạo α-hydroxynitrile. Phản ứng tạo thêm một carbon.",
    scheme: S.schemeCyanohydrin,
    reagents: [
      { name: "Hydrogen cyanide / sodium cyanide", formula: "HCN; NaCN + H_2SO_4 (hoặc HCl)", role: "Nguồn nucleophile ^-CN", notes: "HCN rất độc, thường tạo tại chỗ. Ion CN^- là nucleophile thực sự." },
    ],
    body: `### Đặc điểm
- HCN là acid yếu (pK_a ≈ 9), bản thân phân tử HCN là nucleophile kém; cần lượng nhỏ CN^- (base) để khơi mào.
- Phản ứng thuận nghịch; cân bằng thuận lợi với aldehyde và ketone ít cản trở.

### Chuyển hoá tiếp của cyanohydrin
- Thuỷ phân –CN trong acid → α-hydroxy acid (ví dụ mandelic acid từ benzaldehyde).
- Tách nước → α,β-unsaturated nitrile/acid.
- Khử –CN bằng LiAlH_4 → β-amino alcohol.`,
    mechanisms: [mechCyanohydrin],
    examples: [
      "Acetone + HCN (CN^-) → 2-hydroxy-2-methylpropanenitrile (acetone cyanohydrin).",
      "Benzaldehyde + HCN → mandelonitrile; thuỷ phân → mandelic acid (2-hydroxy-2-phenylacetic acid).",
    ],
    references: "Solomons 11e §16.9; Klein 4e §19.10; Smith 3e §21.9; Clayden 2e ch. 6",
    keywords: "cyanohydrin, HCN, NaCN, nitrile, α-hydroxy acid, mandelic acid",
  },
  {
    slug: "phan-ung-wittig",
    title: "Phản ứng Wittig và Horner–Wadsworth–Emmons",
    titleEn: "The Wittig reaction",
    category: "Cộng nucleophile C",
    summary: "Ylide phosphorus phản ứng với aldehyde/ketone tạo alkene và Ph_3P=O; C=C hình thành đúng tại vị trí C=O ban đầu.",
    scheme: S.schemeWittig,
    reagents: [
      { name: "Triphenylphosphine", formula: "Ph_3P", role: "Nucleophile mạnh, base yếu", notes: "Phản ứng S_N2 với alkyl halide bậc I/II tạo muối alkyltriphenylphosphonium." },
      { name: "Base mạnh", formula: "BuLi, PhLi, NaH", role: "Tách H trên carbon gắn P", notes: "Tạo ylide Ph_3P^+–C^-R_2 ⟷ Ph_3P=CR_2." },
      { name: "Phosphonate (HWE)", formula: "(EtO)_2P(O)CH_2CO_2Et + NaH", role: "Carbanion phosphonate", notes: "Biến thể Horner–Wadsworth–Emmons, thường cho alkene (E); sản phẩm phụ phosphate tan trong nước, dễ tách." },
    ],
    body: `### Điều chế ylide (2 bước)
1. Ph_3P + R″_2CHX → [Ph_3P^+–CHR″_2] X^- (S_N2).
2. [Ph_3P^+–CHR″_2] + BuLi → Ph_3P=CR″_2 + BuH + LiX (acid–base).

### Cơ chế
Ylide và carbonyl kết hợp thành vòng **oxaphosphetane** bốn cạnh, sau đó vòng phân huỷ thành alkene và Ph_3P=O. Động lực là liên kết P=O rất bền.

### Lập kế hoạch tổng hợp Wittig
- Tách liên kết C=C của sản phẩm thành hai phần: một phần là carbonyl, phần kia là ylide.
- Ưu tiên phần ylide đi từ alkyl halide ít cản trở (bậc I tốt nhất) vì bước 1 là S_N2.
- Ưu điểm so với tách nước của alcohol: vị trí C=C xác định, không có hỗn hợp đồng phân vị trí.`,
    mechanisms: [mechWittig],
    examples: [
      "Cyclohexanone + Ph_3P=CH_2 → methylenecyclohexane (86%) + Ph_3P=O.",
      "Benzaldehyde + Ph_3P=CHCH_3 → prop-1-en-1-ylbenzene (hỗn hợp E/Z).",
    ],
    references: "Solomons 11e §16.10, 16.10A–B; Klein 4e §19.10; Smith 3e §21.10; Clayden 2e ch. 11, 27",
    keywords: "Wittig, ylide, phosphonium, oxaphosphetane, HWE, Horner-Wadsworth-Emmons, alkene",
  },
  {
    slug: "oxi-hoa-aldehyde-tollens",
    title: "Oxi hoá aldehyde và nhận biết bằng thuốc thử Tollens",
    titleEn: "Oxidation of aldehydes; Tollens' test",
    category: "Oxi hoá",
    summary: "Aldehyde dễ bị oxi hoá thành carboxylic acid (KMnO_4, H_2CrO_4, Ag_2O, Tollens). Ketone bền với chất oxi hoá êm dịu; chất oxi hoá mạnh cắt mạch ketone vòng thành diacid.",
    scheme: S.schemeOxidation,
    reagents: [
      { name: "Thuốc thử Tollens", formula: "Ag(NH_3)_2^+ (AgNO_3 + NH_3 aq)", role: "Chất oxi hoá rất yếu", notes: "Oxi hoá aldehyde thành anion carboxylate, Ag^+ bị khử thành Ag tạo gương bạc. Âm tính với ketone, trừ α-hydroxy ketone." },
      { name: "Chromic acid", formula: "CrO_3 / H_3O^+ (Jones)", role: "Chất oxi hoá mạnh", notes: "Aldehyde → carboxylic acid." },
      { name: "Potassium permanganate", formula: "KMnO_4, HO^-, sau đó H_3O^+", role: "Chất oxi hoá mạnh", notes: "Aldehyde → acid; đun nóng với ketone vòng có thể cắt mạch (cyclopentanone → pentanedioic acid)." },
    ],
    body: `### Vì sao aldehyde dễ bị oxi hoá?
Aldehyde có liên kết C–H ở carbon carbonyl; trong nước, aldehyde tạo một phần hydrate R–CH(OH)_2, dạng này bị oxi hoá giống alcohol. Ketone không có H trên carbon carbonyl nên không bị oxi hoá trong điều kiện êm dịu.

### Phân biệt aldehyde và ketone
- **Tollens** (gương bạc): aldehyde dương tính; ketone âm tính trừ α-hydroxy ketone.
- **2,4-DNPH**: cả aldehyde và ketone đều cho kết tủa màu cam/vàng; dùng phân biệt hợp chất carbonyl với hợp chất không có C=O.`,
    mechanisms: [],
    examples: [
      "CH_3CHO + CrO_3/H_3O^+ → CH_3COOH.",
      "RCHO + 2Ag(NH_3)_2^+ + 3HO^- → RCOO^- + 2Ag↓ + 4NH_3 + 2H_2O.",
      "Cyclopentanone + (1) KMnO_4, NaOH, H_2O, đun nóng; (2) H_3O^+ → HOOC(CH_2)_3COOH (pentanedioic acid).",
    ],
    references: "Solomons 11e §16.11, 16.13; Smith 3e §20.8; Klein 4e §19.3",
    keywords: "oxi hoá, Tollens, gương bạc, silver mirror, KMnO4, Jones, 2,4-DNPH, nhận biết",
  },
  {
    slug: "baeyer-villiger",
    title: "Oxi hoá Baeyer–Villiger",
    titleEn: "Baeyer–Villiger oxidation",
    category: "Oxi hoá",
    summary: "Peroxy acid (mCPBA) chèn một nguyên tử O vào giữa carbon carbonyl và một nhóm thế: ketone → ester, ketone vòng → lactone, aldehyde → carboxylic acid.",
    scheme: S.schemeBV,
    reagents: [
      { name: "meta-Chloroperoxybenzoic acid", formula: "mCPBA, 3-ClC_6H_4CO_3H", role: "Peroxy acid, chất oxi hoá", notes: "Cung cấp nguyên tử O; nhóm rời là 3-chlorobenzoate." },
      { name: "Peroxy acid khác", formula: "CF_3CO_3H, CH_3CO_3H", role: "Chất oxi hoá", notes: "CF_3CO_3H hoạt động mạnh hơn." },
    ],
    body: `### Khả năng chuyển vị
**H > phenyl > alkyl bậc III > alkyl bậc II > alkyl bậc I > methyl**

Nhóm có khả năng chuyển vị lớn hơn sẽ nằm ở phía O của ester (–O–R). Nhóm chuyển vị giữ nguyên cấu hình tâm lập thể.

### Cách dự đoán sản phẩm
1. Xác định hai nhóm gắn với C=O.
2. Nhóm có khả năng chuyển vị lớn hơn chuyển sang O.
3. Ví dụ acetophenone: phenyl > methyl → phenyl acetate (CH_3COOC_6H_5).`,
    mechanisms: [mechBaeyerVilliger],
    examples: [
      "Acetophenone + mCPBA → phenyl acetate.",
      "Octan-2-one + mCPBA → hexyl acetate (hexyl ethanoate) (alkyl bậc I > methyl).",
      "Cyclohexanone + mCPBA → oxepan-2-one (ε-caprolactone, vòng 7).",
      "3-Methylbutan-2-one + mCPBA → isopropyl acetate (propan-2-yl acetate) (alkyl bậc II > methyl).",
    ],
    references: "Solomons 11e §16.12; Klein 4e §19.11; Clayden 2e ch. 36",
    keywords: "Baeyer-Villiger, mCPBA, peroxy acid, lactone, ester, chuyển vị, migratory aptitude",
  },
  {
    slug: "pho-nhan-dien",
    title: "Nhận diện bằng phổ IR, ¹H NMR, ¹³C NMR",
    titleEn: "Spectroscopic properties of aldehydes and ketones",
    category: "Đại cương",
    summary: "IR: C=O mạnh ở 1665–1780 cm^{-1}; aldehyde có thêm hai dải C–H ở 2700–2775 và 2820–2900 cm^{-1}. ^1H NMR: H aldehyde ở δ 9–12. ^{13}C NMR: C carbonyl ở δ 180–220.",
    reagents: [],
    body: `### IR
- Dải C=O rất mạnh trong vùng 1665–1780 cm^{-1}: aldehyde no mạch hở ~1730 cm^{-1} (khoảng 1720–1740), ketone no mạch hở ~1715 cm^{-1} (khoảng 1705–1720). Liên hợp với C=C hoặc vòng thơm làm giảm khoảng 40 cm^{-1}.
- Aldehyde có hai dải C–H ở 2700–2775 và 2820–2900 cm^{-1}.
- Ketone vòng căng hấp thụ ở số sóng cao hơn: cyclohexanone 1715, cyclopentanone 1751, cyclobutanone 1785 cm^{-1}.

### NMR
- ^1H: H của –CHO ở δ 9–12 (bị chắn yếu mạnh); H ở carbon α ở δ 2,0–2,3; methyl ketone có singlet 3H gần δ 2,1.
- ^{13}C: carbon carbonyl ở δ 180–220.

`,
    mechanisms: [],
    examples: ["Phổ IR có vạch 1730 cm^{-1} và 2720 cm^{-1}: gợi ý aldehyde no mạch hở."],
    references: "Solomons 11e §16.14; Smith 3e §21.4; Klein 4e §19.13",
    keywords: "phổ IR, NMR, nhận diện, carbonyl, 1H NMR, 13C NMR",
  },
];

/** Nội dung hiển thị lấy từ content.ts (có hình); bỏ phần ví dụ */
export const entries16: EntrySeed[] = BASE.map((e) => {
  const c = CONTENT[e.slug];
  if (!c) throw new Error("Thiếu nội dung cho mục " + e.slug);
  return { ...e, ...c, examples: [] };
});
