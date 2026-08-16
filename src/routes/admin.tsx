import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { AdminShell } from "@/components/site/AdminLayout";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Console — TalentGrid" }] }),
  component: AdminRoute,
});

function AdminRoute() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return <AdminShell>{pathname === "/admin" ? <Dashboard /> : <Outlet />}</AdminShell>;
}

function Dashboard() {
  return (
    <div>
      <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">Operations Dashboard</p>
      <h1 className="text-3xl font-semibold tracking-tight">Platform Health</h1>
      <p className="text-muted-foreground mt-2">Authoritative summary of marketplace vitals.</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden ring-1 ring-border mt-8">
        {[
          ["12,482", "Candidates Enrolled", "+248 this week"],
          ["824", "Active Corporate Employers", "+12 this week"],
          ["196", "Freelancer Recruiters", "+5 this week"],
          ["1.24M", "Gross Profile Views", "+38k today"],
        ].map(([v, l, t]) => (
          <div key={l} className="bg-card p-6">
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{l}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">{v}</p>
            <p className="mt-2 text-[11px] font-mono text-emerald-600">{t}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="bg-card ring-1 ring-border rounded-xl p-6">
          <h3 className="font-semibold">Recent Sign-ups</h3>
          <ul className="mt-4 divide-y divide-border text-sm">
            {["Jane Doe · Candidate", "Acme Corp · Employer", "Pivot Recruiting · Freelancer", "Mark T. · Candidate"].map((x) => (
              <li key={x} className="py-3 flex justify-between">
                <span>{x}</span><span className="text-xs text-muted-foreground font-mono">just now</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-card ring-1 ring-border rounded-xl p-6">
          <h3 className="font-semibold">Live Ad Campaigns</h3>
          <ul className="mt-4 divide-y divide-border text-sm">
            {[["Northwind", "Header"], ["Helix Bio", "Footer Stripe"], ["Atlas AI", "Sidebar"]].map(([a, z]) => (
              <li key={a} className="py-3 flex justify-between">
                <span>{a}</span><span className="text-xs font-mono px-2 py-0.5 bg-secondary rounded">{z}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}