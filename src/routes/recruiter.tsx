import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";

export const Route = createFileRoute("/recruiter")({
  head: () => ({ meta: [{ title: "Recruiter Console — TalentGrid" }] }),
  component: RecruiterShell,
});

function RecruiterShell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isLeaf = pathname !== "/recruiter";
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground font-bold text-sm">T</div>
            <span className="font-semibold">TalentGrid <span className="text-muted-foreground font-normal">· Recruiter</span></span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link to="/recruiter" className={pathname === "/recruiter" ? "font-semibold" : "text-muted-foreground hover:text-foreground"}>Talent Search</Link>
            <Link to="/recruiter/post-job" className={pathname === "/recruiter/post-job" ? "font-semibold" : "text-muted-foreground hover:text-foreground"}>Post a Job</Link>
            <div className="size-8 rounded-full bg-secondary grid place-items-center text-xs font-semibold">AC</div>
          </nav>
        </div>
      </header>
      {isLeaf ? <Outlet /> : <TalentSearch />}
    </div>
  );
}

const CANDIDATES = [
  { id: 49122, title: "Principal Security Engineer", exp: "12 yrs", phone: "+1 ***-***-4821", email: "k***@gmail.com", views: 84, skills: ["Rust", "Solidity", "AWS"] },
  { id: 28394, title: "Senior Product Designer", exp: "8 yrs", phone: "+44 ***-***-1029", email: "m***@outlook.com", views: 142, skills: ["Figma", "React", "Prototypes"] },
  { id: 11029, title: "DevOps Architect", exp: "15 yrs", phone: "+49 ***-***-7762", email: "p***@gmail.com", views: 53, skills: ["Kubernetes", "Go", "Terraform"] },
  { id: 90213, title: "Growth Marketing Lead", exp: "6 yrs", phone: "+1 ***-***-9112", email: "s***@hey.com", views: 29, skills: ["SEO", "Lifecycle", "Analytics"] },
  { id: 64488, title: "Data Engineer", exp: "5 yrs", phone: "+1 ***-***-3309", email: "r***@protonmail.com", views: 71, skills: ["dbt", "Snowflake", "Airflow"] },
];

function TalentSearch() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">Talent Discovery</p>
          <h1 className="text-3xl font-semibold tracking-tight">Search the verified talent pool</h1>
        </div>
        <div className="text-xs text-muted-foreground font-mono">12,482 candidates indexed</div>
      </div>

      <div className="mt-8 grid md:grid-cols-4 gap-3 p-3 bg-card ring-1 ring-border rounded-xl">
        <input className="px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none md:col-span-2" placeholder="Keywords / Skills (e.g. Python, Sales)" />
        <select className="px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm text-muted-foreground">
          <option>Any Experience</option><option>0–2 years</option><option>3–5 years</option><option>5–10 years</option><option>10+ years</option>
        </select>
        <input className="px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none" placeholder="Target City" />
        <button className="md:col-span-4 px-6 py-2.5 bg-primary text-primary-foreground rounded-md text-sm font-semibold">Apply Filters</button>
      </div>

      <div className="mt-6 bg-card ring-1 ring-border rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground bg-secondary/50">
            <tr>
              <th className="px-6 py-3">Candidate</th>
              <th className="px-6 py-3">Skills</th>
              <th className="px-6 py-3">Phone</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Views</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {CANDIDATES.map((c) => (
              <tr key={c.id} className="hover:bg-secondary/30">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="size-9 rounded-full bg-secondary grid place-items-center text-[10px] font-mono text-muted-foreground">#{String(c.id).slice(-2)}</div>
                    <div>
                      <p className="font-medium">Candidate #{c.id}</p>
                      <p className="text-xs text-muted-foreground">{c.title} · {c.exp}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {c.skills.map((s) => <span key={s} className="text-[10px] font-mono px-2 py-0.5 bg-secondary rounded">{s}</span>)}
                  </div>
                </td>
                <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{c.phone}</td>
                <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{c.email}</td>
                <td className="px-6 py-4 font-mono">{c.views}</td>
                <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                  <button className="px-3 py-1.5 bg-primary text-primary-foreground rounded text-[11px] font-semibold">Unlock</button>
                  <button className="px-3 py-1.5 ring-1 ring-border rounded text-[11px] font-semibold">Download CV</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-muted-foreground mt-4 font-mono">⚠ Unlock or Download increments the candidate's view counter.</p>
    </section>
  );
}