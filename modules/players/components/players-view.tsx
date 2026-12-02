"use client";
import Link from "next/link";
import { CardGridSkeleton, EmptyState, Pagination } from "@/components";
import { usePlayersViewModel } from "@/modules/players/hooks/use-players-view-model";

export function PlayersView() {
  const vm = usePlayersViewModel();
  return <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
    <div className="flex flex-col justify-between gap-5 border-b border-border pb-8 sm:flex-row sm:items-end"><div><p className="label-xs text-primary">Pecs Saturday Baller</p><h1 className="font-display mt-3 text-5xl font-bold uppercase leading-none tracking-tight sm:text-6xl">Registered Players</h1><p className="mt-3 max-w-xl text-sm text-muted-foreground">Everyone currently registered for our Saturday games.</p></div><div><p className="label-xs">Data source</p><p className="font-display mt-2 text-xl font-bold uppercase">Live roster</p></div></div>
    <div className="my-7 flex w-fit gap-1 rounded-[4px] border border-border bg-card p-1">{vm.filters.map((filter) => <button key={filter} type="button" onClick={() => vm.setFilter(filter)} className={`min-h-9 rounded-[3px] px-4 text-[11px] font-bold uppercase tracking-[0.12em] ${vm.filter === filter ? "bg-primary text-white" : "text-muted-foreground hover:bg-secondary"}`}>{filter}</button>)}</div>
    {vm.isLoading ? <CardGridSkeleton /> : vm.filteredPlayers.length === 0 ? <EmptyState eyebrow="Team roster" title={`No ${vm.filter === "All" ? "registered" : vm.filter.toLowerCase()} players`} description="Player profiles will appear here after they are added to the club roster." /> : <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{vm.filteredPlayers.map((player) => <Link href={`/players/${player.id}`} key={player.id} className="rounded-[4px] border border-border bg-card p-5 transition-colors hover:border-primary/50"><div className="flex items-start justify-between"><span className="font-display tnum grid h-12 w-12 place-items-center rounded-[3px] bg-secondary text-xl font-bold">{player.jerseyNumber ?? "—"}</span><span className={`rounded-[3px] border px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${player.status === "ACTIVE" ? "border-primary/30 bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}>{player.status}</span></div><h2 className="font-display mt-6 text-2xl font-bold uppercase">{player.name}</h2><p className="mt-1 text-xs text-muted-foreground">{player.position}</p><div className="mt-5 grid grid-cols-3 border-t border-border pt-4"><div><p className="label-xs">Apps</p><p className="font-display tnum mt-2 text-2xl font-bold">{player.appearances}</p></div><div className="border-l border-border pl-4"><p className="label-xs">Goals</p><p className="font-display tnum mt-2 text-2xl font-bold">{player.goals}</p></div><div className="border-l border-border pl-4"><p className="label-xs">Mins</p><p className="font-display tnum mt-2 text-2xl font-bold">{player.minutes}</p></div></div></Link>)}</div>
      <Pagination page={vm.page} pageCount={vm.pageCount} onPage={vm.setPage} />
    </>}
  </main>;
}
