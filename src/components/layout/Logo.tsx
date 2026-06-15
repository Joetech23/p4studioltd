import Image from "next/image";
import Link from "next/link";

/** P4 Studio wordmark (black + grey) — for light backgrounds. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="P4 Studio Limited — home" className={className}>
      <Image
        src="/images/p4/logo.png"
        alt="P4 Studio Limited"
        width={1366}
        height={360}
        priority
        className="h-9 w-auto md:h-10"
      />
    </Link>
  );
}

/** Monogram glyph — the "P4" mark rendered for any colour via currentColor. */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 56" className={className} fill="none">
      <rect x="6" y="6" width="20" height="44" rx="2" fill="currentColor" />
      <rect x="6" y="6" width="34" height="16" rx="2" fill="currentColor" opacity="0.55" />
      <path
        d="M44 6v30h14M51 6v44"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

/** White/steel text lockup — for dark (ink) backgrounds like the footer. */
export function LogoLight({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="P4 Studio Limited — home"
      className={`group inline-flex items-baseline gap-2 ${className}`}
    >
      <span className="font-heading text-3xl font-extrabold leading-none tracking-tight text-white">
        P
        <span className="text-gold-300">4</span>
      </span>
      <span className="leading-none">
        <span className="block font-heading text-lg font-extrabold tracking-tight text-white">
          STUDIO
        </span>
        <span className="block font-heading text-[0.65rem] font-medium tracking-[0.42em] text-white/55">
          LIMITED
        </span>
      </span>
    </Link>
  );
}
