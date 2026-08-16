import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

const nav = [
  { to: "/admin", label: "Operations Dashboard" },
  { to: "/admin/database", label: "Database Management" },
  { to: "/admin/ads", label: "Advertisement Center" },
  { to: "/admin/mailer", label: "Bulk Mail System" },
] as const;

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <aside className="w-64 shrink-0 border-r border-border bg-card flex flex-col">
        <div className="h-16 border-b border-border flex items-center px-6 gap-2">
          <div className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground font-bold text-sm">T</div>
          <div>
            <p className="text-sm font-semibold leading-tight">TalentGrid</p>
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Admin Console</p>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {nav.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={
                  "block rounded-md px-3 py-2 text-sm font-medium transition-colors " +
                  (active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground")
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border">
          <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">← Back to site</Link>
        </div>
      </aside>
      <main className="flex-1 min-w-0">
        <div className="h-16 border-b border-border flex items-center justify-between px-8 bg-background/80 backdrop-blur sticky top-0 z-10">
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">Master System Command Center</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>System Nominal</span>
          </div>
        </div>
        <div className="p-8">{children ?? <Outlet />}</div>
      </main>
    </div>
  );
}