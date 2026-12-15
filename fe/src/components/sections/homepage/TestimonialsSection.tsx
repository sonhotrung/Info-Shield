import Link from "next/link";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="border-t border-brand-line bg-brand-bg py-16 md:py-20">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-5 px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold text-brand-navy sm:text-4xl">Góp ý cho INFO SHIELD</h2>
          <p className="mt-2 text-slate-600">
            Bạn có thể thử biểu mẫu đánh giá hoặc liên hệ Nhóm 40 để góp ý về cẩm nang, công cụ và hoạt động dự kiến của dự án.
          </p>
        </div>
        <Link href="/rate" className="brand-button">Xem biểu mẫu góp ý →</Link>
      </div>
    </section>
  );
}
