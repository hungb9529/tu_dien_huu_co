export type LevelKey = "NHAN_BIET" | "THONG_HIEU" | "VAN_DUNG" | "VAN_DUNG_CAO";
export interface QuestionSeed {
  level: LevelKey;
  entry?: string; // slug mục liên quan
  stem: string;
  options: string[];
  answer: number; // chỉ số 0..3
  explanation: string;
}

export const questions16: QuestionSeed[] = [
  // ---------- NHẬN BIẾT (8) ----------
  {
    level: "NHAN_BIET", entry: "cau-truc-danh-phap-tinh-chat",
    stem: "Tên IUPAC của CH_3CH_2COCH_3 là",
    options: ["butanal", "butan-2-ol", "butanone", "propanone"],
    answer: 2,
    explanation: "Mạch chính 4 carbon, nhóm C=O ở C2 nên là butan-2-one; vì chỉ có một vị trí ketone khả dĩ nên thường gọi gọn là butanone (ethyl methyl ketone).",
  },
  {
    level: "NHAN_BIET", entry: "cau-truc-danh-phap-tinh-chat",
    stem: "Chất nào có nhiệt độ sôi cao nhất (phân tử khối xấp xỉ nhau)?",
    options: ["Butane", "Propanal", "Acetone", "Propan-1-ol"],
    answer: 3,
    explanation: "Propan-1-ol tạo liên kết hydrogen giữa các phân tử (bp 97,2 °C). Propanal (49 °C) và acetone (56,1 °C) chỉ có tương tác lưỡng cực; butane không phân cực (−0,5 °C).",
  },
  {
    level: "NHAN_BIET", entry: "dieu-che-aldehyde",
    stem: "Tác nhân nào oxi hoá alcohol bậc I thành aldehyde mà không oxi hoá tiếp thành carboxylic acid?",
    options: ["KMnO_4, H_3O^+", "K_2Cr_2O_7, H_2SO_4 loãng", "PCC trong CH_2Cl_2", "H_2, Ni"],
    answer: 2,
    explanation: "PCC trong dung môi khan CH_2Cl_2 dừng ở aldehyde. KMnO_4 và dicromat trong nước oxi hoá tiếp thành acid; H_2/Ni là chất khử.",
  },
  {
    level: "NHAN_BIET", entry: "oxi-hoa-aldehyde-tollens",
    stem: "Chất nào cho phản ứng tráng bạc (thuốc thử Tollens dương tính)?",
    options: ["Acetone", "Propanal", "Propan-2-ol", "Butanone"],
    answer: 1,
    explanation: "Tollens (Ag(NH_3)_2^+) oxi hoá aldehyde thành carboxylate và tạo Ag. Ketone thường (không phải α-hydroxy ketone) và alcohol không phản ứng.",
  },
  {
    level: "NHAN_BIET", entry: "dieu-che-aldehyde",
    stem: "Để chuyển ethyl butanoate thành butanal, dùng tác nhân nào?",
    options: ["LiAlH_4 dư, sau đó H_3O^+", "NaBH_4 trong ethanol", "(1) DIBAL-H, hexane, −78 °C; (2) H_2O", "H_2, Pd/C"],
    answer: 2,
    explanation: "DIBAL-H ở −78 °C dừng ở chất trung gian tứ diện; thuỷ phân cho aldehyde. LiAlH_4 khử tới alcohol bậc I; NaBH_4 hầu như không khử ester.",
  },
  {
    level: "NHAN_BIET", entry: "cau-truc-danh-phap-tinh-chat",
    stem: "Phát biểu nào đúng về nhóm carbonyl của aldehyde và ketone?",
    options: [
      "Carbon carbonyl lai hoá sp^3 và mang điện tích âm riêng phần",
      "Carbon carbonyl lai hoá sp^2 và mang điện tích dương riêng phần",
      "Oxygen carbonyl là trung tâm electrophile",
      "Liên kết C=O không phân cực",
    ],
    answer: 1,
    explanation: "C carbonyl lai hoá sp^2 (phẳng, ~120°). O âm điện hơn nên liên kết phân cực, C mang δ+ (electrophile), O mang δ− và có cặp electron tự do.",
  },
  {
    level: "NHAN_BIET", entry: "cong-grignard-organolithium",
    stem: "Ketone phản ứng với thuốc thử Grignard RMgBr, sau đó thuỷ phân bằng H_3O^+, tạo ra",
    options: ["alcohol bậc I", "alcohol bậc II", "alcohol bậc III", "carboxylic acid"],
    answer: 2,
    explanation: "Carbon carbonyl của ketone đã gắn 2 nhóm carbon, thêm R từ Grignard thành 3 nhóm: alcohol bậc III.",
  },
  {
    level: "NHAN_BIET", entry: "baeyer-villiger",
    stem: "Tác nhân thường dùng trong phản ứng oxi hoá Baeyer–Villiger là",
    options: ["mCPBA (meta-chloroperoxybenzoic acid)", "NaBH_4", "Ph_3P=CH_2", "H_2NNH_2, KOH"],
    answer: 0,
    explanation: "Baeyer–Villiger dùng peroxy acid, phổ biến nhất là mCPBA, để chèn O vào ketone tạo ester.",
  },
  // ---------- THÔNG HIỂU (6) ----------
  {
    level: "THONG_HIEU", entry: "cong-nucleophile-tong-quat",
    stem: "Sắp xếp khả năng phản ứng cộng nucleophile giảm dần:\n(1) HCHO; (2) CH_3CHO; (3) CH_3COCH_3; (4) (CH_3)_3CCOC(CH_3)_3",
    options: ["(1) > (2) > (3) > (4)", "(4) > (3) > (2) > (1)", "(2) > (1) > (3) > (4)", "(3) > (2) > (1) > (4)"],
    answer: 0,
    explanation: "Càng ít nhóm alkyl đẩy electron và càng ít cản trở không gian thì C carbonyl càng dương điện và sản phẩm tứ diện càng ít chen chúc. Di-tert-butyl ketone cản trở lớn nhất.",
  },
  {
    level: "THONG_HIEU", entry: "imine-oxime-hydrazone",
    stem: "Phản ứng tạo imine từ aldehyde và amine bậc I nhanh nhất ở pH khoảng 4–5 vì",
    options: [
      "ở pH thấp hơn amine bị proton hoá, ở pH cao hơn bước tách nước chậm",
      "imine chỉ bền ở pH 4–5",
      "ở pH thấp hơn aldehyde bị oxi hoá",
      "ở pH cao hơn amine bị khử",
    ],
    answer: 0,
    explanation: "Acid quá mạnh chuyển R″NH_2 thành R″NH_3^+ (mất tính nucleophile); acid quá yếu thì nhóm –OH của aminoalcohol khó được proton hoá thành nhóm rời H_2O (Solomons 11e, §16.8A).",
  },
  {
    level: "THONG_HIEU", entry: "khu-bang-hydride",
    stem: "Cho ethyl 4-oxopentanoate (CH_3COCH_2CH_2COOC_2H_5) tác dụng với NaBH_4 trong ethanol. Sản phẩm chính là",
    options: ["ethyl 4-hydroxypentanoate", "pentane-1,4-diol", "4-oxopentanal", "4-hydroxypentanoic acid"],
    answer: 0,
    explanation: "NaBH_4 khử ketone thành alcohol bậc II nhưng thường không khử ester. LiAlH_4 mới khử cả hai và cho pentane-1,4-diol.",
  },
  {
    level: "THONG_HIEU", entry: "hydrate-hemiacetal-acetal",
    stem: "Nhóm acetal được dùng để bảo vệ nhóm C=O vì acetal",
    options: [
      "bền trong môi trường base và với chất khử hydride, Grignard; bị thuỷ phân trong acid loãng",
      "bền trong acid loãng, bị thuỷ phân trong base",
      "không bao giờ bị thuỷ phân",
      "phản ứng với Grignard nhanh hơn ketone",
    ],
    answer: 0,
    explanation: "Acetal là ether kép, không có H linh động, không bị nucleophile hay base tấn công. Thêm H_3O^+ (dư nước) thì thuỷ phân trả lại C=O.",
  },
  {
    level: "THONG_HIEU", entry: "enamine",
    stem: "Cyclohexanone phản ứng với pyrrolidine (amine bậc II, xúc tác TsOH, tách nước) tạo",
    options: ["imine", "enamine", "hemiacetal", "oxime"],
    answer: 1,
    explanation: "Ion iminium từ amine bậc II không còn H trên N, nên proton bị tách ở carbon α, tạo C=C gắn N: enamine.",
  },
  {
    level: "THONG_HIEU", entry: "phan-ung-wittig",
    stem: "Để điều chế methylenecyclohexane bằng phản ứng Wittig, cặp chất phù hợp là",
    options: [
      "Cyclohexanone + Ph_3P=CH_2",
      "Formaldehyde + Ph_3P=C_6H_10 (ylide từ bromocyclohexane)",
      "Cyclohexanol + Ph_3P",
      "Cyclohexene + Ph_3P=O",
    ],
    answer: 0,
    explanation: "C=C hình thành tại vị trí C=O. Dùng ylide đơn giản Ph_3P=CH_2 (từ CH_3Br, bậc I) thuận lợi hơn ylide từ halide bậc II (Solomons 11e, §16.10A).",
  },
  // ---------- VẬN DỤNG (4) ----------
  {
    level: "VAN_DUNG", entry: "hydrate-hemiacetal-acetal",
    stem: "Trong cơ chế tạo acetal xúc tác acid, ở giai đoạn tạo cation oxocarbenium (sau khi đã có hemiacetal), tiểu phân rời đi là",
    options: ["HO^-", "H_2O", "R″O^-", "H^+"],
    answer: 1,
    explanation: "Nhóm –OH của hemiacetal được proton hoá thành –OH_2^+; cặp electron của O (–OR″) đẩy H_2O rời đi. HO^- là nhóm rời kém nên không tách trực tiếp.",
  },
  {
    level: "VAN_DUNG", entry: "baeyer-villiger",
    stem: "Sản phẩm chính của 3-methylbutan-2-one, CH_3COCH(CH_3)_2, với mCPBA là",
    options: ["methyl 2-methylpropanoate", "propan-2-yl acetate (isopropyl acetate)", "3-methylbutanoic acid", "2-methylpropanal"],
    answer: 1,
    explanation: "Khả năng chuyển vị: alkyl bậc II (isopropyl) > methyl, nên isopropyl chuyển sang O: CH_3COOCH(CH_3)_2.",
  },
  {
    level: "VAN_DUNG", entry: "wolff-kishner",
    stem: "Trong cơ chế khử Wolff–Kishner, giai đoạn nào tạo carbanion?",
    options: [
      "Hydrazine cộng vào C=O",
      "HO^- tách proton đầu tiên của nhóm –NH_2",
      "Anion R_2CH–N=N^- tách phân tử N_2",
      "Carbanion nhận proton của nước",
    ],
    answer: 2,
    explanation: "Cặp electron trên N^- tạo N≡N, liên kết C–N đứt và cặp electron ở lại trên C: tạo carbanion và N_2 thoát ra. Đây là động lực của phản ứng.",
  },
  {
    level: "VAN_DUNG", entry: "cong-grignard-organolithium",
    stem: "Cặp chất nào KHÔNG tạo được 2-phenylbutan-2-ol, C_6H_5C(OH)(CH_3)CH_2CH_3 (sau khi thuỷ phân bằng H_3O^+)?",
    options: [
      "Acetophenone + CH_3CH_2MgBr",
      "Butanone + C_6H_5MgBr",
      "1-Phenylpropan-1-one + CH_3MgBr",
      "1-Phenylbutan-1-one + CH_3MgBr",
    ],
    answer: 3,
    explanation: "Carbon mang –OH gắn phenyl, methyl, ethyl; ba cách cắt cho A, B, C. Phương án D cho C_6H_5C(OH)(CH_3)CH_2CH_2CH_3, tức 2-phenylpentan-2-ol.",
  },
  // ---------- VẬN DỤNG CAO (2) ----------
  {
    level: "VAN_DUNG_CAO", entry: "baeyer-villiger",
    stem: "Cho chuỗi: benzene → (CH_3CH_2COCl, AlCl_3) → A → (mCPBA) → B → (NaOH dư, đun nóng; sau đó H_3O^+) → C + D. C và D là",
    options: [
      "phenol và propanoic acid",
      "benzoic acid và ethanol",
      "benzyl alcohol và acetic acid",
      "propylbenzene và nước",
    ],
    answer: 0,
    explanation: "A = 1-phenylpropan-1-one (C_6H_5COCH_2CH_3). Baeyer–Villiger: phenyl > alkyl bậc I nên phenyl chuyển sang O, B = phenyl propanoate CH_3CH_2COOC_6H_5. Thuỷ phân trong base rồi acid hoá: phenol + propanoic acid.",
  },
  {
    level: "VAN_DUNG_CAO", entry: "hydrate-hemiacetal-acetal",
    stem: "Cần chuyển methyl 4-oxocyclohexane-1-carboxylate thành 4-(hydroxymethyl)cyclohexan-1-one. Trình tự nào đúng?",
    options: [
      "LiAlH_4 dư, sau đó H_3O^+",
      "NaBH_4 trong methanol",
      "(1) HOCH_2CH_2OH, TsOH, tách nước; (2) LiAlH_4, sau đó H_2O; (3) H_3O^+",
      "(1) LiAlH_4, sau đó H_2O; (2) HOCH_2CH_2OH, TsOH; (3) H_3O^+",
    ],
    answer: 2,
    explanation: "Phải bảo vệ ketone thành acetal vòng trước, rồi LiAlH_4 khử ester thành –CH_2OH, cuối cùng H_3O^+ gỡ acetal. LiAlH_4 trực tiếp khử cả ketone; NaBH_4 khử ketone mà không khử ester (ngược yêu cầu).",
  },
];
