"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import { project, projectGoals } from "@/data/project";

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-16 md:py-24 bg-brand-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <h2 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight leading-tight mb-5">
              Giới thiệu và Mục đích
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4">
              <strong className="text-brand-navy">INFO SHIELD</strong> là dự án cộng đồng của {project.group} tại {project.institution}, với sinh viên là đối tượng ưu tiên.
            </p>

            <p className="text-base text-slate-600 leading-relaxed mb-7">
              Dự án tập trung nâng cao nhận thức, rèn kỹ năng kiểm chứng và xây dựng cộng đồng chia sẻ thông tin chính xác.
            </p>

            <Link
              href="/about"
              className="brand-button"
            >
              Tìm hiểu thêm về chúng tôi →
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden border border-slate-200 bg-slate-900 aspect-[16/11]">
              <img
                src="/img/about-purpose.svg"
                alt="Minh họa Giới thiệu và Mục đích Info Shield"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projectGoals.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group bg-brand-rose hover:bg-white border border-brand-line hover:border-brand-primary/50 p-6 transition-all"
            >
              <h3 className="text-base font-bold text-brand-navy mb-2 group-hover:text-brand-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
