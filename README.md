# Từ điển Hoá Hữu cơ (Hữu cơ 2)

Website giáo dục về phản ứng, cơ chế và tác nhân Hoá Hữu cơ cho sinh viên sư phạm KHTN và học sinh chuyên Hoá. Trình tự chương theo Solomons 11e (Hữu cơ 2 bắt đầu từ chương 16), đối chiếu Klein 4e, Smith 3e, Clayden 2e.

## Tính năng
- Trang chủ kiểu từ điển: ô tìm kiếm lớn, thẻ phần/chương, mục từ nổi bật.
- Mỗi phản ứng là một **mục từ**: tóm tắt, sơ đồ tổng quát, bảng tác nhân và đặc điểm, lí thuyết, ví dụ, tài liệu tham khảo.
- **Cơ chế động**: mũi tên cong mảnh vẽ bằng SVG, mỗi lần nhấp hiện một mũi tên kèm chú thích "mũi tên làm gì" và "electron/tác nhân đến từ đâu". Phím ← → để lùi/tiến.
- Trắc nghiệm củng cố theo 4 mức độ (nhận biết, thông hiểu, vận dụng, vận dụng cao), có lời giải, lưu lịch sử khi đăng nhập.
- Đăng nhập Google và Facebook (NextAuth).
- Trang quản trị `/quan-tri`: sửa chương, mục, cơ chế (JSON có xem trước trực tiếp), câu hỏi, phân quyền người dùng.

## Công nghệ
Next.js 15 (App Router) · Prisma 6 + PostgreSQL · NextAuth 4 · Tailwind 4 (CSS tự viết).

## Chạy trên máy
```bash
npm install
cp .env.example .env        # điền DATABASE_URL, đặt DEV_LOGIN="1" để đăng nhập thử
npx prisma migrate deploy
npm run db:seed             # nạp nội dung chương 1
npm run dev
```

## Triển khai miễn phí (Vercel + Neon)
1. Trong project Vercel: Storage → Create Database → Neon. Vercel tự thêm `DATABASE_URL` (pooled) và `DATABASE_URL_UNPOOLED` (direct) mà Prisma dùng.
2. Trên [Vercel](https://vercel.com/new) chọn *Import* repository này.
3. Thêm biến môi trường như `.env.example` (không bật `DEV_LOGIN`). Nếu không đặt `NEXTAUTH_SECRET`, web tự suy ra khoá bí mật từ `DATABASE_URL`; nên đặt riêng khi có thể.
4. Deploy. Lệnh build tự chạy `prisma migrate deploy` và nạp nội dung chương 1 nếu CSDL còn trống (không ghi đè nội dung đã sửa trong trang quản trị).

### Tạo khoá đăng nhập Google
1. Vào Google Cloud Console → APIs & Services → Credentials → *Create credentials* → *OAuth client ID* → loại *Web application*.
2. *Authorized redirect URI*: `https://<ten-mien>/api/auth/callback/google`.
3. Chép Client ID/Secret vào `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.

### Tạo khoá đăng nhập Facebook
1. Vào Meta for Developers → *Create App* → chọn *Authenticate and request data from users with Facebook Login*.
2. Facebook Login → Settings → *Valid OAuth Redirect URIs*: `https://<ten-mien>/api/auth/callback/facebook`.
3. App settings → Basic: chép App ID/App Secret vào `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET`. Chuyển app sang chế độ *Live* để người khác đăng nhập được.

## Cấu trúc nội dung
- `src/data/ch16/` – nội dung gốc chương 1 (mục, cơ chế, câu hỏi), dùng để nạp CSDL.
- `src/components/chem/` – bộ vẽ công thức (`ChemScene`) và trình chiếu cơ chế (`MechanismPlayer`).
- `scripts/gemini-review.mjs` – rà soát nội dung bằng Gemini (cần `GEMINI_API_KEY` trong biến môi trường, không lưu vào repo).
- `scripts/preview.tsx` – xuất ảnh xem trước các bước cơ chế.

## Quy ước cú pháp trong nội dung
`H_2O` → H₂O, `H_3O^+` → H₃O⁺, `^{2+}` → nhóm chỉ số trên, `**đậm**`, `*nghiêng*`.
