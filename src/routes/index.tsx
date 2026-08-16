import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { PublicHeader, PublicFooter } from "@/components/site/PublicHeader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TalentGrid — Connecting Enterprise, Freelancers, and Top Talent" },
      { name: "description", content: "A multi-sided talent marketplace for candidates, employers, and freelance recruiters." },
      { property: "og:title", content: "TalentGrid" },
      { property: "og:description", content: "Connecting Enterprise, Freelancers, and Top Talent." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="theme-magenta min-h-screen bg-background text-foreground">
      <PublicHeader />
      <section className="mx-auto max-w-7xl px-6 pt-20 pb-12">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-6">Talent Marketplace · Est. 2026</p>
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[0.95] text-foreground max-w-4xl">
          Connecting Enterprise, Freelancers, <span className="text-primary">and Top Talent.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base text-muted-foreground leading-relaxed">
          One operational hub for hiring teams, freelance recruiters, and the candidates they're searching for.
        </p>
        <div className="mt-10 max-w-4xl rounded-xl bg-card ring-1 ring-border p-2 flex flex-col md:flex-row gap-2 shadow-sm">
          <div className="flex-1 flex items-center px-4 py-3 bg-background rounded-lg ring-1 ring-border">
            <span className="font-mono text-[10px] uppercase text-muted-foreground mr-4">01 / Role</span>
            <input className="w-full bg-transparent outline-none text-sm placeholder:text-muted-foreground/60" placeholder="Job Title or Skills" />
          </div>
          <div className="flex-1 flex items-center px-4 py-3 bg-background rounded-lg ring-1 ring-border">
            <span className="font-mono text-[10px] uppercase text-muted-foreground mr-4">02 / Loc</span>
            <select className="w-full bg-transparent outline-none text-sm text-muted-foreground">
              <option>Any Location</option>
              <option>Remote</option>
              <option>New York</option>
              <option>London</option>
              <option>Bangalore</option>
              <option>Berlin</option>
            </select>
          </div>
          <Link to="/jobs" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity text-center">
            Search
          </Link>
        </div>
      </section>

      {/* Ad placeholder */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="rounded-xl border border-dashed border-border bg-secondary/40 h-24 grid place-items-center">
          <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">[ Advertisement Banner — Managed by Admin ]</p>
        </div>
      </section>

      {/* Split CTA panels */}
      <section className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-6 pt-16">
        <div className="rounded-2xl bg-card ring-1 ring-border p-10 flex flex-col justify-between min-h-[260px]">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">For Talent</p>
            <h2 className="text-3xl font-semibold tracking-tight mb-3">Looking for Work?</h2>
            <p className="text-sm text-muted-foreground max-w-sm">Upload your resume once. Get discovered by verified employers across the network.</p>
          </div>
          <Link to="/register/candidate" className="mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-foreground text-background px-5 py-2.5 text-sm font-semibold hover:opacity-90">
            Join as Candidate →
          </Link>
        </div>
        <div className="rounded-2xl bg-primary text-primary-foreground p-10 flex flex-col justify-between min-h-[260px]">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-primary-foreground/70 mb-3">For Hiring</p>
            <h2 className="text-3xl font-semibold tracking-tight mb-3">Hiring Talent?</h2>
            <p className="text-sm text-primary-foreground/80 max-w-sm">Search a verified database of pre-screened candidates. Unlock contact details on demand.</p>
          </div>
          <Link to="/register/employer" className="mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-background text-foreground px-5 py-2.5 text-sm font-semibold hover:opacity-90">
            Join as Employer / Freelancer →
          </Link>
        </div>
      </section>

      {/* Stat strip */}
      <section className="mx-auto max-w-7xl px-6 mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-border ring-1 ring-border rounded-xl overflow-hidden">
        {[
          ["12,482", "Candidates"],
          ["824", "Active Employers"],
          ["196", "Freelance Recruiters"],
          ["1.2M", "Profile Views"],
        ].map(([v, l]) => (
          <div key={l} className="bg-card p-6">
            <p className="text-3xl font-semibold text-foreground tracking-tight">{v}</p>
            <p className="text-[10px] mt-2 font-mono uppercase tracking-widest text-muted-foreground">{l}</p>
          </div>
        ))}
      </section>

      <PublicFooter />
    </div>
  );
}
