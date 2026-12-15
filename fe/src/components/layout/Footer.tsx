import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-200 pt-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10">
        <div>
          <div className="flex flex-col leading-tight">
            <strong className="text-lg font-extrabold tracking-wide text-white">INFO SHIELD</strong>
            <small className="text-xs font-semibold text-teal-400">
              Bảo vệ niềm tin bằng sự thật
            </small>
          </div>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            Nền tảng cộng đồng hỗ trợ nhận diện, cảnh báo và phòng chống tin giả trên không gian mạng dành cho sinh viên và người dùng Việt Nam.
          </p>

          {/* Social Icons: FB, IG, YTB, TikTok */}
          <div className="mt-4 flex items-center gap-2.5">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Info Shield"
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white grid place-items-center transition"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
              </svg>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Info Shield"
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-pink-600 text-slate-200 hover:text-white grid place-items-center transition"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.15 1.45a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
              </svg>
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube Info Shield"
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-red-600 text-slate-200 hover:text-white grid place-items-center transition"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.25 3.6-6.25 3.6Z" />
              </svg>
            </a>

            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok Info Shield"
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-600 text-slate-200 hover:text-white grid place-items-center transition"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.88-2.89c.28 0 .54.04.8.1V9.37a6.33 6.33 0 0 0-.8-.05A6.34 6.34 0 1 0 15.83 15.7V8.77a8.18 8.18 0 0 0 4.76 1.52V6.84c-.34 0-.67-.05-1-.15Z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Điều hướng</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link href="/" className="hover:text-white transition">Trang chủ</Link></li>
            <li><Link href="/about" className="hover:text-white transition">Về chúng tôi</Link></li>
            <li><Link href="/news" className="hover:text-white transition">Tin tức</Link></li>
            <li><Link href="/rate" className="hover:text-white transition">Đánh giá</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Liên hệ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Chính sách &amp; Hỗ trợ</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link href="/#participate" className="hover:text-white transition">Hỏi đáp cùng chuyên gia</Link></li>
            <li><Link href="/news" className="hover:text-white transition">Quy trình xác thực tin tức</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Chính sách bảo mật</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Tư vấn 24/7</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Liên hệ nhanh</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>Địa chỉ: Số 2, Phạm Văn Đồng, Cầu Giấy, Hà Nội</li>
            <li>Điện thoại: 0972927353</li>
            <li>Email: quanghuynh.vqh@gmail.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>© 2026 Info Shield. Phát triển vì cộng đồng mạng an toàn &amp; minh bạch.</span>
          <a href="#top" className="text-white font-semibold hover:underline">
            Lên đầu trang ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
