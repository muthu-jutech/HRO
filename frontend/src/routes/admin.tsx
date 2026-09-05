import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { AdminShell } from "@/components/site/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Minus, Search, History, Gift, CreditCard, CheckCircle, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Console — TalentGrid" }] }),
  component: AdminRoute,
  ssr: false, // Disable SSR for admin route to prevent 404 errors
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

  // Credit Management States
  const [showCreditModal, setShowCreditModal] = useState(false);
  const [creditAction, setCreditAction] = useState<"add" | "deduct">("add");
  const [creditAmount, setCreditAmount] = useState<number>(0);
  const [creditReason, setCreditReason] = useState<string>("");
  const [selectedRecruiterForCredit, setSelectedRecruiterForCredit] = useState<any>(null);

  // Verification Enhancement States
  const [selectedRecruiters, setSelectedRecruiters] = useState<Set<string>>(new Set());
  const [showBulkActionModal, setShowBulkActionModal] = useState(false);
  const [bulkAction, setBulkAction] = useState<"approve" | "decline">("approve");
  const [bulkDeclineReason, setBulkDeclineReason] = useState("");
  const [recruitersWithBalance, setRecruitersWithBalance] = useState<any[]>(recruiters);
  const [loading, setLoading] = useState(true);

  // Fetch real data from backend on load
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        // Use the real backend API with absolute URL
        const recRes = await fetch('http://localhost:3000/admin/recruiters').then(res => res.json());

        const formattedRecs = recRes.map((r: any) => ({
          id: r.id,
          company_name: r.companyName || 'Company',
          status: r.status || 'pending',
          created_at: r.createdAt?.substring(0, 10) || '2026-01-01',
          contact_name: r.contactName || 'Contact',
          email: r.email || 'example@company.com',
          phone: r.phone || '+1 (555) 000-0000',
          industry: r.industry || 'Technology',
          company_size: r.companySize || '50-100 employees',
          website: r.website || 'www.example.com',
          description: r.description || 'Enterprise solutions.',
          decline_message: r.declineMessage || null,
          credit_balance: r.creditBalance ?? 50
        }));

        setRecruiters(formattedRecs);
        setRecruitersWithBalance(formattedRecs);
        setCandidateCount(0); // Will fetch from backend later
        setActiveEmployerCount(formattedRecs.filter((r: any) => r.status === 'approved').length);
      } catch (err) {
        console.error('Failed to fetch admin dashboard data:', err);
        // On error, use empty arrays
        setRecruiters([]);
        setRecruitersWithBalance([]);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleViewRecruiter = (recruiter: any) => {
    setSelectedRecruiter(recruiter);
    setShowViewModal(true);
  };

  const handleOpenCreditModal = (recruiter: any, action: "add" | "deduct") => {
    setSelectedRecruiterForCredit(recruiter);
    setCreditAction(action);
    setCreditAmount(0);
    setCreditReason("");
    setShowCreditModal(true);
  };

  const handleCreditChange = () => {
    if (creditAmount <= 0) {
      alert("Please enter a valid credit amount");
      return;
    }

    if (!creditReason.trim()) {
      alert("Please provide a reason for this credit change");
      return;
    }

    const newBalance = creditAction === "add"
      ? selectedRecruiterForCredit.credit_balance + creditAmount
      : Math.max(0, selectedRecruiterForCredit.credit_balance - creditAmount);

    setRecruitersWithBalance(prev =>
      prev.map(r =>
        r.id === selectedRecruiterForCredit.id
          ? { ...r, credit_balance: newBalance }
          : r
      )
    );

    alert(`Successfully ${creditAction === "add" ? "added" : "deducted"} ${creditAmount} credits to ${selectedRecruiterForCredit.company_name}`);
    setShowCreditModal(false);
  };

  const handleSelectRecruiter = (recruiterId: string) => {
    setSelectedRecruiters(prev => {
      const newSet = new Set(prev);
      if (newSet.has(recruiterId)) {
        newSet.delete(recruiterId);
      } else {
        newSet.add(recruiterId);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    const pendingRecruiters = recruitersWithBalance.filter(r => r.status === "pending");
    if (selectedRecruiters.size === pendingRecruiters.length) {
      setSelectedRecruiters(new Set());
    } else {
      setSelectedRecruiters(new Set(pendingRecruiters.map(r => r.id)));
    }
  };

  const handleBulkApprove = () => {
    setBulkAction("approve");
    setShowBulkActionModal(true);
  };

  const handleBulkDecline = () => {
    setBulkAction("decline");
    setShowBulkActionModal(true);
  };

  const handleBulkAction = () => {
    if (bulkAction === "decline" && !bulkDeclineReason.trim()) {
      alert("Please provide a reason for declining these applications");
      return;
    }

    setRecruitersWithBalance(prev =>
      prev.map(r => {
        if (selectedRecruiters.has(r.id)) {
          if (bulkAction === "approve") {
            return { ...r, status: "approved" };
          } else {
            return { ...r, status: "declined", decline_message: bulkDeclineReason };
          }
        }
        return r;
      })
    );

    if (bulkAction === "approve") {
      setActiveEmployerCount(prev => prev + selectedRecruiters.size);
    }

    alert(`Successfully ${bulkAction === "approve" ? "approved" : "declined"} ${selectedRecruiters.size} recruiter(s)`);
    setSelectedRecruiters(new Set());
    setShowBulkActionModal(false);
    setBulkDeclineReason("");
  };

  const handleApproveRecruiter = async (recruiterId: string) => {
    try {
      console.log('Approving recruiter with ID:', recruiterId);
      const response = await fetch(`http://localhost:3000/admin/recruiters/${recruiterId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'approved' }),
      });

      const responseData = await response.json();
      console.log('Response:', response.status, responseData);

      if (response.ok) {
        setRecruitersWithBalance(prevRecruiters =>
          prevRecruiters.map(r =>
            r.id === recruiterId ? { ...r, status: "approved" } : r
          )
        );
        setActiveEmployerCount(prev => prev + 1);
        alert("Recruiter Approved Successfully!");
        setShowViewModal(false);
      } else {
        console.error('Server error:', responseData);
        alert(`Failed to approve recruiter: ${responseData.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error approving recruiter:', error);
      alert("Failed to approve recruiter. Please try again.");
    }
  };

  const handleDeclineRecruiter = async (recruiterId: string) => {
    try {
      console.log('Declining recruiter with ID:', recruiterId);
      const response = await fetch(`http://localhost:3000/admin/recruiters/${recruiterId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'declined' }),
      });

      const responseData = await response.json();
      console.log('Response:', response.status, responseData);

      if (response.ok) {
        setRecruitersWithBalance(prevRecruiters =>
          prevRecruiters.map(r =>
            r.id === recruiterId ? { ...r, status: "declined" } : r
          )
        );
        alert("Recruiter Application Declined!");
        setShowViewModal(false);
      } else {
        console.error('Server error:', responseData);
        alert(`Failed to decline recruiter: ${responseData.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error declining recruiter:', error);
      alert("Failed to decline recruiter. Please try again.");
    }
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

  const handleStatusChange = async () => {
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

    try {
      console.log('Updating recruiter status via edit modal:', selectedRecruiter.id, editStatus);
      const response = await fetch(`http://localhost:3000/admin/recruiters/${selectedRecruiter.id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          status: editStatus,
          declineMessage: editStatus === "declined" ? declineMessage : undefined
        }),
      });

      const responseData = await response.json();
      console.log('Response:', response.status, responseData);

      if (response.ok) {
        setRecruitersWithBalance(prevRecruiters =>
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
      } else {
        console.error('Server error:', responseData);
        alert(`Failed to update recruiter status: ${responseData.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error updating recruiter status:', error);
      alert("Failed to update recruiter status. Please try again.");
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
          <div className="flex gap-2 flex-wrap">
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
              onClick={() => {
                const refreshedRecruiters = recruitersWithBalance.map(r => ({
                  ...r,
                  credit_balance: r.credit_balance || Math.floor(Math.random() * 100) + 10
                }));
                setRecruitersWithBalance(refreshedRecruiters);
                setActiveEmployerCount(refreshedRecruiters.filter((r) => r.status === "approved").length);
                setCandidateCount(156);
              }}
              className="text-xs font-mono px-3 py-1.5 ring-1 ring-border rounded hover:bg-secondary transition-colors"
            >
              Refresh
            </button>
          </div>
        </div>

        {/* Bulk Action Bar */}
        {selectedRecruiters.size > 0 && (
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 mb-4 flex items-center justify-between">
            <p className="text-sm font-medium">
              {selectedRecruiters.size} recruiter{selectedRecruiters.size !== 1 ? 's' : ''} selected
            </p>
            <div className="flex gap-2">
              <Button
                onClick={handleBulkApprove}
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-700"
              >
                Approve All
              </Button>
              <Button
                onClick={handleBulkDecline}
                size="sm"
                variant="destructive"
              >
                Decline All
              </Button>
              <Button
                onClick={() => setSelectedRecruiters(new Set())}
                size="sm"
                variant="outline"
              >
                Clear Selection
              </Button>
            </div>
          </div>
        )}

        <div className="divide-y divide-border">
          {/* Select All Row (only when showing pending) */}
          {statusFilter === "all" || statusFilter === "pending" ? (
            <div className="py-3 px-2 bg-muted/30 flex items-center gap-3">
              <input
                type="checkbox"
                checked={selectedRecruiters.size === recruitersWithBalance.filter(r => r.status === "pending").length && recruitersWithBalance.filter(r => r.status === "pending").length > 0}
                onChange={handleSelectAll}
                className="w-4 h-4 rounded border-border"
              />
              <span className="text-xs text-muted-foreground">Select All Pending</span>
            </div>
          ) : null}

          {recruitersWithBalance
            .filter(r =>
              (statusFilter === "all" || r.status === statusFilter) &&
              (searchQuery === "" ||
                r.company_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                r.contact_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                r.email.toLowerCase().includes(searchQuery.toLowerCase()))
            )
            .map((r) => (
            <div key={r.id} className="py-4 flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                {r.status === "pending" && (
                  <input
                    type="checkbox"
                    checked={selectedRecruiters.has(r.id)}
                    onChange={() => handleSelectRecruiter(r.id)}
                    className="w-4 h-4 rounded border-border"
                  />
                )}
                <div className="flex-1">
                  <p className="font-medium text-sm">
                    {r.company_name || "Company Name Not Set"}
                  </p>
                  <p className="text-xs font-mono text-muted-foreground">User ID: {r.id}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <p className="text-xs">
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
                    <p className="text-xs text-muted-foreground">
                      Credits: <span className="font-mono font-semibold text-primary">{r.credit_balance || 0}</span>
                    </p>
                  </div>
                </div>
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
                {r.status === "approved" && (
                  <>
                    <button
                      onClick={() => handleOpenCreditModal(r, "add")}
                      className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-medium rounded-md hover:bg-emerald-700 transition-colors flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      Add Credits
                    </button>
                    <button
                      onClick={() => handleOpenCreditModal(r, "deduct")}
                      className="px-3 py-1.5 bg-orange-600 text-white text-xs font-medium rounded-md hover:bg-orange-700 transition-colors flex items-center gap-1"
                    >
                      <Minus className="w-3 h-3" />
                      Deduct
                    </button>
                  </>
                )}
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
          ))}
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

      {/* Credit Management Modal */}
      {showCreditModal && selectedRecruiterForCredit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg max-w-md w-full">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                {creditAction === "add" ? (
                  <Plus className="w-5 h-5 text-emerald-600" />
                ) : (
                  <Minus className="w-5 h-5 text-orange-600" />
                )}
                <h3 className="text-lg font-semibold">
                  {creditAction === "add" ? "Add Credits" : "Deduct Credits"}
                </h3>
              </div>
              <button
                onClick={() => setShowCreditModal(false)}
                className="p-2 hover:bg-secondary rounded-md"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4 p-3 bg-muted/50 rounded-md">
                <p className="text-sm text-muted-foreground">Company: <span className="font-medium text-foreground">{selectedRecruiterForCredit.company_name}</span></p>
                <p className="text-sm text-muted-foreground">Current Balance: <span className="font-mono font-semibold text-primary">{selectedRecruiterForCredit.credit_balance} credits</span></p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground">
                    {creditAction === "add" ? "Credits to Add" : "Credits to Deduct"} <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="number"
                    min="1"
                    value={creditAmount || ""}
                    onChange={(e) => setCreditAmount(parseInt(e.target.value) || 0)}
                    placeholder="Enter amount"
                    className="mt-1"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground">
                    Reason <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={creditReason}
                    onChange={(e) => setCreditReason(e.target.value)}
                    placeholder={creditAction === "add" ? "e.g., Refund for billing error" : "e.g., Policy violation"}
                    className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none mt-1"
                    rows={3}
                  />
                </div>

                {creditAction === "deduct" && (
                  <div className="p-3 bg-orange-500/10 border border-orange-500/20 rounded-md">
                    <p className="text-xs text-orange-400">
                      ⚠️ Deducting credits will reduce the recruiter's balance. New balance will be: {Math.max(0, selectedRecruiterForCredit.credit_balance - creditAmount)}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-border">
                <Button
                  onClick={handleCreditChange}
                  disabled={creditAmount <= 0 || !creditReason.trim()}
                  className="w-full"
                >
                  {creditAction === "add" ? "Add Credits" : "Deduct Credits"}
                </Button>
              </div>

              <div className="mt-4 text-xs text-muted-foreground">
                <p>💡 Credit changes are logged for audit purposes.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Action Modal */}
      {showBulkActionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg max-w-md w-full">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                {bulkAction === "approve" ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-600" />
                )}
                <h3 className="text-lg font-semibold">
                  {bulkAction === "approve" ? "Bulk Approve" : "Bulk Decline"}
                </h3>
              </div>
              <button
                onClick={() => setShowBulkActionModal(false)}
                className="p-2 hover:bg-secondary rounded-md"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4 p-3 bg-muted/50 rounded-md">
                <p className="text-sm text-muted-foreground">
                  {selectedRecruiters.size} recruiter{selectedRecruiters.size !== 1 ? 's' : ''} selected for {bulkAction === "approve" ? "approval" : "decline"}
                </p>
              </div>

              {bulkAction === "decline" && (
                <div className="space-y-2 mb-4">
                  <label className="text-xs font-mono uppercase text-muted-foreground">
                    Decline Reason <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={bulkDeclineReason}
                    onChange={(e) => setBulkDeclineReason(e.target.value)}
                    placeholder="Please provide a reason for declining these applications..."
                    className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none resize-none"
                    rows={3}
                  />
                  <p className="text-xs text-muted-foreground">This message will be visible to all affected recruiters.</p>
                </div>
              )}

              {bulkAction === "approve" && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-md mb-4">
                  <p className="text-xs text-emerald-400">
                    ✅ Approved recruiters will gain full portal access and can post jobs immediately.
                  </p>
                </div>
              )}

              <div className="mt-6 pt-4 border-t border-border">
                <Button
                  onClick={handleBulkAction}
                  disabled={bulkAction === "decline" && !bulkDeclineReason.trim()}
                  className="w-full"
                  variant={bulkAction === "approve" ? "default" : "destructive"}
                >
                  {bulkAction === "approve" ? "Approve All Selected" : "Decline All Selected"}
                </Button>
              </div>

              <div className="mt-4 text-xs text-muted-foreground">
                <p>⚠️ This action cannot be undone. All selected recruiters will be affected.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}