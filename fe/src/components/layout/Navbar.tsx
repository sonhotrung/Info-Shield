"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Brand from "./Brand";

const NAV_LINKS = [
  { name: "Trang chủ", href: "/" },
  { name: "Về chúng tôi", href: "/about" },
  { name: "Thành viên", href: "/members" },
  { name: "Tin tức", href: "/news" },
  { name: "Góp ý & Đánh giá", href: "/rate" },
  { name: "Liên hệ", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-brand-line bg-brand-bg">
      <div className="mx-auto flex max-w-6xl min-h-16 items-center justify-between gap-3 px-4 sm:px-6">
        <Brand />
        <nav
          id="main-navigation"
          className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[70dvh] overflow-auto border-b border-brand-line bg-brand-bg px-4 lg:static lg:block lg:max-h-none lg:overflow-visible lg:border-0 lg:px-0`}
          aria-label="Điều hướng chính"
          onKeyDown={(event) => {
            if (event.key === "Escape" && open) {
              setOpen(false);
              document.getElementById("site-menu-toggle")?.focus();
            }
          }}
        >
          <ul className="mx-auto flex max-w-6xl flex-col lg:flex-row lg:gap-4 xl:gap-6">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-11 items-center border-b-2 py-2 text-sm font-bold transition hover:border-brand-primary hover:text-brand-primary lg:min-h-16 ${active ? "border-brand-primary text-brand-primary" : "border-transparent text-brand-navy"}`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link href="/#participate" className="brand-button !px-3 sm:!px-4" onClick={() => setOpen(false)}>
            Gửi phản ánh
          </Link>
          <button
            id="site-menu-toggle"
            type="button"
            onClick={() => setOpen((wasOpen) => !wasOpen)}
            className="grid h-10 w-10 place-items-center rounded-full border border-brand-line text-brand-navy lg:hidden"
            aria-label={open ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
            aria-expanded={open}
            aria-controls="main-navigation"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
