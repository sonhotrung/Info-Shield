"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { project, surveyStats } from "@/data/project";

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-16 md:py-20 bg-[#FAFAFA] border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Phần trên: 2 cột (Mục đích cốt lõi bên trái + Ảnh bên phải) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E11D48] mb-3">
              Về chúng tôi
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#1E293B] tracking-tight leading-tight mb-4">
              Giúp sinh viên nhận diện tin giả và kiểm chứng thông tin mỗi ngày.
            </h2>

            <p className="text-base text-slate-600 leading-relaxed mb-3">
              <strong className="text-[#1E293B]">INFO SHIELD</strong> là dự án cộng đồng của{" "}
              <strong className="text-[#1E293B]">{project.group}</strong> tại{" "}
              {project.institution}. Chúng tôi giúp người trẻ phân biệt tin thật – tin giả và rèn thói quen đối chiếu
              nguồn tin trước khi chia sẻ.
            </p>

            <p className="text-sm font-bold text-[#E11D48] mb-6">
              “Bảo vệ niềm tin bằng sự thật.”
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#1E293B] hover:text-[#E11D48] border-b-2 border-[#E11D48] pb-1 transition-colors"
            >
              Khám phá câu chuyện của chúng tôi →
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden border border-slate-200 bg-slate-900 aspect-[16/10]">
              <img
                src="/img/about/1.png"
                alt="INFO SHIELD - Cộng đồng chia sẻ thông tin và phòng chống tin giả"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Phần dưới: Dải 4 con số nổi bật từ khảo sát ULIS */}
        <div className="bg-[#FFF0F3] border border-[#E11D48]/20 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-[#E11D48]/15">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#1E293B]">
              Thực trạng từ khảo sát 74 sinh viên ULIS
            </span>
            <span className="text-xs font-semibold text-slate-600">
              Lý do INFO SHIELD ra đời
            </span>
          </div>

          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {surveyStats.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end gap-1.5">
                <dt className="text-xs sm:text-sm font-medium text-[#1E293B] leading-snug">{label}</dt>
                <dd className="text-4xl sm:text-5xl font-black tracking-tight text-[#E11D48] leading-none">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
