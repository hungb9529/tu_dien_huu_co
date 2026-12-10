// Kiểu dữ liệu dùng chung cho bố cục "nhánh" của mọi chương.
// Chương → các nhánh (vd Aldehyde | Ketone) → mỗi nhánh 4 tab:
// Đặc điểm cấu tạo, tính chất vật lý, danh pháp | Điều chế | Tính chất hóa học | Luyện tập.
import type { Mechanism, Scene } from "@/lib/chem/types";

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
  key: string;
  title: string;
  color: string;
  /** nhóm chức hiển thị mờ trên ô nhánh, cú pháp chỉ số _2 */
  formula?: string;
  intro: Sub[];
  prep: Rxn[];
  chem: Rxn[];
  /** số thứ tự câu hỏi (order) dùng cho phần Luyện tập */
  quiz: number[];
}
