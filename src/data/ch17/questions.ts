import type { QuestionSeed } from "../ch16/questions";

// 20 câu: 8 nhận biết, 6 thông hiểu, 4 vận dụng, 2 vận dụng cao.
// Số thứ tự (1–20) được dùng trong branches.ts để chọn câu cho phần Luyện tập của từng nhánh.
export const questions17: QuestionSeed[] = [
  // ---------- NHẬN BIẾT ----------
  {
    level: "NHAN_BIET",
    stem: "Tên IUPAC của CH_3CH_2CH(CH_3)COOH là",
    options: ["2-methylbutanoic acid", "3-methylbutanoic acid", "2-methylpropanoic acid", "pentanoic acid"],
    answer: 0,
    explanation: "Mạch chính 4 C tính cả C của –COOH (C1); nhóm CH_3 ở C2 → 2-methylbutanoic acid.",
  },
  {
    level: "NHAN_BIET",
    stem: "Benzoic acid và phenol đều ít tan trong nước. Dung dịch nào hoà tan được benzoic acid nhưng không hoà tan phenol?",
    options: ["NaOH loãng", "NaHCO_3 loãng", "HCl loãng", "Nước nóng"],
    answer: 1,
    explanation: "Carboxylic acid (pK_a 4–5) mạnh hơn H_2CO_3 nên phản ứng với NaHCO_3 tạo muối tan và CO_2; phenol (pK_a ≈ 10) yếu hơn nên không phản ứng. NaOH hoà tan cả hai.",
  },
  {
    level: "NHAN_BIET",
    stem: "Acetyl chloride tác dụng với ammonia dư tạo sản phẩm hữu cơ là",
    options: ["CH_3CONH_2", "CH_3COONH_4", "CH_3CN", "CH_3CH_2NH_2"],
    answer: 0,
    explanation: "Thế acyl: NH_3 thay Cl tạo acetamide; NH_3 dư nhận HCl tạo NH_4Cl.",
  },
  {
    level: "NHAN_BIET",
    stem: "Acetic anhydride tác dụng với ethanol tạo ra",
    options: ["ethyl acetate và acetic acid", "ethyl acetate và nước", "hai phân tử ethyl acetate", "acetic acid và ethene"],
    answer: 0,
    explanation: "Ethanol thế một nhóm acyl, nhóm rời là ion acetate nên sản phẩm phụ là CH_3COOH.",
  },
  {
    level: "NHAN_BIET",
    stem: "Đun nóng CH_3CH_2C≡N với dung dịch H_3O^+ thu được sản phẩm hữu cơ chính là",
    options: ["propanoic acid", "propanal", "propan-1-amine", "propan-1-ol"],
    answer: 0,
    explanation: "Thuỷ phân hoàn toàn nitrile trong acid: –C≡N → –COOH (qua amide), N chuyển thành NH_4^+.",
  },
  {
    level: "NHAN_BIET",
    stem: "Điều kiện thường dùng cho phản ứng ester hoá Fischer là",
    options: ["Alcohol dư, xúc tác H_2SO_4 đặc, đun nóng", "NaOH, H_2O, đun nóng", "LiAlH_4 trong ether khan", "SOCl_2 rồi pyridine"],
    answer: 0,
    explanation: "Ester hoá Fischer là phản ứng thuận nghịch có xúc tác acid; dùng dư alcohol để cân bằng chuyển về phía ester.",
  },
  {
    level: "NHAN_BIET",
    stem: "Thứ tự khả năng phản ứng với nucleophile giảm dần là",
    options: ["acyl chloride > anhydride > ester > amide", "amide > ester > anhydride > acyl chloride", "ester > acyl chloride > amide > anhydride", "anhydride > acyl chloride > amide > ester"],
    answer: 0,
    explanation: "Nhóm rời càng là base yếu thì tách càng dễ: Cl^- > RCOO^- > RO^- > R_2N^-.",
  },
  {
    level: "NHAN_BIET",
    stem: "Chất nào có nhiệt độ sôi cao nhất?",
    options: ["acetamide", "N,N-dimethylacetamide", "acetyl chloride", "ethyl acetate"],
    answer: 0,
    explanation: "Acetamide (s 221 °C) có H trên N nên tạo liên kết hydrogen mạnh giữa các phân tử. N,N-dimethylacetamide (166 °C), ethyl acetate (77 °C), acetyl chloride (51 °C) không tạo được.",
  },

  // ---------- THÔNG HIỂU ----------
  {
    level: "THONG_HIEU",
    stem: "Ester hoá Fischer giữa acetic acid và ethanol đánh dấu CH_3CH_2^{18}OH. Nguyên tử ^{18}O nằm ở",
    options: ["nhóm –OCH_2CH_3 của ester", "nhóm C=O của ester", "phân tử nước", "chia đều giữa ester và nước"],
    answer: 0,
    explanation: "O của alcohol tấn công C carbonyl và ở lại trong ester; nhóm –OH của acid bị tách ra dưới dạng nước.",
  },
  {
    level: "THONG_HIEU",
    stem: "Từ 1-bromobutane, dãy phản ứng nào cho pentanoic acid?",
    options: ["(1) NaCN; (2) H_3O^+, đun nóng", "(1) NaOH; (2) KMnO_4", "(1) Mg, Et_2O; (2) HCHO; (3) H_3O^+", "(1) NaCN; (2) LiAlH_4"],
    answer: 0,
    explanation: "S_N2 với CN^- tăng mạch thêm 1 C tạo pentanenitrile, thuỷ phân thành pentanoic acid. Dãy 2 cho butanoic acid; dãy 3 cho pentan-1-ol; dãy 4 cho pentan-1-amine.",
  },
  {
    level: "THONG_HIEU",
    stem: "Acyl chloride phản ứng với nucleophile mạnh hơn anhydride vì",
    options: [
      "Cl^- là base yếu hơn RCOO^-, nên là nhóm rời tốt hơn",
      "Cl có kích thước nhỏ hơn O",
      "acyl chloride có liên kết hydrogen giữa các phân tử",
      "anhydride có hai nhóm C=O nên C acyl kém δ+",
    ],
    answer: 0,
    explanation: "Ở giai đoạn tách, nhóm rời càng là base yếu càng dễ tách. HCl là acid mạnh hơn RCOOH nên Cl^- là base yếu hơn RCOO^-.",
  },
  {
    level: "THONG_HIEU",
    stem: "Điều chế amide từ acyl chloride và amine, người ta dùng ít nhất 2 đương lượng amine vì",
    options: [
      "một đương lượng amine trung hoà HCl sinh ra",
      "cần hai phân tử amine cộng vào C=O",
      "amine dư làm dung môi hoà tan acyl chloride",
      "amine dư khử sản phẩm amide",
    ],
    answer: 0,
    explanation: "Nếu không có base, HCl proton hoá amine thành RNH_3^+ không còn tính nucleophile. Có thể thay amine dư bằng pyridine hoặc NaOH.",
  },
  {
    level: "THONG_HIEU",
    stem: "Phản ứng nào tạo ketone?",
    options: [
      "RC≡N + R′MgBr, sau đó H_3O^+",
      "RCOOR′ + R″MgBr dư, sau đó H_3O^+",
      "RC≡N + LiAlH_4, sau đó H_2O",
      "RCOOR′ + LiAlH_4, sau đó H_3O^+",
    ],
    answer: 0,
    explanation: "Grignard cộng một lần vào nitrile tạo anion imine, thuỷ phân cho ketone. Ester + Grignard dư cho alcohol bậc III; LiAlH_4 khử nitrile thành amine, ester thành alcohol.",
  },
  {
    level: "THONG_HIEU",
    stem: "Amide kém hoạt động hơn ester trong phản ứng thế acyl vì",
    options: [
      "N kém âm điện hơn O nên cặp electron của N liên hợp mạnh với C=O, và R_2N^- là nhóm rời rất kém",
      "amide có khối lượng phân tử lớn hơn",
      "amide không có nhóm C=O",
      "amide tạo liên kết hydrogen với nucleophile",
    ],
    answer: 0,
    explanation: "Liên hợp N–C=O làm giảm δ+ của C acyl; đồng thời R_2N^- là base rất mạnh (pK_a amine ≈ 35) nên khó tách.",
  },

  // ---------- VẬN DỤNG ----------
  {
    level: "VAN_DUNG",
    stem: "Chất nào bị decarboxyl hoá khi đun nóng nhẹ (khoảng 100–150 °C)?",
    options: ["3-oxobutanoic acid", "butanoic acid", "4-oxopentanoic acid", "benzoic acid"],
    answer: 0,
    explanation: "β-keto acid tách CO_2 qua trạng thái chuyển tiếp vòng 6 cạnh, tạo enol rồi acetone. 4-oxopentanoic acid là γ-keto acid, không tạo được vòng 6 cạnh như vậy.",
  },
  {
    level: "VAN_DUNG",
    stem: "Cho chuỗi: C_6H_5CH_2Br → (NaCN) A → (H_3O^+, đun nóng) B → (SOCl_2) C → (NH_3 dư) D. D là",
    options: ["2-phenylacetamide (C_6H_5CH_2CONH_2)", "benzamide (C_6H_5CONH_2)", "phenylacetonitrile (C_6H_5CH_2CN)", "2-phenylethan-1-amine (C_6H_5CH_2CH_2NH_2)"],
    answer: 0,
    explanation: "A: C_6H_5CH_2CN; B: C_6H_5CH_2COOH; C: C_6H_5CH_2COCl; D: C_6H_5CH_2CONH_2.",
  },
  {
    level: "VAN_DUNG",
    stem: "Trong phản ứng giữa acetic anhydride và methylamine, thứ tự các giai đoạn đúng là",
    options: [
      "N cộng vào C acyl tạo trung gian tứ diện → tách CH_3COO^- → tách proton khỏi N",
      "CH_3COO^- tách ra tạo cation acylium → N cộng vào → tách proton",
      "N tấn công và CH_3COO^- tách ra đồng thời (một giai đoạn như S_N2)",
      "Tách proton khỏi N → N cộng vào C=O → proton hoá O^-",
    ],
    answer: 0,
    explanation: "Thế acyl theo cơ chế cộng – tách: trung gian tứ diện tạo thành trước, sau đó tái tạo C=O và đẩy nhóm rời ra, cuối cùng base tách H^+.",
  },
  {
    level: "VAN_DUNG",
    stem: "Đun nóng methyl 4-aminobutanoate (H_2NCH_2CH_2CH_2COOCH_3) thu được",
    options: ["γ-butyrolactam (pyrrolidin-2-one) và CH_3OH", "γ-butyrolactone và CH_3NH_2", "4-aminobutanoic acid và CH_3OH", "but-3-enoic acid và CH_3NH_2"],
    answer: 0,
    explanation: "Nhóm –NH_2 tấn công C của ester trong cùng phân tử (thế acyl nội phân tử), tách CH_3O^- tạo vòng amide 5 cạnh.",
  },

  // ---------- VẬN DỤNG CAO ----------
  {
    level: "VAN_DUNG_CAO",
    stem: "Cho chuỗi: propanoic acid → (C_2H_5OH, H_2SO_4, đun nóng) A → (1) C_6H_5MgBr dư; (2) H_3O^+ → B. B là",
    options: ["1,1-diphenylpropan-1-ol", "1-phenylpropan-1-one", "1-phenylpropan-1-ol", "2-phenylbutan-2-ol"],
    answer: 0,
    explanation: "A là ethyl propanoate. Grignard cộng – tách tạo 1-phenylpropan-1-one, ketone này cộng tiếp C_6H_5MgBr thứ hai, thuỷ phân cho CH_3CH_2C(OH)(C_6H_5)_2.",
  },
  {
    level: "VAN_DUNG_CAO",
    stem: "Ester X (C_6H_12O_2) bị thuỷ phân trong NaOH, acid hoá thu acid Y và alcohol Z. Oxi hoá Z bằng H_2CrO_4 thu được chính Y. X là",
    options: ["propyl propanoate", "isopropyl propanoate", "ethyl butanoate", "butyl acetate"],
    answer: 0,
    explanation: "Y và Z có cùng mạch C và Z là alcohol bậc I: Z = propan-1-ol, Y = propanoic acid → X = CH_3CH_2COOCH_2CH_2CH_3. Isopropyl alcohol bị oxi hoá thành acetone, không phải acid.",
  },
];
