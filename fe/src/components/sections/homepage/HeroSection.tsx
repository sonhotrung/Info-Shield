"use client";

import React from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="py-16 md:py-20 bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.12),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.1),transparent_45%)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-brand-primary text-xs sm:text-sm font-bold mb-4">
            <span className="w-2 h-2 rounded-full bg-brand-teal ring-4 ring-teal-500/20" />
            Cộng đồng phòng chống tin giả &amp; an toàn thông tin số
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-navy leading-tight mb-4">
            <span className="bg-gradient-to-r from-brand-primary to-brand-teal bg-clip-text text-transparent">
              INFO SHIELD
            </span>
            <br />
            Lá chắn thông tin chuẩn xác cho thế hệ số
          </h1>

          <p className="text-base sm:text-lg font-bold text-brand-teal mb-3">
            “We build trust through truth – Kiểm chứng sự thật, lan tỏa tri thức lành mạnh.”
          </p>

          <p className="text-slate-600 text-base leading-relaxed mb-7">
            Trong kỷ nguyên mạng xã hội bùng nổ, tin giả và lừa đảo công nghệ cao lan truyền từng giây.{" "}
            <strong className="text-brand-navy">Info Shield</strong> đồng hành cùng sinh viên và cộng đồng trong
            việc kiểm chứng nguồn tin, cảnh báo chiêu trò lừa đảo và trang bị kỹ năng phản biện thông minh.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <a
              href="#check-ai"
              className="px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white bg-gradient-to-r from-brand-primary to-brand-teal shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 transition"
            >
              Kiểm chứng tin ngay (Check AI)
            </a>
            <a
              href="#participate"
              className="px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-brand-navy bg-white border border-slate-200 hover:border-brand-primary hover:text-brand-primary transition"
            >
              Đăng ký tham gia hoạt động
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
            <div>
              <strong className="block text-xl sm:text-2xl font-extrabold text-brand-navy">1.250+</strong>
              <span className="text-xs sm:text-sm text-slate-500">Tin tức đã kiểm chứng</span>
            </div>
            <div>
              <strong className="block text-xl sm:text-2xl font-extrabold text-brand-navy">340+</strong>
              <span className="text-xs sm:text-sm text-slate-500">Cảnh báo lừa đảo mới</span>
            </div>
            <div>
              <strong className="block text-xl sm:text-2xl font-extrabold text-brand-navy">5.000+</strong>
              <span className="text-xs sm:text-sm text-slate-500">Sinh viên tham gia</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xl">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700">
                ✓ Đã xác minh bởi Info Shield
              </span>
              <span className="text-xs font-bold text-slate-500">Fact-Check 24/7</span>
            </div>

            <div className="rounded-xl overflow-hidden mb-4">
              <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biểu tượng khiên bảo vệ thông tin">
                <rect width="360" height="220" rx="16" fill="#0F172A" />
                <circle cx="180" cy="110" r="82" stroke="#1E3A8A" strokeWidth="2" strokeDasharray="6 6" />
                <circle cx="180" cy="110" r="58" fill="#1E293B" stroke="#0D9488" strokeWidth="2" />
                <path
                  d="M180 62L142 78V108C142 133.5 158.2 156.8 180 164C201.8 156.8 218 133.5 218 108V78L180 62Z"
                  fill="url(#heroShieldGrad)"
                />
                <path
                  d="M165 111L175 121L197 99"
                  stroke="#FFFFFF"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="24" y="28" width="96" height="28" rx="8" fill="#1E293B" stroke="#334155" />
                <circle cx="38" cy="42" r="5" fill="#10B981" />
                <rect x="50" y="38" width="56" height="8" rx="4" fill="#94A3B8" />
                <rect x="236" y="162" width="102" height="32" rx="8" fill="#1E293B" stroke="#334155" />
                <circle cx="252" cy="178" r="5" fill="#EF4444" />
                <rect x="264" y="174" width="60" height="8" rx="4" fill="#FCA5A5" />
                <defs>
                  <linearGradient id="heroShieldGrad" x1="142" y1="62" x2="218" y2="164" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#2563EB" />
                    <stop offset="1" stopColor="#0D9488" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-100">
                <span className="px-2 py-0.5 rounded text-[11px] font-extrabold bg-red-100 text-brand-danger shrink-0">
                  TIN GIẢ
                </span>
                <p className="text-xs sm:text-sm font-medium text-slate-700">
                  Giả mạo văn bản Bộ GD-ĐT cấp học bổng 80% qua link lạ
                </p>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-100">
                <span className="px-2 py-0.5 rounded text-[11px] font-extrabold bg-emerald-100 text-emerald-700 shrink-0">
                  XÁC THỰC
                </span>
                <p className="text-xs sm:text-sm font-medium text-slate-700">
                  Khuyến cáo kiểm tra nguồn chính thống trước khi chia sẻ
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
