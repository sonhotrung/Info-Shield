import React from "react";
import Link from "next/link";

const TESTIMONIALS = [
  {
    initials: "NH",
    name: "Nguyễn Quang Huy",
    role: "Sinh viên Khoa NN&VH Nga – ULIS",
    quote:
      "“Trong thời đại số hóa, tin tức lan truyền quá nhanh. Từ khi biết đến Info Shield, mình tự tin hơn khi tiếp nhận thông tin trên mạng nhờ các bài cảnh báo kịp thời.”",
  },
  {
    initials: "LH",
    name: "Lê Minh Hương",
    role: "Sinh viên năm 2 – Ngôn ngữ Anh",
    quote:
      "“Nhờ chuyên mục cảnh báo học bổng giả trên Info Shield, mình đã kịp thời nhắc bạn bè không bấm vào link lạ yêu cầu nhập CCCD. Giao diện rất dễ nhìn và thông tin cực kỳ sát thực tế.”",
  },
  {
    initials: "TA",
    name: "Trần Tuấn Anh",
    role: "Thành viên CLB Truyền thông Sinh viên",
    quote:
      "“Hoạt động kiểm chứng thông tin của Info Shield rất thiết thực. Sinh viên không chỉ học cách nhận diện Deepfake mà còn biết cách phản ánh tin xấu độc một cách có trách nhiệm.”",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-20 bg-brand-bg border-t border-brand-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-navy">
              Phản hồi từ người dùng
            </h2>
            <p className="mt-2 text-slate-600">
              Những chia sẻ thực tế từ sinh viên, giảng viên và thành viên đã trải nghiệm nền tảng Info Shield.
            </p>
          </div>
          <Link href="/rate" className="text-sm font-bold text-brand-primary hover:underline shrink-0">
            Gửi ý kiến đánh giá →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="bg-slate-50 border border-brand-line p-6 flex flex-col justify-between"
            >
              <div>
                <div className="text-amber-500 text-base tracking-widest mb-3" aria-label="Đánh giá 5 trên 5 sao">
                  ★★★★★
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">{item.quote}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-navy text-white font-extrabold text-xs grid place-items-center shrink-0">
                  {item.initials}
                </div>
                <div>
                  <strong className="block text-sm text-brand-navy">{item.name}</strong>
                  <span className="text-xs text-slate-500">{item.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
