import { useEffect, useState } from "react";

export function TalentSearchPage() {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  // Filter States
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  // Fetch Real Candidates Data
  const fetchCandidates = async () => {
    setLoading(true);

    // TODO: Replace with local database query
    // let query = supabase.from("candidates").select("*", { count: "exact" });

    // // Apply Real-time Search Filters
    // if (searchKeyword.trim() !== "") {
    //   query = query.or(
    //     `full_name.ilike.%${searchKeyword}%,skills.cs.{${searchKeyword}}`
    //   );
    // }

    // if (selectedCity.trim() !== "") {
    //   query = query.ilike("city", `%${selectedCity}%`);
    // }

    // const { data, count, error } = await query;
    const data: any[] = [];
    const count = 0;
    const error = new Error("Local database not implemented");

    if (!error && data) {
      setCandidates(data);
      setTotalCount(count || 0);
    } else {
      console.error("Error fetching candidates:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  // Email/Phone Masking Helper Function
  const maskEmail = (email?: string) => {
    if (!email) return "c***@gmail.com";
    const [name, domain] = email.split("@");
    return `${name[0]}***@${domain || "gmail.com"}`;
  };

  return (
    <div className="p-8 max-w-7xl mx-auto text-white">
      {/* Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-pink-500">
            TALENT DISCOVERY
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            Search the verified talent pool
          </h1>
        </div>
        <p className="font-mono text-sm text-gray-400">
          <span className="text-white font-bold">{totalCount}</span> candidates indexed
        </p>
      </div>

      {/* Filter Inputs */}
      <div className="bg-[#121118] border border-gray-800 p-4 rounded-xl grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <input
          type="text"
          placeholder="Keywords / Skills (e.g. Python, React)"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          className="bg-[#0a0a0f] border border-gray-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-pink-500"
        />
        <select className="bg-[#0a0a0f] border border-gray-800 rounded-lg px-4 py-2 text-sm text-gray-400 focus:outline-none focus:border-pink-500">
          <option value="">Any Experience</option>
        </select>
        <input
          type="text"
          placeholder="Target City"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="bg-[#0a0a0f] border border-gray-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-pink-500"
        />
        <button
          onClick={fetchCandidates}
          className="md:col-span-3 bg-pink-500 hover:bg-pink-600 font-semibold text-black py-2.5 rounded-lg transition-all"
        >
          Apply Filters
        </button>
      </div>

      {/* Dynamic Data Table */}
      <div className="bg-[#121118] border border-gray-800 rounded-xl overflow-hidden">
        {loading ? (
          <p className="p-6 text-center text-sm font-mono text-gray-400">
            Loading candidate records from Database...
          </p>
        ) : candidates.length === 0 ? (
          <p className="p-6 text-center text-sm font-mono text-gray-400">
            No candidate profiles found in Database.
          </p>
        ) : (
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-[11px] font-mono uppercase text-gray-400 tracking-wider">
                <th className="p-4">Candidate</th>
                <th className="p-4">Skills</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Email</th>
                <th className="p-4">Views</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {candidates.map((c, idx) => (
                <tr key={c.id || idx} className="hover:bg-gray-900/40 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-gray-500 bg-gray-900 px-2 py-1 rounded">
                        #{idx + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-white">
                          {c.full_name || `Candidate #${c.id?.slice(0, 5)}`}
                        </p>
                        <p className="text-xs text-gray-400">
                          {c.title || "Software Professional"} {c.experience ? `• ${c.experience} yrs` : ""}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1.5">
                      {Array.isArray(c.skills) && c.skills.length > 0 ? (
                        c.skills.slice(0, 3).map((skill: string, sIdx: number) => (
                          <span
                            key={sIdx}
                            className="text-[11px] font-mono bg-gray-800/80 border border-gray-700 px-2 py-0.5 rounded text-gray-300"
                          >
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-gray-500 font-mono">React • Node</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 font-mono text-xs text-gray-300">
                    {c.phone || "+91 ***-***-9821"}
                  </td>
                  <td className="p-4 font-mono text-xs text-gray-300">
                    {maskEmail(c.email)}
                  </td>
                  <td className="p-4 font-mono font-semibold">{c.views || 0}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="px-3 py-1 bg-pink-500 text-black font-semibold text-xs rounded hover:bg-pink-600">
                        Unlock
                      </button>
                      <button className="px-3 py-1 bg-gray-800 border border-gray-700 text-xs font-medium rounded hover:bg-gray-700">
                        Download CV
                      </button>
                    </div>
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