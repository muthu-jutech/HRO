import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/admin/mailer")({
  head: () => ({ meta: [{ title: "Bulk Mail System — Admin" }] }),
  component: MailerPage,
});

const VARS = ["{Candidate_Name}", "{Job_Title}", "{City}", "{Recruiter}"];

function MailerPage() {
  const [target, setTarget] = useState("all-candidates");
  const [counts, setCounts] = useState({ candidates: 0, recruiters: 0 });

  useEffect(() => {
    const loadCounts = async () => {
      // TODO: Replace with local database queries
      // const [candidateRes, recruiterRes] = await Promise.all([
      //   supabase.from("candidates").select("id", { count: "exact", head: true }),
      //   supabase.from("recruiters").select("id", { count: "exact", head: true }),
      // ]);
      const candidateRes = { count: 0 };
      const recruiterRes = { count: 0 };

      setCounts({
        candidates: candidateRes.count || 0,
        recruiters: recruiterRes.count || 0,
      });
    };

    loadCounts();
  }, []);

  return (
    <div>
      <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">Bulk Mail System</p>
      <h1 className="text-3xl font-semibold tracking-tight">Broadcast Campaign Composer</h1>

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <aside className="bg-card ring-1 ring-border rounded-2xl p-6 space-y-3">
          <h3 className="font-semibold mb-2">Audience Segment</h3>
          {[
            ["all-candidates", "All Registered Candidates", `${counts.candidates} recipients`],
            ["filtered", "Filter-Defined Segment", "use Database UI filters"],
            ["recruiters", "All Employers + Freelancers", `${counts.recruiters} recipients`],
          ].map(([k, l, sub]) => (
            <label key={k} className={"block p-4 rounded-lg ring-1 cursor-pointer transition-colors " + (target === k ? "ring-primary bg-primary/5" : "ring-border hover:bg-secondary/40")}>
              <div className="flex items-center gap-3">
                <input type="radio" name="seg" checked={target === k} onChange={() => setTarget(k)} />
                <div>
                  <p className="text-sm font-medium">{l}</p>
                  <p className="text-xs text-muted-foreground">{sub}</p>
                </div>
              </div>
            </label>
          ))}
        </aside>

        <div className="lg:col-span-2 bg-card ring-1 ring-border rounded-2xl p-6 space-y-5">
          <h3 className="font-semibold">Message Composition</h3>
          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Subject</label>
            <input className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary" placeholder="A new opportunity matching your profile" />
          </div>
          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Insert Variable</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {VARS.map((v) => (
                <button key={v} className="text-[11px] font-mono px-2 py-1 bg-secondary rounded hover:bg-primary hover:text-primary-foreground transition-colors">{v}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Body</label>
            <div className="mt-1 ring-1 ring-border rounded-md bg-background">
              <div className="flex gap-1 border-b border-border p-2 text-xs text-muted-foreground">
                <button className="px-2 py-1 rounded hover:bg-secondary font-bold">B</button>
                <button className="px-2 py-1 rounded hover:bg-secondary italic">I</button>
                <button className="px-2 py-1 rounded hover:bg-secondary underline">U</button>
                <button className="px-2 py-1 rounded hover:bg-secondary">Link</button>
              </div>
              <textarea rows={8} defaultValue={"Hi {Candidate_Name},\n\nWe found a {Job_Title} role matching your profile in {City}. Take a look..."} className="w-full p-4 bg-transparent outline-none text-sm resize-none font-mono" />
            </div>
          </div>

          <div className="pt-4 border-t border-border space-y-3">
            <h4 className="text-sm font-semibold">Execution Safety</h4>
            <div className="flex gap-2">
              <input className="flex-1 px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm" placeholder="test@yourdomain.com" />
              <button className="px-4 py-2.5 ring-1 ring-border rounded-md text-sm font-semibold">Send Test</button>
            </div>
            <button className="w-full py-3 bg-destructive text-destructive-foreground rounded-md font-bold text-sm uppercase tracking-wider hover:opacity-90">
              ⚠ Queue & Dispatch to Production
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}