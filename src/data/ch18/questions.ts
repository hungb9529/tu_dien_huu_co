import type { QuestionSeed } from "../ch16/questions";

// 20 câu: 8 nhận biết, 6 thông hiểu, 4 vận dụng, 2 vận dụng cao.
// Số thứ tự (1–20) được dùng trong branches.ts để chọn câu cho phần Luyện tập của từng nhánh.
export const questions18: QuestionSeed[] = [
  // ---------- NHẬN BIẾT ----------
  {
    level: "NHAN_BIET",
    stem: "Giá trị pK_a của Hα trong acetone (CH_3COCH_3) vào khoảng",
    options: ["19–20", "4–5", "9–11", "44"],
    answer: 0,
    explanation: "Hα của aldehyde, ketone đơn giản có pK_a ≈ 19–20. pK_a 9–11 là của H nằm giữa hai nhóm C=O (β-dicarbonyl); 44 là của ethene.",
  },
  {
    level: "NHAN_BIET",
    stem: "Tên IUPAC của CH_3COCH_2COOCH_2CH_3 là",
    options: ["ethyl 3-oxobutanoate", "ethyl 2-oxobutanoate", "ethyl 3-oxopropanoate", "3-oxobutyl acetate"],
    answer: 0,
    explanation: "Mạch chính 4 C tính từ C của –COO– (C1); nhóm C=O ketone ở C3 gọi là tiền tố oxo: ethyl 3-oxobutanoate (ethyl acetoacetate).",
  },
  {
    level: "NHAN_BIET",
    stem: "Điều kiện nào tạo chủ yếu enolate động học (ở Cα ít nhóm thế) từ 2-methylcyclohexanone?",
    options: ["LDA, THF, −78 °C", "NaOEt, EtOH, 25 °C", "NaOH, H_2O, đun nóng", "H_2SO_4 loãng"],
    answer: 0,
    explanation: "LDA là base rất mạnh, cồng kềnh, dùng trong dung môi aprotic ở nhiệt độ thấp: tách nhanh H ở Cα ít bị cản trở và không thuận nghịch. Alkoxide hoặc HO^- trong dung môi protic cho cân bằng, tạo enolate nhiệt động.",
  },
  {
    level: "NHAN_BIET",
    stem: "Chất nào cho kết tủa vàng khi tác dụng với I_2 trong NaOH dư?",
    options: ["butan-2-one", "pentan-3-one", "propanal", "benzaldehyde"],
    answer: 0,
    explanation: "Phản ứng iodoform dương tính với methyl ketone R–CO–CH_3. Butan-2-one có nhóm CH_3CO– nên tạo CHI_3 (vàng). Pentan-3-one, propanal, benzaldehyde không có nhóm này.",
  },
  {
    level: "NHAN_BIET",
    stem: "Cyclohexanone tạo enamine khi đun với chất nào (xúc tác acid, tách nước)?",
    options: ["pyrrolidine", "methylamine", "ammonia", "trimethylamine"],
    answer: 0,
    explanation: "Enamine tạo từ amine bậc II (pyrrolidine). Amine bậc I và NH_3 tạo imine; amine bậc III không có H trên N nên không phản ứng.",
  },
  {
    level: "NHAN_BIET",
    stem: "Butanoic acid tác dụng với (1) Br_2, P; (2) H_2O cho sản phẩm hữu cơ chính là",
    options: ["2-bromobutanoic acid", "3-bromobutanoic acid", "4-bromobutanoic acid", "butanoyl bromide"],
    answer: 0,
    explanation: "Phản ứng Hell–Volhard–Zelinski brom hoá ở Cα (C2) qua enol của acyl bromide; bước H_2O thuỷ phân acyl bromide về acid.",
  },
  {
    level: "NHAN_BIET",
    stem: "Ở trạng thái cân bằng, chất nào có tỉ lệ dạng enol lớn nhất?",
    options: ["pentane-2,4-dione", "acetone", "acetaldehyde", "cyclohexanone"],
    answer: 0,
    explanation: "Pentane-2,4-dione có khoảng 76% enol nhờ liên hợp C=C–C=O và liên kết hydrogen nội phân tử. Acetone chỉ ≈ 1,5×10^{-4}%, cyclohexanone ≈ 1,2%, acetaldehyde gần như 100% keto.",
  },
  {
    level: "NHAN_BIET",
    stem: "Tổng hợp malonic ester (alkyl hoá, thuỷ phân, decarboxyl hoá) dùng để điều chế",
    options: ["acetic acid thế (RCH_2COOH)", "methyl ketone", "β-diketone", "alcohol bậc III"],
    answer: 0,
    explanation: "Diethyl malonate là đương lượng tổng hợp của ^-CH_2COOH: sau alkyl hoá, thuỷ phân và decarboxyl hoá thu RCH_2COOH hoặc RR′CHCOOH. Methyl ketone là sản phẩm của tổng hợp acetoacetic ester.",
  },
  // ---------- THÔNG HIỂU ----------
  {
    level: "THONG_HIEU",
    stem: "Trong enamine 1-(cyclohex-1-en-1-yl)pyrrolidine, nguyên tử carbon nào có tính nucleophile?",
    options: [
      "C của C=C không gắn với N (Cα của ketone ban đầu)",
      "C của C=C gắn với N",
      "C của vòng pyrrolidine gắn với N",
      "Không có carbon nào, chỉ N là nucleophile",
    ],
    answer: 0,
    explanation: "Cặp electron của N đẩy vào C=C (cộng hưởng C=N^+ – C^-), nên carbon xa N giàu electron. Đây là Cα của cyclohexanone ban đầu, giống vị trí phản ứng của enolate.",
  },
  {
    level: "THONG_HIEU",
    stem: "Halogen hoá methyl ketone trong base dư thường không dừng ở sản phẩm monohalogen vì",
    options: [
      "X hút electron làm Hα còn lại trên cùng carbon axit hơn",
      "X_2 phản ứng với HO^- tạo HOX mạnh hơn",
      "sản phẩm monohalogen tan kém nên tách khỏi dung dịch",
      "enolate tạo ra là base yếu hơn HO^-",
    ],
    answer: 0,
    explanation: "Nhóm X âm điện làm bền carbanion/enolate tạo ra, nên Hα còn lại bị tách nhanh hơn: thế liên tiếp đến CX_3. Trong acid thì ngược lại, X làm O khó proton hoá nên dừng được ở monohalogen.",
  },
  {
    level: "THONG_HIEU",
    stem: "Để (R)-2-methyl-1-phenylbutan-1-one trong dung dịch NaOH, hoạt tính quang học giảm dần về 0. Nguyên nhân là",
    options: [
      "tạo enolate (và enol) phẳng ở Cα, proton gắn lại từ hai phía như nhau",
      "nhóm phenyl quay tự do làm mất tính bất đối",
      "ketone bị khử thành alcohol không quang hoạt",
      "HO^- tấn công theo S_N2 làm nghịch đảo cấu hình",
    ],
    answer: 0,
    explanation: "Cα bất đối mang Hα. Khi tạo enolate/enol, Cα lai hoá sp^2 và phẳng; quay lại dạng keto, H gắn vào hai mặt với xác suất bằng nhau nên thu hỗn hợp racemic.",
  },
  {
    level: "THONG_HIEU",
    stem: "Cho natri enolate của ethyl acetoacetate tác dụng với tert-butyl bromide, sản phẩm hữu cơ chính sinh ra từ halide là",
    options: ["2-methylpropene", "ethyl 2-tert-butyl-3-oxobutanoate", "tert-butyl acetoacetate", "tert-butanol"],
    answer: 0,
    explanation: "Alkyl hoá là S_N2, không xảy ra ở carbon bậc III. Enolate đóng vai trò base, gây tách E2 tạo 2-methylpropene.",
  },
  {
    level: "THONG_HIEU",
    stem: "Acyl hoá anion của ethyl acetoacetate bằng acyl chloride được làm với NaH trong DMF, không dùng NaOEt trong EtOH, vì",
    options: [
      "acyl chloride phản ứng với ethanol tạo ester",
      "NaOEt không đủ mạnh để tách H của ethyl acetoacetate",
      "DMF làm tăng tính acid của acyl chloride",
      "trong EtOH sản phẩm bị decarboxyl hoá ngay",
    ],
    answer: 0,
    explanation: "Acyl chloride phản ứng nhanh với alcohol (tạo ester và HCl, đồng thời trung hoà ethoxide). Dung môi aprotic như DMF, DMSO tránh được điều này. NaOEt vẫn đủ mạnh vì pK_a ≈ 11.",
  },
  {
    level: "THONG_HIEU",
    stem: "Enamine từ cyclohexanone và pyrrolidine tác dụng với (1) CH_2=CHCH_2Br, (2) H_3O^+ cho sản phẩm là",
    options: [
      "2-(prop-2-en-1-yl)cyclohexan-1-one",
      "3-(prop-2-en-1-yl)cyclohexan-1-one",
      "1-(prop-2-en-1-yl)pyrrolidine",
      "cyclohexanone và pyrrolidine không đổi",
    ],
    answer: 0,
    explanation: "Cα của enamine tấn công allyl bromide (S_N2), tạo ion iminium; thuỷ phân trả lại C=O. Nhóm allyl gắn ở C2 (Cα).",
  },
  // ---------- VẬN DỤNG ----------
  {
    level: "VAN_DUNG",
    stem: "Để tổng hợp heptan-2-one từ ethyl acetoacetate (alkyl hoá một lần, thuỷ phân, decarboxyl hoá), cần dùng alkyl halide nào?",
    options: ["1-bromobutane", "1-bromopentane", "1-bromopropane", "2-bromobutane"],
    answer: 0,
    explanation: "Sản phẩm có dạng CH_3CO–CH_2–R. Heptan-2-one là CH_3CO–CH_2–CH_2CH_2CH_2CH_3, nên R = butyl: dùng 1-bromobutane (halide bậc I, phù hợp S_N2).",
  },
  {
    level: "VAN_DUNG",
    stem: "Tổng hợp 2-methylpentanoic acid từ diethyl malonate cần alkyl hoá lần lượt bằng",
    options: [
      "1-bromopropane và iodomethane",
      "1-bromobutane",
      "bromoethane (2 lần)",
      "2-bromopropane và iodomethane",
    ],
    answer: 0,
    explanation: "Sản phẩm R(R′)CH–COOH: 2-methylpentanoic acid là CH_3CH_2CH_2–CH(CH_3)–COOH, nên R = propyl, R′ = methyl. 1-bromobutane cho hexanoic acid; bromoethane 2 lần cho 2-ethylbutanoic acid.",
  },
  {
    level: "VAN_DUNG",
    stem: "2-Methylcyclohexanone tác dụng với (1) LDA, THF, −78 °C; (2) CH_3I. Sản phẩm chính là",
    options: ["2,6-dimethylcyclohexan-1-one", "2,2-dimethylcyclohexan-1-one", "1,2-dimethylcyclohexan-1-ol", "3-methylcyclohexan-1-one"],
    answer: 0,
    explanation: "LDA tạo enolate động học ở C6 (Cα ít nhóm thế, không mang CH_3). Enolate tấn công CH_3I theo S_N2, gắn CH_3 vào C6: 2,6-dimethylcyclohexan-1-one. Enolate nhiệt động mới cho sản phẩm 2,2-dimethyl.",
  },
  {
    level: "VAN_DUNG",
    stem: "Diethyl malonate + NaOEt (1 đương lượng) + 1,3-dibromopropane, sau đó thêm NaOEt; cuối cùng thuỷ phân và đun nóng. Sản phẩm là",
    options: ["cyclobutanecarboxylic acid", "cyclopentanecarboxylic acid", "pentanedioic acid", "hexanoic acid"],
    answer: 0,
    explanation: "Lần alkyl hoá đầu tạo (EtOOC)_2CH–CH_2CH_2CH_2Br. NaOEt tạo enolate, alkyl hoá nội phân tử: vòng gồm C malonate + 3 CH_2 = 4 cạnh. Thuỷ phân và decarboxyl hoá cho cyclobutanecarboxylic acid.",
  },
  // ---------- VẬN DỤNG CAO ----------
  {
    level: "VAN_DUNG_CAO",
    stem: "Ethyl acetoacetate → (1) NaOEt, (2) BrCH_2COOEt → X; X → (1) NaOH, đun; (2) H_3O^+, đun → Y. Y là",
    options: ["4-oxopentanoic acid", "3-oxopentanoic acid", "butanedioic acid", "pentane-2,4-dione"],
    answer: 0,
    explanation: "Alkyl hoá Cα bằng BrCH_2COOEt: CH_3CO–CH(CH_2COOEt)–COOEt. Thuỷ phân cả hai ester, decarboxyl hoá nhóm –COOH ở vị trí β so với C=O ketone: CH_3CO–CH_2–CH_2–COOH (4-oxopentanoic acid, một γ-keto acid). Nhóm –COOH còn lại ở vị trí γ nên không mất CO_2.",
  },
  {
    level: "VAN_DUNG_CAO",
    stem: "Valproic acid (2-propylpentanoic acid) được tổng hợp từ diethyl malonate theo trình tự nào?",
    options: [
      "(1) NaOEt; CH_3CH_2CH_2Br (2) t-BuOK; CH_3CH_2CH_2Br (3) HO^-, đun; H_3O^+, đun",
      "(1) NaOEt; CH_3CH_2CH_2Br (2) HO^-, đun; H_3O^+, đun (3) NaOEt; CH_3CH_2CH_2Br",
      "(1) NaOEt; (CH_3)_2CHBr (2) t-BuOK; (CH_3)_2CHBr (3) HO^-, đun; H_3O^+, đun",
      "(1) NaOEt; CH_3(CH_2)_6Br (2) HO^-, đun; H_3O^+, đun",
    ],
    answer: 0,
    explanation: "Sản phẩm (CH_3CH_2CH_2)_2CH–COOH cần gắn 2 nhóm propyl vào C malonate trước, rồi mới thuỷ phân và decarboxyl hoá. Nếu decarboxyl hoá trước (phương án 2) thì mất nhóm C=O thứ hai, Hα không còn đủ acid để alkyl hoá bằng NaOEt. Dùng 2-bromopropane cho nhánh isopropyl và bị tách E2; heptyl bromide cho nonanoic acid.",
  },
];
