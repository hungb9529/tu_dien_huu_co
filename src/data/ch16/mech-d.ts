import type { Mechanism } from "@/lib/chem/types";
import { at, bd, carbonyl, NEW, scene, tetra, tx } from "@/lib/chem/build";

/* ================= Hydrate (xúc tác base) ================= */
export const mechHydrate: Mechanism = {
  title: "Cộng nước vào aldehyde (xúc tác base)",
  conditions: "H_2O, lượng nhỏ HO^-",
  steps: [
    {
      title: "Ion hydroxide tấn công carbon carbonyl",
      note: "H_2O là nucleophile yếu; trong môi trường base, HO^- là nucleophile mạnh hơn nhiều nên phản ứng nhanh hơn.",
      scene: scene(
        520, 220,
        at("Hh", 70, 125, "H"),
        at("Oh", 112, 125, "O", { charge: "-", ca: 90, cd: 15, lp: [0, 220], color: NEW }),
        bd("Hh", "Oh"),
        carbonyl("k", 300, 140, "R", "H"),
      ),
      arrows: [
        {
          from: { lp: "Oh", ang: 0 }, to: { atom: "kC" }, bend: -35,
          action: "Cặp electron tự do trên O của HO^- tạo liên kết C–O với carbon carbonyl.",
          source: "Cặp electron không liên kết trên O mang điện tích âm của ion hydroxide (từ base thêm vào).",
        },
        {
          from: { bond: "kC-kO" }, to: { atom: "kO" }, bend: 22,
          action: "Electron π của C=O chuyển về O, tạo alkoxide tứ diện.",
          source: "Electron π của liên kết C=O.",
        },
      ],
    },
    {
      title: "Alkoxide lấy proton của nước",
      scene: scene(
        520, 220,
        tetra("t", 150, 125, { label: "O", o: { charge: "-", ca: 145, cd: 17, lp: [10, 100, 190] } }, "R", "H", { label: "OH", o: { color: NEW } }),
        at("wH", 250, 81, "H"), at("wO", 288, 81, "O", { lp: [20, 100] }), at("wH2", 310, 55, "H"),
        bd("wH", "wO"), bd("wO", "wH2"),
      ),
      arrows: [
        {
          from: { lp: "tU", ang: 10 }, to: { atom: "wH" }, bend: -22,
          action: "O^- nhận proton từ H_2O, tạo nhóm –OH thứ hai.",
          source: "Cặp electron tự do của O^- (alkoxide). H^+ lấy từ phân tử nước (dung môi).",
        },
        {
          from: { bond: "wH-wO" }, to: { atom: "wO" }, bend: 18,
          action: "Cặp electron liên kết H–O ở lại trên O: tái tạo ion HO^- (xúc tác được hoàn trả).",
          source: "Electron liên kết σ H–O của nước.",
        },
      ],
    },
  ],
  final: {
    title: "Sản phẩm: hydrate (gem-diol)",
    scene: scene(520, 220, tetra("t", 170, 120, "OH", "R", "H", { label: "OH", o: { color: NEW } }), tx(320, 125, "+  HO^- (tái tạo)", { size: 15 })),
    note: "Phản ứng thuận nghịch, cân bằng thường lệch về aldehyde. Trong môi trường acid, H^+ proton hoá O carbonyl trước rồi H_2O mới tấn công.",
  },
};
