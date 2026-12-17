"use client";

// The header navigation. Role-aware: a connected wallet sees the links that
// match what it can actually do, while an anonymous visitor sees the whole
// menu so the app stays fully explorable.

import Link from "next/link";
import { WalletButton } from "./WalletButton";
import { useWalletRoles } from "./useWalletRoles";
import { visibleNavItems } from "@/lib/nav";

export function SiteNav() {
  const roles = useWalletRoles();
  const items = visibleNavItems(roles);

  return (
    <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
      <div className="flex items-center gap-6">
        <Link href="/" className="font-semibold tracking-tight">
          Tuitio
        </Link>
        <div className="flex gap-4 text-sm text-neutral-400">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-neutral-100">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <WalletButton />
    </nav>
  );
}
