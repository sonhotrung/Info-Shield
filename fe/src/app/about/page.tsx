import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutHero from "@/components/sections/about/AboutHero";
import TeamSection from "@/components/sections/homepage/TeamSection";
import { plannedProducts, project, projectGoals, surveyStats } from "@/data/project";

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FAFAFA]">
      <Navbar />

      <div className="flex-grow">
        {/* 1. Hero Banner (Full-screen 1 slide giống Hero trang chủ, chỉ có hiệu ứng chữ hiện ra) */}
        <AboutHero />

        {/* 2. Bảng số liệu chi tiết (Impact từ khảo sát ULIS) */}
        <section className="bg-[#FFF0F3] border-b border-[#E11D48]/20 py-14 md:py-16" aria-labelledby="survey-title">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#E11D48] mb-2">
                Số liệu khảo sát thực tế
              </p>
              <h2 id="survey-title" className="text-2xl sm:text-4xl font-extrabold text-[#1E293B]">
                Sinh viên ULIS đối mặt với tin giả ra sao?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Kết quả khảo sát của {project.group} tại ULIS gồm 74 câu trả lời cho thấy khoảng trống lớn về thói quen
                và công cụ kiểm chứng thông tin.
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {surveyStats.map(({ value, label }) => (
                <div
                  key={label}
                  className="flex flex-col-reverse justify-end gap-2 border-t-4 border-[#E11D48] bg-white p-6 border-x border-b border-slate-200"
                >
                  <dt className="text-sm font-medium leading-relaxed text-[#1E293B]">{label}</dt>
                  <dd className="text-4xl sm:text-5xl font-black tracking-tight text-[#E11D48] leading-none">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 3. Mục tiêu & Sản phẩm dự kiến (Không có Timeline) */}
        <section className="py-16 md:py-20 bg-white border-b border-slate-200" aria-labelledby="goals-title">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-14">
            <div>
              <h2 id="goals-title" className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] mb-6">
                Mục tiêu cốt lõi của dự án
              </h2>
              <div className="grid gap-5 md:grid-cols-3">
                {projectGoals.map(({ title, description }, idx) => (
                  <article key={title} className="border border-slate-200 bg-[#FAFAFA] p-6">
                    <span className="block text-xl font-black text-[#E11D48] mb-2">0{idx + 1}</span>
                    <h3 className="text-base font-bold text-[#1E293B] mb-2">{title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] mb-6">
                Sản phẩm &amp; Giải pháp dự kiến
              </h2>
              <div className="grid gap-5 md:grid-cols-3">
                {plannedProducts.map(({ title, description }) => (
                  <article key={title} className="border border-slate-200 bg-[#FFF0F3]/60 p-6">
                    <h3 className="text-base font-bold text-[#1E293B] mb-2">{title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Con người & Cam kết (Team + CTA) */}
        <TeamSection />

        <section className="py-14 bg-[#FFF0F3] border-t border-[#E11D48]/20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
            <blockquote className="text-lg sm:text-2xl font-bold text-[#1E293B] leading-relaxed mb-4">
              “Mỗi sinh viên biết kiểm chứng một thông tin trước khi chia sẻ là một lá chắn vững chắc cho cộng đồng mạng
              an toàn hơn.”
            </blockquote>
            <p className="text-sm font-semibold text-[#E11D48] mb-7">
              {project.contact.name} — {project.contact.role}, {project.group} (ULIS)
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/#participate" className="brand-button">
                Đăng ký tham gia hoạt động →
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold text-[#1E293B] bg-white border border-slate-300 hover:border-[#E11D48] hover:text-[#E11D48] transition"
              >
                Liên hệ với nhóm
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
