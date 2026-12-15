"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { name: "Trang chủ", href: "/" },
  { name: "Về chúng tôi", href: "/about" },
  { name: "Thành viên", href: "/members" },
  { name: "Tin tức", href: "/news" },
  { name: "Đánh giá", href: "/rate" },
  { name: "Liên hệ", href: "/contact" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-full shadow-lg shadow-slate-900/5 px-4 sm:px-6 h-16 flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4">
        {/* Left: Brand Logo & Slogan */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 md:justify-self-start"
          aria-label="Info Shield Trang chủ"
        >
          <span className="w-9 h-9 block" aria-hidden="true">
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
            <strong className="text-sm sm:text-base font-extrabold tracking-wide text-brand-navy">
              INFO SHIELD
            </strong>
            <small className="hidden lg:block text-[10px] font-semibold text-brand-teal">
              Bảo vệ niềm tin bằng sự thật
            </small>
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center justify-self-center" aria-label="Điều hướng chính">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                      isActive
                        ? "bg-blue-50 text-brand-primary"
                        : "text-slate-600 hover:text-brand-primary hover:bg-slate-100"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: CTA Button (Desktop) & Hamburger (Mobile) */}
        <div className="flex items-center md:justify-self-end">
          <Link
            href="/#participate"
            className="hidden md:inline-flex px-4 py-2 rounded-full text-sm font-bold text-white bg-gradient-to-r from-brand-primary to-brand-teal shadow-md hover:opacity-95 transition whitespace-nowrap"
          >
            Đăng ký ngay
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full border border-slate-200 text-brand-navy"
            aria-label="Mở menu điều hướng"
            aria-expanded={isMobileMenuOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 bg-white/95 backdrop-blur-md border border-slate-200 rounded-3xl shadow-lg px-4 py-4">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-2xl text-sm font-semibold transition ${
                      isActive ? "bg-blue-50 text-brand-primary" : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/#participate"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-3 block text-center px-4 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-brand-primary to-brand-teal"
          >
            Đăng ký tham gia ngay
          </Link>
        </div>
      )}
    </header>
  );
}
