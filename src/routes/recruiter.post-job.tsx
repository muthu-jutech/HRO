import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, X, Plus } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState("");
  const [showCustomSkillInput, setShowCustomSkillInput] = useState(false);
  const [experienceRequired, setExperienceRequired] = useState("");
  const [salary, setSalary] = useState("");

  const defaultSkills = ["React", "Node.js", "TypeScript", "JavaScript", "HTML", "CSS", "REST APIs", "Git", "GitHub", "Tailwind CSS"];

  const handleSkillToggle = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSelectedSkills(selectedSkills.filter(s => s !== skill));
  };

  const handleAddCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      setSelectedSkills([...selectedSkills, customSkill.trim()]);
      setCustomSkill("");
      setShowCustomSkillInput(false);
    }
  };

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
    const user = null as { id: string } | null; // Placeholder

    // Safe payload structure without mandatory recruiter_id dependency
    const payload: Record<string, any> = {
      title,
      type: jobType,
      location,
      description,
      skills: selectedSkills.join(", ") || skills || "",
      experience_required: experienceRequired,
      salary: salary || "Negotiable",
      status: isDraft ? "draft" : "active",
    };

    // Include recruiter_id only if a valid authenticated user exists
    if (user && user.id) {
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
      setSelectedSkills([]);
      setCustomSkill("");
      setShowCustomSkillInput(false);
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

        <div>
          <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
            Location (City)
          </label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary"
            required
          >
            <option value="">Select a district</option>
            <option value="Ariyalur">Ariyalur</option>
            <option value="Chengalpattu">Chengalpattu</option>
            <option value="Chennai">Chennai</option>
            <option value="Coimbatore">Coimbatore</option>
            <option value="Cuddalore">Cuddalore</option>
            <option value="Dharmapuri">Dharmapuri</option>
            <option value="Dindigul">Dindigul</option>
            <option value="Erode">Erode</option>
            <option value="Kallakurichi">Kallakurichi</option>
            <option value="Kanchipuram">Kanchipuram</option>
            <option value="Kanniyakumari">Kanniyakumari</option>
            <option value="Karur">Karur</option>
            <option value="Krishnagiri">Krishnagiri</option>
            <option value="Madurai">Madurai</option>
            <option value="Mayiladuthurai">Mayiladuthurai</option>
            <option value="Nagapattinam">Nagapattinam</option>
            <option value="Namakkal">Namakkal</option>
            <option value="Nilgiris">Nilgiris</option>
            <option value="Perambalur">Perambalur</option>
            <option value="Pudukkottai">Pudukkottai</option>
            <option value="Ramanathapuram">Ramanathapuram</option>
            <option value="Ranipet">Ranipet</option>
            <option value="Salem">Salem</option>
            <option value="Sivaganga">Sivaganga</option>
            <option value="Tenkasi">Tenkasi</option>
            <option value="Thanjavur">Thanjavur</option>
            <option value="Theni">Theni</option>
            <option value="Thoothukudi">Thoothukudi</option>
            <option value="Tiruchirappalli">Tiruchirappalli</option>
            <option value="Tirunelveli">Tirunelveli</option>
            <option value="Tirupathur">Tirupathur</option>
            <option value="Tiruppur">Tiruppur</option>
            <option value="Tiruvallur">Tiruvallur</option>
            <option value="Tiruvannamalai">Tiruvannamalai</option>
            <option value="Tiruvarur">Tiruvarur</option>
            <option value="Vellore">Vellore</option>
            <option value="Viluppuram">Viluppuram</option>
            <option value="Virudhunagar">Virudhunagar</option>
          </select>
        </div>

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

        <div>
          <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
            Skills Required
          </label>
          <div className="mt-1 space-y-3">
            {/* Selected Skills Tags */}
            {selectedSkills.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-secondary rounded-md text-sm"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="hover:text-red-500 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
            
            {/* Default Skills Options */}
            <div className="flex flex-wrap gap-2">
              {defaultSkills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleSkillToggle(skill)}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    selectedSkills.includes(skill)
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary hover:bg-secondary/80"
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>

            {/* Add Custom Skill */}
            {!showCustomSkillInput ? (
              <button
                type="button"
                onClick={() => setShowCustomSkillInput(true)}
                className="text-sm text-primary hover:underline flex items-center gap-1"
              >
                <Plus className="h-4 w-4" />
                Add more skills
              </button>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter custom skill"
                  value={customSkill}
                  onChange={(e) => setCustomSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddCustomSkill()}
                  className="flex-1 px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={handleAddCustomSkill}
                  className="px-4 py-2.5 bg-primary text-primary-foreground rounded-md text-sm font-semibold hover:opacity-90"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowCustomSkillInput(false);
                    setCustomSkill("");
                  }}
                  className="px-4 py-2.5 ring-1 ring-border rounded-md text-sm font-semibold hover:bg-secondary"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
            Experience Required
          </label>
          <Select value={experienceRequired} onValueChange={setExperienceRequired}>
            <SelectTrigger>
              <SelectValue placeholder="Select experience" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 year</SelectItem>
              <SelectItem value="2">2 years</SelectItem>
              <SelectItem value="3">3 years</SelectItem>
              <SelectItem value="4">4 years</SelectItem>
              <SelectItem value="5">5 years</SelectItem>
            </SelectContent>
          </Select>
        </div>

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