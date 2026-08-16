import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicHeader, PublicFooter } from "@/components/site/PublicHeader";

export const Route = createFileRoute("/jobs")({
  head: () => ({ meta: [{ title: "Browse Jobs — TalentGrid" }, { name: "description", content: "Browse open mandates posted by verified employers." }] }),
  component: JobsPage,
});

const JOBS = [
  { title: "Senior Backend Engineer", company: "Northwind Logistics", type: "Full-time", loc: "Remote · EU", salary: "€90k – €120k", tags: ["Go", "Kubernetes", "PostgreSQL"] },
  { title: "Product Designer", company: "Aperture Studio", type: "Contract", loc: "London, UK", salary: "£500/day", tags: ["Figma", "Prototyping"] },
  { title: "Data Engineer", company: "Helix Bio", type: "Full-time", loc: "Boston, US", salary: "$140k – $180k", tags: ["dbt", "Snowflake", "Airflow"] },
  { title: "DevRel Lead", company: "Vector Cloud", type: "Remote", loc: "Anywhere", salary: "$160k OTE", tags: ["Public Speaking", "Content"] },
  { title: "Sales Executive — Enterprise", company: "Foundry Corp", type: "Full-time", loc: "New York, US", salary: "$180k OTE", tags: ["B2B", "SaaS"] },
  { title: "ML Research Intern", company: "Atlas AI", type: "Part-time", loc: "Berlin, DE", salary: "€2k / mo", tags: ["PyTorch", "Research"] },
];

function JobsPage() {
  return (
    <div className="theme-magenta min-h-screen bg-background text-foreground">
      <PublicHeader />
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-4xl font-semibold tracking-tight">Open Mandates</h1>
        <p className="text-muted-foreground mt-2">{JOBS.length} active roles from verified employers.</p>

        <div className="mt-8 flex flex-col md:flex-row gap-3 p-2 rounded-xl bg-card ring-1 ring-border">
          <input className="flex-1 px-4 py-2.5 bg-background rounded-lg ring-1 ring-border text-sm outline-none" placeholder="Search keywords or skills" />
          <select className="px-4 py-2.5 bg-background rounded-lg ring-1 ring-border text-sm text-muted-foreground">
            <option>Any Type</option><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Remote</option>
          </select>
          <input className="px-4 py-2.5 bg-background rounded-lg ring-1 ring-border text-sm outline-none" placeholder="Location" />
          <button className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold">Filter</button>
        </div>

        <div className="mt-8 grid gap-4">
          {JOBS.map((j) => (
            <article key={j.title} className="bg-card rounded-xl ring-1 ring-border p-6 flex flex-col md:flex-row md:items-center gap-4 hover:ring-primary/40 transition-all">
              <div className="flex-1">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                  <span className="font-mono uppercase">{j.type}</span>
                  <span>·</span>
                  <span>{j.loc}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground">{j.title}</h3>
                <p className="text-sm text-muted-foreground">{j.company}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {j.tags.map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-1 bg-secondary rounded">{t}</span>
                  ))}
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-mono text-foreground mb-2">{j.salary}</p>
                <Link to="/login" className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-md text-xs font-semibold hover:opacity-90">Apply →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <PublicFooter />
    </div>
  );
}