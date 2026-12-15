const verificationSteps = [
  {
    title: "Dừng lại",
    description: "Khoan bấm vào liên kết hoặc chuyển tiếp tin nhắn giục đăng ký.",
  },
  {
    title: "Tìm nguồn gốc",
    description: "Tìm thông báo học bổng trên website của trường. Kiểm tra đơn vị đăng và ngày công bố.",
  },
  {
    title: "Đối chiếu",
    description: "So sánh thông tin và thời điểm công bố với một nguồn độc lập.",
  },
];

export default function MediaSection() {
  return (
    <section id="media" aria-labelledby="media-title" className="scroll-mt-24 border-y border-brand-line bg-brand-rose py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-widest text-brand-strong">
          Cẩm nang video
        </p>
        <h2 id="media-title" className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-5xl">
          Tin học bổng? Kiểm chứng qua 3 bước.
        </h2>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          <figure className="min-w-0 lg:col-span-8">
            <video
              aria-label="Video hướng dẫn kiểm chứng tin học bổng qua 3 bước"
              aria-describedby="media-steps"
              controls
              playsInline
              preload="none"
              poster="/video/kiem-chung-3-buoc.webp"
              width={1440}
              height={810}
              className="aspect-video w-full border border-brand-line bg-brand-navy"
            >
              <source src="/video/kiem-chung-3-buoc.mp4" type="video/mp4" />
              <a href="/video/kiem-chung-3-buoc.mp4">Mở video kiểm chứng tin học bổng</a>
            </video>
            <figcaption className="mt-3 text-sm leading-relaxed text-slate-600">
              Tình huống minh họa do INFO SHIELD thực hiện. Tham khảo{" "}
              <a
                href="https://www.youtube.com/watch?v=IiIdVoeGkUs"
                className="font-semibold text-brand-strong underline underline-offset-2"
              >
                cẩm nang phòng chống tin giả của Tây Ninh TV
              </a>
              .
            </figcaption>
          </figure>

          <ol id="media-steps" className="divide-y divide-brand-line border-y border-brand-line lg:col-span-4">
            {verificationSteps.map(({ title, description }, index) => (
              <li key={title} className="flex gap-4 py-4">
                <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center bg-brand-primary text-sm font-extrabold text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-brand-navy">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
