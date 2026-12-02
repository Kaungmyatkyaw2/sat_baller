import type { ReactNode } from "react";

export function EmptyState({ eyebrow = "Nothing here yet", title, description, action }: { eyebrow?: string; title: string; description: string; action?: ReactNode }) {
  return <div className="grid min-h-64 place-items-center rounded-[4px] border border-dashed border-border bg-card p-8 text-center"><div className="max-w-md"><span className="font-display mx-auto grid h-12 w-12 place-items-center rounded-[4px] border border-primary/30 bg-primary/[0.06] text-xl font-bold text-primary">PS</span><p className="label-xs mt-5 text-primary">{eyebrow}</p><h3 className="font-display mt-2 text-3xl font-bold uppercase">{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>{action && <div className="mt-6">{action}</div>}</div></div>;
}

export function TableSkeleton({ rows = 6, columns = 6 }: { rows?: number; columns?: number }) {
  return <div className="overflow-hidden rounded-[4px] border border-border bg-card" aria-label="Loading data"><div className="grid min-h-11 gap-4 border-b border-border bg-secondary/60 px-4" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>{Array.from({ length: columns }).map((_, index) => <span key={index} className="my-3 h-3 animate-pulse rounded-[2px] bg-border" />)}</div>{Array.from({ length: rows }).map((_, row) => <div key={row} className="grid min-h-16 gap-4 border-b border-border px-4 last:border-0" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>{Array.from({ length: columns }).map((_, column) => <span key={column} className="my-5 h-4 animate-pulse rounded-[2px] bg-secondary" />)}</div>)}</div>;
}

export function CardGridSkeleton({ cards = 6 }: { cards?: number }) {
  return <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading players">{Array.from({ length: cards }).map((_, index) => <div key={index} className="h-64 animate-pulse rounded-[4px] border border-border bg-card p-5"><div className="h-12 w-12 rounded-[3px] bg-secondary" /><div className="mt-7 h-7 w-2/3 rounded-[2px] bg-secondary" /><div className="mt-3 h-3 w-1/3 rounded-[2px] bg-secondary" /><div className="mt-8 h-px bg-border" /><div className="mt-5 grid grid-cols-3 gap-4"><span className="h-10 bg-secondary" /><span className="h-10 bg-secondary" /><span className="h-10 bg-secondary" /></div></div>)}</div>;
}
