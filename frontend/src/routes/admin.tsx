import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { AdminShell } from "@/components/site/AdminLayout";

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
  const [selectedRecruiter, setSelectedRecruiter] = useState<any>(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editStatus, setEditStatus] = useState<string>("");
  const [declineMessage, setDeclineMessage] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchRecruiters();
    fetchStats();
  }, []);

  const fetchRecruiters = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/users');
      const data = await response.json();
      setRecruiters(data);
      setActiveEmployerCount(data.filter((r: any) => r.status === "approved").length);
    } catch (error) {
      console.error('Error fetching recruiters:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/stats');
      const data = await response.json();
      setCandidateCount(data.users || 0);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleViewRecruiter = (recruiter: any) => {
    setSelectedRecruiter(recruiter);
    setShowViewModal(true);
  };

  const handleApproveRecruiter = (recruiterId: string) => {
    setRecruiters(prevRecruiters =>
      prevRecruiters.map(r =>
        r.id === recruiterId ? { ...r, status: "approved" } : r
      )
    );
    setActiveEmployerCount(prev => prev + 1);
    alert("Recruiter Approved Successfully!");
    setShowViewModal(false);
  };

  const handleDeclineRecruiter = (recruiterId: string) => {
    setRecruiters(prevRecruiters =>
      prevRecruiters.map(r =>
        r.id === recruiterId ? { ...r, status: "declined" } : r
      )
    );
    alert("Recruiter Application Declined!");
    setShowViewModal(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-emerald-500/10 text-emerald-500";
      case "declined":
        return "bg-red-500/10 text-red-500";
      default:
        return "bg-amber-500/10 text-amber-500";
    }
  };

  const handleEditRecruiter = (recruiter: any) => {
    setSelectedRecruiter(recruiter);
    setEditStatus(recruiter.status);
    setDeclineMessage(recruiter.decline_message || "");
    setShowEditModal(true);
  };

  const handleStatusSelect = (status: string) => {
    setEditStatus(status);
  };

  const handleStatusChange = () => {
    // Check if anything has changed
    const statusChanged = editStatus !== selectedRecruiter.status;
    const messageChanged = declineMessage !== (selectedRecruiter.decline_message || "");
    
    if (!statusChanged && !messageChanged) {
      alert("Please make a change to the status or decline message.");
      return;
    }

    // Validate decline message if declining or if updating decline message
    if ((editStatus === "declined" || (selectedRecruiter.status === "declined" && messageChanged)) && !declineMessage.trim()) {
      alert("Please provide a reason for declining this application.");
      return;
    }

    setRecruiters(prevRecruiters =>
      prevRecruiters.map(r =>
        r.id === selectedRecruiter.id ? { 
          ...r, 
          status: editStatus,
          decline_message: editStatus === "declined" ? declineMessage : (editStatus !== "declined" ? null : declineMessage)
        } : r
      )
    );
    
    // Update active employer count based on status change
    if (editStatus === "approved" && selectedRecruiter.status !== "approved") {
      setActiveEmployerCount(prev => prev + 1);
    } else if (editStatus !== "approved" && selectedRecruiter.status === "approved") {
      setActiveEmployerCount(prev => prev - 1);
    }
    
    if (statusChanged) {
      alert(`Recruiter status changed to ${editStatus}!`);
    } else {
      alert("Decline message updated successfully!");
    }
    setShowEditModal(false);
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
            Total Users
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
            Declined Applications
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">{recruiters.filter((r) => r.status === "declined").length}</p>
          <p className="mt-2 text-[11px] font-mono text-red-500">Rejected</p>
        </div>
      </div>

      {/* Real Recruiter Approvals Section */}
      <div className="bg-card ring-1 ring-border rounded-xl p-6 mt-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="font-semibold text-lg">Recruiter Verification Approvals</h3>
            <p className="text-xs text-muted-foreground">
              Approve pending recruiter applications to grant full portal access.
            </p>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search recruiters..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-xs px-3 py-1.5 ring-1 ring-border rounded bg-background hover:bg-secondary transition-colors"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs px-3 py-1.5 ring-1 ring-border rounded bg-background hover:bg-secondary transition-colors"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="declined">Declined</option>
            </select>
            <button
              onClick={fetchRecruiters}
              className="text-xs font-mono px-3 py-1.5 ring-1 ring-border rounded hover:bg-secondary transition-colors"
            >
              Refresh
            </button>
          </div>
        </div>

        <div className="divide-y divide-border">
          {loading ? (
            <div className="py-8 text-center text-muted-foreground text-sm">
              Loading recruiters...
            </div>
          ) : recruiters.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground text-sm">
              No recruiters found
            </div>
          ) : (
            recruiters
              .filter(r => 
                (statusFilter === "all" || r.status === statusFilter) &&
                (searchQuery === "" || 
                  r.company_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  r.contact_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  r.email?.toLowerCase().includes(searchQuery.toLowerCase()))
              )
              .map((r) => (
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
                        getStatusColor(r.status)
                      }
                    >
                      {r.status || "pending"}
                    </span>
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleViewRecruiter(r)}
                    className="px-3 py-1.5 border border-border rounded-md text-xs font-medium hover:bg-secondary transition-colors"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleEditRecruiter(r)}
                    className="px-3 py-1.5 border border-border rounded-md text-xs font-medium hover:bg-secondary transition-colors"
                  >
                    Edit
                  </button>
                  {r.status === "pending" && (
                    <>
                      <button
                        onClick={() => handleApproveRecruiter(r.id)}
                        className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-medium rounded-md hover:bg-emerald-700 transition-colors"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleDeclineRecruiter(r.id)}
                        className="px-3 py-1.5 bg-red-600 text-white text-xs font-medium rounded-md hover:bg-red-700 transition-colors"
                      >
                        Decline
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Recruiter View Modal */}
      {showViewModal && selectedRecruiter && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="text-lg font-semibold">Recruiter Details</h3>
              <button
                onClick={() => setShowViewModal(false)}
                className="p-2 hover:bg-secondary rounded-md"
              >
                ✕
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground">Company Name</label>
                  <p className="font-medium mt-1">{selectedRecruiter.company_name}</p>
                </div>
                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground">Contact Name</label>
                  <p className="font-medium mt-1">{selectedRecruiter.contact_name}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono uppercase text-muted-foreground">Email</label>
                    <p className="font-medium mt-1">{selectedRecruiter.email}</p>
                  </div>
                  <div>
                    <label className="text-xs font-mono uppercase text-muted-foreground">Phone</label>
                    <p className="font-medium mt-1">{selectedRecruiter.phone}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono uppercase text-muted-foreground">Industry</label>
                    <p className="font-medium mt-1">{selectedRecruiter.industry}</p>
                  </div>
                  <div>
                    <label className="text-xs font-mono uppercase text-muted-foreground">Company Size</label>
                    <p className="font-medium mt-1">{selectedRecruiter.company_size}</p>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground">Website</label>
                  <p className="font-medium mt-1">{selectedRecruiter.website}</p>
                </div>
                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground">Description</label>
                  <p className="font-medium mt-1">{selectedRecruiter.description}</p>
                </div>
                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground">Application Date</label>
                  <p className="font-medium mt-1">{selectedRecruiter.created_at}</p>
                </div>
                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground">Current Status</label>
                  <p className="mt-1">
                    <span
                      className={
                        "font-mono font-semibold uppercase text-[10px] px-2 py-0.5 rounded " +
                        getStatusColor(selectedRecruiter.status)
                      }
                    >
                      {selectedRecruiter.status || "pending"}
                    </span>
                  </p>
                </div>

                {selectedRecruiter.status === "declined" && selectedRecruiter.decline_message && (
                  <div>
                    <label className="text-xs font-mono uppercase text-muted-foreground">Decline Reason</label>
                    <div className="mt-1 p-3 bg-red-500/10 border border-red-500/20 rounded-md">
                      <p className="text-sm text-red-400">{selectedRecruiter.decline_message}</p>
                    </div>
                  </div>
                )}
              </div>

              {selectedRecruiter.status === "pending" && (
                <div className="flex gap-3 mt-6 pt-4 border-t border-border">
                  <button
                    onClick={() => handleApproveRecruiter(selectedRecruiter.id)}
                    className="flex-1 px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-md hover:bg-emerald-700 transition-colors"
                  >
                    Approve Application
                  </button>
                  <button
                    onClick={() => handleDeclineRecruiter(selectedRecruiter.id)}
                    className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 transition-colors"
                  >
                    Decline Application
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Status Modal */}
      {showEditModal && selectedRecruiter && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg max-w-md w-full">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="text-lg font-semibold">Edit Recruiter Status</h3>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-2 hover:bg-secondary rounded-md"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-2">Company: <span className="font-medium text-foreground">{selectedRecruiter.company_name}</span></p>
                <p className="text-sm text-muted-foreground">Current Status: 
                  <span className="ml-2 font-mono font-semibold uppercase text-[10px] px-2 py-0.5 rounded">
                    {selectedRecruiter.status}
                  </span>
                </p>
              </div>
              
              <div className="space-y-3">
                <label className="text-xs font-mono uppercase text-muted-foreground">Select New Status:</label>
                <div className="space-y-2">
                  <button
                    onClick={() => handleStatusSelect("pending")}
                    className={`w-full px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                      editStatus === "pending" 
                        ? "bg-amber-500/20 text-amber-500 border-2 border-amber-500" 
                        : "bg-secondary hover:bg-amber-500/10 border-2 border-transparent"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>Pending</span>
                      {editStatus === "pending" && <span className="text-amber-500">●</span>}
                    </div>
                  </button>
                  <button
                    onClick={() => handleStatusSelect("approved")}
                    className={`w-full px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                      editStatus === "approved" 
                        ? "bg-emerald-500/20 text-emerald-500 border-2 border-emerald-500" 
                        : "bg-secondary hover:bg-emerald-500/10 border-2 border-transparent"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>Approved</span>
                      {editStatus === "approved" && <span className="text-emerald-500">●</span>}
                    </div>
                  </button>
                  <button
                    onClick={() => handleStatusSelect("declined")}
                    className={`w-full px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                      editStatus === "declined" 
                        ? "bg-red-500/20 text-red-500 border-2 border-red-500" 
                        : "bg-secondary hover:bg-red-500/10 border-2 border-transparent"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>Declined</span>
                      {editStatus === "declined" && <span className="text-red-500">●</span>}
                    </div>
                  </button>
                </div>
              </div>

              {editStatus === "declined" && (
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-muted-foreground">
                    Decline Reason <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={declineMessage}
                    onChange={(e) => setDeclineMessage(e.target.value)}
                    placeholder="Please provide a reason for declining this application..."
                    className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none resize-none"
                    rows={3}
                  />
                  <p className="text-xs text-muted-foreground">This message will be visible to the recruiter.</p>
                </div>
              )}

              <div className="mt-6 pt-4 border-t border-border">
                <button
                  onClick={handleStatusChange}
                  disabled={editStatus === selectedRecruiter.status && declineMessage === (selectedRecruiter.decline_message || "")}
                  className="w-full px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {editStatus === selectedRecruiter.status ? "Save Changes" : "Confirm Status Change"}
                </button>
              </div>

              <div className="mt-4 text-xs text-muted-foreground">
                <p>⚠️ Changing status will update the recruiter's access permissions and affect platform statistics.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}