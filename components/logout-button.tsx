"use client";

import { useLogout } from "@/hooks/use-logout";

export function LogoutButton({ compact = false }: { compact?: boolean }) {
  const { logout } = useLogout();
  return (
    <button
      type="button"
      onClick={logout}
      className={compact
        ? "flex min-h-9 items-center rounded-[4px] border border-border px-2 text-[9px] font-bold uppercase tracking-[0.08em] text-muted-foreground hover:border-primary/60 hover:text-foreground sm:px-3 sm:text-[10px]"
        : "flex min-h-11 w-full items-center gap-3 rounded-[4px] px-3 text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"}
    >
      <span aria-hidden>↪</span>
      Log out
    </button>
  );
}
