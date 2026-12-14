import React from "react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary">
            Kết nối với chúng tôi
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-brand-navy">
            Thông tin liên hệ Info Shield
          </h2>
          <p className="mt-3 text-slate-600">
            Đội ngũ hỗ trợ và tiếp nhận phản ánh luôn sẵn sàng lắng nghe qua nhiều kênh liên lạc.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-center">
            <div className="text-3xl mb-3" aria-hidden="true">📍</div>
            <h3 className="font-bold text-brand-navy mb-1">Địa chỉ văn phòng</h3>
            <p className="text-sm font-bold text-brand-primary mb-1">Số 2, Phạm Văn Đồng, Cầu Giấy, Hà Nội</p>
            <span className="text-xs text-slate-500">Khuôn viên Đại học Ngoại ngữ – ĐHQGHN</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-center">
            <div className="text-3xl mb-3" aria-hidden="true">📞</div>
            <h3 className="font-bold text-brand-navy mb-1">Hotline hỗ trợ 24/7</h3>
            <p className="text-sm font-bold text-brand-primary mb-1">
              <a href="tel:0987654321" className="hover:underline">
                0987 654 321
              </a>
            </p>
            <span className="text-xs text-slate-500">Tiếp nhận phản ánh khẩn cấp &amp; tư vấn</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-center">
            <div className="text-3xl mb-3" aria-hidden="true">✉️</div>
            <h3 className="font-bold text-brand-navy mb-1">Email chính thức</h3>
            <p className="text-sm font-bold text-brand-primary mb-1">
              <a href="mailto:contact@infoshield.vn" className="hover:underline">
                contact@infoshield.vn
              </a>
            </p>
            <span className="text-xs text-slate-500">Hợp tác truyền thông &amp; gửi tài liệu xác minh</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-center">
            <div className="text-3xl mb-3" aria-hidden="true">🌐</div>
            <h3 className="font-bold text-brand-navy mb-2">Kênh mạng xã hội</h3>
            <div className="flex justify-center flex-wrap gap-2 mb-1">
              <a href="#contact" className="px-2.5 py-1 rounded-md bg-blue-50 text-brand-primary text-xs font-bold">
                Facebook
              </a>
              <a href="#contact" className="px-2.5 py-1 rounded-md bg-blue-50 text-brand-primary text-xs font-bold">
                YouTube
              </a>
              <a href="#contact" className="px-2.5 py-1 rounded-md bg-blue-50 text-brand-primary text-xs font-bold">
                TikTok
              </a>
            </div>
            <span className="text-xs text-slate-500">Cập nhật tin cảnh báo mỗi ngày</span>
          </div>
        </div>
      </div>
    </section>
  );
}
