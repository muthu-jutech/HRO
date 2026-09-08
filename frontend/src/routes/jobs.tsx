import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicHeader, PublicFooter } from "@/components/site/PublicHeader";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";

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

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [jobType, setJobType] = useState("Any Type");
  const [locationQuery, setLocationQuery] = useState("");

  useEffect(() => {
    async function fetchJobs() {
      try {
        const token = localStorage.getItem('auth_token');
        const response = await fetch('http://localhost:3000/jobs', {
          headers: token ? { Authorization: `Bearer ${token}` } : {}
        });
        const data = await response.json();
        setJobs(Array.isArray(data) ? data : []);
      } catch (err: any) {
        console.error("Error fetching jobs:", err.message);
        setJobs([]);
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, []);

  // Filter Logic matching Title, Skills, Type, and Location
  const filteredJobs = jobs.filter((j) => {
    const matchesQuery =
      searchQuery === "" ||
      j.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (typeof j.skills === "string" && j.skills.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType =
      jobType === "Any Type" ||
      j.type?.toLowerCase() === jobType.toLowerCase();

    const matchesLocation =
      locationQuery === "" ||
      j.location?.toLowerCase().includes(locationQuery.toLowerCase());

    return matchesQuery && matchesType && matchesLocation;
  });

  return (
    <div className="theme-magenta min-h-screen bg-background text-foreground">
      <PublicHeader />
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-4xl font-semibold tracking-tight">Open Mandates</h1>
        <p className="text-muted-foreground mt-2">
          {loading
            ? "Loading active roles..."
            : `${filteredJobs.length} active roles from verified employers.`}
        </p>

        {/* Filter Bar Controls */}
        <div className="mt-8 flex flex-col md:flex-row gap-3 p-2 rounded-xl bg-card ring-1 ring-border">
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2.5 bg-background rounded-lg ring-1 ring-border text-sm outline-none focus:ring-1 focus:ring-primary"
            placeholder="Search keywords or skills"
          />
          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="px-4 py-2.5 bg-background rounded-lg ring-1 ring-border text-sm text-foreground outline-none"
          >
            <option value="Any Type">Any Type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Remote">Remote</option>
          </select>
          <input
            value={locationQuery}
            onChange={(e) => setLocationQuery(e.target.value)}
            className="px-4 py-2.5 bg-background rounded-lg ring-1 ring-border text-sm outline-none focus:ring-1 focus:ring-primary"
            placeholder="Location (e.g. Berlin, Remote)"
          />
        </div>

        {/* Jobs Feed */}
        <div className="mt-8 grid gap-4">
          {loading ? (
            <div className="p-8 text-center text-muted-foreground font-mono">
              Fetching jobs from database...
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground font-mono">
              No active job mandates found matching your search criteria.
            </div>
          ) : (
            filteredJobs.map((j) => (
              <article
                key={j.id || j.title}
                className="bg-card rounded-xl ring-1 ring-border p-6 flex flex-col md:flex-row md:items-center gap-4 hover:ring-primary/40 transition-all"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                    <span className="font-mono uppercase">{j.type || "Full-time"}</span>
                    <span>·</span>
                    {/* Dynamic Location Display Fix */}
                    <span className="font-medium text-foreground/80">{j.location || "Not Specified"}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{j.title}</h3>
                  <p className="text-sm text-muted-foreground">{j.company || "Verified Employer"}</p>

                  {j.skills && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {typeof j.skills === "string"
                        ? j.skills.split(/[,|]/).map((t: string) => (
                            <Badge
                              key={t}
                              variant="secondary"
                              className="text-[10px] font-mono px-2 py-1"
                            >
                              {t.trim()}
                            </Badge>
                          ))
                        : Array.isArray(j.skills)
                        ? j.skills.map((t: string) => (
                            <Badge
                              key={t}
                              variant="secondary"
                              className="text-[10px] font-mono px-2 py-1"
                            >
                              {t}
                            </Badge>
                          ))
                        : null}
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm font-mono text-foreground mb-2">
                    {j.salary || "Competitive"}
                  </p>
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