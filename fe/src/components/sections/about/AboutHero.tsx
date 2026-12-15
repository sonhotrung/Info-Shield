"use client";

import React from "react";
import { motion } from "framer-motion";
import { project } from "@/data/project";

export default function AboutHero() {
  return (
    <section
      className="relative w-full h-[calc(100dvh-65px)] min-h-[520px] overflow-hidden bg-[#0F172A] text-[#FAFAFA] flex items-center justify-center"
      aria-label="Giới thiệu Info Shield"
    >
      {/* Background image matching Homepage Hero */}
      <div
        className="absolute -inset-3 bg-cover bg-center scale-105"
        style={{
          backgroundImage: "url('/img/about/2.png')",
          filter: "brightness(0.55) blur(3px)",
        }}
        aria-hidden="true"
      />

      {/* Centered text with fade-in + slide-up reveal */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center"
      >
        <p
          className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] text-[#FB7185] mb-3"
          style={{ textShadow: "0 4px 12px rgba(0,0,0,0.85)" }}
        >
          Về chúng tôi · {project.group}
        </p>

        <h1
          className="font-extrabold uppercase tracking-tight leading-tight text-[#FAFAFA] mb-5"
          style={{
            fontSize: "clamp(28px, 4.8vw, 60px)",
            textShadow: "0 5px 22px rgba(0,0,0,0.9)",
          }}
        >
          Bảo vệ niềm tin bằng sự thật
          <span className="block text-[#FFF0F3] mt-1">trong kỷ nguyên tin giả</span>
        </h1>

        <p
          className="text-[#FAFAFA]/95 max-w-[740px] mx-auto font-normal leading-relaxed"
          style={{
            fontSize: "clamp(15px, 1.8vw, 20px)",
            textShadow: "0 3px 10px rgba(0,0,0,0.9)",
          }}
        >
          INFO SHIELD là đề xuất dự án của {project.group} tại {project.institution}. Chúng tôi xây dựng không gian
          cộng đồng ưu tiên sinh viên, giúp hình thành thói quen kiểm chứng và đối chiếu nguồn tin trước khi chia sẻ.
        </p>
      </motion.div>
    </section>
  );
}
