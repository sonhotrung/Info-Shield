import Image from "next/image";
import Link from "next/link";

export default function Brand({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" className="inline-flex min-w-0 items-center" aria-label="INFO SHIELD Trang chủ">
      <Image
        src={onDark ? "/img/info-shield-logo-dark.png" : "/img/info-shield-logo-light.png"}
        alt=""
        width={1024}
        height={256}
        unoptimized
        className={onDark ? "h-auto w-44" : "h-auto w-28 min-[360px]:w-36 sm:w-40 lg:w-44"}
      />
    </Link>
  );
}
