"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ariaCurrent } from "@/lib/nav";

export function FooterPageLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={className} aria-current={ariaCurrent(usePathname(), href)}>
      {children}
    </Link>
  );
}
