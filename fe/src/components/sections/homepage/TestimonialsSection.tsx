import React from "react";

const TESTIMONIALS = [
  {
    initials: "NH",
    name: "Nguyễn Quang Huy",
    role: "Sinh viên Khoa NN&VH Nga – ULIS",
    quote:
      "“Trong thời đại số hóa, tin tức lan truyền quá nhanh. Từ khi biết đến Info Shield, mình tự tin hơn khi tiếp nhận thông tin trên mạng nhờ công cụ Check AI và các bài cảnh báo kịp thời.”",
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
      "“Workshop kiểm chứng thông tin của Info Shield rất thiết thực. Sinh viên không chỉ học cách nhận diện Deepfake mà còn biết cách phản ánh tin xấu độc một cách có trách nhiệm.”",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-20 bg-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary">
            Đánh giá &amp; Phản hồi
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-brand-navy">
            Người dùng nói gì về Info Shield?
          </h2>
          <p className="mt-3 text-slate-600">
            Những chia sẻ thực tế từ sinh viên, giảng viên và thành viên đã trải nghiệm nền tảng Info Shield.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="text-amber-500 text-base tracking-widest mb-3" aria-label="Đánh giá 5 trên 5 sao">
                  ★★★★★
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">{item.quote}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-primary to-brand-teal text-white font-extrabold text-sm grid place-items-center shrink-0">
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
