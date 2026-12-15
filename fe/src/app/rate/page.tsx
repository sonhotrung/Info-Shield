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


function getInitials(fullName: string) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[parts.length - 1][0] || ""}`.toUpperCase();
}

export default function RatePage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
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
        <section className="border-b border-brand-line bg-brand-blush py-10 md:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy leading-tight">
              Góp ý trải nghiệm INFO SHIELD
            </h1>
            <p className="mt-3 text-slate-600 max-w-2xl">
              Thử biểu mẫu góp ý nội dung và hoạt động của dự án. Bản xem trước sẽ hiển thị trên trang này.
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-7">
              <h2 className="text-xl font-bold text-brand-navy mb-1">Viết góp ý</h2>
              <p className="text-sm text-slate-600 mb-5">
                Chia sẻ điều bạn muốn cải thiện trong bản thử nghiệm.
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
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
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
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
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
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="brand-button w-full sm:w-auto"
                >
                  Xem trước góp ý
                </button>

                {submitted && (
                  <div
                    role="status"
                    className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold"
                  >
                    Góp ý đã hiển thị trong bản xem trước của phiên này.
                  </div>
                )}
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-xl font-extrabold">Bản xem trước</h2>
              {reviews.length === 0 && <p className="text-sm text-slate-600">Điền biểu mẫu để xem góp ý của bạn tại đây.</p>}
              {reviews.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-slate-200 p-6"
                >
                  <div className="text-amber-500 text-base tracking-widest mb-2" aria-label={`Đánh giá ${item.rating} trên 5 sao`}>
                    {"★".repeat(item.rating)}
                    <span className="text-slate-300">{"★".repeat(5 - item.rating)}</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{item.quote}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-navy text-white font-extrabold text-xs grid place-items-center shrink-0">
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
