"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const PURPOSES = [
  {
    num: "01",
    title: "Cộng đồng thông tin chuẩn xác",
    desc: "Xây dựng không gian mở giúp sinh viên và người dùng phân biệt rõ ràng giữa tin thật và tin giả.",
  },
  {
    num: "02",
    title: "Nâng cao tư duy phản biện",
    desc: "Trang bị kiến thức, kỹ năng kiểm chứng nguồn tin trước khi tin tưởng hoặc nhấn nút chia sẻ.",
  },
  {
    num: "03",
    title: "Cảnh báo sớm lừa đảo & AI",
    desc: "Nhận diện kịp thời các chiêu trò giả mạo cơ quan, học bổng và video/ảnh Deepfake.",
  },
  {
    num: "04",
    title: "Kết nối chuyên gia & công nghệ",
    desc: "Phối hợp cùng chuyên gia báo chí, công nghệ phát triển công cụ Check AI phát hiện tin giả.",
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top split: Intro text (left) + Featured Image (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-brand-primary text-xs font-extrabold uppercase tracking-widest mb-4">
              Về Info Shield
            </span>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight leading-tight mb-5">
              Giới thiệu và Mục đích
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4">
              <strong className="text-brand-navy">Info Shield</strong> là dự án cộng đồng phòng chống tin giả và bảo
              vệ an toàn thông tin số, ra đời để đồng hành cùng sinh viên và người dùng trước làn sóng thông tin sai
              lệch trên mạng xã hội.
            </p>

            <p className="text-base text-slate-600 leading-relaxed mb-7">
              Với phương châm{" "}
              <span className="font-bold text-brand-teal">“Bảo vệ niềm tin bằng sự thật”</span>, chúng tôi không chỉ
              cảnh báo mà còn trao quyền để mỗi cá nhân tự tin kiểm chứng thông tin mỗi ngày.
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-brand-navy hover:bg-brand-primary transition shadow-md"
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
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-900 aspect-[16/11]">
              <img
                src="/img/about-purpose.svg"
                alt="Minh họa Giới thiệu và Mục đích Info Shield"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom: 4 crisp numbered purposes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PURPOSES.map((item, idx) => (
            <motion.article
              key={item.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group bg-slate-50 hover:bg-white border border-slate-200 hover:border-brand-primary/50 rounded-2xl p-6 transition-all hover:shadow-lg"
            >
              <span className="inline-block text-2xl font-extrabold bg-gradient-to-r from-brand-primary to-brand-teal bg-clip-text text-transparent mb-3">
                {item.num}
              </span>
              <h3 className="text-base font-bold text-brand-navy mb-2 group-hover:text-brand-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
