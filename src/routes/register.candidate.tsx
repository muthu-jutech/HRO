import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PublicHeader } from "@/components/site/PublicHeader";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/register/candidate")({
  head: () => ({ meta: [{ title: "Join as Candidate — TalentGrid" }] }),
  component: CandidateRegister,
});

const SKILL_POOL = ["Python", "React", "Sales", "Design", "Go", "AWS", "Figma", "SQL", "Marketing", "Product", "ML"];

function CandidateRegister() {
  const navigate = useNavigate();
  const [skills, setSkills] = useState<string[]>(["React"]);
  const [file, setFile] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Controlled Form States
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("0 – 1 years");
  const [location, setLocation] = useState("");

  function toggle(s: string) {
    setSkills((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    console.log("Starting candidate registration...");
    console.log("Email:", email);
    console.log("Full Name:", fullName);

    try {
      // 1. Supabase Auth Sign Up
      console.log("Attempting Supabase auth signup...");
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            user_role: "candidate",
            full_name: fullName,
            phone: phone,
          },
        },
      });

      console.log("Auth response:", { authData, authError });

      if (authError) {
        console.error("Auth Error:", authError);
        alert("Registration Error: " + authError.message);
        setLoading(false);
        return;
      }

      if (authData.user) {
        console.log("User created successfully:", authData.user.id);
        
        // 2. Insert Candidate Details into DB
        console.log("Attempting to insert candidate into database...");
        const { error: dbError } = await supabase.from("candidates").insert([
          {
            id: authData.user.id, // Primary Key Foreign Link to auth.users
            full_name: fullName,
            email: email,
            phone: phone,
            skills: skills,
            experience: experience,
            city: location,
            status: "active", // Candidates are active by default
            // Initialize with empty arrays for the new fields
            education: [],
            work_experience: [],
            certifications: [],
            projects: [],
            career_preferences: {},
            social_links: {},
            profile_completion: 20, // Basic info gives 20% completion
          },
        ]);

        console.log("DB insert response:", { dbError });

        setLoading(false);

        if (dbError) {
          console.error("DB Insert Error:", dbError);
          alert("Account created, but DB sync failed: " + dbError.message);
        } else {
          alert("Registration Successful! Welcome to TalentGrid.");
          navigate({ to: "/candidate" });
        }
      } else {
        console.log("No user data returned from auth");
        alert("Registration failed: No user data returned");
        setLoading(false);
      }
    } catch (error) {
      console.error("Unexpected error during registration:", error);
      alert("Unexpected error: " + (error as Error).message);
      setLoading(false);
    }
  };

  return (
    <div className="theme-magenta min-h-screen bg-background text-foreground">
      <PublicHeader />
      <section className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-3">Candidate Registration</p>
        <h1 className="text-4xl font-semibold tracking-tight">Get discovered by top employers.</h1>
        <p className="text-muted-foreground mt-2">Takes 90 seconds. Upload your CV — we'll handle the rest.</p>

        <form
          className="mt-10 space-y-6 bg-card ring-1 ring-border rounded-2xl p-8"
          onSubmit={handleSubmit}
        >
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Full Name" placeholder="Jane Doe" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            <Field label="Email Address" type="email" placeholder="jane@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Field label="Phone Number" placeholder="+1 555-0142" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <Field label="Choose Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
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
              <select 
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary"
              >
                <option>0 – 1 years</option><option>2 – 4 years</option><option>5 – 7 years</option><option>8 – 12 years</option><option>13+ years</option>
              </select>
            </div>
            <Field label="Current Location / City" placeholder="Berlin, DE" value={location} onChange={(e) => setLocation(e.target.value)} />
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

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary text-primary-foreground rounded-md font-semibold text-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {loading ? "Creating Account..." : "Create Account & Apply"}
          </button>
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