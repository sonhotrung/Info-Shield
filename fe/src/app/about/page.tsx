import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TeamSection from "@/components/sections/homepage/TeamSection";
import { plannedProducts, project, projectGoals, projectMilestones, surveyStats } from "@/data/project";

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow">
        <section className="border-b border-brand-line bg-brand-blush py-10 md:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="mb-3 text-sm font-bold text-brand-strong">{project.group}</p>
            <h1 className="max-w-4xl text-3xl font-extrabold leading-tight text-brand-navy sm:text-5xl">
              {project.subtitle}
            </h1>
            <p className="mt-4 max-w-3xl leading-relaxed text-slate-700 sm:text-lg">
              INFO SHIELD là đề xuất dự án của {project.group} tại {project.institution}. Dự án ưu tiên sinh viên, giúp hình thành thói quen đối chiếu nguồn tin trước khi chia sẻ.
            </p>
          </div>
        </section>

        <section className="py-14 md:py-20" aria-labelledby="goals-title">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 id="goals-title" className="mb-6 text-3xl font-extrabold">Mục tiêu dự án</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {projectGoals.map(({ title, description }) => (
                <article key={title} className="border border-brand-line bg-white p-5">
                  <h3 className="mb-2 font-bold">{title}</h3><p className="text-sm leading-relaxed text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-brand-line bg-brand-rose py-14" aria-labelledby="survey-title">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 id="survey-title" className="text-3xl font-extrabold">Sinh viên ULIS gặp tin giả ra sao?</h2>
            <p className="mt-2 text-slate-600">Khảo sát của Nhóm 40 tại ULIS gồm 74 câu trả lời.</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {surveyStats.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end gap-2 border-t-2 border-brand-primary bg-white p-4">
                  <dt className="text-sm leading-relaxed text-slate-700">{label}</dt>
                  <dd className="text-3xl font-extrabold text-brand-strong sm:text-4xl">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-3xl font-extrabold">Sản phẩm dự kiến</h2>
              <dl className="divide-y divide-brand-line border-y border-brand-line">
                {plannedProducts.map(({ title, description }) => (
                  <div className="py-4" key={title}>
                    <dt className="font-bold">{title}</dt><dd className="mt-1 text-sm leading-relaxed text-slate-600">{description}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Dự án hướng đến sinh viên, người dùng Internet, nhà báo, cơ quan truyền thông, doanh nghiệp, nhà nghiên cứu và tổ chức phi chính phủ.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-extrabold">Kế hoạch triển khai</h2>
              <p className="mb-4 mt-2 text-sm text-slate-600">Thời gian dự kiến từ {project.period}.</p>
              <ol className="divide-y divide-brand-line border-y border-brand-line">
                {projectMilestones.map(({ date, label }) => (
                  <li className="py-3" key={date}>
                    <span className="block text-sm font-bold text-brand-strong">{date}</span>
                    <span className="text-sm leading-relaxed text-slate-700">{label}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
        <TeamSection />
      </div>
      <Footer />
    </main>
  );
}
