"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface SlideItem {
  id: number;
  brand?: string;
  title: string;
  subline?: string;
  accent: string;
  lead: string;
  action: string;
  href: string;
  image: string;
  position: string;
}

const SLIDES: SlideItem[] = [
  {
    id: 1,
    brand: "INFO SHIELD",
    title: "CỘNG ĐỒNG CHIA SẺ THÔNG TIN",
    accent: "PHÒNG CHỐNG TIN GIẢ",
    lead: "INFO SHIELD là dự án cộng đồng chia sẻ thông tin và phòng chống tin giả của Nhóm 40 - FLF1007 tại ULIS.",
    action: "Tìm hiểu Về chúng tôi",
    href: "/about",
    image: "/img/hero-slides/1.png",
    position: "53% 46%",
  },
  {
    id: 2,
    title: "Nhận diện tin giả",
    accent: "và học cách kiểm chứng",
    lead: "Xem lịch nội dung về tuyển dụng giả, học bổng ảo, Deepfake và công cụ xác minh thông tin.",
    action: "Xem kế hoạch bài viết",
    href: "/news",
    image: "/img/hero-slides/2.png",
    position: "60% 54%",
  },
  {
    id: 3,
    title: "Đóng góp ý kiến",
    accent: "cùng INFO SHIELD",
    lead: "Góp ý về nội dung, hoạt động và công cụ dự kiến để nhóm hoàn thiện bản thử nghiệm.",
    action: "Xem biểu mẫu góp ý",
    href: "/rate",
    image: "/img/hero-slides/3.png",
    position: "51% 63%",
  },
  {
    id: 4,
    title: "Liên hệ & Đồng hành",
    accent: "cùng Info Shield",
    lead: "Xem thông tin liên hệ của Nhóm 40 và địa điểm thực hiện dự án tại Trường Đại học Ngoại ngữ - ĐHQGHN.",
    action: "Đi tới Liên hệ",
    href: "/contact",
    image: "/img/hero-slides/4.png",
    position: "49% 60%",
  },
];

const ArrowIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="ml-2.5"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section
      id="hero"
      className="relative w-full h-[calc(100dvh-65px)] min-h-[520px] overflow-hidden bg-[#0F172A] text-[#FAFAFA]"
      aria-label="Giới thiệu Info Shield"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .evb-hero-slide {
              position: absolute;
              inset: 0;
              opacity: 0;
              pointer-events: none;
              z-index: 1;
              transition: opacity 1.4s ease-in-out;
            }
            .evb-hero-slide.is-active {
              opacity: 1;
              pointer-events: auto;
              z-index: 10;
            }
            .evb-hero-img {
              position: absolute;
              inset: -12px;
              background-size: cover;
              filter: brightness(0.55) blur(3px);
              transform: scale(1.08);
              transition: transform 10s linear;
            }
            .evb-hero-slide.is-active .evb-hero-img {
              transform: scale(1.02);
            }
            .evb-hero-caption {
              opacity: 0;
              transform: translateY(20px);
              transition: opacity 0.9s ease 0.35s, transform 0.9s ease 0.35s;
            }
            .evb-hero-slide.is-active .evb-hero-caption {
              opacity: 1;
              transform: translateY(0);
            }
          `,
        }}
      />

      {SLIDES.map((slide, index) => {
        const isActive = index === activeIndex && isLoaded;
        return (
          <div key={slide.id} className={`evb-hero-slide ${isActive ? "is-active" : ""}`}>
            <div
              className="evb-hero-img"
              style={{
                backgroundImage: `url('${slide.image}')`,
                backgroundPosition: slide.position,
              }}
            />

            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 sm:px-6 evb-hero-caption pointer-events-none">
              <div className="pointer-events-auto flex flex-col items-center max-w-4xl mx-auto">
                {slide.brand && (
                  <span
                    className="font-black tracking-[0.22em] uppercase text-[#FB7185] mb-3"
                    style={{
                      fontSize: "clamp(1.75rem, 4.2vw, 3.25rem)",
                      textShadow: "0 4px 16px rgba(0,0,0,0.85)",
                    }}
                  >
                    {slide.brand}
                  </span>
                )}

                <h1
                  className="font-extrabold uppercase tracking-tight leading-tight text-[#FAFAFA] mb-4"
                  style={{
                    fontSize: "clamp(28px, 4.8vw, 62px)",
                    textShadow: "0 5px 22px rgba(0,0,0,0.9)",
                  }}
                >
                  {slide.title}
                  <span className="block text-[#FFF0F3] mt-1">{slide.accent}</span>
                </h1>

                <p
                  className="text-[#FAFAFA]/95 max-w-[740px] mx-auto mb-9 font-normal leading-relaxed"
                  style={{
                    fontSize: "clamp(15px, 1.8vw, 20px)",
                    textShadow: "0 3px 10px rgba(0,0,0,0.9)",
                  }}
                >
                  {slide.lead}
                </p>

                <Link
                  href={slide.href}
                  className="group relative inline-flex items-center justify-center px-10 py-3.5 overflow-hidden border border-[#FFF0F3] bg-transparent transition-all duration-300 hover:border-[#E11D48] hover:shadow-[0_0_28px_rgba(225,29,72,0.45)]"
                >
                  <span className="absolute inset-0 h-full w-full translate-y-full bg-[#E11D48] transition-transform duration-500 ease-out group-hover:translate-y-0" />
                  <span className="relative z-10 flex items-center font-bold uppercase tracking-[0.18em] text-[#FFF0F3] transition-colors duration-300 group-hover:text-white text-xs sm:text-sm">
                    {slide.action}
                    <ArrowIcon />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      {/* Left / Right Slide Buttons */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Slide trước"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 grid place-items-center cursor-pointer border border-[#FFF0F3]/60 bg-[#0F172A]/45 hover:bg-[#E11D48] hover:border-[#E11D48] text-[#FFF0F3] hover:text-white transition"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Slide tiếp theo"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 grid place-items-center cursor-pointer border border-[#FFF0F3]/60 bg-[#0F172A]/45 hover:bg-[#E11D48] hover:border-[#E11D48] text-[#FFF0F3] hover:text-white transition"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </section>
  );
}
