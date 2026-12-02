import type { FormEvent } from "react";
import { Button } from "@/components";

const input = "min-h-11 w-full rounded-[4px] border border-border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15";
type Defaults = { kickoffAt: string; venue: string; status: string; sideOneLabel: string; sideTwoLabel: string; playersPerSide: number; durationMinutes: number };

export function AdminMatchForm({ defaults, isPending, error, submit, submitLabel }: { defaults: Defaults; isPending: boolean; error?: string; submit: (event: FormEvent<HTMLFormElement>) => void; submitLabel: string }) {
  return <form onSubmit={submit} className="mt-8 grid max-w-4xl gap-5 rounded-[4px] border border-border bg-card p-5 sm:grid-cols-2 sm:p-6">
    <label className="sm:col-span-2"><span className="label-xs mb-2 block">Kickoff date & time</span><input className={`${input} tnum [color-scheme:light] dark:[color-scheme:dark]`} name="kickoffAt" type="datetime-local" defaultValue={defaults.kickoffAt} required /></label>
    <label><span className="label-xs mb-2 block">Side one</span><input className={input} name="sideOneLabel" defaultValue={defaults.sideOneLabel} required /></label>
    <label><span className="label-xs mb-2 block">Side two</span><input className={input} name="sideTwoLabel" defaultValue={defaults.sideTwoLabel} required /></label>
    <label className="sm:col-span-2"><span className="label-xs mb-2 block">Venue</span><input className={input} name="venue" defaultValue={defaults.venue} placeholder="Pitch and location" /></label>
    <label><span className="label-xs mb-2 block">Format</span><select className={input} name="playersPerSide" defaultValue={defaults.playersPerSide}>{[5, 6, 7, 8, 9, 10, 11].map((size) => <option key={size} value={size}>{size} vs {size}</option>)}</select></label>
    <label><span className="label-xs mb-2 block">Match length</span><select className={input} name="durationMinutes" defaultValue={defaults.durationMinutes}>{[30, 40, 45, 50, 60, 70, 80, 90, 100, 120].map((minutes) => <option key={minutes} value={minutes}>{minutes} minutes</option>)}</select></label>
    <label className="sm:col-span-2"><span className="label-xs mb-2 block">Status</span><select className={input} name="status" defaultValue={defaults.status}><option value="DRAFT">Draft</option><option value="UPCOMING">Upcoming</option><option value="LIVE">Live</option><option value="FINAL">Final</option><option value="CANCELLED">Cancelled</option></select></label>
    {error && <p className="text-sm text-primary sm:col-span-2">{error}</p>}
    <div className="border-t border-border pt-5 sm:col-span-2"><Button type="submit" disabled={isPending}>{isPending ? "Saving…" : submitLabel}</Button></div>
  </form>;
}
