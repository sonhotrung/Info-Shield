"use client";

import { type KeyboardEvent, useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./HeroSection.module.css";

const SLIDES = [
  {
    label: '"INFO SHIELD"',
    title: "CỘNG ĐỒNG",
    subline: "CHIA SẺ THÔNG TIN",
    accent: "- PHÒNG CHỐNG TIN GIẢ",
    lead: "INFO SHIELD là dự án cộng đồng chia sẻ thông tin và phòng chống tin giả của Nhóm 40 - FLF1007 tại ULIS.",
    action: "Tìm hiểu Về chúng tôi →",
    href: "/about",
    // Ludovic Delot — https://www.pexels.com/photo/16420473/
    image: "/img/hero-slide-1.webp",
    position: "53% 46%",
  },
  {
    title: "Nhận diện tin giả",
    accent: "và học cách kiểm chứng",
    lead: "Xem lịch nội dung về tuyển dụng giả, học bổng ảo, Deepfake và công cụ xác minh thông tin.",
    action: "Xem kế hoạch bài viết →",
    href: "/news",
    // Chuot Anhls — https://www.pexels.com/photo/20881325/
    image: "/img/hero-slide-2.webp",
    position: "60% 54%",
  },
  {
    title: "Đóng góp ý kiến",
    accent: "cùng INFO SHIELD",
    lead: "Góp ý về nội dung, hoạt động và công cụ dự kiến để nhóm hoàn thiện bản thử nghiệm.",
    action: "Xem biểu mẫu góp ý →",
    href: "/rate",
    // George Pak — https://www.pexels.com/photo/7972533/
    image: "/img/hero-slide-3.webp",
    position: "51% 63%",
  },
  {
    title: "Liên hệ & Đồng hành",
    accent: "cùng Info Shield",
    lead: "Xem thông tin liên hệ của Nhóm 40 và địa điểm thực hiện dự án tại Trường Đại học Ngoại ngữ - ĐHQGHN.",
    action: "Đi tới Liên hệ →",
    href: "/contact",
    // Vlada Karpovich — https://www.pexels.com/photo/8368049/
    image: "/img/hero-slide-4.webp",
    position: "49% 60%",
  },
];

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export default function HeroSection() {
  const [{ index, direction, revision }, setSlide] = useState({ index: 0, direction: 1, revision: 0 });
  const [playing, setPlaying] = useState(true);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
  const autoPlay = playing && !reducedMotion;

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setTimeout(() => {
      setSlide(({ index, revision }) => ({
        index: (index + 1) % SLIDES.length,
        direction: 1,
        revision: revision + 1,
      }));
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [autoPlay, index]);

  function selectSlide(next: number, nextDirection = Math.sign(next - index)) {
    if (next === index) return;
    setPlaying(false);
    setSlide(({ revision }) => ({ index: next, direction: nextDirection, revision: revision + 1 }));
  }

  function handleDotKey(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    const count = SLIDES.length;
    const positions: Record<string, number> = {
      ArrowLeft: (current + count - 1) % count,
      ArrowRight: (current + 1) % count,
      Home: 0,
      End: count - 1,
    };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    const next = positions[event.key];
    const nextDirection = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : Math.sign(next - index);
    selectSlide(next, nextDirection);
    event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
  }

  return (
    <section id="hero" className={styles.hero} aria-label="Giới thiệu Info Shield">
      <div className={styles.media} aria-hidden="true">
        {SLIDES.map((slide, i) => (
          <Image
            key={slide.image}
            src={slide.image}
            alt=""
            fill
            unoptimized
            sizes="(max-width: 767px) 100vw, 67vw"
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "low"}
            className={styles.photo}
            data-active={index === i}
            style={{ objectPosition: slide.position }}
          />
        ))}
        {!reducedMotion && revision > 0 && (
          <motion.div
            key={revision}
            className={styles.flare}
            initial={{ x: direction * -86 + "%", opacity: 0, skewX: -14 }}
            animate={{ x: direction * 86 + "%", opacity: [0, 0.52, 0], skewX: -14 }}
            transition={{ duration: 0.83, ease: [0.4, 0, 0.25, 1] }}
          />
        )}
      </div>

      <div className={`${styles.inner} mx-auto w-full max-w-6xl px-4 sm:px-6`}>
        <div
          className={styles.copy}
          data-backward={direction < 0}
          aria-live={autoPlay ? "off" : "polite"}
          onFocusCapture={() => setPlaying(false)}
        >
          {SLIDES.map((slide, i) => {
            const active = index === i;
            return (
              <div
                key={slide.image}
                id={`hero-slide-${i + 1}`}
                className={styles.panel}
                data-active={active}
                data-animate={active && revision > 0}
                aria-hidden={!active}
                inert={!active}
              >
                <h1 className={slide.label ? styles.leadTitle : undefined}>
                  {slide.label && <span className={styles.brandLabel}>{slide.label} </span>}
                  {slide.title}
                  {slide.subline && <span className={styles.sloganLine}>{" "}{slide.subline}</span>}
                  {" "}
                  <span className={styles.accent}>{slide.accent}</span>
                </h1>
                <p>{slide.lead}</p>
                <Link href={slide.href} className="brand-button">{slide.action}</Link>
              </div>
            );
          })}
        </div>

        <div className={styles.controls}>
          <div className={styles.dots} role="group" aria-label="Chọn slide giới thiệu">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.image}
                type="button"
                className={styles.dot}
                aria-label={`Chuyển đến slide ${i + 1}: ${[slide.label, slide.title, slide.subline, slide.accent].filter(Boolean).join(" ")}`}
                aria-controls={`hero-slide-${i + 1}`}
                aria-pressed={index === i}
                onClick={() => selectSlide(i)}
                onKeyDown={(event) => handleDotKey(event, i)}
              />
            ))}
          </div>
          {!reducedMotion && (
            <button
              type="button"
              className={styles.play}
              aria-label={playing ? "Tạm dừng trình chiếu" : "Phát trình chiếu"}
              onClick={() => setPlaying((wasPlaying) => !wasPlaying)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                {playing ? <path d="M4.5 3.5h2v9h-2zm5 0h2v9h-2z" /> : <path d="M5 3.5 12 8l-7 4.5z" />}
              </svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
