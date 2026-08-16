import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/candidate")({
  head: () => ({ meta: [{ title: "Candidate Dashboard — TalentGrid" }] }),
  component: CandidateDashboard,
});

function CandidateDashboard() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground font-bold text-sm">T</div>
            <span className="font-semibold">TalentGrid</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link to="/jobs" className="text-muted-foreground hover:text-foreground">Job Search</Link>
            <Link to="/candidate" className="font-semibold">My Profile</Link>
            <div className="size-8 rounded-full bg-secondary grid place-items-center text-xs font-semibold">JD</div>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-3">Welcome back, Jane</p>
        <h1 className="text-4xl font-semibold tracking-tight">Your Candidate Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
          <Stat label="Profile Views (30d)" value="248" trend="+12% vs last month" />
          <Stat label="Active Applications" value="7" trend="3 in review" />
          <Stat label="Recruiters Unlocked You" value="14" trend="2 this week" />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          <div className="bg-card ring-1 ring-border rounded-xl p-6">
            <h3 className="font-semibold">Resume</h3>
            <p className="text-sm text-muted-foreground mt-1">jane-doe-resume.pdf · uploaded 3 weeks ago</p>
            <div className="mt-4 flex gap-2">
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-semibold">Update Resume File</button>
              <button className="px-4 py-2 ring-1 ring-border rounded-md text-sm">Download</button>
            </div>
          </div>
          <div className="bg-card ring-1 ring-border rounded-xl p-6">
            <h3 className="font-semibold">Profile Visibility</h3>
            <p className="text-sm text-muted-foreground mt-1">{visible ? "Active — recruiters can find you in search." : "Hidden — you're invisible to recruiter searches."}</p>
            <button
              onClick={() => setVisible((v) => !v)}
              className={"mt-4 inline-flex items-center gap-3 px-1 py-1 rounded-full ring-1 ring-border w-20 " + (visible ? "bg-primary/10" : "bg-secondary")}
              aria-pressed={visible}
            >
              <span className={"size-6 rounded-full transition-transform " + (visible ? "bg-primary translate-x-12" : "bg-muted-foreground")}/>
            </button>
            <p className="mt-2 text-xs font-mono uppercase tracking-wider">{visible ? "Active" : "Hidden"}</p>
          </div>
        </div>

        <div className="bg-card ring-1 ring-border rounded-xl mt-6 overflow-hidden">
          <div className="px-6 py-4 border-b border-border flex items-center justify-between">
            <h3 className="font-semibold">Recent Applications</h3>
            <Link to="/jobs" className="text-sm text-primary font-semibold">Find more jobs →</Link>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground bg-secondary/50">
              <tr><th className="px-6 py-3">Role</th><th className="px-6 py-3">Company</th><th className="px-6 py-3">Stage</th><th className="px-6 py-3 text-right">Applied</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                ["Senior Backend Engineer", "Northwind Logistics", "Shortlisted", "5d ago"],
                ["Product Designer", "Aperture Studio", "In Review", "1w ago"],
                ["DevRel Lead", "Vector Cloud", "Applied", "2w ago"],
              ].map(([r, c, s, t]) => (
                <tr key={r}>
                  <td className="px-6 py-4 font-medium">{r}</td>
                  <td className="px-6 py-4 text-muted-foreground">{c}</td>
                  <td className="px-6 py-4"><span className="text-xs font-mono px-2 py-1 bg-secondary rounded">{s}</span></td>
                  <td className="px-6 py-4 text-right text-muted-foreground">{t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, trend }: { label: string; value: string; trend: string }) {
  return (
    <div className="bg-card ring-1 ring-border rounded-xl p-6">
      <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-2 text-4xl font-semibold tracking-tight">{value}</p>
      <p className="mt-2 text-xs text-primary font-mono">{trend}</p>
    </div>
  );
}