import React from "react";
import Link from "next/link";

export interface TeamMember {
  name: string;
  mssv: string;
  image: string;
  role: "Nhóm trưởng" | "Thành viên";
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Vũ Thị Hằng",
    mssv: "25040313",
    image: "/img/members/1.png",
    role: "Nhóm trưởng",
  },
  {
    name: "Nguyễn Thu Hằng",
    mssv: "25042728",
    image: "/img/members/2.png",
    role: "Thành viên",
  },
  {
    name: "Nguyễn Thu Hằng",
    mssv: "25040071",
    image: "/img/members/3.png",
    role: "Thành viên",
  },
  {
    name: "Ngô Gia Hân",
    mssv: "25040626",
    image: "/img/members/4.png",
    role: "Thành viên",
  },
  {
    name: "Nguyễn Lê Bảo Hân",
    mssv: "25040628",
    image: "/img/members/5.png",
    role: "Thành viên",
  },
  {
    name: "Nguyễn Thị Bảo Hân",
    mssv: "25041624",
    image: "/img/members/6.png",
    role: "Thành viên",
  },
  {
    name: "Phạm Gia Hân",
    mssv: "25040629",
    image: "/img/members/7.png",
    role: "Thành viên",
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="py-16 md:py-20 bg-brand-rose border-t border-brand-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-navy">Thành viên Nhóm 40</h2>
            <p className="mt-2 text-slate-600 max-w-2xl">
              Bảy sinh viên Nhóm 40 - FLF1007 thực hiện đề xuất INFO SHIELD tại Trường Đại học Ngoại ngữ - ĐHQGHN (ULIS).
            </p>
          </div>
          <Link href="/members" className="text-sm font-bold text-brand-primary hover:underline shrink-0">
            Xem trang Thành viên →
          </Link>
        </div>

        {/* Hàng trên: 4 thành viên */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.slice(0, 4).map((member) => (
            <article key={member.mssv} className="bg-white border border-brand-line">
              <div className="aspect-square bg-slate-100 border-b border-slate-200 overflow-hidden">
                <img
                  src={member.image}
                  alt={`${member.name} - MSSV ${member.mssv}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-brand-navy">{member.name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-strong">{member.role}</p>
                <p className="text-sm text-slate-600">MSSV: {member.mssv}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Hàng dưới: 3 thành viên căn giữa */}
        <div className="mt-6 flex flex-wrap justify-center gap-6">
          {TEAM_MEMBERS.slice(4, 7).map((member) => (
            <article
              key={member.mssv}
              className="bg-white border border-brand-line w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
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
                <h3 className="text-base font-bold text-brand-navy">{member.name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-strong">{member.role}</p>
                <p className="text-sm text-slate-600">MSSV: {member.mssv}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
