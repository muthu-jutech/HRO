import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/recruiter/post-job")({
  head: () => ({ meta: [{ title: "Create a Job — TalentGrid" }] }),
  component: PostJob,
});

function PostJob() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Form States (Matching all UI Fields)
  const [title, setTitle] = useState("");
  const [jobType, setJobType] = useState("Full-time");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState("");
  const [experienceRequired, setExperienceRequired] = useState("");
  const [salary, setSalary] = useState("");

  const applyFormatting = (tag: string) => {
    if (tag === "list") setDescription((prev) => prev + "\n• ");
    else if (tag === "h2") setDescription((prev) => prev + "\n## ");
    else setDescription((prev) => `${prev} <${tag}>text</${tag}>`);
  };

  const handleSubmit = async (e?: React.FormEvent, isDraft = false) => {
    if (e) e.preventDefault();
    setLoading(true);

    // TODO: Replace with local database authentication
    // // Fetch current logged-in user from Supabase Auth
    // const {
    //   data: { user },
    // } = await supabase.auth.getUser();
    const user = null; // Placeholder

    // Safe payload structure without mandatory recruiter_id dependency
    const payload: Record<string, any> = {
      title,
      type: jobType,
      location,
      description,
      skills,
      experience_required: experienceRequired,
      salary: salary || "Negotiable",
      status: isDraft ? "draft" : "active",
    };

    // Include recruiter_id only if a valid authenticated user exists
    if (user?.id) {
      payload.recruiter_id = user.id;
    }

    // TODO: Replace with local database insert
    // const { error } = await supabase.from("jobs").insert([payload]);
    const error = new Error("Local database not implemented");

    setLoading(false);

    if (error) {
      console.error("Error saving job:", error);
      alert("Error: " + error.message);
    } else {
      alert(
        isDraft ? "Draft Saved Successfully!" : "Job Published Successfully!"
      );
      navigate({ to: "/recruiter" });
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-6 py-10">
      <div className="flex items-center gap-4 mb-2">
        <button
          onClick={() => navigate({ to: "/recruiter" })}
          className="p-2 rounded-md hover:bg-secondary transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary">
          New Mandate
        </p>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight">Create a Job</h1>

      <form
        className="mt-8 space-y-5 bg-card ring-1 ring-border rounded-2xl p-8"
        onSubmit={(e) => handleSubmit(e, false)}
      >
        <Field
          label="Job Title"
          placeholder="Senior Backend Engineer"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div>
          <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
            Job Type
          </label>
          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary"
          >
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>

        <Field
          label="Location / Office City"
          placeholder="Berlin, DE"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <div>
          <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
            Job Description & Key Deliverables
          </label>
          <div className="mt-1 ring-1 ring-border rounded-md bg-background">
            <div className="flex gap-1 border-b border-border p-2 text-xs text-muted-foreground">
              <button
                type="button"
                onClick={() => applyFormatting("b")}
                className="px-2 py-1 rounded hover:bg-secondary font-bold"
              >
                B
              </button>
              <button
                type="button"
                onClick={() => applyFormatting("i")}
                className="px-2 py-1 rounded hover:bg-secondary italic"
              >
                I
              </button>
              <button
                type="button"
                onClick={() => applyFormatting("u")}
                className="px-2 py-1 rounded hover:bg-secondary underline"
              >
                U
              </button>
              <button
                type="button"
                onClick={() => applyFormatting("list")}
                className="px-2 py-1 rounded hover:bg-secondary"
              >
                • List
              </button>
              <button
                type="button"
                onClick={() => applyFormatting("h2")}
                className="px-2 py-1 rounded hover:bg-secondary"
              >
                H2
              </button>
            </div>
            <textarea
              rows={6}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-4 bg-transparent outline-none text-sm resize-none"
              placeholder="Describe the role, responsibilities, requirements..."
              required
            />
          </div>
        </div>

        <Field
          label="Skills Required"
          placeholder="e.g. React, Node.js, TypeScript"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          required
        />

        <Field
          label="Experience Required"
          placeholder="e.g. 3-5 years"
          value={experienceRequired}
          onChange={(e) => setExperienceRequired(e.target.value)}
          required
        />

        <Field
          label="Salary Range (Optional)"
          placeholder="€90k – €120k"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        <div className="flex gap-3 justify-end pt-4">
          <button
            type="button"
            disabled={loading}
            onClick={() => handleSubmit(undefined, true)}
            className="px-5 py-2.5 ring-1 ring-border rounded-md text-sm font-semibold hover:bg-secondary"
          >
            Save Draft
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 bg-primary text-primary-foreground rounded-md text-sm font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Publishing..." : "Publish Mandate"}
          </button>
        </div>
      </form>
    </section>
  );
}

function Field({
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