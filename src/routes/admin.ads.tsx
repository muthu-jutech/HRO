import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/ads")({
  head: () => ({ meta: [{ title: "Advertisement Center — Admin" }] }),
  component: AdsPage,
});

function AdsPage() {
  return (
    <div>
      <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">Advertisement Center</p>
      <h1 className="text-3xl font-semibold tracking-tight">Banner & Campaign Manager</h1>

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <form onSubmit={(e) => e.preventDefault()} className="lg:col-span-2 bg-card ring-1 ring-border rounded-2xl p-8 space-y-5">
          <h3 className="font-semibold">New Campaign</h3>
          <F label="Advertiser Corporate Name" placeholder="Acme Inc." />
          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Target Placement Zone</label>
            <select className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm">
              <option>Header Banner (728×90)</option><option>Footer Stripe (970×90)</option><option>Search Sidebar (300×600)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Creative Asset</label>
            <label className="mt-1 block border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-primary/60 bg-background">
              <input type="file" accept="image/*" className="hidden" />
              <p className="text-sm font-medium">Upload Banner Image</p>
              <p className="text-xs text-muted-foreground mt-1">JPG / PNG — fixed dimensions per zone</p>
            </label>
          </div>
          <F label="Destination URL" placeholder="https://advertiser.com/landing" />
          <div className="grid grid-cols-2 gap-3">
            <F label="Activation Date" type="date" />
            <F label="Expiration Date" type="date" />
          </div>
          <button className="w-full py-3 bg-primary text-primary-foreground rounded-md font-semibold text-sm">Deploy Live Campaign</button>
        </form>

        <aside className="bg-card ring-1 ring-border rounded-2xl p-6">
          <h3 className="font-semibold mb-4">Active Campaigns</h3>
          <ul className="space-y-3">
            {[
              ["Northwind Logistics", "Header", "exp 12 Jul"],
              ["Helix Bio", "Footer Stripe", "exp 02 Aug"],
              ["Atlas AI", "Sidebar", "exp 18 Jun"],
            ].map(([a, z, e]) => (
              <li key={a} className="p-3 ring-1 ring-border rounded-lg">
                <p className="text-sm font-medium">{a}</p>
                <div className="flex justify-between mt-1 text-[11px] font-mono text-muted-foreground">
                  <span>{z}</span><span>{e}</span>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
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