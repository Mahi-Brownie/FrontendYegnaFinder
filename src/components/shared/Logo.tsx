import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-md focus-visible:ring-3 focus-visible:ring-primary/50 focus-visible:outline-none",
        className,
      )}
      aria-label={`${siteConfig.name} home`}
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="8" fill="#0B5C8E" />
        <circle cx="16" cy="16" r="6" stroke="#FFFFFF" strokeWidth="2" />
        <path
          d="M20.5 20.5L26 26"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-navy text-xl font-semibold tracking-tight">
        {siteConfig.name}
      </span>
    </Link>
  );
}
