"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ParticipateSection() {
  const [repName, setRepName] = useState("");
  const [repEmail, setRepEmail] = useState("");
  const [repLink, setRepLink] = useState("");
  const [repType, setRepType] = useState("");
  const [repDetail, setRepDetail] = useState("");
  const [reportMessage, setReportMessage] = useState("");

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ticketId = `IS-${Math.floor(1000 + Math.random() * 9000)}`;
    setReportMessage(
      `Đã tiếp nhận phản ánh (Mã hồ sơ: ${ticketId}). Cảm ơn ${repName.trim()} đã chung tay bảo vệ cộng đồng khỏi tin giả!`
    );
    setRepName("");
    setRepEmail("");
    setRepLink("");
    setRepType("");
    setRepDetail("");
  };

  return (
    <section id="participate" className="py-16 md:py-20 bg-[#FFF0F3] border-t border-[#E11D48]/20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1E293B]">
            Phản ánh tin giả, tin nghi vấn
          </h2>
          <p className="mt-3 text-slate-600">
            Phát hiện bài viết sai sự thật, đường link lừa đảo hoặc video Deepfake? Gửi ngay thông tin để Info Shield
            kiểm chứng và cảnh báo tới cộng đồng. Với liên hệ trực tiếp, hãy{" "}
            <Link href="/contact" className="font-bold text-[#E11D48] hover:underline">
              xem thông tin Nhóm 40
            </Link>
            .
          </p>
        </div>

        <div className="bg-white border border-slate-200 p-6 sm:p-8">
          <form onSubmit={handleReportSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="repName" className="block text-xs font-bold text-[#1E293B] mb-1">
                  Họ và tên *
                </label>
                <input
                  id="repName"
                  type="text"
                  required
                  value={repName}
                  onChange={(e) => setRepName(e.target.value)}
                  placeholder="Trần Thị B"
                  className="w-full px-3.5 py-2.5 border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#E11D48]"
                />
              </div>
              <div>
                <label htmlFor="repEmail" className="block text-xs font-bold text-[#1E293B] mb-1">
                  Email liên hệ *
                </label>
                <input
                  id="repEmail"
                  type="email"
                  required
                  value={repEmail}
                  onChange={(e) => setRepEmail(e.target.value)}
                  placeholder="contact@example.com"
                  className="w-full px-3.5 py-2.5 border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#E11D48]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="repLink" className="block text-xs font-bold text-[#1E293B] mb-1">
                Đường link bài viết / Nguồn tin nghi vấn *
              </label>
              <input
                id="repLink"
                type="url"
                required
                value={repLink}
                onChange={(e) => setRepLink(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2.5 border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#E11D48]"
              />
            </div>

            <div>
              <label htmlFor="repType" className="block text-xs font-bold text-[#1E293B] mb-1">
                Loại thông tin phản ánh *
              </label>
              <select
                id="repType"
                required
                value={repType}
                onChange={(e) => setRepType(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-300 text-sm bg-white text-[#1E293B] focus:outline-none focus:border-[#E11D48]"
              >
                <option value="">-- Chọn phân loại --</option>
                <option value="Giả mạo cơ quan, trường học">Giả mạo cơ quan, trường học</option>
                <option value="Lừa đảo tài chính / học bổng">Lừa đảo tài chính / học bổng</option>
                <option value="Tin sai sự thật gây hoang mang">Tin sai sự thật gây hoang mang</option>
                <option value="Hình ảnh / Video Deepfake">Hình ảnh / Video cắt ghép Deepfake</option>
              </select>
            </div>

            <div>
              <label htmlFor="repDetail" className="block text-xs font-bold text-[#1E293B] mb-1">
                Nội dung phản ánh *
              </label>
              <textarea
                id="repDetail"
                rows={4}
                required
                value={repDetail}
                onChange={(e) => setRepDetail(e.target.value)}
                placeholder="Mô tả ngắn gọn nội dung nghi vấn hoặc lý do cần kiểm chứng..."
                className="w-full px-3.5 py-2.5 border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#E11D48]"
              />
            </div>

            <button type="submit" className="brand-button w-full">
              Gửi phản ánh kiểm chứng
            </button>

            {reportMessage && (
              <div
                role="status"
                className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold"
              >
                {reportMessage}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
