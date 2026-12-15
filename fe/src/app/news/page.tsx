import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsSection from "@/components/sections/homepage/NewsSection";

export default function NewsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow">
        <section className="border-b border-brand-line bg-brand-blush py-10 md:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy leading-tight">
              Tin tức &amp; Cảnh báo tin giả
            </h1>
            <p className="mt-3 text-slate-600 max-w-2xl">
              Tổng hợp các thông báo đính chính, cảnh báo lừa đảo công nghệ cao và bài kiểm chứng thông tin mới nhất từ
              Info Shield.
            </p>
          </div>
        </section>

        <NewsSection />
      </div>

      <Footer />
    </main>
  );
}
