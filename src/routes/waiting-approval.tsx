import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/waiting-approval")({
  component: WaitingApproval,
});

function WaitingApproval() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    // TODO: Replace with local database logout
    // await supabase.auth.signOut();
    navigate({ to: "/login" });
  };

  return (
    <div className="min-h-screen grid place-items-center bg-background px-6">
      <div className="max-w-md text-center bg-card p-8 rounded-2xl ring-1 ring-border shadow-md space-y-4">
        <div className="text-4xl">⏳</div>
        <h1 className="text-2xl font-bold tracking-tight">Approval Pending</h1>
        <p className="text-sm text-muted-foreground">
          Your recruiter account has been registered. Our Super Admin is currently reviewing your profile.
        </p>
        <p className="text-xs bg-secondary p-3 rounded-md font-mono text-muted-foreground">
          Status: <span className="text-amber-500 font-semibold">PENDING_APPROVAL</span>
        </p>
        <button
          onClick={handleLogout}
          className="w-full py-2 bg-primary text-primary-foreground rounded-md text-sm font-semibold"
        >
          Back to Sign In
        </button>
      </div>
    </div>
  );
}