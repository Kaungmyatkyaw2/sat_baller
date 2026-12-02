"use client";
import Link from "next/link";
import { AdminPageShell } from "./admin-page-shell";
import { Button, EmptyState, Pagination, StatusBadge, TableSkeleton } from "@/components";
import { useAdminMatchesViewModel } from "@/modules/admin/hooks/use-admin-matches-view-model";

export function AdminMatchesView() {
  const vm = useAdminMatchesViewModel();
  return <AdminPageShell>
    <div className="mb-6 flex items-end justify-between"><div><p className="label-xs text-primary">{vm.total} total records</p><h1 className="font-display mt-2 text-5xl font-bold uppercase">Matches</h1></div><Link href="/admin/matches/create"><Button>+ Create match</Button></Link></div>
    {vm.isLoading ? <TableSkeleton rows={7} columns={8} /> : vm.matches.length === 0 ? <EmptyState eyebrow="Match management" title="No matches created" description="Create the first Bean Vests vs No Vests fixture. Lineups, minutes and goals can be assigned from its detail page." action={<Link href="/admin/matches/create"><Button>Create first match</Button></Link>} /> : <>
      <div className="overflow-x-auto rounded-[4px] border border-border bg-card"><table className="w-full min-w-[900px] text-sm"><thead><tr className="border-b border-border bg-secondary/60 text-left"><th className="label-xs px-4 py-3">Kickoff</th><th className="label-xs px-4 py-3">Fixture</th><th className="label-xs px-4 py-3">Venue</th><th className="label-xs px-4 py-3">Format</th><th className="label-xs px-4 py-3">Duration</th><th className="label-xs px-4 py-3">Score</th><th className="label-xs px-4 py-3">Status</th><th className="label-xs px-4 py-3 text-right">Actions</th></tr></thead><tbody>{vm.matches.map((match) => <tr key={match.id} className="border-b border-border last:border-0"><td className="tnum px-4 py-4">{new Date(match.kickoffAt).toLocaleString()}</td><td className="font-display px-4 py-4 font-semibold uppercase">{match.sideOneLabel} vs {match.sideTwoLabel}</td><td className="px-4 py-4 text-muted-foreground">{match.venue || "TBC"}</td><td className="tnum px-4 py-4">{match.playersPerSide}v{match.playersPerSide}</td><td className="tnum px-4 py-4">{match.durationMinutes} min</td><td className="font-display tnum px-4 py-4 text-lg font-bold">{match.sideOneScore ?? "—"} : {match.sideTwoScore ?? "—"}</td><td className="px-4 py-4"><StatusBadge status={match.status === "FINAL" ? "Final" : match.status === "LIVE" ? "Live" : "Upcoming"} /></td><td className="whitespace-nowrap px-4 py-4 text-right"><Link className="mr-3 text-xs font-bold uppercase hover:text-primary" href={`/admin/matches/${match.id}`}>Detail</Link><Link className="text-xs font-bold uppercase text-primary" href={`/admin/matches/${match.id}/edit`}>Edit</Link></td></tr>)}</tbody></table></div>
      <Pagination page={vm.page} pageCount={vm.pageCount} onPage={vm.setPage} />
    </>}
  </AdminPageShell>;
}
