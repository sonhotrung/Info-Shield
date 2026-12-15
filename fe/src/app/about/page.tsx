import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BenefitsSection from "@/components/sections/homepage/BenefitsSection";
import ContactSection from "@/components/sections/homepage/ContactSection";

const TEAM_MEMBERS = [
  { name: "Nhóm Nghiên cứu & Kiểm chứng", role: "Fact-Check & Phân tích nguồn tin", initials: "FC" },
  { name: "Nhóm Công nghệ & AI", role: "Phát triển công cụ Check AI & Web", initials: "AI" },
  { name: "Nhóm Truyền thông Sinh viên", role: "Talkshow, Cẩm nang & Workshop", initials: "TT" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow">
        <section className="pt-28 pb-16 md:pt-32 md:pb-20 bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.12),transparent_45%)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-brand-primary text-xs font-extrabold uppercase tracking-wider mb-4">
              Về chúng tôi · About Info Shield
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy leading-tight mb-5">
              Xây dựng cộng đồng số minh bạch từ sự thật
            </h1>
            <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
              <strong>Info Shield</strong> ra đời tại Trường Đại học Ngoại ngữ – ĐHQGHN (ULIS) với sứ mệnh nâng cao
              nhận thức, trang bị kỹ năng phản biện thông tin và kết nối sinh viên trong cuộc chiến phòng chống tin
              giả, lừa đảo công nghệ cao trên không gian mạng.
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-bold text-brand-navy mb-2">🎯 Sứ mệnh</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Tạo ra không gian mở giúp người trẻ tiếp cận thông tin đã được kiểm chứng, đồng thời chủ động phát
                  hiện và lan tỏa sự thật.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-bold text-brand-navy mb-2">🔭 Tầm nhìn</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Trở thành lá chắn thông tin tin cậy dành cho sinh viên Việt Nam, kết hợp sức mạnh cộng đồng với công
                  nghệ AI.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-bold text-brand-navy mb-2">💡 Giá trị cốt lõi</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Khách quan – Minh bạch – Kịp thời – Trách nhiệm với cộng đồng mạng.
                </p>
              </div>
            </div>
          </div>
        </section>

        <BenefitsSection />

        <section className="py-14 bg-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary">
                Đội ngũ vận hành
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-brand-navy">
                Các ban chuyên môn tại Info Shield
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-center gap-4"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-teal text-white font-extrabold text-lg grid place-items-center shrink-0">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy">{member.name}</h3>
                    <p className="text-sm text-slate-600 mt-0.5">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </div>

      <Footer />
    </main>
  );
}
