import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PublicHeader } from "@/components/site/PublicHeader";

export const Route = createFileRoute("/register/employer")({
  head: () => ({ meta: [{ title: "Join as Employer / Freelancer — TalentGrid" }] }),
  component: EmployerRegister,
});

function EmployerRegister() {
  const navigate = useNavigate();
  return (
    <div className="theme-magenta min-h-screen bg-background text-foreground">
      <PublicHeader />
      <section className="mx-auto max-w-2xl px-6 py-12">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-3">Recruiter Registration</p>
        <h1 className="text-4xl font-semibold tracking-tight">Source from a verified talent pool.</h1>
        <form
          onSubmit={(e) => { e.preventDefault(); navigate({ to: "/recruiter" }); }}
          className="mt-10 space-y-4 bg-card ring-1 ring-border rounded-2xl p-8"
        >
          <F label="Company / Agency Name" placeholder="Acme Inc." />
          <F label="Your Name" />
          <F label="Work Email" type="email" />
          <F label="Password" type="password" />
          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Account Type</label>
            <select className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm">
              <option>Corporate Employer</option><option>Freelance Recruiter</option>
            </select>
          </div>
          <button className="w-full py-3 bg-primary text-primary-foreground rounded-md font-semibold text-sm">Create Recruiter Account</button>
        </form>
      </section>
    </div>
  );
}

function F({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">{label}</label>
      <input {...props} className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary" />
    </div>
  );
}