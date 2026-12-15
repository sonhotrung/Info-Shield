import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BenefitsSection from "@/components/sections/homepage/BenefitsSection";
import TeamSection from "@/components/sections/homepage/TeamSection";

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow">
        <section className="pt-28 pb-12 md:pt-32 md:pb-16 bg-slate-50 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy leading-tight mb-5">
              Xây dựng cộng đồng số minh bạch từ sự thật
            </h1>
            <p className="text-slate-600 text-base sm:text-lg max-w-3xl leading-relaxed">
              <strong>Info Shield</strong> ra đời tại Trường Đại học Ngoại ngữ – ĐHQGHN (ULIS) với sứ mệnh nâng cao
              nhận thức, trang bị kỹ năng phản biện thông tin và kết nối sinh viên trong cuộc chiến phòng chống tin
              giả, lừa đảo công nghệ cao trên không gian mạng.
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 p-6">
                <h2 className="text-lg font-bold text-brand-navy mb-2">Sứ mệnh</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Tạo ra không gian mở giúp người trẻ tiếp cận thông tin đã được kiểm chứng, đồng thời chủ động phát
                  hiện và lan tỏa sự thật.
                </p>
              </div>
              <div className="bg-white border border-slate-200 p-6">
                <h2 className="text-lg font-bold text-brand-navy mb-2">Tầm nhìn</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Trở thành lá chắn thông tin tin cậy dành cho sinh viên Việt Nam, kết hợp sức mạnh cộng đồng với công
                  nghệ kiểm chứng hiện đại.
                </p>
              </div>
              <div className="bg-white border border-slate-200 p-6">
                <h2 className="text-lg font-bold text-brand-navy mb-2">Giá trị cốt lõi</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Khách quan – Minh bạch – Kịp thời – Trách nhiệm với cộng đồng mạng.
                </p>
              </div>
            </div>
          </div>
        </section>

        <BenefitsSection />
        <TeamSection />
      </div>

      <Footer />
    </main>
  );
}
