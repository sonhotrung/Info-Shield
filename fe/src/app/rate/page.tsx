"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface ReviewItem {
  id: string;
  initials: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
}

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    initials: "NH",
    name: "Nguyễn Quang Huy",
    role: "Sinh viên Khoa NN&VH Nga – ULIS",
    rating: 5,
    quote:
      "“Trong thời đại số hóa, tin tức lan truyền quá nhanh. Từ khi biết đến Info Shield, mình tự tin hơn khi tiếp nhận thông tin trên mạng nhờ công cụ Check AI và các bài cảnh báo kịp thời.”",
  },
  {
    id: "r2",
    initials: "LH",
    name: "Lê Minh Hương",
    role: "Sinh viên năm 2 – Ngôn ngữ Anh",
    rating: 5,
    quote:
      "“Nhờ chuyên mục cảnh báo học bổng giả trên Info Shield, mình đã kịp thời nhắc bạn bè không bấm vào link lạ yêu cầu nhập CCCD. Giao diện rất dễ nhìn và thông tin cực kỳ sát thực tế.”",
  },
  {
    id: "r3",
    initials: "TA",
    name: "Trần Tuấn Anh",
    role: "Thành viên CLB Truyền thông Sinh viên",
    rating: 5,
    quote:
      "“Workshop kiểm chứng thông tin của Info Shield rất thiết thực. Sinh viên không chỉ học cách nhận diện Deepfake mà còn biết cách phản ánh tin xấu độc một cách có trách nhiệm.”",
  },
];

function getInitials(fullName: string) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[parts.length - 1][0] || ""}`.toUpperCase();
}

export default function RatePage() {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;

    const newReview: ReviewItem = {
      id: `r-${Date.now()}`,
      initials: getInitials(name),
      name: name.trim(),
      role: role.trim() || "Thành viên cộng đồng Info Shield",
      rating,
      quote: `“${quote.trim()}”`,
    };

    setReviews((prev) => [newReview, ...prev]);
    setName("");
    setRole("");
    setRating(5);
    setQuote("");
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow">
        <section className="pt-28 pb-14 md:pt-32 md:pb-16 bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.12),transparent_45%)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-extrabold uppercase tracking-wider mb-3">
              Ý kiến &amp; Đánh giá · Rate Info Shield
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy leading-tight">
              Đánh giá trải nghiệm từ cộng đồng
            </h1>
            <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
              Mọi ý kiến đóng góp của bạn giúp Info Shield hoàn thiện hơn các tính năng kiểm chứng tin tức và hoạt động
              vì cộng đồng sinh viên.
            </p>
          </div>
        </section>

        <section className="pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form gửi đánh giá */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-sm">
              <h2 className="text-xl font-bold text-brand-navy mb-1">Gửi ý kiến đánh giá của bạn</h2>
              <p className="text-sm text-slate-600 mb-5">
                Chia sẻ cảm nhận sau khi sử dụng công cụ hoặc tham gia hoạt động cùng Info Shield.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-brand-navy mb-1.5">
                    Mức độ hài lòng *
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`Chọn ${star} sao`}
                        className={`text-2xl transition ${
                          star <= rating ? "text-amber-500 scale-105" : "text-slate-300"
                        }`}
                      >
                        ★
                      </button>
                    ))}
                    <span className="ml-2 text-xs font-semibold text-slate-500">{rating}/5 sao</span>
                  </div>
                </div>

                <div>
                  <label htmlFor="rateName" className="block text-xs font-bold text-brand-navy mb-1">
                    Họ và tên *
                  </label>
                  <input
                    id="rateName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nguyễn Minh Anh"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label htmlFor="rateRole" className="block text-xs font-bold text-brand-navy mb-1">
                    Khoa / Đơn vị
                  </label>
                  <input
                    id="rateRole"
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="VD: Sinh viên ULIS – ĐHQGHN"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label htmlFor="rateQuote" className="block text-xs font-bold text-brand-navy mb-1">
                    Nhận xét của bạn *
                  </label>
                  <textarea
                    id="rateQuote"
                    rows={4}
                    required
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Chia sẻ trải nghiệm hoặc đề xuất cải thiện cho Info Shield..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-brand-primary to-brand-teal shadow-md hover:opacity-95 transition"
                >
                  Gửi đánh giá ngay
                </button>

                {submitted && (
                  <div
                    role="status"
                    className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold"
                  >
                    Cảm ơn bạn! Đánh giá của bạn đã được ghi nhận và hiển thị ngay bên cạnh.
                  </div>
                )}
              </form>
            </div>

            {/* Danh sách phản hồi */}
            <div className="lg:col-span-7 space-y-4">
              {reviews.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
                >
                  <div className="text-amber-500 text-base tracking-widest mb-2" aria-label={`Đánh giá ${item.rating} trên 5 sao`}>
                    {"★".repeat(item.rating)}
                    <span className="text-slate-300">{"★".repeat(5 - item.rating)}</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{item.quote}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-primary to-brand-teal text-white font-extrabold text-xs grid place-items-center shrink-0">
                      {item.initials}
                    </div>
                    <div>
                      <strong className="block text-sm text-brand-navy">{item.name}</strong>
                      <span className="text-xs text-slate-500">{item.role}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
