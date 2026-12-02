"use client";
import Link from "next/link";
import { AdminPageShell } from "./admin-page-shell";
import { AdminMatchForm } from "./admin-match-form";
import { useAdminMatchFormViewModel } from "@/modules/admin/hooks/use-admin-match-form-view-model";
export function AdminMatchEditView({ matchId }: { matchId: string }) {
  const vm = useAdminMatchFormViewModel(matchId);
  if (vm.isLoading) return <AdminPageShell><p>Loading editor…</p></AdminPageShell>;
  return <AdminPageShell><Link href={`/admin/matches/${matchId}`} className="text-xs font-bold uppercase text-muted-foreground hover:text-primary">← Match detail</Link><p className="label-xs mt-8 text-primary">Match management</p><h1 className="font-display mt-2 text-5xl font-bold uppercase">Edit match</h1><AdminMatchForm key={matchId} defaults={vm.defaults} isPending={vm.isPending} error={vm.error} submit={vm.submit} submitLabel="Save changes" /></AdminPageShell>;
}
