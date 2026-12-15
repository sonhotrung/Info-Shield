"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface SlideItem {
  id: number;
  title: string;
  lead: string;
  ctaLabel: string;
  href: string;
  bgImage: string;
  direction: "left-to-right" | "top-to-bottom" | "right-to-left" | "bottom-to-top";
}

const SLIDES: SlideItem[] = [
  {
    id: 1,
    title: "INFO SHIELD – Bảo vệ niềm tin bằng sự thật",
    lead: "Khám phá hành trình, sứ mệnh và đội ngũ sinh viên ULIS đứng sau lá chắn cộng đồng phòng chống tin giả trên không gian mạng.",
    ctaLabel: "Tìm hiểu Về chúng tôi →",
    href: "/about",
    bgImage: "/img/hero-slide-1.svg",
    direction: "left-to-right",
  },
  {
    id: 2,
    title: "Cập nhật tin giả & Sàng lọc nhanh với Check AI",
    lead: "Theo dõi các cảnh báo lừa đảo học bổng, Deepfake AI mới nhất và thử ngay công cụ phân tích độ tin cậy chỉ trong vài giây.",
    ctaLabel: "Xem Tin tức & Cảnh báo →",
    href: "/news",
    bgImage: "/img/hero-slide-2.svg",
    direction: "top-to-bottom",
  },
  {
    id: 3,
    title: "Cộng đồng nói gì về Info Shield?",
    lead: "Lắng nghe chia sẻ thực tế từ sinh viên đã trải nghiệm nền tảng và gửi đánh giá của riêng bạn để giúp chúng tôi hoàn thiện hơn.",
    ctaLabel: "Xem & Gửi Đánh giá →",
    href: "/rate",
    bgImage: "/img/hero-slide-3.svg",
    direction: "right-to-left",
  },
  {
    id: 4,
    title: "Liên hệ & Đồng hành cùng Info Shield",
    lead: "Gửi email trực tiếp, xem bản đồ văn phòng tại Đại học Ngoại ngữ – ĐHQGHN (ULIS) hoặc liên hệ hotline hỗ trợ 24/7.",
    ctaLabel: "Đi tới Liên hệ →",
    href: "/#contact",
    bgImage: "/img/hero-slide-4.svg",
    direction: "bottom-to-top",
  },
];

const slideVariants = {
  enter: (direction: SlideItem["direction"]) => {
    switch (direction) {
      case "left-to-right":
        return { x: "-100%", y: 0, opacity: 0 };
      case "top-to-bottom":
        return { x: 0, y: "-100%", opacity: 0 };
      case "right-to-left":
        return { x: "100%", y: 0, opacity: 0 };
      case "bottom-to-top":
        return { x: 0, y: "100%", opacity: 0 };
    }
  },
  center: {
    x: 0,
    y: 0,
    opacity: 1,
  },
  exit: (direction: SlideItem["direction"]) => {
    switch (direction) {
      case "left-to-right":
        return { x: "100%", y: 0, opacity: 0 };
      case "top-to-bottom":
        return { x: 0, y: "100%", opacity: 0 };
      case "right-to-left":
        return { x: "-100%", y: 0, opacity: 0 };
      case "bottom-to-top":
        return { x: 0, y: "-100%", opacity: 0 };
    }
  },
};

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = SLIDES[currentIndex];

  return (
    <section
      id="hero"
      className="relative w-full h-[100dvh] min-h-[100dvh] overflow-hidden bg-slate-950 text-white"
    >
      <AnimatePresence mode="wait" custom={currentSlide.direction}>
        <motion.div
          key={currentSlide.id}
          custom={currentSlide.direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-cover bg-center flex items-end sm:items-center"
          style={{ backgroundImage: `url('${currentSlide.bgImage}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/35 to-slate-950/25" />

          <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 w-full pb-20 sm:pb-0">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-3xl mb-4">
              {currentSlide.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed mb-7">
              {currentSlide.lead}
            </p>

            <Link
              href={currentSlide.href}
              className="inline-flex items-center px-6 py-3.5 rounded-full text-sm sm:text-base font-bold text-white bg-gradient-to-r from-brand-primary to-brand-teal shadow-lg shadow-blue-500/25 hover:scale-[1.02] transition"
            >
              {currentSlide.ctaLabel}
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Compact Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-slate-900/55 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/15">
        {SLIDES.map((slide, idx) => {
          const active = idx === currentIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Chuyển đến slide ${idx + 1}: ${slide.title}`}
              className={`h-1.5 rounded-full transition-all ${
                active ? "w-5 bg-teal-400" : "w-1.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
