"use client";

import React, { useState } from "react";
import Link from "next/link";

interface NewsArticle {
  id: string;
  badgeText: string;
  badgeClass: string;
  source: string;
  timeAgo: string;
  title: string;
  summary: string;
  image?: string;
  statusLabel: string;
  detail: string;
}

const FEATURED_NEWS: NewsArticle = {
  id: "hoc-bong-gia",
  badgeText: "TIN NÓNG · TIN GIẢ",
  badgeClass: "bg-red-100 text-brand-danger",
  source: "Info Shield Fact-Check",
  timeAgo: "6 phút trước",
  title: "Cảnh báo giả mạo Bộ GD-ĐT triển khai quỹ học bổng hỗ trợ 80% học phí",
  summary:
    "Các đối tượng lập fanpage và văn bản có dấu đỏ giả nhằm thu thập thông tin cá nhân, số CCCD và tài khoản ngân hàng của sinh viên qua đường link lạ...",
  image: "/img/news-featured.svg",
  statusLabel: "TIN GIẢ – NGUY CƠ LỪA ĐẢO CAO",
  detail:
    "Bộ Giáo dục và Đào tạo khẳng định không triển khai chương trình học bổng qua các đường link không chính thống hay yêu cầu chuyển khoản phí hồ sơ. Sinh viên chỉ theo dõi thông báo từ cổng thông tin chính thức của nhà trường (.edu.vn) và cơ quan nhà nước (.gov.vn).",
};

const HOT_NEWS: NewsArticle[] = [
  {
    id: "deepfake-tong-tien",
    badgeText: "CẢNH BÁO AI",
    badgeClass: "bg-amber-100 text-amber-800",
    source: "An toàn mạng",
    timeAgo: "25 phút",
    title: "Chiêu trò cắt ghép ảnh và video Deepfake bằng AI để tống tiền gia tăng",
    summary: "Kẻ xấu lấy ảnh công khai trên mạng xã hội, tạo video nhạy cảm giả rồi đe dọa nạn nhân chuyển tiền.",
    image: "/img/news-hot-1.svg",
    statusLabel: "CẢNH BÁO THỦ ĐOẠN MỚI",
    detail:
      "Khi gặp tình huống bị đe dọa bằng hình ảnh/video cắt ghép, tuyệt đối không chuyển tiền, giữ nguyên bằng chứng (tin nhắn, số tài khoản, link) và trình báo ngay cho cơ quan công an gần nhất hoặc bộ phận hỗ trợ an toàn thông tin.",
  },
  {
    id: "lay-lai-tien-lua-dao",
    badgeText: "TIN GIẢ",
    badgeClass: "bg-red-100 text-brand-danger",
    source: "Tài chính số",
    timeAgo: "1 giờ",
    title: "Không thể lấy lại tiền bị lừa đảo từ những lời quảng cáo trên mạng xã hội",
    summary: "Nhiều trang mạo danh luật sư hoặc chuyên gia thu hồi tiền treo tiếp tục lừa nạn nhân đóng phí.",
    image: "/img/news-hot-2.svg",
    statusLabel: "TIN GIẢ – BẪY LỪA ĐẢO KÉP",
    detail:
      "Không có dịch vụ tư nhân nào trên mạng xã hội có quyền truy vết và thu hồi tiền bị lừa đảo. Mọi yêu cầu đóng 'phí xác minh', 'thuế giải ngân' đều là lừa đảo tiếp diễn.",
  },
  {
    id: "bao-hiem-xa-hoi",
    badgeText: "ĐÃ XÁC THỰC",
    badgeClass: "bg-emerald-100 text-emerald-700",
    source: "BHXH Hà Nội",
    timeAgo: "2 giờ",
    title: "Hà Nội: Cảnh giác công văn giả mạo chi trả chế độ bảo hiểm xã hội",
    summary: "BHXH Hà Nội xác nhận các văn bản yêu cầu cài app lạ nhận trợ cấp là giả mạo.",
    image: "/img/news-hot-3.svg",
    statusLabel: "ĐÃ XÁC THỰC TỪ CƠ QUAN CHỨC NĂNG",
    detail:
      "Thông tin cảnh báo từ Bảo hiểm xã hội TP. Hà Nội là chính xác. Người lao động tuyệt đối không cài đặt file APK hoặc truy cập link lạ ngoài ứng dụng VssID chính thức.",
  },
];

const RELATED_NEWS: NewsArticle[] = [
  {
    id: "rel-1",
    badgeText: "Cảnh báo",
    badgeClass: "bg-red-50 text-brand-danger",
    source: "Info Shield",
    timeAgo: "15 phút · 128 liên quan",
    title: "Sinh viên cần cảnh giác chiêu trò tuyển cộng tác viên chốt đơn online hưởng hoa hồng cao",
    summary: "Hình thức lừa đảo nhiệm vụ nạp tiền ngày càng tinh vi.",
    statusLabel: "CẢNH BÁO LỪA ĐẢO VIỆC LÀM",
    detail:
      "Tuyệt đối không chuyển tiền cọc hay làm nhiệm vụ thanh toán trước khi nhận việc làm thêm online. Các doanh nghiệp uy tín không yêu cầu ứng viên nạp tiền để mở khóa đơn hàng.",
  },
  {
    id: "rel-2",
    badgeText: "Kiểm chứng",
    badgeClass: "bg-blue-50 text-brand-primary",
    source: "Bộ TT&TT",
    timeAgo: "40 phút · 64 liên quan",
    title: "Cách nhận biết trang web giả mạo cổng dịch vụ công quốc gia chỉ trong 10 giây",
    summary: "Kiểm tra đuôi tên miền .gov.vn và chứng chỉ bảo mật.",
    statusLabel: "HƯỚNG DẪN XÁC THỰC",
    detail:
      "Mọi cổng thông tin chính thức của cơ quan nhà nước Việt Nam đều sử dụng tên miền kết thúc bằng .gov.vn. Hãy kiểm tra kỹ thanh địa chỉ trình duyệt trước khi đăng nhập VNeID.",
  },
  {
    id: "rel-3",
    badgeText: "Deepfake",
    badgeClass: "bg-amber-50 text-amber-800",
    source: "ULIS Tech",
    timeAgo: "1 giờ · 42 liên quan",
    title: "Giả giọng nói người thân bằng AI gọi điện mượn tiền gấp: 3 dấu hiệu nhận diện",
    summary: "Luôn gọi lại bằng số điện thoại thường dùng để xác minh.",
    statusLabel: "CẢNH BÁO GIẢ MẠO GIỌNG NÓI AI",
    detail:
      "Khi nhận cuộc gọi video hoặc thoại mượn tiền gấp với lý do khẩn cấp, hãy ngắt máy và gọi lại qua số điện thoại di động thông thường hoặc hỏi một câu hỏi bí mật riêng giữa hai người.",
  },
  {
    id: "rel-4",
    badgeText: "Tin giả",
    badgeClass: "bg-red-50 text-brand-danger",
    source: "Fact-Check",
    timeAgo: "2 giờ · 95 liên quan",
    title: "Bác bỏ tin đồn thất thiệt về việc thay đổi đột ngột quy chế xét tốt nghiệp đại học",
    summary: "Nhà trường khẳng định chỉ công bố thông tin trên cổng đào tạo.",
    statusLabel: "TIN GIẢ – ĐÃ ĐÍNH CHÍNH",
    detail:
      "Các bài đăng cắt ghép văn bản cũ trên mạng xã hội nhằm câu view gây hoang mang cho sinh viên. Sinh viên cần theo dõi trực tiếp thông báo từ Phòng Đào tạo.",
  },
  {
    id: "rel-5",
    badgeText: "Cẩm nang",
    badgeClass: "bg-emerald-50 text-emerald-700",
    source: "Info Shield",
    timeAgo: "3 giờ · 51 liên quan",
    title: "Cảnh báo nguy cơ mang nợ xấu vì cho thuê hoặc chụp ảnh CCCD gửi qua mạng",
    summary: "Bảo vệ dữ liệu cá nhân trước các ứng dụng vay tiền trái phép.",
    statusLabel: "KHUYẾN CÁO AN TOÀN DỮ LIỆU",
    detail:
      "Không chụp hai mặt CCCD hoặc quay video khuôn mặt gửi cho các tài khoản mạng xã hội không rõ danh tính để tránh bị lợi dụng mở tài khoản ngân hàng hoặc vay tín dụng đen.",
  },
];

export default function NewsSection() {
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);

  return (
    <section id="news" className="py-16 md:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-danger">
              Tin nóng &amp; Kiểm chứng
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-brand-navy">
              Bản tin phòng chống tin giả nổi bật
            </h2>
          </div>
          <Link href="/news" className="text-sm font-bold text-brand-primary hover:underline shrink-0">
            Xem tất cả tin tức →
          </Link>
        </div>

        {/* Main Báo Mới style layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left/Center 8 cols: 1 Featured News + 3 Hot News */}
          <div className="lg:col-span-8 space-y-6">
            {/* Featured Hot News (Text left + Big Image right) */}
            <article
              onClick={() => setSelectedNews(FEATURED_NEWS)}
              className="group cursor-pointer bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
            >
              <div className="md:col-span-5 flex flex-col justify-between h-full">
                <div>
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded text-[11px] font-extrabold mb-2.5 ${FEATURED_NEWS.badgeClass}`}
                  >
                    {FEATURED_NEWS.badgeText}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-brand-navy leading-snug group-hover:text-brand-primary transition-colors mb-2.5">
                    {FEATURED_NEWS.title}
                  </h3>
                  <div className="text-xs text-slate-500 font-semibold mb-3">
                    {FEATURED_NEWS.source} · {FEATURED_NEWS.timeAgo}
                  </div>
                </div>
                <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  {FEATURED_NEWS.summary}
                </p>
              </div>

              <div className="md:col-span-7 relative rounded-xl overflow-hidden aspect-[16/10] bg-slate-900">
                <img
                  src={FEATURED_NEWS.image}
                  alt={FEATURED_NEWS.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300"
                />
              </div>
            </article>

            {/* 3 Hot News underneath */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {HOT_NEWS.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setSelectedNews(item)}
                  className="group cursor-pointer bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                >
                  <div className="aspect-[16/10] bg-slate-900 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${item.badgeClass}`}>
                        {item.badgeText}
                      </span>
                      <span className="text-[11px] text-slate-500">{item.timeAgo}</span>
                    </div>
                    <h4 className="text-sm font-bold text-brand-navy leading-snug group-hover:text-brand-primary transition-colors line-clamp-3">
                      {item.title}
                    </h4>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right 4 cols: Related News List */}
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-navy pb-3 border-b border-slate-200">
              Thông tin liên quan
            </h3>
            <div className="divide-y divide-slate-200">
              {RELATED_NEWS.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setSelectedNews(item)}
                  className="py-3.5 cursor-pointer group"
                >
                  <h4 className="text-sm font-bold text-brand-navy leading-snug group-hover:text-brand-primary transition-colors mb-1.5">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${item.badgeClass}`}>
                      {item.source}
                    </span>
                    <span>{item.timeAgo}</span>
                  </div>
                </article>
              ))}
            </div>
          </aside>
        </div>

        {/* Invitation Banner to /news */}
        <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <strong className="block text-base sm:text-lg text-brand-navy">
              Đừng bỏ lỡ các cảnh báo lừa đảo &amp; tin nóng mới nhất mỗi ngày!
            </strong>
            <span className="text-sm text-slate-600">
              Hãy truy cập chuyên mục Tin tức để đọc thêm nhiều bài kiểm chứng và cập nhật nóng hổi khác.
            </span>
          </div>
          <Link
            href="/news"
            className="shrink-0 px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-brand-primary to-brand-teal shadow-md hover:opacity-95 transition"
          >
            Đọc nhiều tin tức nóng khác →
          </Link>
        </div>
      </div>

      {/* Detail Modal */}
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
              <Link
                href="/news"
                onClick={() => setSelectedNews(null)}
                className="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-brand-primary to-brand-teal"
              >
                Tới trang Tin tức
              </Link>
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
