"use client";

import React, { useState } from "react";

type NewsCategory = "scam" | "ai" | "verified";

interface NewsItem {
  id: string;
  category: NewsCategory;
  badgeText: string;
  badgeClass: string;
  thumbClass: string;
  readTime: string;
  dateLabel: string;
  title: string;
  summary: string;
  statusLabel: string;
  detail: string;
}

const NEWS_ITEMS: NewsItem[] = [
  {
    id: "hoc-bong-gia",
    category: "scam",
    badgeText: "TIN GIẢ",
    badgeClass: "bg-red-100 text-brand-danger",
    thumbClass: "bg-gradient-to-br from-red-100 to-rose-50",
    readTime: "2 phút đọc",
    dateLabel: "Cập nhật mới nhất",
    title: "Cảnh báo giả mạo Bộ GD-ĐT triển khai quỹ học bổng hỗ trợ 80% học phí",
    summary:
      "Các đối tượng lập fanpage và văn bản có dấu đỏ giả nhằm thu thập thông tin cá nhân, số CCCD và tài khoản ngân hàng của sinh viên.",
    statusLabel: "TIN GIẢ – NGUY CƠ LỪA ĐẢO CAO",
    detail:
      "Bộ Giáo dục và Đào tạo khẳng định không triển khai chương trình học bổng qua các đường link không chính thống hay yêu cầu chuyển khoản phí hồ sơ. Sinh viên chỉ theo dõi thông báo từ cổng thông tin chính thức của nhà trường (.edu.vn) và cơ quan nhà nước (.gov.vn).",
  },
  {
    id: "deepfake-tong-tien",
    category: "ai",
    badgeText: "CẢNH BÁO AI",
    badgeClass: "bg-amber-100 text-amber-800",
    thumbClass: "bg-gradient-to-br from-amber-100 to-yellow-50",
    readTime: "3 phút đọc",
    dateLabel: "Cảnh báo công nghệ",
    title: "Chiêu trò cắt ghép ảnh và video Deepfake bằng AI để tống tiền gia tăng",
    summary:
      "Kẻ xấu lấy ảnh công khai trên mạng xã hội, sử dụng AI tạo hình ảnh/video nhạy cảm rồi đe dọa nạn nhân chuyển tiền.",
    statusLabel: "CẢNH BÁO THỦ ĐOẠN MỚI",
    detail:
      "Khi gặp tình huống bị đe dọa bằng hình ảnh/video cắt ghép, tuyệt đối không chuyển tiền, giữ nguyên bằng chứng (tin nhắn, số tài khoản, link) và trình báo ngay cho cơ quan công an gần nhất hoặc bộ phận hỗ trợ an toàn thông tin.",
  },
  {
    id: "lay-lai-tien-lua-dao",
    category: "scam",
    badgeText: "TIN GIẢ",
    badgeClass: "bg-red-100 text-brand-danger",
    thumbClass: "bg-gradient-to-br from-slate-200 to-slate-50",
    readTime: "4 phút đọc",
    dateLabel: "An toàn tài chính",
    title: "Không thể lấy lại tiền bị lừa đảo từ những lời quảng cáo trên mạng xã hội",
    summary:
      "Nhiều trang mạo danh “luật sư” hoặc “chuyên gia thu hồi tiền treo” tiếp tục lừa nạn nhân nộp thêm phí giải ngân lần hai.",
    statusLabel: "TIN GIẢ – BẪY LỪA ĐẢO KÉP",
    detail:
      "Không có dịch vụ tư nhân nào trên mạng xã hội có quyền truy vết và thu hồi tiền bị lừa đảo. Mọi yêu cầu đóng 'phí xác minh', 'thuế giải ngân' đều là lừa đảo tiếp diễn.",
  },
  {
    id: "bao-hiem-xa-hoi",
    category: "verified",
    badgeText: "ĐÃ XÁC THỰC",
    badgeClass: "bg-emerald-100 text-emerald-700",
    thumbClass: "bg-gradient-to-br from-teal-100 to-emerald-50",
    readTime: "2 phút đọc",
    dateLabel: "Thông tin chính thống",
    title: "Hà Nội: Cảnh giác công văn giả mạo chi trả chế độ bảo hiểm xã hội",
    summary:
      "Bảo hiểm xã hội Hà Nội xác nhận các văn bản yêu cầu cài app lạ để nhận trợ cấp là giả mạo, người dân cần kiểm tra qua VssID.",
    statusLabel: "ĐÃ XÁC THỰC TỪ CƠ QUAN CHỨC NĂNG",
    detail:
      "Thông tin cảnh báo từ Bảo hiểm xã hội TP. Hà Nội là chính xác. Người lao động tuyệt đối không cài đặt file APK hoặc truy cập link lạ ngoài ứng dụng VssID chính thức.",
  },
];

const FILTERS: { key: "all" | NewsCategory; label: string }[] = [
  { key: "all", label: "Tất cả" },
  { key: "scam", label: "Cảnh báo lừa đảo" },
  { key: "ai", label: "Chiêu trò AI / Deepfake" },
  { key: "verified", label: "Tin vừa kiểm chứng" },
];

export default function NewsSection() {
  const [activeFilter, setActiveFilter] = useState<"all" | NewsCategory>("all");
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const visibleNews =
    activeFilter === "all" ? NEWS_ITEMS : NEWS_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section id="news" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary">
            Cập nhật &amp; Cảnh báo
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-brand-navy">
            Công bố tin giả &amp; Điểm tin vừa kiểm chứng
          </h2>
          <p className="mt-3 text-slate-600">
            Theo dõi các thông tin sai lệch mới nhất đã được đội ngũ Info Shield xác minh và cảnh báo.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8" role="tablist" aria-label="Lọc tin tức theo danh mục">
          {FILTERS.map((filter) => (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActiveFilter(filter.key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
                activeFilter === filter.key
                  ? "bg-brand-navy text-white border-brand-navy"
                  : "bg-white text-slate-600 border-slate-200 hover:border-brand-navy"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleNews.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col"
            >
              <div className={`px-5 py-3.5 flex items-center justify-between ${item.thumbClass}`}>
                <span className={`px-2.5 py-1 rounded-md text-xs font-extrabold ${item.badgeClass}`}>
                  {item.badgeText}
                </span>
                <span className="text-xs font-semibold text-slate-600">{item.readTime}</span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="text-xs font-bold text-brand-primary mb-1.5">{item.dateLabel}</span>
                <h3 className="text-lg font-bold text-brand-navy mb-2 leading-snug">{item.title}</h3>
                <p className="text-sm text-slate-600 mb-4 flex-1">{item.summary}</p>
                <button
                  type="button"
                  onClick={() => setSelectedNews(item)}
                  className="text-sm font-bold text-brand-primary hover:underline text-left"
                >
                  Xem kết quả kiểm chứng →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedNews && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-slate-900/60" onClick={() => setSelectedNews(null)} />
          <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedNews(null)}
              aria-label="Đóng hộp thoại"
              className="absolute top-3 right-4 text-2xl text-slate-400 hover:text-slate-700"
            >
              ×
            </button>
            <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-extrabold ${selectedNews.badgeClass}`}>
              {selectedNews.statusLabel}
            </span>
            <h3 className="mt-3 text-xl font-bold text-brand-navy">{selectedNews.title}</h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed mb-6">{selectedNews.detail}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#participate"
                onClick={() => setSelectedNews(null)}
                className="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-brand-primary to-brand-teal"
              >
                Phản ánh thêm thông tin
              </a>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="px-5 py-2.5 rounded-xl text-sm font-bold text-brand-navy border border-slate-200 hover:border-brand-primary"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
