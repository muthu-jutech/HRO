import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicHeader, PublicFooter } from "@/components/site/PublicHeader";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Browse Jobs — TalentGrid" },
      { name: "description", content: "Browse open mandates posted by verified employers." },
    ],
  }),
  component: JobsPage,
});

function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchJobs() {
      // Supabase database 'jobs' table-la irundhu live data-va fetch panrom
      const { data, error } = await supabase.from("jobs").select("*");

      if (error) {
        console.error("Error fetching jobs:", error.message);
      } else {
        setJobs(data || []);
      }
      setLoading(false);
    }

    fetchJobs();
  }, []);

  return (
    <div className="theme-magenta min-h-screen bg-background text-foreground">
      <PublicHeader />
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-4xl font-semibold tracking-tight">Open Mandates</h1>
        <p className="text-muted-foreground mt-2">
          {loading ? "Loading active roles..." : `${jobs.length} active roles from verified employers.`}
        </p>

        <div className="mt-8 flex flex-col md:flex-row gap-3 p-2 rounded-xl bg-card ring-1 ring-border">
          <input
            className="flex-1 px-4 py-2.5 bg-background rounded-lg ring-1 ring-border text-sm outline-none"
            placeholder="Search keywords or skills"
          />
          <select className="px-4 py-2.5 bg-background rounded-lg ring-1 ring-border text-sm text-muted-foreground">
            <option>Any Type</option>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Remote</option>
          </select>
          <input
            className="px-4 py-2.5 bg-background rounded-lg ring-1 ring-border text-sm outline-none"
            placeholder="Location"
          />
          <button className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold">
            Filter
          </button>
        </div>

        <div className="mt-8 grid gap-4">
          {loading ? (
            <div className="p-8 text-center text-muted-foreground font-mono">
              Fetching jobs from database...
            </div>
          ) : jobs.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground font-mono">
              No active job mandates found in database.
            </div>
          ) : (
            jobs.map((j) => (
              <article
                key={j.id || j.title}
                className="bg-card rounded-xl ring-1 ring-border p-6 flex flex-col md:flex-row md:items-center gap-4 hover:ring-primary/40 transition-all"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                    <span className="font-mono uppercase">{j.type || "Full-time"}</span>
                    <span>·</span>
                    <span>{j.location || j.loc || "Remote"}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{j.title}</h3>
                  <p className="text-sm text-muted-foreground">{j.company || "Verified Employer"}</p>
                  
                  {j.skills && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {typeof j.skills === "string"
                        ? j.skills.split(",").map((t: string) => (
                            <span key={t} className="text-[10px] font-mono px-2 py-1 bg-secondary rounded">
                              {t.trim()}
                            </span>
                          ))
                        : Array.isArray(j.skills)
                        ? j.skills.map((t: string) => (
                            <span key={t} className="text-[10px] font-mono px-2 py-1 bg-secondary rounded">
                              {t}
                            </span>
                          ))
                        : null}
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm font-mono text-foreground mb-2">{j.salary || "Competitive"}</p>
                  <Link
                    to="/login"
                    className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-md text-xs font-semibold hover:opacity-90"
                  >
                    Apply →
                  </Link>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
      <PublicFooter />
    </div>
  );
}