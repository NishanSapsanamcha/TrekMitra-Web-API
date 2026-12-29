import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 text-2xl font-extrabold ${className}`}>
      <svg viewBox="0 0 32 32" className="size-9" aria-hidden="true">
        <rect width="32" height="32" rx="8" className="fill-primary" />
        <path d="M5 23 13 10l5 8 3-4 6 9Z" className="fill-on-primary" />
      </svg>
      <span>
        Trek<span className="text-primary">Mitra</span>
      </span>
    </Link>
  );
}
