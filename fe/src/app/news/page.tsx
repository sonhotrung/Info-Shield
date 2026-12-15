import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsSection from "@/components/sections/homepage/NewsSection";
import { project } from "@/data/project";

export default function NewsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow">
        <section className="border-b border-brand-line bg-brand-blush py-10 md:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy leading-tight">
              Kế hoạch truyền thông INFO SHIELD
            </h1>
            <p className="mt-3 text-slate-600 max-w-2xl">
              Các chủ đề dự kiến đăng trên website và fanpage INFO SHIELD từ {project.communicationPeriod}.
            </p>
          </div>
        </section>

        <NewsSection fullPlan />
      </div>

      <Footer />
    </main>
  );
}
