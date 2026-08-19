import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/candidate")({
  head: () => ({ meta: [{ title: "Candidate Dashboard — TalentGrid" }] }),
  component: CandidateDashboard,
});

function CandidateDashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setProfile(null);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("candidates")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (!error) {
        setProfile(data);
      } else {
        console.error("Candidate profile fetch error:", error.message);
        setProfile(null);
      }

      setLoading(false);
    };

    loadProfile();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground font-bold text-sm">T</div>
            <span className="font-semibold">TalentGrid</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link to="/candidate" className="text-muted-foreground hover:text-foreground">Dashboard</Link>
            <Link to="/candidate/profile" className="font-semibold">Profile</Link>
            <Link to="/jobs" className="text-muted-foreground hover:text-foreground">Jobs</Link>
            <Link to="/candidate" className="text-muted-foreground hover:text-foreground">Applications</Link>
            <div className="size-8 rounded-full bg-secondary grid place-items-center text-xs font-semibold">
              {profile?.full_name?.charAt(0)?.toUpperCase() ?? "U"}
            </div>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12">
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading profile from database...</p>
        ) : !profile ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-8 text-sm text-muted-foreground">
            No candidate profile record exists in the database for this account yet.
          </div>
        ) : (
          <>
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-3">
              Welcome back, {profile.full_name || "Candidate"}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight">Candidate Dashboard</h1>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <StatCard label="Profile Status" value={profile.full_name ? "Complete" : "Needs update"} tone="primary" />
              <StatCard label="Applications" value="0" tone="muted" />
              <StatCard label="Resume" value={profile.resume_url ? "Uploaded" : "Missing"} tone="success" />
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="bg-card ring-1 ring-border rounded-xl p-6">
                <h3 className="font-semibold">Profile Details</h3>
                <p className="mt-2 text-sm text-muted-foreground">Name: {profile.full_name || "Not set"}</p>
                <p className="mt-1 text-sm text-muted-foreground">Email: {profile.email || "Not set"}</p>
                <p className="mt-1 text-sm text-muted-foreground">City: {profile.city || "Not set"}</p>
                <p className="mt-1 text-sm text-muted-foreground">Skills: {Array.isArray(profile.skills) ? profile.skills.join(", ") : profile.skills || "Not set"}</p>
                <div className="mt-4 flex gap-2">
                  <Link to="/candidate/profile" className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-semibold">Update Profile</Link>
                  <Link to="/candidate/profile" className="px-4 py-2 ring-1 ring-border rounded-md text-sm">Upload Resume</Link>
                </div>
              </div>

              <div className="bg-card ring-1 ring-border rounded-xl p-6">
                <h3 className="font-semibold">Job Activity</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {profile.resume_url ? "Your resume is live for recruiters and employers." : "Add your resume so employers can discover you."}
                </p>
                <div className="mt-4 space-y-2 text-sm">
                  <Link to="/jobs" className="block rounded-md border border-border px-3 py-2 text-foreground hover:bg-secondary">Browse open jobs</Link>
                  <button className="w-full rounded-md border border-border px-3 py-2 text-left text-foreground hover:bg-secondary">Saved jobs</button>
                  <button className="w-full rounded-md border border-border px-3 py-2 text-left text-foreground hover:bg-secondary">Application status</button>
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function StatCard({ label, value, tone }: { label: string; value: string; tone: "primary" | "muted" | "success" }) {
  const toneClass =
    tone === "primary"
      ? "text-primary"
      : tone === "success"
        ? "text-emerald-500"
        : "text-muted-foreground";

  return (
    <div className="bg-card ring-1 ring-border rounded-xl p-6">
      <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className={`mt-2 text-2xl font-semibold tracking-tight ${toneClass}`}>{value}</p>
    </div>
  );
}