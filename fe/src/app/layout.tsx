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
  icons: { icon: "/img/info-shield-mark.png?v=2" },
  description:
    "INFO SHIELD - Cộng đồng chia sẻ thông tin, phòng chống tin giả và rèn kỹ năng kiểm chứng cho sinh viên. Dự án của Nhóm 40 - FLF1007 tại ULIS.",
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
