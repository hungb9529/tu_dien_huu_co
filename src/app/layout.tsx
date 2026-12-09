import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Providers from "@/components/Providers";
import Link from "next/link";

const font = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"], variable: "--font-ui" });

export const metadata: Metadata = {
  title: { default: "Từ điển Hoá Hữu cơ", template: "%s · Từ điển Hoá Hữu cơ" },
  description: "Phản ứng, cơ chế và tác nhân Hoá Hữu cơ cho sinh viên sư phạm KHTN và học sinh chuyên Hoá. Nền tảng: Klein, Solomons, J. Smith, Clayden.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className={font.variable}>
        <Providers>
          <Header />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="container footer-inner">
              <div>
                <strong>Từ điển Hoá Hữu cơ</strong>
                <p>Website giáo dục dành cho sinh viên sư phạm KHTN và học sinh chuyên Hoá. Nội dung biên soạn dựa trên Klein (4e), Solomons (11e), J. Smith (3e) và Clayden (2e); mọi nhận định đều ghi mục tham khảo.</p>
              </div>
              <div className="footer-links">
                <Link href="/huu-co-2">Hữu cơ 2</Link>
                <Link href="/tac-nhan">Tra cứu tác nhân</Link>
                <Link href="/luyen-tap">Luyện tập</Link>
                <Link href="/gioi-thieu">Giới thiệu & nguồn</Link>
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
