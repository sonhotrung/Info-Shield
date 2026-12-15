import Image from "next/image";
import Link from "next/link";

export default function Brand({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" className="inline-flex w-fit items-center gap-2 font-extrabold tracking-tight" aria-label="Info Shield Trang chủ">
      <Image
        src="/img/info-shield-mark.png"
        alt=""
        width={40}
        height={40}
        className={onDark ? "rounded-md bg-brand-blush p-1" : undefined}
      />
      <span className={onDark ? "text-white" : "text-brand-navy"}>
        INFO <span className={onDark ? "text-brand-blush" : "text-brand-primary"}>SHIELD</span>
      </span>
    </Link>
  );
}
