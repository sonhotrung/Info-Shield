import Link from "next/link";
import { project } from "@/data/project";
import Brand from "./Brand";

export default function Footer() {
  const { address, contact, group, subtitle } = project;

  return (
    <footer className="bg-brand-navy pt-14 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-10 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Brand onDark />
          <p className="mt-2 text-sm font-semibold text-brand-blush">{subtitle}</p>
          <p className="mt-2 text-sm text-stone-300">{group} · ULIS</p>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide">Điều hướng</h2>
          <ul className="space-y-2 text-sm text-stone-300">
            <li><Link href="/about" className="hover:text-white hover:underline">Về chúng tôi</Link></li>
            <li><Link href="/members" className="hover:text-white hover:underline">Thành viên</Link></li>
            <li><Link href="/news" className="hover:text-white hover:underline">Kế hoạch bài viết</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide">Tham gia</h2>
          <ul className="space-y-2 text-sm text-stone-300">
            <li><Link href="/#participate" className="hover:text-white hover:underline">Phản ánh tin nghi vấn</Link></li>
            <li><Link href="/rate" className="hover:text-white hover:underline">Góp ý &amp; Đánh giá</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide"><Link href="/contact" className="hover:underline">Liên hệ Nhóm 40</Link></h2>
          <address className="space-y-2 text-sm not-italic text-stone-300">
            <p>{contact.name} · {contact.role}</p>
            <p>{address}</p>
            <p><a href={`tel:${contact.phone}`} className="hover:underline">{contact.phone}</a></p>
            <p><a href={`mailto:${contact.email}`} className="break-words hover:underline">{contact.email}</a></p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/15 py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 text-xs text-stone-300 sm:px-6">
          <span>© 2026 INFO SHIELD · {group}</span>
          <a href="#top" className="font-semibold text-white hover:underline">Lên đầu trang ↑</a>
        </div>
      </div>
    </footer>
  );
}
