"use client";

import Link from "next/link";
import type { FormEvent, ReactNode } from "react";

import { Button, StatusBadge } from "@/components";
import type { AdminSection, Assignment } from "@/modules/admin/hooks/use-admin-view-model";
import { useAdminViewModel } from "@/modules/admin/hooks/use-admin-view-model";
import type { Match, Player } from "@/types/football";

const inputClass = "min-h-10 w-full rounded-[4px] border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block"><span className="label-xs mb-2 block">{label}</span>{children}</label>;
}

function AdminSidebar({ section, onSection }: { section: AdminSection; onSection: (section: AdminSection) => void }) {
  const items: { value: AdminSection; label: string; icon: string }[] = [
    { value: "matches", label: "Matches", icon: "◇" },
    { value: "players", label: "Players", icon: "◎" },
  ];
  return (
    <aside className="border-b border-border bg-card lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:border-b-0 lg:border-r">
      <div className="flex h-16 items-center gap-3 border-b border-border px-4 lg:px-5"><span className="font-display grid h-9 w-9 place-items-center rounded-[3px] bg-primary text-sm font-bold text-white">PS</span><div><p className="font-display font-bold uppercase">Pecs Saturday</p><p className="label-xs text-primary">Admin</p></div></div>
      <nav className="flex gap-1 p-2 lg:block lg:space-y-1 lg:p-4" aria-label="Admin navigation">{items.map((item) => <button key={item.value} type="button" onClick={() => onSection(item.value)} className={`flex min-h-11 flex-1 items-center gap-3 rounded-[4px] px-3 text-xs font-bold uppercase tracking-[0.1em] transition-colors lg:w-full ${section === item.value ? "bg-primary text-white" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}><span className="text-base" aria-hidden>{item.icon}</span>{item.label}</button>)}</nav>
      <div className="hidden border-t border-border p-4 lg:absolute lg:inset-x-0 lg:bottom-0 lg:block"><Link href="/" className="flex min-h-11 items-center gap-3 rounded-[4px] px-3 text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground hover:bg-secondary hover:text-foreground"><span aria-hidden>←</span> Public site</Link></div>
    </aside>
  );
}

function Drawer({ type, onClose, onPlayer, onMatch }: { type: "player" | "match"; onClose: () => void; onPlayer: (data: FormData) => void; onMatch: (data: FormData) => void }) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (type === "player") onPlayer(data); else onMatch(data);
  }
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end bg-black/60 sm:items-stretch" role="dialog" aria-modal="true" aria-label={`Create ${type}`}>
      <button className="absolute inset-0" onClick={onClose} aria-label="Close dialog" />
      <div className="relative w-full rounded-t-[4px] border border-border bg-card p-5 sm:h-full sm:max-w-md sm:overflow-y-auto sm:rounded-none sm:border-y-0 sm:border-r-0 sm:p-7">
        <div className="flex items-start justify-between border-b border-border pb-5"><div><p className="label-xs">Admin workspace</p><h2 className="font-display mt-2 text-3xl font-bold uppercase">Create {type}</h2></div><button onClick={onClose} className="grid h-11 w-11 place-items-center rounded-[4px] text-xl text-muted-foreground hover:bg-secondary" aria-label="Close">×</button></div>
        <form onSubmit={submit} className="space-y-5 pt-6">{type === "player" ? <>
          <Field label="Player name"><input className={inputClass} name="name" required /></Field>
          <div className="grid grid-cols-2 gap-3"><Field label="Position"><select className={inputClass} name="position"><option>Goalkeeper</option><option>Defender</option><option>Midfielder</option><option>Forward</option></select></Field><Field label="Jersey number"><input className={`${inputClass} tnum`} name="number" type="number" min="1" max="99" defaultValue="14" /></Field></div>
          <Field label="Admin notes"><textarea className={`${inputClass} min-h-24 py-3`} name="notes" /></Field>
        </> : <>
          <div className="grid grid-cols-2 gap-3"><Field label="Side one"><input className={inputClass} value="Bean Vests" readOnly /></Field><Field label="Side two"><input className={inputClass} name="opponent" defaultValue="No Vests" /></Field></div>
          <Field label="Match date"><input className={`${inputClass} tnum`} name="date" type="date" required /></Field>
          <div className="grid grid-cols-2 gap-3"><Field label="Kickoff"><input className={`${inputClass} tnum`} name="kickoff" type="time" defaultValue="10:30" /></Field><Field label="Venue"><input className={inputClass} name="venue" placeholder="Pitch and location" /></Field></div>
          <div className="grid grid-cols-2 gap-3"><Field label="Format"><select className={inputClass} name="playersPerSide" defaultValue="7"><option value="5">5 vs 5</option><option value="6">6 vs 6</option><option value="7">7 vs 7</option><option value="8">8 vs 8</option><option value="9">9 vs 9</option><option value="11">11 vs 11</option></select></Field><Field label="Match minutes"><input className={`${inputClass} tnum`} name="durationMinutes" type="number" min="10" max="120" defaultValue="60" /></Field></div>
        </>}
          <div className="flex gap-3 border-t border-border pt-5"><Button type="submit" className="flex-1">Create {type}</Button><Button type="button" variant="secondary" onClick={onClose}>Cancel</Button></div>
        </form>
      </div>
    </div>
  );
}

function SideControl({ value, onChange }: { value: 0 | 1 | 2; onChange: (value: 0 | 1 | 2) => void }) {
  return <div className="grid grid-cols-3 rounded-[3px] border border-border bg-secondary p-0.5">{([0, 1, 2] as const).map((side) => <button key={side} type="button" onClick={() => onChange(side)} aria-pressed={value === side} className={`min-h-8 rounded-[2px] px-2 text-[10px] font-bold uppercase ${value === side ? side === 0 ? "bg-card" : "bg-primary text-white" : "text-muted-foreground"}`}>{side === 0 ? "Out" : side === 1 ? "Bean" : "No vest"}</button>)}</div>;
}

function Stepper({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return <div className="flex w-fit items-center rounded-[3px] border border-border"><button type="button" className="h-9 w-9 hover:bg-secondary" onClick={() => onChange(Math.max(0, value - 1))} aria-label="Decrease goals">−</button><span className="font-display tnum w-8 text-center text-lg font-semibold">{value}</span><button type="button" className="h-9 w-9 hover:bg-secondary" onClick={() => onChange(value + 1)} aria-label="Increase goals">+</button></div>;
}

function PlayerStatsTable({ players, assignments, duration, update }: { players: Player[]; assignments: Record<string, Assignment>; duration: number; update: (id: string, patch: Partial<Assignment>) => void }) {
  return <div className="overflow-x-auto rounded-[4px] border border-border bg-card"><table className="w-full min-w-[760px] text-sm"><thead><tr className="border-b border-border bg-secondary/60 text-left"><th className="label-xs px-4 py-3">Player</th><th className="label-xs px-4 py-3">Side</th><th className="label-xs px-4 py-3">Goals</th><th className="label-xs px-4 py-3 text-right">Minutes played</th></tr></thead><tbody>{players.map((player) => { const assignment = assignments[player.id]; return <tr key={player.id} className="border-b border-border last:border-b-0"><td className="px-4 py-3"><div className="flex items-center gap-3"><span className="font-display tnum grid h-8 w-8 place-items-center rounded-[3px] bg-secondary font-semibold">{player.number}</span><div><p className="font-display font-semibold uppercase">{player.name}</p><p className="text-[10px] text-muted-foreground">{player.position}</p></div></div></td><td className="px-4 py-3"><div className="w-48"><SideControl value={assignment.side} onChange={(side) => update(player.id, { side, minutes: side === 0 ? 0 : assignment.minutes || duration })} /></div></td><td className="px-4 py-3"><Stepper value={assignment.goals} onChange={(goals) => update(player.id, { goals })} /></td><td className="px-4 py-3"><input aria-label={`${player.name} minutes`} className={`${inputClass} tnum ml-auto w-24 text-right`} type="number" min="0" max={duration} value={assignment.minutes} onChange={(event) => update(player.id, { minutes: Math.min(duration, Math.max(0, Number(event.target.value))) })} /></td></tr>; })}</tbody></table></div>;
}

function MatchesSection({ vm }: { vm: ReturnType<typeof useAdminViewModel> }) {
  const match = vm.selectedMatch;
  return <div><div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="label-xs text-primary">Match management</p><h1 className="font-display mt-2 text-4xl font-bold uppercase sm:text-5xl">Matches</h1></div><Button onClick={() => vm.setDrawer("match")}>+ Create match</Button></div>
    <div className="grid items-start gap-5 xl:grid-cols-[300px_1fr]"><div className="overflow-hidden rounded-[4px] border border-border bg-card">{vm.matches.map((item) => <button key={item.id} type="button" onClick={() => vm.setSelectedMatchId(item.id)} className={`w-full border-b border-border p-4 text-left last:border-b-0 ${item.id === match.id ? "bg-primary/[0.07]" : "hover:bg-secondary/50"}`}><div className="flex justify-between gap-3"><p className="font-display font-semibold uppercase">{item.home} vs {item.away}</p><StatusBadge status={item.status} /></div><p className="tnum mt-2 text-[11px] text-muted-foreground">{item.shortDate} · {item.playersPerSide}v{item.playersPerSide} · {item.durationMinutes} min</p></button>)}</div>
      <div className="space-y-5"><section className="rounded-[4px] border border-border bg-card p-5"><div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4"><div><p className="label-xs">Edit match</p><h2 className="font-display mt-2 text-2xl font-bold uppercase">{match.home} vs {match.away}</h2></div><Button onClick={vm.saveMatch}>{vm.saved ? "Saved ✓" : "Save changes"}</Button></div><div className="grid gap-4 pt-5 sm:grid-cols-2 lg:grid-cols-4"><Field label="Status"><select className={inputClass} value={match.status} onChange={(event) => vm.updateMatch({ status: event.target.value as Match["status"] })}><option>Upcoming</option><option>Live</option><option>Final</option></select></Field><Field label="Format"><select className={inputClass} value={match.playersPerSide} onChange={(event) => vm.updateMatch({ playersPerSide: Number(event.target.value) })}>{[5, 6, 7, 8, 9, 11].map((size) => <option key={size} value={size}>{size} vs {size}</option>)}</select></Field><Field label="Match minutes"><input className={`${inputClass} tnum`} type="number" min="10" max="120" value={match.durationMinutes} onChange={(event) => vm.updateMatch({ durationMinutes: Number(event.target.value) })} /></Field><Field label="Kickoff"><input className={`${inputClass} tnum`} value={match.kickoff} onChange={(event) => vm.updateMatch({ kickoff: event.target.value })} /></Field></div><div className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-[1fr_auto_1fr]"><Field label="Bean Vests final score"><input className={`${inputClass} tnum text-center font-display text-xl font-bold`} type="number" min="0" value={match.homeScore ?? vm.totals.sideOne} onChange={(event) => vm.updateMatch({ homeScore: Number(event.target.value) })} /></Field><span className="hidden self-end pb-2 font-display text-2xl font-bold text-muted-foreground sm:block">—</span><Field label="No Vests final score"><input className={`${inputClass} tnum text-center font-display text-xl font-bold`} type="number" min="0" value={match.awayScore ?? vm.totals.sideTwo} onChange={(event) => vm.updateMatch({ awayScore: Number(event.target.value) })} /></Field></div></section>
        <section><div className="mb-4 flex flex-wrap items-end justify-between gap-3"><div><p className="label-xs">Lineup & player stats</p><h2 className="font-display mt-2 text-2xl font-bold uppercase">Assignments</h2></div><p className="text-xs text-muted-foreground"><span className="font-semibold text-foreground">Bean:</span> {vm.totals.sideOnePlayers}/{match.playersPerSide} · <span className="font-semibold text-foreground">No vest:</span> {vm.totals.sideTwoPlayers}/{match.playersPerSide}</p></div><PlayerStatsTable players={vm.players} assignments={vm.assignments} duration={match.durationMinutes} update={vm.updateAssignment} /></section></div></div></div>;
}

function PlayersSection({ vm }: { vm: ReturnType<typeof useAdminViewModel> }) {
  return <div><div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="label-xs text-primary">Roster management</p><h1 className="font-display mt-2 text-4xl font-bold uppercase sm:text-5xl">Players</h1></div><Button onClick={() => vm.setDrawer("player")}>+ Add player</Button></div><div className="overflow-x-auto rounded-[4px] border border-border bg-card"><table className="w-full min-w-[680px] text-sm"><thead><tr className="border-b border-border bg-secondary/60 text-left"><th className="label-xs px-4 py-3">Player</th><th className="label-xs px-4 py-3">Position</th><th className="label-xs px-4 py-3">Status</th><th className="label-xs px-4 py-3 text-right">Apps</th><th className="label-xs px-4 py-3 text-right">Goals</th><th className="label-xs px-4 py-3 text-right">Minutes</th></tr></thead><tbody>{vm.players.map((player) => <tr key={player.id} className="border-b border-border last:border-b-0"><td className="px-4 py-4"><div className="flex items-center gap-3"><span className="font-display tnum grid h-9 w-9 place-items-center rounded-[3px] bg-secondary font-semibold">{player.number}</span><span className="font-display font-semibold uppercase">{player.name}</span></div></td><td className="px-4 py-4 text-muted-foreground">{player.position}</td><td className="px-4 py-4"><span className={`rounded-[3px] border px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${player.active ? "border-primary/30 bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}>{player.active ? "Active" : "Inactive"}</span></td><td className="tnum px-4 py-4 text-right">{player.appearances}</td><td className="tnum px-4 py-4 text-right">{player.goals}</td><td className="tnum px-4 py-4 text-right">{player.minutes}</td></tr>)}</tbody></table></div></div>;
}

export function AdminView() {
  const vm = useAdminViewModel();
  return <div className="min-h-screen bg-background text-foreground"><AdminSidebar section={vm.section} onSection={vm.setSection} /><main className="p-4 sm:p-6 lg:ml-64 lg:p-8">{vm.section === "matches" ? <MatchesSection vm={vm} /> : <PlayersSection vm={vm} />}</main>{vm.drawer && <Drawer type={vm.drawer} onClose={() => vm.setDrawer(null)} onPlayer={vm.createPlayer} onMatch={vm.createMatch} />}</div>;
}
