"use client";

import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useSyncExternalStore } from "react";

const themeEvent = "psb-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener(themeEvent, callback);
  return () => window.removeEventListener(themeEvent, callback);
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return true;
}

export function useAppShellViewModel() {
  const pathname = usePathname();
  const { status } = useSession();
  const isDark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);

  function toggleTheme() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("psb-theme", next ? "dark" : "light");
    window.dispatchEvent(new Event(themeEvent));
  }

  return { pathname, isAdminRoute: pathname.startsWith("/admin"), isAuthenticated: status === "authenticated", isDark, toggleTheme };
}
