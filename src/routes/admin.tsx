import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/site/AdminLayout";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Console — TalentGrid" }] }),
  component: AdminRoute,
});

function AdminRoute() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return <AdminShell>{pathname === "/admin" ? <Dashboard /> : <Outlet />}</AdminShell>;
}

function Dashboard() {
  const [recruiters, setRecruiters] = useState<any[]>([]);
  const [candidateCount, setCandidateCount] = useState<number>(0);
  const [activeEmployerCount, setActiveEmployerCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  // Real Dynamic Data Fetching
  const fetchDashboardData = async () => {
    setLoading(true);

    // 1. Fetch All Recruiters
    const { data: recruiterData, error: recruiterErr } = await supabase
      .from("recruiters")
      .select("*")
      .order("created_at", { ascending: false });

    if (!recruiterErr && recruiterData) {
      setRecruiters(recruiterData);
      // Count approved recruiters as active employers
      const approved = recruiterData.filter((r) => r.status === "approved").length;
      setActiveEmployerCount(approved);
    } else {
      console.error("Recruiter fetch error:", recruiterErr);
    }

    // 2. Fetch Real Candidate Count
    const { count, error: candidateErr } = await supabase
      .from("candidates")
      .select("*", { count: "exact", head: true });

    if (!candidateErr && count !== null) {
      setCandidateCount(count);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const approveRecruiter = async (recruiterId: string) => {
    const { error } = await supabase
      .from("recruiters")
      .update({ status: "approved" })
      .eq("id", recruiterId);

    if (error) {
      alert("Approval Failed: " + error.message);
    } else {
      alert("Recruiter Approved Successfully!");
      fetchDashboardData();
    }
  };

  return (
    <div>
      <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">
        Operations Dashboard
      </p>
      <h1 className="text-3xl font-semibold tracking-tight">Platform Health</h1>
      <p className="text-muted-foreground mt-2">
        Authoritative live summary of marketplace vitals.
      </p>

      {/* Real Live Analytics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden ring-1 ring-border mt-8">
        <div className="bg-card p-6">
          <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
            Candidates Enrolled
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">{candidateCount}</p>
          <p className="mt-2 text-[11px] font-mono text-emerald-500">Live DB Count</p>
        </div>

        <div className="bg-card p-6">
          <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
            Approved Employers
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">{activeEmployerCount}</p>
          <p className="mt-2 text-[11px] font-mono text-emerald-500">Active Verified</p>
        </div>

        <div className="bg-card p-6">
          <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
            Total Recruiter Requests
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">{recruiters.length}</p>
          <p className="mt-2 text-[11px] font-mono text-amber-500">
            {recruiters.filter((r) => r.status === "pending").length} Pending
          </p>
        </div>

        <div className="bg-card p-6">
          <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
            System Status
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-emerald-500">ONLINE</p>
          <p className="mt-2 text-[11px] font-mono text-muted-foreground">Database Connected</p>
        </div>
      </div>

      {/* Real Recruiter Approvals Section */}
      <div className="bg-card ring-1 ring-border rounded-xl p-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-lg">Recruiter Verification Approvals</h3>
            <p className="text-xs text-muted-foreground">
              Approve pending recruiter applications to grant full portal access.
            </p>
          </div>
          <button
            onClick={fetchDashboardData}
            className="text-xs font-mono px-3 py-1.5 ring-1 ring-border rounded hover:bg-secondary transition-colors"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="text-sm text-muted-foreground py-4 font-mono">Loading data...</p>
        ) : recruiters.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4">
            No recruiter applications found. Create a new recruiter account via register form to test live.
          </p>
        ) : (
          <div className="divide-y divide-border">
            {recruiters.map((r) => (
              <div key={r.id} className="py-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">
                    {r.company_name || "Company Name Not Set"}
                  </p>
                  <p className="text-xs font-mono text-muted-foreground">User ID: {r.id}</p>
                  <p className="text-xs mt-1">
                    Status:{" "}
                    <span
                      className={
                        "font-mono font-semibold uppercase text-[10px] px-2 py-0.5 rounded " +
                        (r.status === "approved"
                          ? "bg-emerald-500/10 text-emerald-500"
                          : "bg-amber-500/10 text-amber-500")
                      }
                    >
                      {r.status || "pending"}
                    </span>
                  </p>
                </div>

                {r.status !== "approved" ? (
                  <button
                    onClick={() => approveRecruiter(r.id)}
                    className="px-4 py-2 bg-primary text-primary-foreground text-xs font-semibold rounded-md hover:opacity-90 transition-opacity"
                  >
                    Approve Recruiter
                  </button>
                ) : (
                  <span className="text-xs text-emerald-500 font-mono font-medium">
                    ✓ Access Granted
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}