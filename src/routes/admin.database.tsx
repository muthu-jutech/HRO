import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/admin/database")({
  head: () => ({ meta: [{ title: "Database Management — Admin" }] }),
  component: DatabasePage,
});

function DatabasePage() {
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRecords = async () => {
      setLoading(true);

      // TODO: Replace with local database queries
      // const [candidatesResult, recruitersResult] = await Promise.all([
      //   supabase.from("candidates").select("*"),
      //   supabase.from("recruiters").select("*"),
      // ]);
      const candidatesResult = { data: [] as any[] };
      const recruitersResult = { data: [] as any[] };

      const rows = [
        ...(candidatesResult.data || []).map((row) => ({
          name: row.full_name || "Candidate",
          phone: row.phone || "Not set",
          email: row.email || "Not set",
          views: row.views || 0,
          role: "Candidate",
        })),
        ...(recruitersResult.data || []).map((row) => ({
          name: row.company_name || "Recruiter",
          phone: row.phone || "Not set",
          email: row.email || "Not set",
          views: row.views || 0,
          role: row.status || "Recruiter",
        })),
      ];

      setRecords(rows);
      setLoading(false);
    };

    loadRecords();
  }, []);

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
        {loading ? (
          <p className="p-6 text-sm text-muted-foreground">Loading database records...</p>
        ) : records.length === 0 ? (
          <p className="p-6 text-sm text-muted-foreground">No records found in the database.</p>
        ) : (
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
              {records.map((r, idx) => (
                <tr key={`${r.email}-${idx}`}>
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
        )}
      </div>
    </div>
  );
}