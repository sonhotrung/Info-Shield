import Image from "next/image";
import Link from "next/link";

interface BrandProps {
  onDark?: boolean;
  iconOnly?: boolean;
}

export default function Brand({ onDark = false, iconOnly = false }: BrandProps) {
  const src = iconOnly
    ? "/img/logo/logo-nonbgr.png"
    : onDark
      ? "/img/logo/logo-dark-nonbgr.png"
      : "/img/logo/logo-light-nonbgr.png";

  return (
    <Link href="/" className="inline-flex min-w-0 items-center shrink-0" aria-label="INFO SHIELD Trang chủ">
      <Image
        src={src}
        alt="INFO SHIELD"
        width={iconOnly ? 160 : 512}
        height={160}
        unoptimized
        className={
          iconOnly
            ? "h-12 w-12 object-contain"
            : onDark
              ? "h-14 sm:h-16 w-auto max-w-[240px] object-contain"
              : "h-12 sm:h-14 w-auto max-w-[220px] object-contain"
        }
      />
    </Link>
  );
}
