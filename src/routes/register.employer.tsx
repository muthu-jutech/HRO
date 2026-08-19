import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PublicHeader } from "@/components/site/PublicHeader";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/register/employer")({
  head: () => ({ meta: [{ title: "Join as Employer / Freelancer — TalentGrid" }] }),
  component: EmployerRegister,
});

function EmployerRegister() {
  const navigate = useNavigate();

  // Controlled Form States
  const [companyName, setCompanyName] = useState("");
  const [yourName, setYourName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState("Corporate Employer");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // 1. Supabase Auth Sign Up
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          user_role: "recruiter",
          company_name: companyName,
          full_name: yourName,
          account_type: accountType,
        },
      },
    });

    if (authError) {
      alert("Registration Error: " + authError.message);
      setLoading(false);
      return;
    }

    if (authData.user) {
      // 2. Insert Recruiter Details into DB with 'pending' status
      const { error: dbError } = await supabase.from("recruiters").insert([
        {
          id: authData.user.id, // Primary Key Foreign Link to auth.users
          company_name: companyName,
          status: "pending", // Waiting for Super Admin approval
          verification_status: "pending",
          // Initialize with empty arrays for the new fields
          industries: [],
          hiring_locations: [],
          hiring_preferences: {},
          professional_links: {},
          profile_completion: 25, // Basic info gives 25% completion
        },
      ]);

      setLoading(false);

      if (dbError) {
        console.error("DB Insert Error:", dbError);
        alert("Account created, but DB sync failed: " + dbError.message);
      } else {
        alert("Registration Submitted! Account is pending Super Admin approval.");
        navigate({ to: "/waiting-approval" });
      }
    }
  };

  return (
    <div className="theme-magenta min-h-screen bg-background text-foreground">
      <PublicHeader />
      <section className="mx-auto max-w-2xl px-6 py-12">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-3">
          Recruiter Registration
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">
          Source from a verified talent pool.
        </h1>
        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-4 bg-card ring-1 ring-border rounded-2xl p-8"
        >
          <F
            label="Company / Agency Name"
            placeholder="Acme Inc."
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
          <F
            label="Your Name"
            required
            value={yourName}
            onChange={(e) => setYourName(e.target.value)}
          />
          <F
            label="Work Email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <F
            label="Password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
              Account Type
            </label>
            <select
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary"
            >
              <option value="Corporate Employer">Corporate Employer</option>
              <option value="Freelance Recruiter">Freelance Recruiter</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary text-primary-foreground rounded-md font-semibold text-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {loading ? "Creating Account..." : "Create Recruiter Account"}
          </button>
        </form>
      </section>
    </div>
  );
}

function F({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
        {label}
      </label>
      <input
        {...props}
        className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary"
      />
    </div>
  );
}