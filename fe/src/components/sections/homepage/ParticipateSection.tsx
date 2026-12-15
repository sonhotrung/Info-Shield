"use client";

import React, { useState } from "react";
import Link from "next/link";
import { workshop } from "@/data/project";

export default function ParticipateSection() {
  const [activeTab, setActiveTab] = useState<"register" | "report">("register");

  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regOrg, setRegOrg] = useState("");
  const [regNote, setRegNote] = useState("");
  const [activityMessage, setActivityMessage] = useState("");

  const [repName, setRepName] = useState("");
  const [repEmail, setRepEmail] = useState("");
  const [repLink, setRepLink] = useState("");
  const [repType, setRepType] = useState("");
  const [repDetail, setRepDetail] = useState("");
  const [reportMessage, setReportMessage] = useState("");

  const handleActivitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActivityMessage("Bạn đã hoàn tất biểu mẫu thử. Dữ liệu chỉ dùng để xem trước trên trang này.");
    setRegName("");
    setRegPhone("");
    setRegEmail("");
    setRegOrg("");
    setRegNote("");
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReportMessage("Bạn đã hoàn tất biểu mẫu phản ánh thử. Dữ liệu chỉ dùng để xem trước trên trang này.");
    setRepName("");
    setRepEmail("");
    setRepLink("");
    setRepType("");
    setRepDetail("");
  };

  return (
    <section id="participate" className="py-16 md:py-20 bg-brand-primary text-brand-navy">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Workshop và phản ánh tin nghi vấn
          </h2>
          <p className="mt-3 text-white/95">
            Tìm hiểu workshop và thử biểu mẫu gửi thông tin cần kiểm chứng. Với liên hệ thực tế, hãy{" "}
            <Link href="/contact" className="font-bold text-white underline">trao đổi với Nhóm 40</Link>.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 gap-1.5 mb-6" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "register"}
            onClick={() => setActiveTab("register")}
            className={`min-h-12 rounded-sm border border-brand-blush px-3 py-2 text-sm font-bold transition-colors ${
              activeTab === "register"
                ? "bg-brand-blush text-brand-navy"
                : "bg-transparent text-white hover:bg-brand-strong"
            }`}
          >
            Workshop
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "report"}
            onClick={() => setActiveTab("report")}
            className={`min-h-12 rounded-sm border border-brand-blush px-3 py-2 text-sm font-bold transition-colors ${
              activeTab === "report"
                ? "bg-brand-blush text-brand-navy"
                : "bg-transparent text-white hover:bg-brand-strong"
            }`}
          >
            Phản ánh tin nghi vấn
          </button>
        </div>

        {activeTab === "register" ? (
          <div className="bg-white border border-slate-200 p-6 sm:p-8">
            <div className="mb-6 border-l-4 border-brand-primary bg-brand-rose p-4">
              <h3 className="font-extrabold">{workshop.title}</h3>
              <p className="mt-1 text-sm text-slate-700">{workshop.description}</p>
              <p className="mt-2 text-sm font-bold text-brand-strong">Dự kiến đăng thông tin đăng ký ngày {workshop.announcement}.</p>
            </div>
            <form onSubmit={handleActivitySubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="regName" className="block text-xs font-bold text-brand-navy mb-1">
                    Họ và tên *
                  </label>
                  <input
                    id="regName"
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label htmlFor="regPhone" className="block text-xs font-bold text-brand-navy mb-1">
                    Số điện thoại *
                  </label>
                  <input
                    id="regPhone"
                    type="tel"
                    required
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="09xx xxx xxx"
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="regEmail" className="block text-xs font-bold text-brand-navy mb-1">
                    Email *
                  </label>
                  <input
                    id="regEmail"
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="email@ulis.vnu.edu.vn"
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label htmlFor="regOrg" className="block text-xs font-bold text-brand-navy mb-1">
                    Đơn vị / Khoa / Trường
                  </label>
                  <input
                    id="regOrg"
                    type="text"
                    value={regOrg}
                    onChange={(e) => setRegOrg(e.target.value)}
                    placeholder="VD: ĐH Ngoại ngữ - ĐHQGHN"
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>


              <div>
                <label htmlFor="regNote" className="block text-xs font-bold text-brand-navy mb-1">
                  Mong muốn / Ghi chú thêm
                </label>
                <textarea
                  id="regNote"
                  rows={3}
                  value={regNote}
                  onChange={(e) => setRegNote(e.target.value)}
                  placeholder="Chia sẻ ngắn về kỹ năng bạn muốn học hỏi hoặc đóng góp..."
                  className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                />
              </div>

              <button
                type="submit"
                className="brand-button w-full sm:w-auto"
              >
                Thử biểu mẫu đăng ký
              </button>

              {activityMessage && (
                <div
                  role="status"
                  className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold"
                >
                  {activityMessage}
                </div>
              )}
            </form>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 p-6 sm:p-8">
            <form onSubmit={handleReportSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="repName" className="block text-xs font-bold text-brand-navy mb-1">
                    Họ và tên *
                  </label>
                  <input
                    id="repName"
                    type="text"
                    required
                    value={repName}
                    onChange={(e) => setRepName(e.target.value)}
                    placeholder="Trần Thị B"
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label htmlFor="repEmail" className="block text-xs font-bold text-brand-navy mb-1">
                    Email liên hệ *
                  </label>
                  <input
                    id="repEmail"
                    type="email"
                    required
                    value={repEmail}
                    onChange={(e) => setRepEmail(e.target.value)}
                    placeholder="contact@example.com"
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="repLink" className="block text-xs font-bold text-brand-navy mb-1">
                  Đường link bài viết / Nguồn tin *
                </label>
                <input
                  id="repLink"
                  type="url"
                  required
                  value={repLink}
                  onChange={(e) => setRepLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label htmlFor="repType" className="block text-xs font-bold text-brand-navy mb-1">
                  Loại thông tin phản ánh *
                </label>
                <select
                  id="repType"
                  required
                  value={repType}
                  onChange={(e) => setRepType(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-300 text-sm bg-white focus:outline-none focus:border-brand-primary"
                >
                  <option value="">-- Chọn phân loại --</option>
                  <option value="Giả mạo cơ quan, trường học">Giả mạo cơ quan, trường học</option>
                  <option value="Lừa đảo tài chính / học bổng">Lừa đảo tài chính / học bổng</option>
                  <option value="Tin sai sự thật gây hoang mang">Tin sai sự thật gây hoang mang</option>
                  <option value="Hình ảnh / Video Deepfake">Hình ảnh / Video cắt ghép Deepfake</option>
                </select>
              </div>

              <div>
                <label htmlFor="repDetail" className="block text-xs font-bold text-brand-navy mb-1">
                  Nội dung phản ánh *
                </label>
                <textarea
                  id="repDetail"
                  rows={3}
                  required
                  value={repDetail}
                  onChange={(e) => setRepDetail(e.target.value)}
                  placeholder="Mô tả ngắn gọn nội dung nghi vấn..."
                  className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                />
              </div>

              <button
                type="submit"
                className="brand-button w-full sm:w-auto"
              >
                Thử biểu mẫu phản ánh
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
        )}
      </div>
    </section>
  );
}
