import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsSection from "@/components/sections/homepage/NewsSection";
import CheckAiSection from "@/components/sections/homepage/CheckAiSection";
import MediaSection from "@/components/sections/homepage/MediaSection";

export default function NewsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow">
        <section className="pt-28 pb-6 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.08),transparent_45%)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <span className="inline-block px-3.5 py-1 rounded-full bg-red-50 border border-red-200 text-brand-danger text-xs font-extrabold uppercase tracking-wider mb-3">
              Tin tức &amp; Cảnh báo
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy leading-tight">
              Cập nhật tin giả &amp; Kiểm chứng nhanh
            </h1>
            <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
              Tổng hợp các thông báo đính chính, cảnh báo lừa đảo công nghệ cao, talkshow chuyên đề và công cụ sàng lọc
              tin tức Check AI.
            </p>
          </div>
        </section>

        <NewsSection />
        <CheckAiSection />
        <MediaSection />
      </div>

      <Footer />
    </main>
  );
}
