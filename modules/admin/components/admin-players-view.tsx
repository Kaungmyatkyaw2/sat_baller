"use client";
import Link from "next/link";
import { AdminPageShell } from "./admin-page-shell";
import { Button, EmptyState, Pagination, TableSkeleton } from "@/components";
import { useAdminPlayersViewModel } from "@/modules/admin/hooks/use-admin-players-view-model";

export function AdminPlayersView() {
  const vm = useAdminPlayersViewModel();
  const emptyAction = vm.status === "ALL" ? <Link href="/admin/players/create"><Button>Create first profile</Button></Link> : undefined;
  return <AdminPageShell>
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="label-xs text-primary">{vm.total} player profiles</p><h1 className="font-display mt-2 text-5xl font-bold uppercase">Players</h1></div><Link href="/admin/players/create"><Button>+ Create profile</Button></Link></div>
    <div className="mb-4 flex gap-2">{(["ALL", "ACTIVE", "INACTIVE"] as const).map((status) => <Button key={status} variant={vm.status === status ? "primary" : "secondary"} onClick={() => vm.setStatus(status)}>{status}</Button>)}</div>
    {vm.isLoading ? <TableSkeleton rows={7} columns={6} /> : vm.players.length === 0 ? <EmptyState eyebrow="Roster management" title={vm.status === "ALL" ? "No player profiles" : `No ${vm.status.toLowerCase()} players`} description={vm.status === "ALL" ? "Create a player profile and optionally link it to a registered user account." : "There are no player profiles in this status."} action={emptyAction} /> : <>
      <div className="overflow-x-auto rounded-[4px] border border-border bg-card"><table className="w-full min-w-[760px] text-sm"><thead><tr className="border-b border-border bg-secondary/60 text-left"><th className="label-xs px-4 py-3">Player</th><th className="label-xs px-4 py-3">Position</th><th className="label-xs px-4 py-3">Status</th><th className="label-xs px-4 py-3 text-right">Apps</th><th className="label-xs px-4 py-3 text-right">Goals</th><th className="label-xs px-4 py-3 text-right">Minutes</th></tr></thead><tbody>{vm.players.map((player) => <tr key={player.id} className="border-b border-border last:border-0"><td className="px-4 py-4"><span className="font-display tnum mr-3 inline-grid h-9 w-9 place-items-center rounded-[3px] bg-secondary font-semibold">{player.jerseyNumber ?? "—"}</span><span className="font-display font-semibold uppercase">{player.name}</span></td><td className="px-4 py-4 text-muted-foreground">{player.position}</td><td className="px-4 py-4 text-xs font-bold uppercase">{player.status}</td><td className="tnum px-4 py-4 text-right">{player.appearances}</td><td className="tnum px-4 py-4 text-right">{player.goals}</td><td className="tnum px-4 py-4 text-right">{player.minutes}</td></tr>)}</tbody></table></div>
      <Pagination page={vm.page} pageCount={vm.pageCount} onPage={vm.setPage} />
    </>}
  </AdminPageShell>;
}
