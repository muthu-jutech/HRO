import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/database")({
  head: () => ({ meta: [{ title: "Database Management — Admin" }] }),
  component: DatabasePage,
});

const ROWS = [
  { name: "Jane Doe", phone: "+1 555-0142", email: "jane.doe@example.com", views: 248, role: "Candidate" },
  { name: "Marcus Thorne", phone: "+49 30 884 1029", email: "m.thorne@protonmail.com", views: 142, role: "Candidate" },
  { name: "Elena Rodriguez", phone: "+44 20 7946 1029", email: "elena.r@icloud.com", views: 71, role: "Candidate" },
  { name: "Acme Corp", phone: "+1 555-2200", email: "hr@acme.com", views: 38, role: "Employer" },
  { name: "Pivot Recruiting", phone: "+1 415-553-0192", email: "ops@pivotrec.com", views: 22, role: "Freelancer" },
];

function DatabasePage() {
  return (
    <div>
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">Database Management</p>
          <h1 className="text-3xl font-semibold tracking-tight">Master Records</h1>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 ring-1 ring-border rounded-md text-sm font-semibold bg-card">+ Add New Record</button>
          <button className="px-4 py-2 rounded-md text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700">Export to Excel (.xlsx)</button>
        </div>
      </div>

      <div className="mt-8 bg-card ring-1 ring-border rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground bg-secondary/50">
            <tr>
              <th className="px-4 py-3"><input type="checkbox" /></th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Views</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {ROWS.map((r) => (
              <tr key={r.email}>
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3 font-medium">{r.name}</td>
                <td className="px-4 py-3"><span className="text-[10px] font-mono px-2 py-0.5 bg-secondary rounded">{r.role}</span></td>
                <td className="px-4 py-3 font-mono text-xs">{r.phone}</td>
                <td className="px-4 py-3 font-mono text-xs">{r.email}</td>
                <td className="px-4 py-3 font-mono">{r.views}</td>
                <td className="px-4 py-3 text-right space-x-2">
                  <button className="px-2.5 py-1 ring-1 ring-border rounded text-[11px]">Edit</button>
                  <button className="px-2.5 py-1 bg-destructive text-destructive-foreground rounded text-[11px] font-semibold">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}