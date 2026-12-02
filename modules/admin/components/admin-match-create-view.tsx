"use client";
import Link from "next/link";
import { AdminPageShell } from "./admin-page-shell";
import { AdminMatchForm } from "./admin-match-form";
import { useAdminMatchFormViewModel } from "@/modules/admin/hooks/use-admin-match-form-view-model";
export function AdminMatchCreateView() {
  const vm = useAdminMatchFormViewModel();
  return <AdminPageShell><Link href="/admin/matches" className="text-xs font-bold uppercase text-muted-foreground hover:text-primary">← Matches</Link><p className="label-xs mt-8 text-primary">Match management</p><h1 className="font-display mt-2 text-5xl font-bold uppercase">Create match</h1><AdminMatchForm defaults={vm.defaults} isPending={vm.isPending} error={vm.error} submit={vm.submit} submitLabel="Create match" /></AdminPageShell>;
}
