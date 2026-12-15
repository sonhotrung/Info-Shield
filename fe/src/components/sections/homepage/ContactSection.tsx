import React from "react";
import Link from "next/link";
import { project } from "@/data/project";

export default function ContactSection() {
  const { address, contact, group, institution } = project;
  return (
    <section id="contact" className="py-14 md:py-20 bg-brand-rose">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy">Liên hệ Info Shield</h1>
          <p className="mt-3 text-slate-600">
            Đầu mối liên hệ và địa điểm thực hiện dự án INFO SHIELD tại {institution}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Bên trái: Giới thiệu thành viên & thông tin dự án */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold text-brand-navy mb-2">Đội ngũ thực hiện Info Shield</h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Đề xuất do bảy sinh viên {group} thực hiện tại {institution}.
              </p>

              <div className="space-y-2 text-sm text-slate-700 border-t border-slate-200 pt-4">
                <p>
                  <strong className="text-brand-navy">Người liên hệ:</strong> {contact.name} · {contact.role}
                </p>
                <p>
                  <strong className="text-brand-navy">Địa chỉ:</strong> {address}
                </p>
                <p>
                  <strong className="text-brand-navy">Điện thoại:</strong>{" "}
                  <a href={"tel:" + contact.phone} className="text-brand-primary font-semibold hover:underline">
                    {contact.phone}
                  </a>
                </p>
                <p>
                  <strong className="text-brand-navy">Email:</strong>{" "}
                  <a href={"mailto:" + contact.email} className="text-brand-primary font-semibold hover:underline">
                    {contact.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/members"
                className="inline-block brand-button"
              >
                Xem danh sách 7 thành viên →
              </Link>
            </div>
          </div>

          {/* Bên phải: Map ULIS ở trên + SĐT bên dưới bên phải */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex-1 min-h-[320px] overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                title="Bản đồ Trường Đại học Ngoại ngữ - ĐHQGHN (ULIS)"
                src="https://www.google.com/maps?q=Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+Ngo%E1%BA%A1i+ng%E1%BB%AF+-+%C4%90HQGHN,+S%E1%BB%91+2+Ph%E1%BA%A1m+V%C4%83n+%C4%90%E1%BB%93ng,+C%E1%BA%A7u+Gi%E1%BA%A5y,+H%C3%A0+N%E1%BB%99i&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[320px] border-0"
              />
            </div>

            <div className="bg-slate-50 border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <a
                  href="https://maps.google.com/?q=Trường+Đại+học+Ngoại+ngữ+-+ĐHQGHN,+Số+2+Phạm+Văn+Đồng,+Cầu+Giấy,+Hà+Nội"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-brand-primary hover:underline"
                >
                  Trường Đại học Ngoại ngữ – ĐHQGHN (ULIS)
                </a>
                <p className="text-xs text-slate-600 mt-1">Địa chỉ: {address}</p>
              </div>

              <div className="sm:text-right shrink-0">
                <span className="block text-xs font-semibold text-slate-500">Điện thoại đầu mối dự án</span>
                <a
                  href={"tel:" + contact.phone}
                  className="text-lg font-extrabold text-brand-navy hover:text-brand-primary transition"
                >
                  {contact.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
