import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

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
            <Link to="/recruiter/profile" className="text-muted-foreground hover:text-foreground">Profile</Link>
            <Link to="/recruiter" className="text-muted-foreground hover:text-foreground">My Jobs</Link>
            <div className="size-8 rounded-full bg-secondary grid place-items-center text-xs font-semibold">AC</div>
          </nav>
        </div>
      </header>
      {isLeaf ? <Outlet /> : <TalentSearch />}
    </div>
  );
}

function TalentSearch() {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCandidates = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("candidates").select("*").order("created_at", { ascending: false });

      if (error) {
        console.error("Candidate fetch error:", error.message);
        setCandidates([]);
      } else {
        setCandidates(data || []);
      }

      setLoading(false);
    };

    loadCandidates();
  }, []);

  const maskEmail = (email?: string) => {
    if (!email) return "n/a";
    const [name, domain] = email.split("@");
    return `${name?.slice(0, 1) || ""}***@${domain || "gmail.com"}`;
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">Recruiter Console</p>
          <h1 className="text-3xl font-semibold tracking-tight">Talent Discovery</h1>
        </div>
        <div className="text-xs text-muted-foreground font-mono">{candidates.length} candidates indexed</div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <ActionCard title="Post New Mandate" description="Create a new job listing for your next role." action="Post a Job" href="/recruiter/post-job" />
        <ActionCard title="Search Talent" description="Filter verified candidates by skills, city, and experience." action="Search now" href="/recruiter" />
        <ActionCard title="Review Pipeline" description="Track shortlisted candidates and move them through hiring stages." action="Open pipeline" href="/recruiter" />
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
        {loading ? (
          <p className="p-6 text-center text-sm text-muted-foreground">Loading candidate records from database...</p>
        ) : candidates.length === 0 ? (
          <p className="p-6 text-center text-sm text-muted-foreground">No candidate profiles found in the database.</p>
        ) : (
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
              {candidates.map((c, idx) => (
                <tr key={c.id || idx} className="hover:bg-secondary/30">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-9 rounded-full bg-secondary grid place-items-center text-[10px] font-mono text-muted-foreground">#{String(c.id ?? idx + 1).slice(-2)}</div>
                      <div>
                        <p className="font-medium">{c.full_name || `Candidate #${c.id ?? idx + 1}`}</p>
                        <p className="text-xs text-muted-foreground">{c.title || "Candidate"} {c.experience ? `· ${c.experience} yrs` : ""}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {Array.isArray(c.skills) && c.skills.length > 0 ? (
                        c.skills.slice(0, 3).map((skill: string, sIdx: number) => (
                          <span key={`${skill}-${sIdx}`} className="text-[10px] font-mono px-2 py-0.5 bg-secondary rounded">{skill}</span>
                          )
                        )
                      ) : (
                        <span className="text-[10px] font-mono px-2 py-0.5 bg-secondary rounded">No skills</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{c.phone || "No phone"}</td>
                  <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{maskEmail(c.email)}</td>
                  <td className="px-6 py-4 font-mono">{c.views || 0}</td>
                  <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                    <button className="px-3 py-1.5 bg-primary text-primary-foreground rounded text-[11px] font-semibold">Unlock</button>
                    <button className="px-3 py-1.5 ring-1 ring-border rounded text-[11px] font-semibold">Download CV</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

function ActionCard({ title, description, action, href }: { title: string; description: string; action: string; href: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary">Action</p>
      <h3 className="mt-3 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      <Link to={href as any} className="mt-4 inline-block rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">
        {action}
      </Link>
    </div>
  );
}