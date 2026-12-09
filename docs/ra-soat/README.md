# Rà soát nội dung chương 1 bằng Gemini

Đầu vào mỗi vòng: toàn bộ nội dung chữ (16 mục, chú thích từng mũi tên của 10 cơ chế, 20 câu hỏi) và ảnh mọi giai đoạn cơ chế.

## Vòng 1 — model gemini-3.5-flash-lite (các model Pro/Flash lớn lúc đó báo hết hạn mức hoặc quá tải)
| Gemini nêu | Đánh giá | Xử lý |
|---|---|---|
| DIBAL-H giai đoạn 2: O mang ⊕ là mâu thuẫn | Không đúng: O tạo 3 liên kết (C=O và O→Al) nên ⊕ là đúng điện tích hình thức | Thêm ghi chú giải thích điện tích ở giai đoạn này |
| Grignard: vị trí δ+/δ− | Hình đã đặt δ− trên C, δ+ trên Mg | Giữ nguyên |
| Imine/enamine giai đoạn 4: thiếu cặp e trên N | Cặp e đã vẽ nhưng bị đầu mũi tên và dấu điện tích che một phần | Đổi chiều cong mũi tên tách nước để không che |
| Wittig: 4 nhóm thế gây hiểu nhầm | Hợp lí một phần | Bổ sung ghi chú R″ có thể là H |

## Vòng 2 — model gemini-3.6-flash
| Gemini nêu | Đánh giá | Xử lý |
|---|---|---|
| DIBAL-H giai đoạn 2: cặp e trên O⁺ chỉ thấy 1 chấm | Đúng (một chấm bị nét liên kết đôi che) | Dời cặp e sang trái, dời dấu ⊕ lên trên |

Nhận xét chung vòng 2: kiến thức, danh pháp, đáp án và phân loại mức độ câu hỏi không phát hiện lỗi.
