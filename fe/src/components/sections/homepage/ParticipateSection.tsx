"use client";

import React, { useState } from "react";

export default function ParticipateSection() {
  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regOrg, setRegOrg] = useState("");
  const [regActivity, setRegActivity] = useState("");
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
    setActivityMessage(
      `Đăng ký thành công! Cảm ơn ${regName.trim()} đã đăng ký tham gia "${regActivity}". Info Shield sẽ liên hệ qua email trong 24 giờ.`
    );
    setRegName("");
    setRegPhone("");
    setRegEmail("");
    setRegOrg("");
    setRegActivity("");
    setRegNote("");
  };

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
    <section id="participate" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary">
            Hành động cùng Info Shield
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-brand-navy">
            Đăng ký tham gia hoạt động &amp; Phản ánh tin giả
          </h2>
          <p className="mt-3 text-slate-600">
            Trở thành thành viên cộng đồng Info Shield hoặc gửi tin nghi vấn để chúng tôi hỗ trợ xác minh kịp thời.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* Form Đăng ký tham gia hoạt động */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="mb-5">
              <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold bg-blue-50 text-brand-primary mb-2">
                Hoạt động cộng đồng
              </span>
              <h3 className="text-xl font-bold text-brand-navy">Form đăng ký tham gia hoạt động</h3>
              <p className="text-sm text-slate-600 mt-1">
                Đăng ký tham gia CLB Info Shield, Workshop kỹ năng kiểm chứng tin tức hoặc chiến dịch truyền thông.
              </p>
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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="regActivity" className="block text-xs font-bold text-brand-navy mb-1">
                  Hoạt động muốn tham gia *
                </label>
                <select
                  id="regActivity"
                  required
                  value={regActivity}
                  onChange={(e) => setRegActivity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-brand-primary"
                >
                  <option value="">-- Chọn hoạt động --</option>
                  <option value="Workshop Nhận diện tin giả & AI Deepfake">
                    Workshop: Nhận diện tin giả &amp; AI Deepfake
                  </option>
                  <option value="Thành viên CLB Info Shield">Đăng ký thành viên CLB Info Shield</option>
                  <option value="Tình nguyện viên Chiến dịch Mạng An Toàn">
                    Tình nguyện viên Chiến dịch Mạng An Toàn
                  </option>
                  <option value="Cuộc thi Fact-Check Sinh viên">Cuộc thi Fact-Check Sinh viên 2026</option>
                </select>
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-brand-primary to-brand-teal shadow-md hover:opacity-95 transition"
              >
                Gửi đăng ký tham gia
              </button>

              {activityMessage && (
                <div
                  role="status"
                  className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold"
                >
                  {activityMessage}
                </div>
              )}
            </form>
          </div>

          {/* Form Phản ánh tin giả */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="mb-5">
              <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold bg-red-50 text-brand-danger mb-2">
                Tiếp nhận phản ánh 24/7
              </span>
              <h3 className="text-xl font-bold text-brand-navy">Phản ánh tin giả, tin xấu độc</h3>
              <p className="text-sm text-slate-600 mt-1">
                Phát hiện bài viết sai sự thật hoặc dấu hiệu lừa đảo? Gửi ngay thông tin để Info Shield kiểm chứng.
              </p>
            </div>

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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-brand-primary"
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl text-sm font-bold text-white bg-brand-danger hover:bg-red-700 shadow-md transition"
              >
                Gửi phản ánh kiểm chứng
              </button>

              {reportMessage && (
                <div
                  role="status"
                  className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold"
                >
                  {reportMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
