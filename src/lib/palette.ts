/** Màu cho từng nhóm nội dung, dùng chung giữa các trang */
export const PALETTE = ["#1f3a68", "#0f766e", "#b45309", "#7c3aed", "#be123c", "#0369a1", "#4d7c0f", "#c2410c"];
export const colorAt = (i: number) => PALETTE[i % PALETTE.length];
