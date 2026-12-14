"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { name: "Trang chủ", href: "#hero", id: "hero" },
  { name: "Lợi ích", href: "#benefits", id: "benefits" },
  { name: "Check AI", href: "#check-ai", id: "check-ai" },
  { name: "Tin cảnh báo", href: "#news", id: "news" },
  { name: "Video", href: "#media", id: "media" },
  { name: "Tham gia", href: "#participate", id: "participate" },
  { name: "Phản hồi", href: "#testimonials", id: "testimonials" },
  { name: "Liên hệ", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      if (scrollPosition < 300) {
        setActiveSection("hero");
        return;
      }

      for (const item of NAV_LINKS) {
        const element = document.getElementById(item.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <Link href="#hero" className="flex items-center gap-3 shrink-0" aria-label="Info Shield Trang chủ">
          <span className="w-10 h-10 block" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M20 3L6 9V19C6 28.1 11.98 36.44 20 39C28.02 36.44 34 28.1 34 19V9L20 3Z"
                fill="url(#navShieldGrad)"
              />
              <path
                d="M14.5 20.5L18.2 24.2L26 16.4"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="navShieldGrad" x1="6" y1="3" x2="34" y2="39" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#2563EB" />
                  <stop offset="1" stopColor="#0D9488" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="flex flex-col leading-tight">
            <strong className="text-base font-extrabold tracking-wide text-brand-navy">INFO SHIELD</strong>
            <small className="text-[11px] font-semibold text-brand-teal">
              Kiểm chứng sự thật – Bảo vệ niềm tin số
            </small>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5" aria-label="Điều hướng chính">
          <ul className="flex items-center gap-5">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`text-sm font-semibold transition-colors ${
                      isActive ? "text-brand-primary" : "text-slate-600 hover:text-brand-primary"
                    }`}
                  >
                    {item.name}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#participate"
            className="px-4 py-2 rounded-lg text-sm font-bold text-white bg-gradient-to-r from-brand-primary to-brand-teal shadow-md hover:opacity-95 transition"
          >
            Đăng ký ngay
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-lg border border-slate-200 text-brand-navy"
          aria-label="Mở menu điều hướng"
          aria-expanded={isMobileMenuOpen}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pb-4">
          <ul className="flex flex-col gap-2 pt-2">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 text-sm font-semibold text-slate-700 hover:text-brand-primary"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#participate"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-3 block text-center px-4 py-2.5 rounded-lg text-sm font-bold text-white bg-gradient-to-r from-brand-primary to-brand-teal"
          >
            Đăng ký tham gia ngay
          </a>
        </div>
      )}
    </header>
  );
}
