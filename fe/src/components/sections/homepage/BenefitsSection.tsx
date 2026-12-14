"use client";

import React from "react";
import { motion } from "framer-motion";

const BENEFITS = [
  {
    icon: "🔍",
    bg: "bg-blue-50",
    title: "Kiểm chứng nhanh với Check AI",
    desc: "Hỗ trợ phân tích tiêu đề, đường dẫn và dấu hiệu bất thường trong vài giây giúp người dùng sàng lọc thông tin trước khi tin hoặc chia sẻ.",
  },
  {
    icon: "🛡️",
    bg: "bg-teal-50",
    title: "Cảnh báo sớm chiêu trò lừa đảo",
    desc: "Cập nhật liên tục các thủ đoạn giả mạo cơ quan nhà nước, học bổng, việc làm online hay lừa đảo bằng video/ảnh Deepfake AI.",
  },
  {
    icon: "🎓",
    bg: "bg-amber-50",
    title: "Trang bị kỹ năng phản biện số",
    desc: "Cung cấp cẩm nang, workshop và talkshow thực tế giúp sinh viên nắm vững quy tắc 3 bước kiểm chứng nguồn tin chuẩn báo chí.",
  },
  {
    icon: "🤝",
    bg: "bg-indigo-50",
    title: "Kết nối chuyên gia & cộng đồng",
    desc: "Mở kênh tiếp nhận phản ánh 24/7 để người dùng gửi tin nghi vấn, đồng hành cùng đội ngũ kiểm chứng và chuyên gia truyền thông.",
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary">
            Giá trị &amp; Lợi ích
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-brand-navy">
            Vì sao cộng đồng tin chọn Info Shield?
          </h2>
          <p className="mt-3 text-slate-600">
            Info Shield không chỉ giúp bạn nhận diện tin sai lệch mà còn xây dựng thói quen tiếp nhận thông tin an toàn, chủ động.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:border-blue-300 transition"
            >
              <div className={`w-12 h-12 rounded-xl ${item.bg} grid place-items-center text-2xl mb-4`} aria-hidden="true">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-brand-navy mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
