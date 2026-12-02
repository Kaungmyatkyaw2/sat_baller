"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { api } from "@/trpc/react";

export function useAuthViewModel(mode: "login" | "register") {
  const [error, setError] = useState<string>();
  const register = api.auth.register.useMutation();
  async function submit(data: { name?: string; email: string; password: string }) {
    setError(undefined);
    try {
      if (mode === "register") await register.mutateAsync({ name: data.name ?? "", email: data.email, password: data.password });
      const result = await signIn("credentials", { email: data.email, password: data.password, callbackUrl: "/players", redirect: false });
      if (result?.error) setError("Invalid email or password"); else if (result?.url) window.location.href = result.url;
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to continue"); }
  }
  return { error, pending: register.isPending, submit };
}
