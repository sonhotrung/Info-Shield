"use client";

import React, { useState } from "react";

const SAMPLES = [
  {
    label: "Học bổng 80% học phí",
    text: "Cảnh báo: Bộ GD-ĐT triển khai quỹ học bổng hỗ trợ 80% học phí, bấm link điền CCCD nhận ngay!",
  },
  {
    label: "Lấy lại tiền lừa đảo",
    text: "Cam kết lấy lại 100% tiền bị lừa đảo qua mạng chỉ sau 30 phút, nhắn Zalo ngay.",
  },
  {
    label: "Thông báo cổng đào tạo",
    text: "Thông báo lịch thi học kỳ chính thức được đăng tải trên cổng thông tin đào tạo của trường đại học.",
  },
];

type RiskLevel = "high" | "safe" | "mid";

export default function CheckAiSection() {
  const [inputText, setInputText] = useState("");
  const [analysis, setAnalysis] = useState<{ level: RiskLevel; title: string; detail: string } | null>(null);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    const text = inputText.trim();
    if (!text) return;

    const lower = text.toLowerCase();
    const highRiskKeywords = [
      "80%",
      "lấy lại tiền",
      "cccd",
      "chuyển khoản",
      "nhận ngay",
      "zalo",
      "bấm link",
      "trúng thưởng",
      "miễn phí",
    ];
    const safeKeywords = ["cổng thông tin", ".edu.vn", ".gov.vn", "chính thức", "đại học"];

    if (highRiskKeywords.some((kw) => lower.includes(kw))) {
      setAnalysis({
        level: "high",
        title: "⚠️ Cảnh báo rủi ro cao (Độ tin cậy: ~18%)",
        detail:
          "Nội dung chứa dấu hiệu thường gặp của tin giả/lừa đảo (kêu gọi hành động gấp, yêu cầu CCCD hoặc hứa hẹn lợi ích bất thường). Hãy kiểm chứng qua nguồn chính thống trước khi tương tác.",
      });
    } else if (safeKeywords.some((kw) => lower.includes(kw))) {
      setAnalysis({
        level: "safe",
        title: "✅ Tín hiệu đáng tin cậy (Độ tin cậy: ~86%)",
        detail:
          "Nội dung đề cập nguồn thông tin chính thống. Tuy nhiên, bạn vẫn nên kiểm tra đúng tên miền (.edu.vn / .gov.vn) trước khi cung cấp dữ liệu cá nhân.",
      });
    } else {
      setAnalysis({
        level: "mid",
        title: "🔎 Cần kiểm chứng thêm (Độ tin cậy: ~52%)",
        detail:
          "Chưa đủ cơ sở kết luận hoàn toàn. Hãy đối chiếu thêm từ ít nhất 2 cơ quan báo chí chính thống hoặc gửi link qua mục Phản ánh tin giả bên dưới.",
      });
    }
  };

  const resultStyles: Record<RiskLevel, string> = {
    high: "bg-red-50 border-red-200 text-red-900",
    safe: "bg-emerald-50 border-emerald-200 text-emerald-900",
    mid: "bg-amber-50 border-amber-200 text-amber-900",
  };

  return (
    <section id="check-ai" className="py-16 md:py-20 bg-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary">
              Công cụ hỗ trợ
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-brand-navy">
              Check AI – Sàng lọc tin nghi ngờ giả mạo
            </h2>
            <p className="mt-3 text-slate-600 mb-5">
              Dán tiêu đề bài viết, nội dung tin nhắn hoặc đường link nghi ngờ để hệ thống gợi ý mức độ rủi ro và các dấu hiệu cần kiểm tra.
            </p>

            <div className="space-y-2">
              <span className="block text-sm font-bold text-brand-navy">Thử nhanh với mẫu:</span>
              <div className="flex flex-wrap gap-2">
                {SAMPLES.map((sample) => (
                  <button
                    key={sample.label}
                    type="button"
                    onClick={() => setInputText(sample.text)}
                    className="px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-brand-navy hover:border-brand-primary hover:text-brand-primary hover:bg-blue-50 transition"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleAnalyze} className="space-y-3">
            <label htmlFor="checkInput" className="sr-only">
              Nhập nội dung hoặc đường link cần kiểm tra
            </label>
            <textarea
              id="checkInput"
              rows={4}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ví dụ: Nhập tiêu đề tin tức, tin nhắn tuyển dụng, hoặc đường link cần kiểm chứng..."
              required
              className="w-full p-4 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-primary"
            />
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl text-sm sm:text-base font-bold text-white bg-gradient-to-r from-brand-primary to-brand-teal shadow-md hover:opacity-95 transition"
            >
              Phân tích độ tin cậy
            </button>

            {analysis && (
              <div
                aria-live="polite"
                className={`p-4 rounded-xl border text-sm leading-relaxed ${resultStyles[analysis.level]}`}
              >
                <strong className="block mb-1">{analysis.title}</strong>
                <span>{analysis.detail}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
