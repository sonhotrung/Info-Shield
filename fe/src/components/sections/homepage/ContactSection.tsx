"use client";

import React, { useState } from "react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="py-16 md:py-20 bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary">
            Kết nối với chúng tôi
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-brand-navy">
            Liên hệ Info Shield
          </h2>
          <p className="mt-3 text-slate-600">
            Để lại email hoặc ghé thăm văn phòng Info Shield tại Trường Đại học Ngoại ngữ – ĐHQGHN (ULIS).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Bên trái: Biểu mẫu điền mail */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-brand-navy mb-1">Gửi email liên hệ</h3>
            <p className="text-sm text-slate-600 mb-5">
              Chúng tôi sẽ phản hồi qua email của bạn trong thời gian sớm nhất.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contactName" className="block text-xs font-bold text-brand-navy mb-1">
                  Họ và tên
                </label>
                <input
                  id="contactName"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label htmlFor="contactEmail" className="block text-xs font-bold text-brand-navy mb-1">
                  Email của bạn *
                </label>
                <input
                  id="contactEmail"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@ulis.vnu.edu.vn"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label htmlFor="contactMessage" className="block text-xs font-bold text-brand-navy mb-1">
                  Nội dung cần hỗ trợ *
                </label>
                <textarea
                  id="contactMessage"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Nhập câu hỏi, góp ý hoặc yêu cầu hợp tác..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-brand-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-brand-primary to-brand-teal shadow-md hover:opacity-95 transition"
              >
                Gửi email liên hệ
              </button>

              {sent && (
                <div
                  role="status"
                  className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold"
                >
                  Đã gửi thông tin liên hệ! Info Shield sẽ phản hồi qua email của bạn sớm nhất.
                </div>
              )}
            </form>
          </div>

          {/* Bên phải: Map ULIS ở trên + SĐT bên dưới bên phải */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex-1 min-h-[300px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100 relative">
              <iframe
                title="Bản đồ Trường Đại học Ngoại ngữ - ĐHQGHN (ULIS)"
                src="https://www.google.com/maps?q=Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+Ngo%E1%BA%A1i+ng%E1%BB%AF+-+%C4%90HQGHN,+S%E1%BB%91+2+Ph%E1%BA%A1m+V%C4%83n+%C4%90%E1%BB%93ng,+C%E1%BA%A7u+Gi%E1%BA%A5y,+H%C3%A0+N%E1%BB%99i&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[300px] border-0"
              />
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <a
                  href="https://maps.google.com/?q=Trường+Đại+học+Ngoại+ngữ+-+ĐHQGHN,+Số+2+Phạm+Văn+Đồng,+Cầu+Giấy,+Hà+Nội"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-brand-primary hover:underline inline-flex items-center gap-1.5"
                >
                  📍 Trường Đại học Ngoại ngữ – ĐHQGHN (ULIS) ↗
                </a>
                <p className="text-xs text-slate-600 mt-1">Số 2, Phạm Văn Đồng, Cầu Giấy, Hà Nội</p>
              </div>

              <div className="sm:text-right shrink-0">
                <span className="block text-xs font-semibold text-slate-500">Hotline / SĐT hỗ trợ</span>
                <a
                  href="tel:0987654321"
                  className="text-lg font-extrabold text-brand-navy hover:text-brand-primary transition"
                >
                  📞 0987 654 321
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
