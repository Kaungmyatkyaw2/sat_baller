import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ className = "", variant = "primary", ...props }: ButtonProps) {
  const variants = {
    primary: "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "border-border bg-card text-foreground hover:border-primary/60",
    ghost: "border-transparent bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground",
  };
  return <button className={`min-h-11 rounded-[4px] border px-4 text-xs font-bold uppercase tracking-[0.12em] transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${variants[variant]} ${className}`} {...props} />;
}

export function StatusBadge({ status }: { status: "Final" | "Upcoming" | "Live" }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-[3px] border px-2 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${status === "Live" ? "border-primary/40 text-primary" : "border-border bg-secondary text-muted-foreground"}`}>
      {status === "Live" && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />}
      {status}
    </span>
  );
}

export function SectionHeading({ label, title, action }: { label: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <p className="label-xs">{label}</p>
        <h2 className="font-display mt-2 text-3xl font-bold uppercase leading-none tracking-tight sm:text-4xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function TeamMark({ code, featured = false }: { code: string; featured?: boolean }) {
  return <span className={`font-display grid h-12 w-12 place-items-center rounded-[4px] border text-lg font-bold ${featured ? "border-primary/40 bg-primary text-white" : "border-border bg-secondary"}`}>{code}</span>;
}

export function EmptyScore() {
  return <span className="text-muted-foreground">—</span>;
}
