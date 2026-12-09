import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Providers from "@/components/Providers";

const font = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"], variable: "--font-ui" });

export const metadata: Metadata = {
  title: { default: "Hóa học hữu cơ", template: "%s · Hóa học hữu cơ" },
  description: "Phản ứng, cơ chế và tác nhân Hóa học hữu cơ cho sinh viên sư phạm KHTN và học sinh chuyên Hoá.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className={font.variable}>
        <Providers>
          <Header />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="container footer-inner">Hóa học hữu cơ · <a href="/chinh-sach">Quyền riêng tư</a></div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
