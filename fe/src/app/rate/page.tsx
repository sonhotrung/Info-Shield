"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface PublicComment {
  id: string;
  initials: string;
  name: string;
  role: string;
  rating: number;
  content: string;
  createdAt: string;
}

const INITIAL_COMMENTS: PublicComment[] = [
  {
    id: "c1",
    initials: "NH",
    name: "Nguyễn Quang Huy",
    role: "Sinh viên Khoa NN&VH Nga – ULIS",
    rating: 5,
    content:
      "Trong thời đại số hóa, tin tức lan truyền quá nhanh. Từ khi biết đến Info Shield, mình tự tin hơn khi tiếp nhận thông tin trên mạng nhờ các bài cảnh báo kịp thời và chính thống.",
    createdAt: "Hôm nay",
  },
  {
    id: "c2",
    initials: "LH",
    name: "Lê Minh Hương",
    role: "Sinh viên năm 2 – Ngôn ngữ Anh",
    rating: 5,
    content:
      "Nhờ chuyên mục cảnh báo lừa đảo trên Info Shield, mình đã kịp thời nhắc bạn bè không bấm vào link lạ giả mạo học bổng hay yêu cầu nhập CCCD. Giao diện rất dễ nhìn và sát thực tế.",
    createdAt: "Hôm qua",
  },
  {
    id: "c3",
    initials: "TA",
    name: "Trần Tuấn Anh",
    role: "Thành viên CLB Truyền thông Sinh viên",
    rating: 5,
    content:
      "Kho 50 bài báo chính thống và 30 video từ VTV trên Info Shield cực kỳ hữu ích. Sinh viên không chỉ nhận diện được Deepfake mà còn biết cách phản ánh tin xấu độc có trách nhiệm.",
    createdAt: "2 ngày trước",
  },
];

function getInitials(fullName: string) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[parts.length - 1][0] || ""}`.toUpperCase();
}

export default function RatePage() {
  // State cho Form Góp ý riêng gửi Nhóm 40
  const [fbName, setFbName] = useState("");
  const [fbEmail, setFbEmail] = useState("");
  const [fbTopic, setFbTopic] = useState("");
  const [fbMessage, setFbMessage] = useState("");
  const [fbSent, setFbSent] = useState(false);

  // State cho Khu vực Bình luận công khai
  const [comments, setComments] = useState<PublicComment[]>(INITIAL_COMMENTS);
  const [cmtName, setCmtName] = useState("");
  const [cmtRole, setCmtRole] = useState("");
  const [cmtRating, setCmtRating] = useState(5);
  const [cmtContent, setCmtContent] = useState("");
  const [cmtSent, setCmtSent] = useState(false);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fbMessage.trim()) return;
    setFbSent(true);
    setFbName("");
    setFbEmail("");
    setFbTopic("");
    setFbMessage("");
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmtName.trim() || !cmtContent.trim()) return;

    const newComment: PublicComment = {
      id: `c-${Date.now()}`,
      initials: getInitials(cmtName),
      name: cmtName.trim(),
      role: cmtRole.trim() || "Thành viên cộng đồng Info Shield",
      rating: cmtRating,
      content: cmtContent.trim(),
      createdAt: "Vừa xong",
    };

    setComments((prev) => [newComment, ...prev]);
    setCmtName("");
    setCmtRole("");
    setCmtRating(5);
    setCmtContent("");
    setCmtSent(true);
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FAFAFA]">
      <Navbar />

      <div className="flex-grow">
        {/* Header trang Góp ý & Đánh giá */}
        <section className="pt-14 pb-10 bg-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1E293B] leading-tight">
              Góp ý &amp; Đánh giá cộng đồng
            </h1>
            <p className="mt-3 text-slate-600 max-w-2xl">
              Gửi góp ý trực tiếp cho Nhóm 40 để hoàn thiện sản phẩm INFO SHIELD, hoặc để lại bình luận công khai chia
              sẻ trải nghiệm của bạn với mọi người.
            </p>
          </div>
        </section>

        {/* Phần 1: Form Góp ý */}
        <section className="py-12 border-b border-slate-200 bg-[#FFF0F3]/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="bg-white border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E293B] mb-1">
                Biểu mẫu góp ý cải thiện dự án
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Ý kiến của bạn giúp nhóm nâng cấp nội dung cảnh báo, công cụ kiểm chứng và trải nghiệm sử dụng.
              </p>

              <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fbName" className="block text-xs font-bold text-[#1E293B] mb-1">
                      Họ và tên
                    </label>
                    <input
                      id="fbName"
                      type="text"
                      value={fbName}
                      onChange={(e) => setFbName(e.target.value)}
                      placeholder="Nguyễn Văn A (không bắt buộc)"
                      className="w-full px-3.5 py-2.5 border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#E11D48]"
                    />
                  </div>
                  <div>
                    <label htmlFor="fbEmail" className="block text-xs font-bold text-[#1E293B] mb-1">
                      Email liên hệ
                    </label>
                    <input
                      id="fbEmail"
                      type="email"
                      value={fbEmail}
                      onChange={(e) => setFbEmail(e.target.value)}
                      placeholder="email@ulis.vnu.edu.vn"
                      className="w-full px-3.5 py-2.5 border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#E11D48]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="fbTopic" className="block text-xs font-bold text-[#1E293B] mb-1">
                    Chủ đề góp ý *
                  </label>
                  <select
                    id="fbTopic"
                    required
                    value={fbTopic}
                    onChange={(e) => setFbTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-sm bg-white text-[#1E293B] focus:outline-none focus:border-[#E11D48]"
                  >
                    <option value="">-- Chọn chủ đề --</option>
                    <option value="Nội dung tin tức & cảnh báo">Nội dung tin tức &amp; cảnh báo</option>
                    <option value="Giao diện & trải nghiệm trang web">Giao diện &amp; trải nghiệm trang web</option>
                    <option value="Đề xuất tính năng mới">Đề xuất tính năng mới cho INFO SHIELD</option>
                    <option value="Khác">Góp ý khác</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="fbMessage" className="block text-xs font-bold text-[#1E293B] mb-1">
                    Nội dung góp ý *
                  </label>
                  <textarea
                    id="fbMessage"
                    rows={4}
                    required
                    value={fbMessage}
                    onChange={(e) => setFbMessage(e.target.value)}
                    placeholder="Nhập đề xuất hoặc góp ý của bạn dành cho Nhóm 40..."
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#E11D48]"
                  />
                </div>

                <button type="submit" className="brand-button w-full sm:w-auto">
                  Gửi góp ý tới Nhóm 40
                </button>

                {fbSent && (
                  <div
                    role="status"
                    className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold"
                  >
                    Cảm ơn bạn đã gửi góp ý! Nhóm 40 đã ghi nhận để hoàn thiện INFO SHIELD tốt hơn.
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* Phần 2: Khu vực viết bình luận công khai */}
        <section className="py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
                Bình luận công khai ({comments.length})
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Viết đánh giá của bạn và xem phản hồi công khai từ những người dùng khác.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Form viết bình luận công khai */}
              <div className="lg:col-span-5 bg-white border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-[#1E293B] mb-4">Viết bình luận của bạn</h3>

                <form onSubmit={handleCommentSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1E293B] mb-1.5">
                      Đánh giá sao *
                    </label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setCmtRating(star)}
                          aria-label={`Chọn ${star} sao`}
                          className={`text-2xl transition ${
                            star <= cmtRating ? "text-[#E11D48]" : "text-slate-300"
                          }`}
                        >
                          ★
                        </button>
                      ))}
                      <span className="ml-2 text-xs font-semibold text-slate-500">{cmtRating}/5 sao</span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cmtName" className="block text-xs font-bold text-[#1E293B] mb-1">
                      Họ và tên *
                    </label>
                    <input
                      id="cmtName"
                      type="text"
                      required
                      value={cmtName}
                      onChange={(e) => setCmtName(e.target.value)}
                      placeholder="Nguyễn Minh Anh"
                      className="w-full px-3.5 py-2.5 border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#E11D48]"
                    />
                  </div>

                  <div>
                    <label htmlFor="cmtRole" className="block text-xs font-bold text-[#1E293B] mb-1">
                      Khoa / Đơn vị
                    </label>
                    <input
                      id="cmtRole"
                      type="text"
                      value={cmtRole}
                      onChange={(e) => setCmtRole(e.target.value)}
                      placeholder="VD: Sinh viên ULIS – ĐHQGHN"
                      className="w-full px-3.5 py-2.5 border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#E11D48]"
                    />
                  </div>

                  <div>
                    <label htmlFor="cmtContent" className="block text-xs font-bold text-[#1E293B] mb-1">
                      Nội dung bình luận *
                    </label>
                    <textarea
                      id="cmtContent"
                      rows={4}
                      required
                      value={cmtContent}
                      onChange={(e) => setCmtContent(e.target.value)}
                      placeholder="Chia sẻ cảm nhận công khai của bạn..."
                      className="w-full px-3.5 py-2.5 border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#E11D48]"
                    />
                  </div>

                  <button type="submit" className="brand-button w-full">
                    Đăng bình luận công khai
                  </button>

                  {cmtSent && (
                    <div
                      role="status"
                      className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold"
                    >
                      Bình luận của bạn đã được đăng công khai ở danh sách bên cạnh!
                    </div>
                  )}
                </form>
              </div>

              {/* Danh sách bình luận công khai */}
              <div className="lg:col-span-7 space-y-4">
                {comments.map((item) => (
                  <article key={item.id} className="bg-white border border-slate-200 p-6">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="text-[#E11D48] text-base tracking-widest" aria-label={`Đánh giá ${item.rating} trên 5 sao`}>
                        {"★".repeat(item.rating)}
                        <span className="text-slate-300">{"★".repeat(5 - item.rating)}</span>
                      </div>
                      <span className="text-xs text-slate-400">{item.createdAt}</span>
                    </div>
                    <p className="text-sm text-[#1E293B]/90 leading-relaxed mb-4">“{item.content}”</p>
                    <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                      <div className="w-9 h-9 bg-[#1E293B] text-white font-extrabold text-xs grid place-items-center shrink-0">
                        {item.initials}
                      </div>
                      <div>
                        <strong className="block text-sm text-[#1E293B]">{item.name}</strong>
                        <span className="text-xs text-slate-500">{item.role}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
