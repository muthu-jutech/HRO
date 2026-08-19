import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PublicHeader } from "@/components/site/PublicHeader";
import { loginUser } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign In — TalentGrid" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [role, setRole] = useState<"candidate" | "recruiter" | "admin">("candidate");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
      setLoading(false);
      alert('Supabase is not configured. Check your .env.local file.');
      return;
    }

    const { data, error } = await loginUser(email, password);

    if (error) {
      setLoading(false);
      alert('Login Failed: ' + error.message);
      return;
    }

    const user = data.user;
    const userId = user?.id;
    const metadataRole = user?.user_metadata?.user_role;
    const selectedRole = role;
    const userRole = metadataRole || selectedRole;

    if (!userId) {
      setLoading(false);
      alert('Login succeeded but no user was returned. Please try again.');
      return;
    }

    if (userRole === 'recruiter') {
      const { data: recruiter, error: dbError } = await supabase
        .from('recruiters')
        .select('status')
        .eq('id', userId)
        .maybeSingle();

      setLoading(false);

      if (dbError) {
        console.error('Recruiter status fetch error:', dbError);
        navigate({ to: '/waiting-approval' });
        return;
      }

      if (!recruiter || recruiter.status === 'pending' || recruiter.status === undefined) {
        navigate({ to: '/waiting-approval' });
        return;
      }

      if (recruiter.status === 'approved') {
        navigate({ to: '/recruiter' });
        return;
      }

      if (recruiter.status === 'rejected') {
        alert('Your recruiter account request has been rejected by Super Admin.');
        return;
      }

      navigate({ to: '/waiting-approval' });
      return;
    }

    setLoading(false);

    if (userRole === 'admin') {
      navigate({ to: '/admin' });
      return;
    }

    navigate({ to: '/candidate' });
  }

  return (
    <div className="theme-magenta min-h-screen bg-background text-foreground flex flex-col">
      <PublicHeader />
      <div className="flex-1 grid place-items-center px-6 py-16">
        <div className="w-full max-w-md bg-card ring-1 ring-border rounded-2xl p-8 shadow-sm">
          <h1 className="text-2xl font-semibold tracking-tight">Sign In</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Welcome back. Access your account.
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary"
              />
            </div>

            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
                Password
              </label>
              <div className="relative mt-1">
                <input
                  type={show ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 pr-14 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  className="absolute inset-y-0 right-3 text-xs text-muted-foreground hover:text-foreground"
                >
                  {show ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
                Continue as
              </label>
              <div className="mt-1 grid grid-cols-3 gap-1 p-1 bg-secondary rounded-md">
                {(["candidate", "recruiter", "admin"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={
                      "text-xs py-1.5 rounded font-medium capitalize " +
                      (role === r
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground")
                    }
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground">
                <input type="checkbox" className="rounded" /> Remember me
              </label>
              <a href="#" className="text-primary hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-primary text-primary-foreground rounded-md font-semibold text-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {loading ? "Authenticating..." : "Sign In"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link
              to="/register/candidate"
              className="text-primary font-semibold hover:underline"
            >
              Register Here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}