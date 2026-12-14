import React from "react";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-200 pt-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10">
        <div>
          <div className="flex flex-col leading-tight">
            <strong className="text-lg font-extrabold tracking-wide text-white">INFO SHIELD</strong>
            <small className="text-xs font-semibold text-teal-400">
              Kiểm chứng sự thật – Bảo vệ niềm tin số
            </small>
          </div>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            Nền tảng cộng đồng hỗ trợ nhận diện, cảnh báo và phòng chống tin giả trên không gian mạng dành cho sinh viên và người dùng Việt Nam.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Điều hướng</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="#hero" className="hover:text-white transition">Trang chủ</a></li>
            <li><a href="#benefits" className="hover:text-white transition">Lợi ích</a></li>
            <li><a href="#check-ai" className="hover:text-white transition">Check AI</a></li>
            <li><a href="#news" className="hover:text-white transition">Tin cảnh báo</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Chính sách &amp; Hỗ trợ</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="#participate" className="hover:text-white transition">Hỏi đáp cùng chuyên gia</a></li>
            <li><a href="#news" className="hover:text-white transition">Quy trình xác thực tin tức</a></li>
            <li><a href="#contact" className="hover:text-white transition">Chính sách bảo mật</a></li>
            <li><a href="#contact" className="hover:text-white transition">Tư vấn 24/7</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Liên hệ nhanh</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>📍 Số 2, Phạm Văn Đồng, Cầu Giấy, HN</li>
            <li>📞 0987 654 321</li>
            <li>✉️ contact@infoshield.vn</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>© 2026 Info Shield. Phát triển vì cộng đồng mạng an toàn &amp; minh bạch.</span>
          <a href="#hero" className="text-white font-semibold hover:underline">
            Lên đầu trang ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
