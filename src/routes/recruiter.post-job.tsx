import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/recruiter/post-job")({
  head: () => ({ meta: [{ title: "Post a Job — TalentGrid" }] }),
  component: PostJob,
});

function PostJob() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-10">
      <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">New Mandate</p>
      <h1 className="text-3xl font-semibold tracking-tight">Post a Job</h1>

      <form className="mt-8 space-y-5 bg-card ring-1 ring-border rounded-2xl p-8" onSubmit={(e) => e.preventDefault()}>
        <Field label="Job Title" placeholder="Senior Backend Engineer" />
        <div>
          <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Job Type</label>
          <select className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm">
            <option>Full-time</option><option>Part-time</option><option>Remote</option><option>Contract</option>
          </select>
        </div>
        <Field label="Location / Office City" placeholder="Berlin, DE" />
        <div>
          <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Job Description & Key Deliverables</label>
          <div className="mt-1 ring-1 ring-border rounded-md bg-background">
            <div className="flex gap-1 border-b border-border p-2 text-xs text-muted-foreground">
              <button type="button" className="px-2 py-1 rounded hover:bg-secondary font-bold">B</button>
              <button type="button" className="px-2 py-1 rounded hover:bg-secondary italic">I</button>
              <button type="button" className="px-2 py-1 rounded hover:bg-secondary underline">U</button>
              <button type="button" className="px-2 py-1 rounded hover:bg-secondary">• List</button>
              <button type="button" className="px-2 py-1 rounded hover:bg-secondary">H2</button>
            </div>
            <textarea rows={8} className="w-full p-4 bg-transparent outline-none text-sm resize-none" placeholder="Describe the role, responsibilities, requirements..." />
          </div>
        </div>
        <Field label="Salary Range (Optional)" placeholder="€90k – €120k" />
        <div className="flex gap-3 justify-end">
          <button type="button" className="px-5 py-2.5 ring-1 ring-border rounded-md text-sm font-semibold">Save Draft</button>
          <button className="px-5 py-2.5 bg-primary text-primary-foreground rounded-md text-sm font-semibold">Publish Mandate</button>
        </div>
      </form>
    </section>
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