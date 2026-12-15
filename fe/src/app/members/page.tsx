import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { TEAM_MEMBERS } from "@/components/sections/homepage/TeamSection";

export default function MembersPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow">
        <section className="border-b border-brand-line bg-brand-blush py-10 md:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy leading-tight">
              Thành viên Info Shield
            </h1>
            <p className="mt-3 text-slate-600 max-w-2xl">
              Danh sách 7 thành viên Nhóm 40 - FLF1007 thực hiện đề xuất INFO SHIELD tại Trường Đại học Ngoại ngữ - ĐHQGHN (ULIS).
            </p>
          </div>
        </section>

        <section className="py-14 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TEAM_MEMBERS.slice(0, 4).map((member) => (
                <article key={member.mssv} className="bg-white border border-slate-200">
                  <div className="aspect-square bg-slate-100 border-b border-slate-200 overflow-hidden">
                    <img
                      src={member.image}
                      alt={`${member.name} - MSSV ${member.mssv}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-5">
                    <h2 className="text-base font-bold text-brand-navy">{member.name}</h2>
                    <p className="mt-1 text-sm font-semibold text-brand-strong">{member.role}</p>
                    <p className="text-sm text-slate-600">MSSV: {member.mssv}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-6">
              {TEAM_MEMBERS.slice(4, 7).map((member) => (
                <article
                  key={member.mssv}
                  className="bg-white border border-slate-200 w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
                >
                  <div className="aspect-square bg-slate-100 border-b border-slate-200 overflow-hidden">
                    <img
                      src={member.image}
                      alt={`${member.name} - MSSV ${member.mssv}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-5">
                    <h2 className="text-base font-bold text-brand-navy">{member.name}</h2>
                    <p className="mt-1 text-sm font-semibold text-brand-strong">{member.role}</p>
                    <p className="text-sm text-slate-600">MSSV: {member.mssv}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
