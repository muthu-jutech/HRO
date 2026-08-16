import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PublicHeader } from "@/components/site/PublicHeader";

export const Route = createFileRoute("/register/candidate")({
  head: () => ({ meta: [{ title: "Join as Candidate — TalentGrid" }] }),
  component: CandidateRegister,
});

const SKILL_POOL = ["Python", "React", "Sales", "Design", "Go", "AWS", "Figma", "SQL", "Marketing", "Product", "ML"];

function CandidateRegister() {
  const navigate = useNavigate();
  const [skills, setSkills] = useState<string[]>(["React"]);
  const [file, setFile] = useState<string | null>(null);

  function toggle(s: string) {
    setSkills((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  }

  return (
    <div className="theme-magenta min-h-screen bg-background text-foreground">
      <PublicHeader />
      <section className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-3">Candidate Registration</p>
        <h1 className="text-4xl font-semibold tracking-tight">Get discovered by top employers.</h1>
        <p className="text-muted-foreground mt-2">Takes 90 seconds. Upload your CV — we'll handle the rest.</p>

        <form
          className="mt-10 space-y-6 bg-card ring-1 ring-border rounded-2xl p-8"
          onSubmit={(e) => { e.preventDefault(); navigate({ to: "/candidate" }); }}
        >
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Full Name" placeholder="Jane Doe" />
            <Field label="Email Address" type="email" placeholder="jane@example.com" />
            <Field label="Phone Number" placeholder="+1 555-0142" />
            <Field label="Choose Password" type="password" />
          </div>

          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Key Skills</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {SKILL_POOL.map((s) => {
                const on = skills.includes(s);
                return (
                  <button key={s} type="button" onClick={() => toggle(s)} className={"text-xs px-3 py-1.5 rounded-full ring-1 transition-colors " + (on ? "bg-primary text-primary-foreground ring-primary" : "bg-background text-muted-foreground ring-border hover:ring-primary/50")}>{s}</button>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Years of Experience</label>
              <select className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary">
                <option>0 – 1 years</option><option>2 – 4 years</option><option>5 – 7 years</option><option>8 – 12 years</option><option>13+ years</option>
              </select>
            </div>
            <Field label="Current Location / City" placeholder="Berlin, DE" />
          </div>

          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Resume</label>
            <label className="mt-1 block border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/60 transition-colors bg-background">
              <input type="file" accept=".pdf,.docx" className="hidden" onChange={(e) => setFile(e.target.files?.[0]?.name ?? null)} />
              <p className="text-sm font-medium text-foreground">{file ?? "Drag & drop your CV here"}</p>
              <p className="text-xs text-muted-foreground mt-1">PDF or DOCX up to 5 MB</p>
            </label>
          </div>

          <label className="flex items-start gap-3 text-sm text-muted-foreground">
            <input type="checkbox" required className="mt-1" />
            <span>I agree to the privacy policy and allow verified employers to view my profile.</span>
          </label>

          <button className="w-full py-3 bg-primary text-primary-foreground rounded-md font-semibold text-sm hover:opacity-90">Create Account & Apply</button>
        </form>
      </section>
    </div>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">{label}</label>
      <input {...props} className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary" />
    </div>
  );
}