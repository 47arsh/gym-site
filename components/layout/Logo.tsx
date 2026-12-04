import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label={`${site.name} home`}
    >
      {site.logo ? (
        <Image
          src={site.logo}
          alt={site.name}
          width={180}
          height={44}
          priority
          className="h-9 w-auto object-contain"
        />
      ) : (
        <>
          <span className="display text-xl leading-none text-ink sm:text-2xl">
            {site.name}
          </span>
          <span
            className="mb-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            aria-hidden="true"
          />
        </>
      )}
    </Link>
  );
}
