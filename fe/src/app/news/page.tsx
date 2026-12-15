"use client";

import React, { useMemo, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  ARTICLE_CATEGORIES,
  OFFICIAL_ARTICLES,
  OFFICIAL_VIDEOS,
  VIDEO_CATEGORIES,
  type ArticleCategory,
  type VideoCategory,
} from "@/data/newsData";

const YOUTUBE_VIDEOS = OFFICIAL_VIDEOS.filter((v) => Boolean(v.youtubeId));

export default function NewsPage() {
  const [activeTab, setActiveTab] = useState<"articles" | "videos">("articles");
  const [articleCat, setArticleCat] = useState<"Tất cả" | ArticleCategory>("Tất cả");
  const [videoCat, setVideoCat] = useState<"Tất cả" | VideoCategory>("Tất cả");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeYoutubeId, setActiveYoutubeId] = useState(YOUTUBE_VIDEOS[0]?.youtubeId || "xWfoJaYqFdI");

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OFFICIAL_ARTICLES.filter((item) => {
      const matchCat = articleCat === "Tất cả" || item.category === articleCat;
      const matchQuery =
        !q || item.title.toLowerCase().includes(q) || item.source.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [articleCat, searchQuery]);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OFFICIAL_VIDEOS.filter((item) => {
      const matchCat = videoCat === "Tất cả" || item.category === videoCat;
      const matchQuery =
        !q || item.title.toLowerCase().includes(q) || item.source.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [videoCat, searchQuery]);

  return (
    <main className="min-h-screen flex flex-col bg-[#FAFAFA]">
      <Navbar />

      <div className="flex-grow">
        <section className="pt-28 pb-10 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1E293B] leading-tight">
              Tin tức &amp; Video An toàn thông tin
            </h1>
            <p className="mt-3 text-slate-600 max-w-3xl">
              Tổng hợp <strong>50 bài báo chính thống</strong> (Báo Chính phủ, VTV, VOV, Tuổi Trẻ, Thanh Niên, Nhân
              Dân, ANTV) và <strong>30 video truyền hình</strong> cảnh báo tin giả, Deepfake AI và lừa đảo trực tuyến.
            </p>

            {/* Tab switcher + Search */}
            <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="inline-flex border border-slate-300 bg-white" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "articles"}
                  onClick={() => setActiveTab("articles")}
                  className={`px-5 py-3 text-sm font-bold transition ${
                    activeTab === "articles"
                      ? "bg-[#E11D48] text-white"
                      : "bg-white text-[#1E293B] hover:bg-[#FFF0F3]"
                  }`}
                >
                  Bài báo chính thống ({OFFICIAL_ARTICLES.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "videos"}
                  onClick={() => setActiveTab("videos")}
                  className={`px-5 py-3 text-sm font-bold border-l border-slate-300 transition ${
                    activeTab === "videos"
                      ? "bg-[#E11D48] text-white"
                      : "bg-white text-[#1E293B] hover:bg-[#FFF0F3]"
                  }`}
                >
                  Video truyền hình ({OFFICIAL_VIDEOS.length})
                </button>
              </div>

              <div className="w-full md:w-80">
                <label htmlFor="newsSearch" className="sr-only">
                  Tìm kiếm bài báo hoặc video
                </label>
                <input
                  id="newsSearch"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm theo tiêu đề hoặc nguồn (VTV, Tuổi Trẻ...)"
                  className="w-full px-4 py-2.5 border border-slate-300 bg-white text-sm text-[#1E293B] focus:outline-none focus:border-[#E11D48]"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {activeTab === "articles" ? (
              <>
                {/* Category Filter for Articles */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {(["Tất cả", ...ARTICLE_CATEGORIES] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setArticleCat(cat)}
                      className={`px-4 py-2 text-xs sm:text-sm font-bold border transition ${
                        articleCat === cat
                          ? "bg-[#1E293B] text-white border-[#1E293B]"
                          : "bg-white text-[#1E293B] border-slate-300 hover:border-[#E11D48] hover:text-[#E11D48]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredArticles.map((article, idx) => (
                    <article
                      key={article.id}
                      className="bg-white border border-slate-200 hover:border-[#E11D48] flex flex-col justify-between transition"
                    >
                      <div>
                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block aspect-[16/10] bg-slate-900 overflow-hidden border-b border-slate-200"
                        >
                          <img
                            src={article.image || "/img/news-featured.svg"}
                            alt={article.title}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className="w-full h-full object-cover hover:scale-105 transition duration-300"
                          />
                        </a>
                        <div className="p-5 pb-0">
                          <div className="flex items-center justify-between gap-2 text-xs font-bold mb-2">
                            <span className="text-[#E11D48]">{article.source}</span>
                            <span className="text-slate-500">#{idx + 1} · {article.category}</span>
                          </div>
                          <h2 className="text-base font-bold text-[#1E293B] leading-snug mb-4">
                            {article.title}
                          </h2>
                        </div>
                      </div>

                      <div className="px-5 pb-5">
                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-extrabold uppercase tracking-wider text-[#E11D48] hover:underline"
                        >
                          Đọc bài báo gốc →
                        </a>
                      </div>
                    </article>
                  ))}
                </div>

                {filteredArticles.length === 0 && (
                  <p className="text-center text-slate-500 py-12">
                    Không tìm thấy bài báo nào khớp với từ khóa của bạn.
                  </p>
                )}
              </>
            ) : (
              <>
                {/* Featured YouTube Player for embedded videos */}
                <div className="bg-[#FFF0F3] border border-[#E11D48]/25 p-5 sm:p-6 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 aspect-video bg-slate-900 overflow-hidden">
                    <iframe
                      src={`https://www.youtube.com/embed/${activeYoutubeId}`}
                      title="Video cảnh báo an toàn thông tin và Deepfake"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                  <div className="lg:col-span-5 space-y-3">
                    <h2 className="text-lg font-extrabold text-[#1E293B]">
                      Video phát trực tiếp trên trang
                    </h2>
                    <p className="text-sm text-slate-600">
                      Chọn một trong các video YouTube dưới đây để xem ngay, hoặc bấm vào danh sách 30 video truyền hình
                      bên dưới để mở nguồn chính thức trên VTV.
                    </p>
                    <div className="space-y-2 pt-1">
                      {YOUTUBE_VIDEOS.map((yt) => (
                        <button
                          key={yt.id}
                          type="button"
                          onClick={() => yt.youtubeId && setActiveYoutubeId(yt.youtubeId)}
                          className={`w-full text-left p-3 border text-xs sm:text-sm font-bold transition ${
                            activeYoutubeId === yt.youtubeId
                              ? "bg-[#E11D48] text-white border-[#E11D48]"
                              : "bg-white text-[#1E293B] border-slate-300 hover:border-[#E11D48]"
                          }`}
                        >
                          {yt.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Category Filter for Videos */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {(["Tất cả", ...VIDEO_CATEGORIES] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setVideoCat(cat)}
                      className={`px-4 py-2 text-xs sm:text-sm font-bold border transition ${
                        videoCat === cat
                          ? "bg-[#1E293B] text-white border-[#1E293B]"
                          : "bg-white text-[#1E293B] border-slate-300 hover:border-[#E11D48] hover:text-[#E11D48]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredVideos.map((video, idx) => (
                    <article
                      key={video.id}
                      className="bg-white border border-slate-200 hover:border-[#E11D48] flex flex-col justify-between transition"
                    >
                      <div>
                        <a
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block aspect-[16/10] bg-slate-900 overflow-hidden border-b border-slate-200"
                        >
                          <img
                            src={video.image || "/img/news-featured.svg"}
                            alt={video.title}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className="w-full h-full object-cover hover:scale-105 transition duration-300"
                          />
                        </a>
                        <div className="p-5 pb-0">
                          <div className="flex items-center justify-between gap-2 text-xs font-bold mb-2">
                            <span className="text-[#E11D48]">{video.source}</span>
                            <span className="text-slate-500">Video #{idx + 1} · {video.category}</span>
                          </div>
                          <h3 className="text-base font-bold text-[#1E293B] leading-snug mb-4">
                            {video.title}
                          </h3>
                        </div>
                      </div>

                      <div className="px-5 pb-5">
                        <a
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-extrabold uppercase tracking-wider text-[#E11D48] hover:underline"
                        >
                          Xem video gốc →
                        </a>
                      </div>
                    </article>
                  ))}
                </div>

                {filteredVideos.length === 0 && (
                  <p className="text-center text-slate-500 py-12">
                    Không tìm thấy video nào khớp với từ khóa của bạn.
                  </p>
                )}
              </>
            )}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
