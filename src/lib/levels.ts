export const LEVELS = {
  NHAN_BIET: { label: "Nhận biết", short: "NB", color: "#2563eb" },
  THONG_HIEU: { label: "Thông hiểu", short: "TH", color: "#0d9488" },
  VAN_DUNG: { label: "Vận dụng", short: "VD", color: "#d97706" },
  VAN_DUNG_CAO: { label: "Vận dụng cao", short: "VDC", color: "#dc2626" },
} as const;
export type LevelKey = keyof typeof LEVELS;
export const LEVEL_ORDER: LevelKey[] = ["NHAN_BIET", "THONG_HIEU", "VAN_DUNG", "VAN_DUNG_CAO"];
