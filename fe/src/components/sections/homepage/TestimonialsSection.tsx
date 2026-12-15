import React from "react";
import Link from "next/link";

const REVIEWS = [
  {
    initials: "NH",
    name: "Nguyễn Quang Huy",
    role: "Sinh viên Khoa NN&VH Nga – ULIS",
    rating: 5,
    quote:
      "“Trong thời đại số hóa, tin tức lan truyền quá nhanh. Từ khi biết đến Info Shield, mình tự tin hơn khi tiếp nhận thông tin trên mạng nhờ các bài cảnh báo kịp thời và chính thống.”",
  },
  {
    initials: "LH",
    name: "Lê Minh Hương",
    role: "Sinh viên năm 2 – Ngôn ngữ Anh",
    rating: 5,
    quote:
      "“Nhờ chuyên mục cảnh báo lừa đảo trên Info Shield, mình đã kịp thời nhắc bạn bè không bấm vào link lạ giả mạo học bổng hay yêu cầu nhập CCCD. Giao diện rất dễ nhìn và sát thực tế.”",
  },
  {
    initials: "TA",
    name: "Trần Tuấn Anh",
    role: "Thành viên CLB Truyền thông Sinh viên",
    rating: 5,
    quote:
      "“Kho 50 bài báo chính thống và 30 video từ VTV trên Info Shield cực kỳ hữu ích. Sinh viên không chỉ nhận diện được Deepfake mà còn biết cách phản ánh tin xấu độc có trách nhiệm.”",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-20 bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1E293B]">
              Đánh giá và Phản hồi từ cộng đồng
            </h2>
            <p className="mt-2 text-slate-600 max-w-2xl">
              Những nhận xét thực tế từ sinh viên ULIS và người dùng đã trải nghiệm nền tảng Info Shield.
            </p>
          </div>
          <Link href="/rate" className="brand-button shrink-0">
            Gửi góp ý &amp; bình luận →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((item) => (
            <article
              key={item.name}
              className="bg-[#FFF0F3]/60 border border-slate-200 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="text-[#E11D48] text-base tracking-widest mb-3" aria-label={`Đánh giá ${item.rating} trên 5 sao`}>
                  {"★".repeat(item.rating)}
                </div>
                <p className="text-sm text-[#1E293B]/90 leading-relaxed mb-6">{item.quote}</p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                <div className="w-10 h-10 bg-[#1E293B] text-white font-extrabold text-xs grid place-items-center shrink-0">
                  {item.initials}
                </div>
                <div>
                  <strong className="block text-sm text-[#1E293B]">{item.name}</strong>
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
