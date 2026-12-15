"use client";

import React, { useState } from "react";
import Link from "next/link";
import { OFFICIAL_ARTICLES, OFFICIAL_VIDEOS } from "@/data/newsData";

const FEATURED_ARTICLE = OFFICIAL_ARTICLES[2]; // VTV: Cảnh giác trước thông tin xấu độc
const HOT_ARTICLES = [
  { ...OFFICIAL_ARTICLES[10], fallbackImage: "/img/news-hot-1.svg" }, // Tuổi Trẻ: Deepfake
  { ...OFFICIAL_ARTICLES[21], fallbackImage: "/img/news-hot-2.svg" }, // VTV: 30 kịch bản lừa đảo
  { ...OFFICIAL_ARTICLES[31], fallbackImage: "/img/news-hot-3.svg" }, // ANTV: Giả mạo Cổng DVC Quốc gia
];
const RELATED_ARTICLES = [
  OFFICIAL_ARTICLES[5], // VTV: Làm giả video MC VTV
  OFFICIAL_ARTICLES[7], // Thanh Niên: Hơn một nửa tin giả có yếu tố AI
  OFFICIAL_ARTICLES[16], // VTV: Chiếm Zalo giả giọng người thân
  OFFICIAL_ARTICLES[32], // Nhân Dân: Tra cứu website lừa đảo trên VNeID
  OFFICIAL_ARTICLES[40], // Báo Chính phủ: Giả mạo Bộ Tài chính
];

const YOUTUBE_VIDEOS = OFFICIAL_VIDEOS.filter((v) => Boolean(v.youtubeId));
const FEATURED_VTV_VIDEOS = [
  OFFICIAL_VIDEOS[0], // Quyết liệt đấu tranh chống tin giả
  OFFICIAL_VIDEOS[6], // Cảnh báo thủ đoạn Deepfake
  OFFICIAL_VIDEOS[12], // Thủ đoạn lừa đảo mới trên không gian mạng
];

export default function NewsSection() {
  const [activeYoutubeId, setActiveYoutubeId] = useState(YOUTUBE_VIDEOS[0]?.youtubeId || "xWfoJaYqFdI");

  return (
    <section id="news" className="py-16 md:py-20 bg-[#FAFAFA] border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
            Bản tin &amp; Video phòng chống tin giả
          </h2>
          <Link href="/news" className="text-sm font-bold text-[#E11D48] hover:underline shrink-0">
            Xem tất cả 50 bài báo &amp; 30 video →
          </Link>
        </div>

        {/* Phần 1: Báo Mới style — 1 Tin nổi bật + 3 Tin hot + Cột liên quan */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <a
              href={FEATURED_ARTICLE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-[#FFF0F3] border border-[#E11D48]/20 p-5 sm:p-6 hover:border-[#E11D48] transition grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
            >
              <div className="md:col-span-5 flex flex-col justify-between h-full">
                <div>
                  <div className="text-xs text-[#E11D48] font-bold uppercase tracking-wide mb-2">
                    {FEATURED_ARTICLE.source} · {FEATURED_ARTICLE.category}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E293B] leading-snug group-hover:text-[#E11D48] transition-colors mb-3">
                    {FEATURED_ARTICLE.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thông tin chính thống cảnh báo người dân về các tin giả, thông tin xấu độc và thủ đoạn xuyên tạc
                  trên không gian mạng.
                </p>
              </div>

              <div className="md:col-span-7 relative overflow-hidden aspect-[16/10] bg-slate-900">
                <img
                  src={FEATURED_ARTICLE.image || "/img/news-featured.svg"}
                  alt={FEATURED_ARTICLE.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300"
                />
              </div>
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {HOT_ARTICLES.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white border border-slate-200 hover:border-[#E11D48] transition flex flex-col"
                >
                  <div className="aspect-[16/10] bg-slate-900 overflow-hidden">
                    <img
                      src={item.image || item.fallbackImage}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <div className="text-[11px] font-bold text-[#E11D48] mb-1.5">
                      {item.source} · {item.category}
                    </div>
                    <h4 className="text-sm font-bold text-[#1E293B] leading-snug group-hover:text-[#E11D48] transition-colors line-clamp-3">
                      {item.title}
                    </h4>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border border-slate-200 p-5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B] pb-3 border-b border-slate-200">
              Thông tin liên quan
            </h3>
            <div className="divide-y divide-slate-200">
              {RELATED_ARTICLES.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-3.5 group"
                >
                  <h4 className="text-sm font-bold text-[#1E293B] leading-snug group-hover:text-[#E11D48] transition-colors mb-1.5">
                    {item.title}
                  </h4>
                  <div className="text-xs text-slate-500">
                    <span className="font-semibold text-[#E11D48]">{item.source}</span> · {item.category}
                  </div>
                </a>
              ))}
            </div>
          </aside>
        </div>

        {/* Phần 2: Video truyền hình & Cảnh báo ngay trên Mainpage */}
        <div className="mt-12 pt-10 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E293B]">
              Video cảnh báo &amp; Phóng sự an toàn thông tin
            </h3>
            <Link href="/news" className="text-sm font-bold text-[#E11D48] hover:underline shrink-0">
              Xem đủ 30 video →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white border border-slate-200 p-4">
              <div className="aspect-video bg-slate-900 overflow-hidden mb-3">
                <iframe
                  src={`https://www.youtube.com/embed/${activeYoutubeId}`}
                  title="Video cảnh báo an toàn thông tin Info Shield"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {YOUTUBE_VIDEOS.map((yt, idx) => (
                  <button
                    key={yt.id}
                    type="button"
                    onClick={() => yt.youtubeId && setActiveYoutubeId(yt.youtubeId)}
                    className={`text-left p-2.5 border text-xs font-bold transition line-clamp-2 ${
                      activeYoutubeId === yt.youtubeId
                        ? "bg-[#E11D48] text-white border-[#E11D48]"
                        : "bg-[#FFF0F3] text-[#1E293B] border-slate-200 hover:border-[#E11D48]"
                    }`}
                  >
                    Video {idx + 1}: {yt.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              {FEATURED_VTV_VIDEOS.map((vid) => (
                <a
                  key={vid.id}
                  href={vid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white border border-slate-200 hover:border-[#E11D48] p-3 flex items-center gap-4 transition"
                >
                  <div className="w-32 aspect-video bg-slate-900 overflow-hidden shrink-0">
                    <img
                      src={vid.image || "/img/news-featured.svg"}
                      alt={vid.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold text-[#E11D48] mb-1">
                      {vid.source} · {vid.category}
                    </span>
                    <h4 className="text-sm font-bold text-[#1E293B] leading-snug group-hover:text-[#E11D48] line-clamp-2">
                      {vid.title}
                    </h4>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Lời mời sang trang /news */}
        <div className="mt-10 bg-[#FFF0F3] border border-[#E11D48]/25 p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <strong className="block text-base sm:text-lg text-[#1E293B]">
              Khám phá kho 50 bài báo chính thống &amp; 30 video cảnh báo an toàn thông tin
            </strong>
            <span className="text-sm text-slate-600">
              Hãy truy cập chuyên mục Tin tức để lọc theo chủ đề, tìm kiếm và theo dõi đầy đủ các bản tin mới nhất.
            </span>
          </div>
          <Link href="/news" className="brand-button shrink-0">
            Truy cập trang Tin tức →
          </Link>
        </div>
      </div>
    </section>
  );
}
