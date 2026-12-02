"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { useAppShellViewModel } from "@/hooks/use-app-shell-view-model";
import { LogoutButton } from "@/components/logout-button";

const navItems = [
  { href: "/", label: "Overview", short: "Home", icon: "⌂" },
  { href: "/matches", label: "Matches", short: "Matches", icon: "◇" },
  { href: "/squad", label: "Squad & Stats", short: "Squad", icon: "◎" },
  { href: "/players", label: "Players", short: "Players", icon: "▦" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { pathname, isAdminRoute, isAuthenticated, isDark, toggleTheme } = useAppShellViewModel();

  if (isAdminRoute) return children;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3" aria-label="Pecs Saturday Baller home">
            <span className="font-display grid h-9 w-9 place-items-center rounded-[3px] bg-primary text-sm font-bold text-white">PS</span>
            <span className="font-display hidden text-lg font-bold uppercase tracking-tight sm:block">Pecs Saturday <span className="text-primary">Baller</span></span>
          </Link>
          <nav className="hidden h-full items-center gap-7 md:flex" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return <Link key={item.href} href={item.href} className={`relative flex h-full items-center text-xs font-bold uppercase tracking-[0.12em] transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>{item.label}{active && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" />}</Link>;
            })}
          </nav>
          <div className="flex items-center gap-2">
            {isAuthenticated ? <><Link href="/profile" className="flex min-h-9 items-center rounded-[4px] border border-primary bg-primary px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white">My profile</Link><LogoutButton compact /></> : <><Link href="/login" className="flex min-h-9 items-center rounded-[4px] border border-border px-2 text-[9px] font-bold uppercase tracking-[0.08em] hover:border-primary/60 sm:px-3 sm:text-[10px] sm:tracking-[0.12em]">Login</Link><Link href="/register" className="flex min-h-9 items-center rounded-[4px] border border-primary bg-primary px-2 text-[9px] font-bold uppercase tracking-[0.08em] text-white hover:bg-primary/90 sm:px-3 sm:text-[10px] sm:tracking-[0.12em]">Register</Link></>}
            <button type="button" onClick={toggleTheme} className="relative h-8 w-14 rounded-full border border-border bg-secondary p-1" aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}>
              <span className={`grid h-6 w-6 place-items-center rounded-full bg-card text-[11px] transition-transform ${isDark ? "translate-x-6" : "translate-x-0"}`}>{isDark ? "☾" : "☀"}</span>
            </button>
          </div>
        </div>
      </header>
      <div className="pb-20 md:pb-0">{children}</div>
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden" aria-label="Mobile navigation">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return <Link key={item.href} href={item.href} className={`relative flex min-h-[58px] flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${active ? "text-primary" : "text-muted-foreground"}`}><span className="text-base" aria-hidden>{item.icon}</span>{item.short}{active && <span className="absolute inset-x-5 top-0 h-0.5 bg-primary" />}</Link>;
        })}
      </nav>
    </div>
  );
}
