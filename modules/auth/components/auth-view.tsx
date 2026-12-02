"use client";

import Link from "next/link";
import type { FormEvent } from "react";

import { Button } from "@/components";
import { useAuthViewModel } from "@/modules/auth/hooks/use-auth-view-model";

const inputClass = "min-h-11 w-full rounded-[4px] border border-border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15";

export function AuthView({ mode }: { mode: "login" | "register" }) {
  const vm = useAuthViewModel(mode);
  const registering = mode === "register";
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    void vm.submit({ name: String(data.get("name") ?? ""), email: String(data.get("email") ?? ""), password: String(data.get("password") ?? "") });
  }
  return (
    <main className="pitch-grid grid min-h-[calc(100svh-4rem)] place-items-center px-4 py-10">
      <section className="w-full max-w-md rounded-[4px] border border-border bg-card p-6 sm:p-8">
        <div className="border-b border-border pb-6"><span className="font-display grid h-11 w-11 place-items-center rounded-[3px] bg-primary font-bold text-white">PS</span><p className="label-xs mt-6 text-primary">Pecs Saturday Baller</p><h1 className="font-display mt-2 text-4xl font-bold uppercase">{registering ? "Create account" : "Welcome back"}</h1><p className="mt-2 text-sm text-muted-foreground">{registering ? "Register to join the Saturday squad." : "Log in to your player account."}</p></div>
        <form onSubmit={submit} className="space-y-5 pt-6">{registering && <label className="block"><span className="label-xs mb-2 block">Full name</span><input className={inputClass} name="name" autoComplete="name" required /></label>}<label className="block"><span className="label-xs mb-2 block">Email</span><input className={inputClass} name="email" type="email" autoComplete="email" required /></label><label className="block"><span className="label-xs mb-2 block">Password</span><input className={inputClass} name="password" type="password" minLength={8} autoComplete={registering ? "new-password" : "current-password"} required /></label>{vm.error && <p className="text-sm text-primary">{vm.error}</p>}<Button type="submit" disabled={vm.pending} className="w-full">{vm.pending ? "Please wait…" : registering ? "Register" : "Login"}</Button></form>
        <p className="mt-6 text-center text-xs text-muted-foreground">{registering ? "Already registered?" : "New to the squad?"} <Link href={registering ? "/login" : "/register"} className="font-semibold text-foreground hover:text-primary">{registering ? "Login" : "Create account"}</Link></p>
      </section>
    </main>
  );
}
