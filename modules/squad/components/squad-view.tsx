"use client";

import { Pagination, SectionHeading } from "@/components";
import type { SquadSort } from "@/modules/squad/hooks/use-squad-view-model";
import { useSquadViewModel } from "@/modules/squad/hooks/use-squad-view-model";

export function SquadView() {
  const vm = useSquadViewModel();
  const options: { value: SquadSort; label: string }[] = [{ value: "goals", label: "Goals" }, { value: "appearances", label: "Apps" }, { value: "minutes", label: "Minutes" }];
  return (
    <main>
      <section className="border-b border-border"><div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14"><p className="label-xs text-primary">The first team</p><h1 className="font-display mt-3 text-5xl font-bold uppercase leading-none tracking-tight sm:text-6xl">Squad & Stats</h1><p className="mt-3 max-w-xl text-sm text-muted-foreground">Every appearance, goal and minute from the current campaign.</p></div></section>
      <section className="border-b border-border"><div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:grid-cols-4 sm:px-6">{[{ label: "Registered", value: vm.totals.players }, { label: "Player apps", value: vm.totals.appearances }, { label: "Squad goals", value: vm.totals.goals }, { label: "Total minutes", value: vm.totals.minutes.toLocaleString() }].map((stat, index) => <div key={stat.label} className={`py-6 ${index % 2 ? "border-l border-border pl-5" : "pr-5"} sm:border-l sm:border-border sm:px-6 sm:first:border-l-0`}><p className="label-xs">{stat.label}</p><p className="font-display tnum mt-3 text-4xl font-bold leading-none sm:text-5xl">{stat.value}</p></div>)}</div></section>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <SectionHeading label="Season performance" title="Player leaderboard" action={<div className="hidden gap-1 sm:flex">{options.map((option) => <button key={option.value} type="button" onClick={() => vm.setSort(option.value)} className={`min-h-9 rounded-[3px] border px-3 text-[10px] font-bold uppercase tracking-[0.12em] ${vm.sort === option.value ? "border-primary bg-primary text-white" : "border-border bg-card text-muted-foreground"}`}>{option.label}</button>)}</div>} />
        <div className="mb-4 flex gap-1 sm:hidden">{options.map((option) => <button key={option.value} type="button" onClick={() => vm.setSort(option.value)} className={`min-h-9 flex-1 rounded-[3px] border px-2 text-[10px] font-bold uppercase tracking-[0.12em] ${vm.sort === option.value ? "border-primary bg-primary text-white" : "border-border bg-card text-muted-foreground"}`}>{option.label}</button>)}</div>
        <div className="overflow-x-auto rounded-[4px] border border-border bg-card">
          <table className="w-full min-w-[680px] border-collapse text-sm">
            <thead><tr className="border-b border-border bg-secondary/60 text-left"><th className="label-xs w-14 px-4 py-3">#</th><th className="label-xs px-4 py-3">Player</th><th className="label-xs px-4 py-3">Position</th><th className="label-xs px-4 py-3 text-right">Apps</th><th className="label-xs px-4 py-3 text-right">Goals</th><th className="label-xs px-4 py-3 text-right">Minutes</th></tr></thead>
            <tbody>{vm.sortedPlayers.map((player, index) => <tr key={player.id} className={`border-b border-border last:border-b-0 ${index === 0 ? "bg-primary/[0.06]" : "hover:bg-secondary/40"}`}><td className="font-display tnum px-4 py-4 text-xl text-muted-foreground">{String(index + 1).padStart(2, "0")}</td><td className="px-4 py-4"><div className="flex items-center gap-3"><span className="font-display tnum grid h-8 w-8 place-items-center rounded-[3px] bg-secondary font-semibold">{player.number}</span><span className="font-display text-base font-semibold uppercase">{player.name}</span>{index === 0 && <span className="rounded-[2px] bg-primary px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">Top</span>}</div></td><td className="px-4 py-4 text-muted-foreground">{player.position}</td><td className="tnum px-4 py-4 text-right font-medium">{player.appearances}</td><td className="font-display tnum px-4 py-4 text-right text-xl font-bold">{player.goals}</td><td className="tnum px-4 py-4 text-right font-medium">{player.minutes.toLocaleString()}</td></tr>)}</tbody>
          </table>
        </div>
        <Pagination page={vm.page} pageCount={vm.pageCount} onPage={vm.setPage} />
      </section>
    </main>
  );
}
