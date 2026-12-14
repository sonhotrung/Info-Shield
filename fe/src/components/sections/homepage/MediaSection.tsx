import React from "react";

const TALKSHOWS = [
  {
    num: "01",
    title: "Vì sao chúng ta dễ tin vào tin giả?",
    desc: "Giải mã tâm lý đám đông, hiệu ứng buồng vang và tiêu đề giật gân.",
  },
  {
    num: "02",
    title: "Cẩm nang nhận diện Deepfake & Giả mạo",
    desc: "5 dấu hiệu nhận biết video, giọng nói AI và đường link lừa đảo.",
  },
  {
    num: "03",
    title: "Quy trình 3 bước kiểm chứng tin tức",
    desc: "Dừng lại 10 giây → Kiểm tra nguồn gốc → Đối chiếu báo chí chính thống.",
  },
];

export default function MediaSection() {
  return (
    <section id="media" className="py-16 md:py-20 bg-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary">
            Hình ảnh &amp; Video truyền thông
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-brand-navy">
            Talkshow &amp; Cẩm nang phòng chống tin giả
          </h2>
          <p className="mt-3 text-slate-600">
            Trực quan hóa kiến thức an toàn thông tin qua video phân tích chuyên sâu và quy trình kiểm chứng 3 bước.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="relative pt-[56.25%] bg-slate-900">
              <iframe
                src="https://www.youtube.com/embed/2yR4gC1Q6aY"
                title="Video kỹ năng nhận diện và phòng chống tin giả trên không gian mạng"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
            <div className="p-6">
              <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold bg-emerald-100 text-emerald-700">
                VIDEO CHUYÊN ĐỀ
              </span>
              <h3 className="mt-3 text-xl font-bold text-brand-navy">
                Cuộc chiến chống tin giả &amp; Bảo vệ an toàn thông tin sinh viên
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Phân tích cơ chế lan truyền tin giả trên mạng xã hội và cách áp dụng tư duy phản biện trước khi nhấn nút chia sẻ.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            {TALKSHOWS.map((item) => (
              <article
                key={item.num}
                className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-primary to-brand-teal text-white font-extrabold grid place-items-center shrink-0">
                  {item.num}
                </div>
                <div>
                  <h4 className="font-bold text-brand-navy text-base">{item.title}</h4>
                  <p className="text-sm text-slate-600 mt-1">{item.desc}</p>
                </div>
              </article>
            ))}

            <div className="bg-brand-navy text-white rounded-2xl p-5 space-y-1">
              <strong className="block text-sm">Nguyên tắc vàng của Info Shield:</strong>
              <span className="block text-sm text-slate-300">
                Không vội tin – Không vội chia sẻ – Luôn kiểm chứng chéo.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
