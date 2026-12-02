"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LogoutButton } from "@/components";
export function AdminPageShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const matchesActive = pathname.startsWith("/admin/matches");
  const activeClass = "bg-primary text-white";
  const idleClass = "text-muted-foreground hover:bg-secondary hover:text-foreground";
  return <div className="min-h-screen bg-background"><aside className="border-b border-border bg-card lg:fixed lg:inset-y-0 lg:w-64 lg:border-r"><div className="flex h-16 items-center gap-3 border-b border-border px-5"><span className="font-display grid h-9 w-9 place-items-center rounded-[3px] bg-primary font-bold text-white">PS</span><div><p className="font-display font-bold uppercase">Pecs Saturday</p><p className="label-xs text-primary">Admin</p></div></div><nav className="flex gap-1 p-2 lg:block lg:space-y-1 lg:p-4"><Link aria-current={matchesActive ? "page" : undefined} className={`block rounded-[4px] px-3 py-3 text-xs font-bold uppercase tracking-wider ${matchesActive ? activeClass : idleClass}`} href="/admin/matches">◇ &nbsp; Matches</Link><Link aria-current={!matchesActive ? "page" : undefined} className={`block rounded-[4px] px-3 py-3 text-xs font-bold uppercase tracking-wider ${!matchesActive ? activeClass : idleClass}`} href="/admin">◎ &nbsp; Players</Link></nav><div className="hidden border-t border-border p-4 lg:absolute lg:inset-x-0 lg:bottom-0 lg:block"><Link href="/" className="mb-1 flex min-h-11 items-center gap-3 rounded-[4px] px-3 text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground hover:bg-secondary hover:text-foreground">← Public site</Link><LogoutButton /></div></aside><main className="p-4 sm:p-6 lg:ml-64 lg:p-8">{children}</main></div>;
}
