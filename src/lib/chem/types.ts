// Kiểu dữ liệu mô tả cấu trúc hoá học và cơ chế (lưu dạng JSON trong CSDL)

export type Align = "c" | "l" | "r";

export interface Atom {
  id: string;
  x: number;
  y: number;
  /** Nhãn hiển thị; bỏ trống = đỉnh carbon của công thức khung */
  label?: string;
  /** Ký tự nào của nhãn nằm đúng toạ độ nguyên tử: c = giữa, l = ký tự đầu, r = ký tự cuối */
  al?: Align;
  /** Điện tích hình thức: "+" | "-" ; hoặc điện tích riêng phần "δ+" | "δ-" */
  charge?: string;
  /** Góc (độ, 0 = sang phải, 90 = lên trên) đặt điện tích */
  ca?: number;
  /** Khoảng cách đặt điện tích (px) */
  cd?: number;
  /** Các góc đặt cặp electron tự do */
  lp?: number[];
  color?: string;
}

export interface Bond {
  id?: string;
  a: string;
  b: string;
  /** 1, 2, 3; 0.5 = liên kết đang hình thành/đứt (nét đứt) */
  o?: number;
  /** wedge | hash */
  s?: "wedge" | "hash";
  color?: string;
}

export interface SceneText {
  x: number;
  y: number;
  /** Cú pháp: _3 hoặc _{...} cho chỉ số dưới; ^+ hoặc ^{...} cho chỉ số trên */
  t: string;
  size?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  italic?: boolean;
  bold?: boolean;
}

export interface RxnArrow {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  kind?: "fwd" | "eq" | "res" | "retro";
  above?: string;
  below?: string;
}

export interface Scene {
  w: number;
  h: number;
  atoms: Atom[];
  bonds: Bond[];
  texts?: SceneText[];
  rxn?: RxnArrow[];
}

export type ArrowEnd =
  | { lp: string; ang: number }
  | { bond: string }
  | { atom: string }
  | { mid: [string, string] }
  | { pt: [number, number] };

export interface EArrow {
  from: ArrowEnd;
  to: ArrowEnd;
  /** Độ cong (px), dấu xác định phía cong */
  bend?: number;
  /** Mũi tên nửa (1 electron) */
  half?: boolean;
  /** Mũi tên này làm gì */
  action: string;
  /** Cặp electron / tác nhân đến từ đâu */
  source: string;
}

export interface MechStep {
  title: string;
  scene: Scene;
  arrows: EArrow[];
  note?: string;
}

export interface Mechanism {
  title: string;
  conditions?: string;
  steps: MechStep[];
  final?: { title: string; scene: Scene; note?: string };
}

export interface Reagent {
  name: string;
  formula?: string;
  role: string;
  notes: string;
}
