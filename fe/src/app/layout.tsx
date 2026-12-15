import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Info Shield | Bảo vệ niềm tin bằng sự thật",
  icons: { icon: "/img/info-shield-mark.png" },
  description:
    "Info Shield - Nền tảng cộng đồng chia sẻ thông tin chính xác, kiểm chứng tin tức bằng AI và nâng cao kỹ năng phòng chống tin giả cho sinh viên.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${beVietnamPro.variable} antialiased bg-brand-bg text-brand-navy`}>
        {children}
      </body>
    </html>
  );
}
