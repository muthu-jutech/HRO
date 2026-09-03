import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { X, Search, MapPin, Briefcase, DollarSign, User, Settings, LogOut, Building2, Calendar, Star, Filter, ChevronRight, Plus, CheckCircle, Clock, Users, ArrowLeft, Mail, Phone, Linkedin, Globe, Award, Shield, TrendingUp, CalendarDays, GraduationCap, Building, Trash2, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// Modal Component
function Modal({ isOpen, onClose, children, title, onBack }: { isOpen: boolean; onClose: () => void; children: React.ReactNode; title?: string; onBack?: () => void }) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card rounded-2xl border border-border shadow-2xl animate-in zoom-in-95 duration-200 md:max-w-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-secondary transition-colors z-20"
        >
          <X className="h-5 w-5" />
        </button>
        {title && (
          <div className="sticky top-0 bg-card/95 backdrop-blur border-b border-border px-6 py-4 z-10">
            <div className="flex items-center gap-4">
              {onBack && (
                <button
                  onClick={onBack}
                  className="p-2 rounded-full hover:bg-secondary transition-colors"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
              )}
              <h2 className="text-xl font-semibold">{title}</h2>
            </div>
          </div>
        )}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

// Talent Search Popup
function TalentSearchPopup({ isOpen, onClose, onViewCandidate }: { isOpen: boolean; onClose: () => void; onViewCandidate: (candidate: any) => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState("");
  const [showCustomSkillInput, setShowCustomSkillInput] = useState(false);
  const [experience, setExperience] = useState("all");
  const [location, setLocation] = useState("");

  const defaultSkills = ["React", "Node.js", "TypeScript", "JavaScript", "Python", "Django", "HTML", "CSS", "REST APIs", "Git", "GitHub", "Tailwind CSS", "SQL", "Java", "AWS"];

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

  const dummyCandidates = [
    { id: 1, name: "Sarah Johnson", role: "Senior Software Engineer", location: "San Francisco, CA", experience: "8 years", skills: ["React", "Node.js", "TypeScript"], match: 92 },
    { id: 2, name: "Michael Chen", role: "Full Stack Developer", location: "Austin, TX", experience: "5 years", skills: ["Python", "Django", "React"], match: 88 },
    { id: 3, name: "Emily Davis", role: "Product Manager", location: "New York, NY", experience: "6 years", skills: ["Agile", "Strategy", "UX"], match: 85 },
    { id: 4, name: "James Wilson", role: "DevOps Engineer", location: "Seattle, WA", experience: "7 years", skills: ["AWS", "Docker", "Kubernetes"], match: 82 },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Talent Search">
      <div className="space-y-6">
        <div className="grid gap-4">
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 block">Search Candidates</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, role, or company..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 block">Skills / Keywords</label>
            <div className="space-y-3">
              {/* Selected Skills Tags */}
              {selectedSkills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedSkills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="px-3 py-1 text-sm flex items-center gap-1"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="ml-1 hover:text-red-500 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
              
              {/* Default Skills Options */}
              <div className="flex flex-wrap gap-2">
                {defaultSkills.map((skill) => (
                  <Badge
                    key={skill}
                    variant={selectedSkills.includes(skill) ? "default" : "outline"}
                    className="px-3 py-1 text-sm cursor-pointer hover:bg-primary/50 transition-colors"
                    onClick={() => handleSkillToggle(skill)}
                  >
                    {skill}
                  </Badge>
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
                  <Input
                    placeholder="Enter custom skill"
                    value={customSkill}
                    onChange={(e) => setCustomSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddCustomSkill()}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleAddCustomSkill}
                  >
                    Add
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setShowCustomSkillInput(false);
                      setCustomSkill("");
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 block">Experience</label>
              <Select value={experience} onValueChange={setExperience}>
                <SelectTrigger>
                  <SelectValue placeholder="Select experience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="1">1 year</SelectItem>
                  <SelectItem value="2">2 years</SelectItem>
                  <SelectItem value="3">3 years</SelectItem>
                  <SelectItem value="4">4 years</SelectItem>
                  <SelectItem value="5">5 years</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 block">Location</label>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a district" />
                </SelectTrigger>
                <SelectContent className="max-h-96">
                  <SelectItem value="all">All Districts</SelectItem>
                  <SelectItem value="Ariyalur">Ariyalur</SelectItem>
                  <SelectItem value="Chengalpattu">Chengalpattu</SelectItem>
                  <SelectItem value="Chennai">Chennai</SelectItem>
                  <SelectItem value="Coimbatore">Coimbatore</SelectItem>
                  <SelectItem value="Cuddalore">Cuddalore</SelectItem>
                  <SelectItem value="Dharmapuri">Dharmapuri</SelectItem>
                  <SelectItem value="Dindigul">Dindigul</SelectItem>
                  <SelectItem value="Erode">Erode</SelectItem>
                  <SelectItem value="Kallakurichi">Kallakurichi</SelectItem>
                  <SelectItem value="Kanchipuram">Kanchipuram</SelectItem>
                  <SelectItem value="Kanniyakumari">Kanniyakumari</SelectItem>
                  <SelectItem value="Karur">Karur</SelectItem>
                  <SelectItem value="Krishnagiri">Krishnagiri</SelectItem>
                  <SelectItem value="Madurai">Madurai</SelectItem>
                  <SelectItem value="Mayiladuthurai">Mayiladuthurai</SelectItem>
                  <SelectItem value="Nagapattinam">Nagapattinam</SelectItem>
                  <SelectItem value="Namakkal">Namakkal</SelectItem>
                  <SelectItem value="Nilgiris">Nilgiris</SelectItem>
                  <SelectItem value="Perambalur">Perambalur</SelectItem>
                  <SelectItem value="Pudukkottai">Pudukkottai</SelectItem>
                  <SelectItem value="Ramanathapuram">Ramanathapuram</SelectItem>
                  <SelectItem value="Ranipet">Ranipet</SelectItem>
                  <SelectItem value="Salem">Salem</SelectItem>
                  <SelectItem value="Sivaganga">Sivaganga</SelectItem>
                  <SelectItem value="Tenkasi">Tenkasi</SelectItem>
                  <SelectItem value="Thanjavur">Thanjavur</SelectItem>
                  <SelectItem value="Theni">Theni</SelectItem>
                  <SelectItem value="Thoothukudi">Thoothukudi</SelectItem>
                  <SelectItem value="Tiruchirappalli">Tiruchirappalli</SelectItem>
                  <SelectItem value="Tirunelveli">Tirunelveli</SelectItem>
                  <SelectItem value="Tirupathur">Tirupathur</SelectItem>
                  <SelectItem value="Tiruppur">Tiruppur</SelectItem>
                  <SelectItem value="Tiruvallur">Tiruvallur</SelectItem>
                  <SelectItem value="Tiruvannamalai">Tiruvannamalai</SelectItem>
                  <SelectItem value="Tiruvarur">Tiruvarur</SelectItem>
                  <SelectItem value="Vellore">Vellore</SelectItem>
                  <SelectItem value="Viluppuram">Viluppuram</SelectItem>
                  <SelectItem value="Virudhunagar">Virudhunagar</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button className="w-full">
            <Search className="h-4 w-4 mr-2" />
            Search Candidates
          </Button>
        </div>

        <div className="border-t border-border pt-6">
          <h3 className="text-sm font-semibold mb-4">Results ({dummyCandidates.length})</h3>
          <div className="space-y-3">
            {dummyCandidates.map((candidate) => (
              <Card key={candidate.id} className="p-4 hover:border-primary/50 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold">{candidate.name}</h4>
                      <Badge className="bg-primary/20 text-primary border-primary/30">{candidate.match}% match</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{candidate.role}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {candidate.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-3 w-3" />
                        {candidate.experience}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {candidate.skills.map((skill, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">{skill}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button size="sm" variant="outline" onClick={() => onViewCandidate(candidate)}>
                      View Profile
                    </Button>
                    <Button size="sm">
                      Apply
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-500 hover:text-red-600">
                      Remove
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}

// Post Job Popup
function PostJobPopup({ isOpen, onClose, editingJob, onBack }: { isOpen: boolean; onClose: () => void; editingJob?: any; onBack?: () => void }) {
  const [jobData, setJobData] = useState({
    title: "",
    location: "",
    experience: "",
    salary: "",
    openings: "",
    skills: "",
    description: "",
    workMode: "remote",
    employmentType: "Full-time"
  });
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState("");
  const [showCustomSkillInput, setShowCustomSkillInput] = useState(false);
  const [loading, setLoading] = useState(false);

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

  // Populate form when editing
  useEffect(() => {
    if (editingJob) {
      setJobData({
        title: editingJob.title || "",
        location: editingJob.location || "",
        experience: editingJob.experience_required || "",
        salary: editingJob.salary || "",
        openings: "",
        skills: editingJob.skills || "",
        description: editingJob.description || "",
        workMode: "remote",
        employmentType: editingJob.type || "Full-time"
      });
      // Parse existing skills into selectedSkills array
      if (editingJob.skills) {
        const existingSkills = editingJob.skills.split(',').map(s => s.trim()).filter(s => s);
        setSelectedSkills(existingSkills);
      } else {
        setSelectedSkills([]);
      }
    } else {
      // Reset form when creating new job
      setJobData({
        title: "",
        location: "",
        experience: "",
        salary: "",
        openings: "",
        skills: "",
        description: "",
        workMode: "remote",
        employmentType: "Full-time"
      });
      setSelectedSkills([]);
    }
    setCustomSkill("");
    setShowCustomSkillInput(false);
  }, [editingJob, isOpen]);

  const handleSubmit = async () => {
    if (!jobData.title || !jobData.location) {
      alert("Please fill in at least the job title and location.");
      return;
    }

    if (selectedSkills.length === 0 && !jobData.skills) {
      alert("Please select at least one skill.");
      return;
    }

    setLoading(true);

    // TODO: Replace with local database authentication
    // // Fetch current logged-in user from Supabase Auth
    // const {
    //   data: { user },
    // } = await supabase.auth.getUser();
    const user = null as { id: string } | null; // Placeholder

    // Prepare payload matching the database schema
    const payload: Record<string, any> = {
      title: jobData.title,
      type: jobData.employmentType,
      location: jobData.location,
      description: jobData.description || "No description provided",
      skills: selectedSkills.join(", ") || jobData.skills || "",
      experience_required: jobData.experience || "",
      salary: jobData.salary || "Negotiable",
      status: "active",
    };

    // Include recruiter_id only if a valid authenticated user exists
    if (user && user.id) {
      payload.recruiter_id = user.id;
    }

    // TODO: Replace with local database operations
    let error;
    if (editingJob) {
      // Update existing job
      // const result = await supabase.from("jobs").update(payload).eq("id", editingJob.id);
      // error = result.error;
      error = new Error("Local database not implemented");
    } else {
      // Create new job
      // const result = await supabase.from("jobs").insert([payload]);
      // error = result.error;
      error = new Error("Local database not implemented");
    }

    setLoading(false);

    if (error) {
      console.error("Error saving job:", error);
      alert("Error: " + error.message);
    } else {
      alert(editingJob ? "Job Updated Successfully!" : "Job Created Successfully!");
      // Reset form
      setJobData({
        title: "",
        location: "",
        experience: "",
        salary: "",
        openings: "",
        skills: "",
        description: "",
        workMode: "remote",
        employmentType: "Full-time"
      });
      setSelectedSkills([]);
      setCustomSkill("");
      setShowCustomSkillInput(false);
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editingJob ? "Edit Job" : "Create a Job"} onBack={onBack}>
      <div className="space-y-6">
        <div className="grid gap-4">
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 block">Job Title</label>
            <Input
              placeholder="e.g. Senior Software Engineer"
              value={jobData.title}
              onChange={(e) => setJobData({ ...jobData, title: e.target.value })}
            />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 block">Location (City)</label>
            <Select value={jobData.location} onValueChange={(value) => setJobData({ ...jobData, location: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select a district" />
              </SelectTrigger>
              <SelectContent className="max-h-96">
                <SelectItem value="Ariyalur">Ariyalur</SelectItem>
                <SelectItem value="Chengalpattu">Chengalpattu</SelectItem>
                <SelectItem value="Chennai">Chennai</SelectItem>
                <SelectItem value="Coimbatore">Coimbatore</SelectItem>
                <SelectItem value="Cuddalore">Cuddalore</SelectItem>
                <SelectItem value="Dharmapuri">Dharmapuri</SelectItem>
                <SelectItem value="Dindigul">Dindigul</SelectItem>
                <SelectItem value="Erode">Erode</SelectItem>
                <SelectItem value="Kallakurichi">Kallakurichi</SelectItem>
                <SelectItem value="Kanchipuram">Kanchipuram</SelectItem>
                <SelectItem value="Kanniyakumari">Kanniyakumari</SelectItem>
                <SelectItem value="Karur">Karur</SelectItem>
                <SelectItem value="Krishnagiri">Krishnagiri</SelectItem>
                <SelectItem value="Madurai">Madurai</SelectItem>
                <SelectItem value="Mayiladuthurai">Mayiladuthurai</SelectItem>
                <SelectItem value="Nagapattinam">Nagapattinam</SelectItem>
                <SelectItem value="Namakkal">Namakkal</SelectItem>
                <SelectItem value="Nilgiris">Nilgiris</SelectItem>
                <SelectItem value="Perambalur">Perambalur</SelectItem>
                <SelectItem value="Pudukkottai">Pudukkottai</SelectItem>
                <SelectItem value="Ramanathapuram">Ramanathapuram</SelectItem>
                <SelectItem value="Ranipet">Ranipet</SelectItem>
                <SelectItem value="Salem">Salem</SelectItem>
                <SelectItem value="Sivaganga">Sivaganga</SelectItem>
                <SelectItem value="Tenkasi">Tenkasi</SelectItem>
                <SelectItem value="Thanjavur">Thanjavur</SelectItem>
                <SelectItem value="Theni">Theni</SelectItem>
                <SelectItem value="Thoothukudi">Thoothukudi</SelectItem>
                <SelectItem value="Tiruchirappalli">Tiruchirappalli</SelectItem>
                <SelectItem value="Tirunelveli">Tirunelveli</SelectItem>
                <SelectItem value="Tirupathur">Tirupathur</SelectItem>
                <SelectItem value="Tiruppur">Tiruppur</SelectItem>
                <SelectItem value="Tiruvallur">Tiruvallur</SelectItem>
                <SelectItem value="Tiruvannamalai">Tiruvannamalai</SelectItem>
                <SelectItem value="Tiruvarur">Tiruvarur</SelectItem>
                <SelectItem value="Vellore">Vellore</SelectItem>
                <SelectItem value="Viluppuram">Viluppuram</SelectItem>
                <SelectItem value="Virudhunagar">Virudhunagar</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 block">Experience</label>
            <Select value={jobData.experience} onValueChange={(value) => setJobData({ ...jobData, experience: value })}>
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
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 block">Salary Range</label>
            <Input
              placeholder="e.g. ₹6,00,000 - ₹9,00,000 per annum"
              value={jobData.salary}
              onChange={(e) => setJobData({ ...jobData, salary: e.target.value })}
            />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 block">Number of Openings</label>
            <Input
              type="number"
              placeholder="e.g. 2"
              min="0"
              className="[&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield]"
              value={jobData.openings}
              onChange={(e) => {
                const value = e.target.value;
                if (value === '' || parseInt(value) >= 0) {
                  setJobData({ ...jobData, openings: value });
                }
              }}
            />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 block">Required Skills</label>
            <div className="space-y-3">
              {/* Selected Skills Tags */}
              {selectedSkills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedSkills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="px-3 py-1 text-sm flex items-center gap-1"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="ml-1 hover:text-red-500 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
              
              {/* Default Skills Options */}
              <div className="flex flex-wrap gap-2">
                {defaultSkills.map((skill) => (
                  <Badge
                    key={skill}
                    variant={selectedSkills.includes(skill) ? "default" : "outline"}
                    className="px-3 py-1 text-sm cursor-pointer hover:bg-primary/50 transition-colors"
                    onClick={() => handleSkillToggle(skill)}
                  >
                    {skill}
                  </Badge>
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
                  <Input
                    placeholder="Enter custom skill"
                    value={customSkill}
                    onChange={(e) => setCustomSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddCustomSkill()}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleAddCustomSkill}
                  >
                    Add
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setShowCustomSkillInput(false);
                      setCustomSkill("");
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 block">Job Description</label>
            <textarea
              className="w-full min-h-[120px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              placeholder="Describe the role, responsibilities, and requirements..."
              value={jobData.description}
              onChange={(e) => setJobData({ ...jobData, description: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 block">Work Mode</label>
              <Select value={jobData.workMode} onValueChange={(value) => setJobData({ ...jobData, workMode: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                  <SelectItem value="onsite">On-site</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 block">Employment Type</label>
              <Select value={jobData.employmentType} onValueChange={(value) => setJobData({ ...jobData, employmentType: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Full-time">Full Time</SelectItem>
                  <SelectItem value="Part-time">Part Time</SelectItem>
                  <SelectItem value="Contract">Contract</SelectItem>
                  <SelectItem value="Internship">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <Button className="w-full" onClick={handleSubmit} disabled={loading}>
          <Plus className="h-4 w-4 mr-2" />
          {loading ? "Creating..." : "Create Job Listing"}
        </Button>
      </div>
    </Modal>
  );
}

// Candidate Profile Popup for Applicant Report
function ApplicantProfilePopup({ isOpen, onClose, applicant, onBack }: { isOpen: boolean; onClose: () => void; applicant: any; onBack?: () => void }) {
  if (!applicant) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Candidate Profile" onBack={onBack}>
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="flex items-start gap-4">
          <Avatar className="h-20 w-20">
            <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
              {applicant.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-semibold">{applicant.name}</h3>
              <Badge className="bg-primary/20 text-primary border-primary/30">{applicant.match}% match</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-2">Senior Software Engineer</p>
            <div className="flex items-center gap-2">
              <Badge className={applicant.status === "Shortlisted" ? "bg-green-500/20 text-green-300 border-green-500/30" : "bg-blue-500/20 text-blue-300 border-blue-500/30"}>
                {applicant.status}
              </Badge>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid gap-4">
          <h4 className="text-sm font-semibold">Contact Information</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-mono uppercase text-muted-foreground">Email</label>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                {applicant.email}
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-mono uppercase text-muted-foreground">Phone</label>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                {applicant.phone}
              </div>
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-mono uppercase text-muted-foreground">Location</label>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              San Francisco, CA
            </div>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="grid gap-4">
          <h4 className="text-sm font-semibold">Professional Summary</h4>
          <p className="text-sm text-muted-foreground">
            {applicant.name} is a highly skilled software engineer with {applicant.experience} of experience in building scalable web applications. 
            Expert in full-stack development with a strong focus on React, Node.js, and cloud technologies. Proven track record of delivering high-quality code and leading technical teams.
          </p>
        </div>

        {/* Skills */}
        <div className="grid gap-4">
          <h4 className="text-sm font-semibold">Technical Skills</h4>
          <div className="flex flex-wrap gap-2">
            {applicant.skills.map((skill: string, idx: number) => (
              <Badge key={idx} variant="secondary" className="text-sm">{skill}</Badge>
            ))}
            <Badge variant="secondary" className="text-sm">AWS</Badge>
            <Badge variant="secondary" className="text-sm">Docker</Badge>
            <Badge variant="secondary" className="text-sm">PostgreSQL</Badge>
            <Badge variant="secondary" className="text-sm">GraphQL</Badge>
          </div>
        </div>

        {/* Experience */}
        <div className="grid gap-4">
          <h4 className="text-sm font-semibold">Work Experience</h4>
          <div className="space-y-3">
            <div className="border-l-2 border-primary pl-4">
              <p className="font-medium text-sm">Senior Software Engineer</p>
              <p className="text-xs text-muted-foreground">TechCorp Inc. • 2021 - Present</p>
              <p className="text-xs text-muted-foreground mt-1">Led development of microservices architecture serving 1M+ users</p>
            </div>
            <div className="border-l-2 border-border pl-4">
              <p className="font-medium text-sm">Full Stack Developer</p>
              <p className="text-xs text-muted-foreground">StartupXYZ • 2018 - 2021</p>
              <p className="text-xs text-muted-foreground mt-1">Built React-based dashboard and Node.js APIs</p>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="grid gap-4">
          <h4 className="text-sm font-semibold">Education</h4>
          <div className="border-l-2 border-border pl-4">
            <p className="font-medium text-sm">B.S. Computer Science</p>
            <p className="text-xs text-muted-foreground">University of California, Berkeley • 2014 - 2018</p>
          </div>
        </div>

        {/* Application Details */}
        <div className="grid gap-4">
          <h4 className="text-sm font-semibold">Application Details</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Applied Date</p>
              <p className="font-medium">{applicant.appliedDate}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Experience Level</p>
              <p className="font-medium">{applicant.experience}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t border-border">
          <Button className="flex-1">
            <Star className="h-4 w-4 mr-2" />
            Shortlist Candidate
          </Button>
          <Button variant="outline" className="flex-1">
            <Mail className="h-4 w-4 mr-2" />
            Send Message
          </Button>
        </div>
      </div>
    </Modal>
  );
}

// Applicant Report Popup
function ApplicantReportPopup({ isOpen, onClose, job, onViewCandidateProfile, onBack }: { isOpen: boolean; onClose: () => void; job: any; onViewCandidateProfile: (applicant: any) => void; onBack?: () => void }) {
  // Generate dummy applicants based on the job
  const dummyApplicants = [
    { id: 1, name: "Sarah Johnson", email: "sarah.j@email.com", phone: "+1 (555) 123-4567", experience: "8 years", skills: ["React", "Node.js", "TypeScript"], status: "Screening", appliedDate: "2024-08-15", match: 92 },
    { id: 2, name: "Michael Chen", email: "m.chen@email.com", phone: "+1 (555) 234-5678", experience: "5 years", skills: ["Python", "Django", "React"], status: "Shortlisted", appliedDate: "2024-08-14", match: 88 },
    { id: 3, name: "Emily Davis", email: "emily.d@email.com", phone: "+1 (555) 345-6789", experience: "6 years", skills: ["Agile", "Strategy", "UX"], status: "Interview", appliedDate: "2024-08-13", match: 85 },
    { id: 4, name: "James Wilson", email: "j.wilson@email.com", phone: "+1 (555) 456-7890", experience: "7 years", skills: ["AWS", "Docker", "Kubernetes"], status: "Screening", appliedDate: "2024-08-12", match: 82 },
    { id: 5, name: "Lisa Anderson", email: "l.anderson@email.com", phone: "+1 (555) 567-8901", experience: "4 years", skills: ["Java", "Spring", "MySQL"], status: "Applied", appliedDate: "2024-08-11", match: 78 },
  ];

  const statusColors: Record<string, string> = {
    "Applied": "bg-blue-500/20 text-blue-300 border-blue-500/30",
    "Screening": "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    "Shortlisted": "bg-purple-500/20 text-purple-300 border-purple-500/30",
    "Interview": "bg-orange-500/20 text-orange-300 border-orange-500/30",
    "Selected": "bg-green-500/20 text-green-300 border-green-500/30",
    "Rejected": "bg-red-500/20 text-red-300 border-red-500/30",
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Applications for ${job?.title || 'Job'}`} onBack={onBack}>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
          <div>
            <p className="text-sm font-medium">{job?.title}</p>
            <p className="text-xs text-muted-foreground">{job?.location}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">{dummyApplicants.length}</p>
            <p className="text-xs text-muted-foreground">Total Applicants</p>
          </div>
        </div>

        <div className="space-y-3">
          {dummyApplicants.map((applicant) => (
            <Card key={applicant.id} className="p-4 hover:border-primary/50 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold">{applicant.name}</h4>
                    <Badge className={statusColors[applicant.status]}>{applicant.status}</Badge>
                    <Badge className="bg-primary/20 text-primary border-primary/30">{applicant.match}% match</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                    <span className="flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      {applicant.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      {applicant.phone}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                    <span className="flex items-center gap-1">
                      <Briefcase className="h-3 w-3" />
                      {applicant.experience}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarDays className="h-3 w-3" />
                      Applied: {applicant.appliedDate}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {applicant.skills.map((skill, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">{skill}</Badge>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Button size="sm" variant="outline" onClick={() => onViewCandidateProfile(applicant)}>
                    View Profile
                  </Button>
                  <Button size="sm">
                    Apply
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-500 hover:text-red-600">
                    Remove
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="border-t border-border pt-4">
          <h4 className="text-sm font-semibold mb-3">Application Summary</h4>
          <div className="grid grid-cols-3 gap-3">
            <Card className="p-3 text-center bg-blue-500/10 border-blue-500/20">
              <div className="text-xl font-bold text-blue-400">1</div>
              <div className="text-xs text-muted-foreground">Applied</div>
            </Card>
            <Card className="p-3 text-center bg-yellow-500/10 border-yellow-500/20">
              <div className="text-xl font-bold text-yellow-400">2</div>
              <div className="text-xs text-muted-foreground">Screening</div>
            </Card>
            <Card className="p-3 text-center bg-purple-500/10 border-purple-500/20">
              <div className="text-xl font-bold text-purple-400">1</div>
              <div className="text-xs text-muted-foreground">Shortlisted</div>
            </Card>
            <Card className="p-3 text-center bg-orange-500/10 border-orange-500/20">
              <div className="text-xl font-bold text-orange-400">1</div>
              <div className="text-xs text-muted-foreground">Interview</div>
            </Card>
            <Card className="p-3 text-center bg-green-500/10 border-green-500/20">
              <div className="text-xl font-bold text-green-400">0</div>
              <div className="text-xs text-muted-foreground">Selected</div>
            </Card>
            <Card className="p-3 text-center bg-red-500/10 border-red-500/20">
              <div className="text-xl font-bold text-red-400">0</div>
              <div className="text-xs text-muted-foreground">Rejected</div>
            </Card>
          </div>
        </div>
      </div>
    </Modal>
  );
}

// My Jobs Popup
function MyJobsPopup({ isOpen, onClose, onViewApplications, onEditJob, onBack }: { isOpen: boolean; onClose: () => void; onViewApplications: (job: any) => void; onEditJob: (job: any) => void; onBack?: () => void }) {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadJobs = async () => {
    setLoading(true);
    // TODO: Replace with local database query
    // const { data, error } = await supabase.from("jobs").select("*").order("created_at", { ascending: false });
    const error = new Error("Local database not implemented");
    const data: any[] = [];

    if (error) {
      console.error("Jobs fetch error:", error.message);
      setJobs([]);
    } else {
      setJobs(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      loadJobs();
    }
  }, [isOpen]);

  const handleDeleteJob = async (jobId: number) => {
    if (!confirm("Are you sure you want to delete this job?")) {
      return;
    }

    // Optimistically remove from UI
    setJobs(prevJobs => prevJobs.filter(job => job.id !== jobId));

    // TODO: Replace with local database delete
    // const { error } = await supabase.from("jobs").delete().eq("id", jobId);
    const error = new Error("Local database not implemented");

    if (error) {
      console.error("Error deleting job:", error);
      alert("Error: " + error.message);
      // Reload jobs if deletion failed
      loadJobs();
    } else {
      alert("Job deleted successfully!");
    }
  };

  const statusColors: Record<string, string> = {
    "active": "bg-green-500/20 text-green-300 border-green-500/30",
    "draft": "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    "closed": "bg-red-500/20 text-red-300 border-red-500/30",
  };

  const formatStatus = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="My Jobs" onBack={onBack}>
      <div className="space-y-4">
        {loading ? (
          <p className="text-center text-sm text-muted-foreground">Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground">No jobs found. Create your first job!</p>
        ) : (
          jobs.map((job) => (
            <Card key={job.id} className="p-4 hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold">{job.title}</h4>
                  <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {job.type}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={statusColors[job.status] || "bg-gray-500/20 text-gray-300 border-gray-500/30"}>
                    {formatStatus(job.status)}
                  </Badge>
                  <Button size="sm" variant="outline" onClick={() => onViewApplications(job)}>
                    View Applications
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => onEditJob(job)}>
                    <Pencil className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDeleteJob(job.id)}>
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </Modal>
  );
}

// Recruiter Profile Popup
function RecruiterProfilePopup({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [currentView, setCurrentView] = useState<"menu" | "profile" | "company">("menu");
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    fullName: "Alex Chen",
    jobTitle: "Senior Technical Recruiter",
    companyName: "TechCorp Inc.",
    email: "alex.chen@techcorp.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/alexchen",
    yearsExperience: "8 years",
    recruiterType: "In-house",
    industries: "Technology, Software, FinTech",
    specializations: "Engineering, Product, Design",
    employmentTypes: "Full-time, Contract"
  });

  const recruiterData = {
    photo: "AC",
    fullName: editData.fullName,
    jobTitle: editData.jobTitle,
    companyName: editData.companyName,
    email: editData.email,
    phone: editData.phone,
    location: editData.location,
    linkedin: editData.linkedin,
    yearsExperience: editData.yearsExperience,
    recruiterType: editData.recruiterType,
    industries: editData.industries.split(", ").filter(i => i.trim()),
    specializations: editData.specializations.split(", ").filter(s => s.trim()),
    employmentTypes: editData.employmentTypes.split(", ").filter(e => e.trim()),
    verificationStatus: "verified",
    stats: {
      activeJobs: 12,
      totalApplications: 348,
      shortlisted: 45,
      hired: 23
    }
  };

  const [isEditingCompany, setIsEditingCompany] = useState(false);
  const [editCompanyData, setEditCompanyData] = useState({
    logo: "TC",
    name: "TechCorp Inc.",
    industry: "Technology",
    companyType: "Public Company",
    size: "500-1000 employees",
    foundedYear: "2010",
    website: "www.techcorp.com",
    email: "careers@techcorp.com",
    phone: "+1 (555) 987-6543",
    address: "123 Innovation Drive, San Francisco, CA 94105",
    description: "TechCorp is a leading technology company specializing in innovative software solutions for enterprises. We are committed to building cutting-edge products that transform how businesses operate in the digital age.",
    hiringStatus: "Actively Hiring",
    departments: "Engineering, Product, Design, Marketing, Sales",
    workMode: "Remote, Hybrid, On-site",
    hiringLocations: "San Francisco, CA, New York, NY, Austin, TX, Remote",
    experienceRange: "2-10 years",
    employmentTypes: "Full-time, Contract, Internship"
  });

  const companyData = {
    logo: editCompanyData.logo,
    name: editCompanyData.name,
    industry: editCompanyData.industry,
    companyType: editCompanyData.companyType,
    size: editCompanyData.size,
    foundedYear: editCompanyData.foundedYear,
    website: editCompanyData.website,
    email: editCompanyData.email,
    phone: editCompanyData.phone,
    address: editCompanyData.address,
    description: editCompanyData.description,
    hiringStatus: editCompanyData.hiringStatus,
    departments: editCompanyData.departments.split(", ").filter(d => d.trim()),
    workMode: editCompanyData.workMode.split(", ").filter(w => w.trim()),
    hiringLocations: editCompanyData.hiringLocations.split(", ").filter(l => l.trim()),
    experienceRange: editCompanyData.experienceRange,
    employmentTypes: editCompanyData.employmentTypes.split(", ").filter(e => e.trim())
  };

  if (currentView === "menu") {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="">
        <div className="text-center space-y-6">
          <Avatar className="h-20 w-20 mx-auto">
            <AvatarFallback className="text-2xl bg-primary text-primary-foreground">{recruiterData.photo}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-xl font-semibold">{recruiterData.fullName}</h3>
            <p className="text-sm text-muted-foreground">{recruiterData.jobTitle}</p>
            <p className="text-xs text-muted-foreground mt-1">{recruiterData.companyName}</p>
          </div>
          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start" onClick={() => setCurrentView("profile")}>
              <User className="h-4 w-4 mr-2" />
              Profile
            </Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => setCurrentView("company")}>
              <Building2 className="h-4 w-4 mr-2" />
              Company Profile
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button variant="destructive" className="w-full justify-start">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </Modal>
    );
  }

  if (currentView === "profile") {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="">
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-2">
            <Button variant="ghost" size="sm" onClick={() => setCurrentView("menu")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            {!isEditing && (
              <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                Edit Profile
              </Button>
            )}
          </div>
          
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-xl bg-primary text-primary-foreground">{recruiterData.photo}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                {isEditing ? (
                  <Input
                    value={editData.fullName}
                    onChange={(e) => setEditData({ ...editData, fullName: e.target.value })}
                    className="text-xl font-semibold h-8"
                  />
                ) : (
                  <h3 className="text-xl font-semibold">{recruiterData.fullName}</h3>
                )}
                {recruiterData.verificationStatus === "verified" && (
                  <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                    <Shield className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
              {isEditing ? (
                <div className="space-y-2 mt-2">
                  <Input
                    value={editData.jobTitle}
                    onChange={(e) => setEditData({ ...editData, jobTitle: e.target.value })}
                    placeholder="Job Title"
                    className="text-sm"
                  />
                  <Input
                    value={editData.companyName}
                    onChange={(e) => setEditData({ ...editData, companyName: e.target.value })}
                    placeholder="Company Name"
                    className="text-xs"
                  />
                </div>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground">{recruiterData.jobTitle}</p>
                  <p className="text-xs text-muted-foreground">{recruiterData.companyName}</p>
                </>
              )}
            </div>
          </div>

          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Email</label>
                {isEditing ? (
                  <Input
                    value={editData.email}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    className="text-sm"
                  />
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    {recruiterData.email}
                  </div>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Phone</label>
                {isEditing ? (
                  <Input
                    value={editData.phone}
                    onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                    className="text-sm"
                  />
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    {recruiterData.phone}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Location</label>
              {isEditing ? (
                <Input
                  value={editData.location}
                  onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                  className="text-sm"
                />
              ) : (
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  {recruiterData.location}
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">LinkedIn</label>
              {isEditing ? (
                <Input
                  value={editData.linkedin}
                  onChange={(e) => setEditData({ ...editData, linkedin: e.target.value })}
                  className="text-sm"
                />
              ) : (
                <div className="flex items-center gap-2 text-sm">
                  <Linkedin className="h-4 w-4 text-muted-foreground" />
                  {recruiterData.linkedin}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Experience</label>
                {isEditing ? (
                  <Input
                    value={editData.yearsExperience}
                    onChange={(e) => setEditData({ ...editData, yearsExperience: e.target.value })}
                    className="text-sm"
                  />
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <CalendarDays className="h-4 w-4 text-muted-foreground" />
                    {recruiterData.yearsExperience}
                  </div>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Recruiter Type</label>
                {isEditing ? (
                  <Select value={editData.recruiterType} onValueChange={(value) => setEditData({ ...editData, recruiterType: value })}>
                    <SelectTrigger className="text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="In-house">In-house</SelectItem>
                      <SelectItem value="Agency">Agency</SelectItem>
                      <SelectItem value="Freelance">Freelance</SelectItem>
                      <SelectItem value="Contract">Contract</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    {recruiterData.recruiterType}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Industries Hiring For</label>
              {isEditing ? (
                <Input
                  value={editData.industries}
                  onChange={(e) => setEditData({ ...editData, industries: e.target.value })}
                  placeholder="Technology, Software, FinTech"
                  className="text-sm"
                />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {recruiterData.industries.map((industry, idx) => (
                    <Badge key={idx} variant="secondary">{industry}</Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Areas of Specialization</label>
              {isEditing ? (
                <Input
                  value={editData.specializations}
                  onChange={(e) => setEditData({ ...editData, specializations: e.target.value })}
                  placeholder="Engineering, Product, Design"
                  className="text-sm"
                />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {recruiterData.specializations.map((spec, idx) => (
                    <Badge key={idx} variant="secondary">{spec}</Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Employment Types</label>
              {isEditing ? (
                <Input
                  value={editData.employmentTypes}
                  onChange={(e) => setEditData({ ...editData, employmentTypes: e.target.value })}
                  placeholder="Full-time, Contract"
                  className="text-sm"
                />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {recruiterData.employmentTypes.map((type, idx) => (
                    <Badge key={idx} variant="secondary">{type}</Badge>
                  ))}
                </div>
              )}
            </div>
          </div>

          {isEditing && (
            <div className="flex gap-2 pt-4 border-t border-border">
              <Button onClick={() => setIsEditing(false)} className="flex-1">
                Save Changes
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          )}

          <div className="border-t border-border pt-4">
            <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Activity Statistics
            </h4>
            <div className="grid grid-cols-4 gap-3">
              <Card className="p-3 text-center bg-primary/5 border-primary/20">
                <div className="text-xl font-bold text-primary">{recruiterData.stats.activeJobs}</div>
                <div className="text-xs text-muted-foreground mt-1">Active Jobs</div>
              </Card>
              <Card className="p-3 text-center bg-primary/5 border-primary/20">
                <div className="text-xl font-bold text-primary">{recruiterData.stats.totalApplications}</div>
                <div className="text-xs text-muted-foreground mt-1">Applications</div>
              </Card>
              <Card className="p-3 text-center bg-primary/5 border-primary/20">
                <div className="text-xl font-bold text-primary">{recruiterData.stats.shortlisted}</div>
                <div className="text-xs text-muted-foreground mt-1">Shortlisted</div>
              </Card>
              <Card className="p-3 text-center bg-primary/5 border-primary/20">
                <div className="text-xl font-bold text-primary">{recruiterData.stats.hired}</div>
                <div className="text-xs text-muted-foreground mt-1">Hired</div>
              </Card>
            </div>
          </div>
        </div>
      </Modal>
    );
  }

  if (currentView === "company") {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="">
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-2">
            <Button variant="ghost" size="sm" onClick={() => setCurrentView("menu")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            {!isEditingCompany && (
              <Button variant="outline" size="sm" onClick={() => setIsEditingCompany(true)}>
                Edit Company
              </Button>
            )}
          </div>
          
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-xl bg-primary text-primary-foreground">{companyData.logo}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                {isEditingCompany ? (
                  <Input
                    value={editCompanyData.name}
                    onChange={(e) => setEditCompanyData({ ...editCompanyData, name: e.target.value })}
                    className="text-xl font-semibold h-8"
                  />
                ) : (
                  <h3 className="text-xl font-semibold">{companyData.name}</h3>
                )}
                {isEditingCompany ? (
                  <Select value={editCompanyData.hiringStatus} onValueChange={(value) => setEditCompanyData({ ...editCompanyData, hiringStatus: value })}>
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Actively Hiring">Actively Hiring</SelectItem>
                      <SelectItem value="Paused">Paused</SelectItem>
                      <SelectItem value="Not Hiring">Not Hiring</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                    {companyData.hiringStatus}
                  </Badge>
                )}
              </div>
              {isEditingCompany ? (
                <Input
                  value={editCompanyData.industry}
                  onChange={(e) => setEditCompanyData({ ...editCompanyData, industry: e.target.value })}
                  placeholder="Industry"
                  className="text-sm mt-2"
                />
              ) : (
                <p className="text-sm text-muted-foreground">{companyData.industry}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Company Type</label>
                {isEditingCompany ? (
                  <Select value={editCompanyData.companyType} onValueChange={(value) => setEditCompanyData({ ...editCompanyData, companyType: value })}>
                    <SelectTrigger className="text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Public Company">Public Company</SelectItem>
                      <SelectItem value="Private Company">Private Company</SelectItem>
                      <SelectItem value="Startup">Startup</SelectItem>
                      <SelectItem value="Non-profit">Non-profit</SelectItem>
                      <SelectItem value="Government">Government</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <Building className="h-4 w-4 text-muted-foreground" />
                    {companyData.companyType}
                  </div>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Company Size</label>
                {isEditingCompany ? (
                  <Select value={editCompanyData.size} onValueChange={(value) => setEditCompanyData({ ...editCompanyData, size: value })}>
                    <SelectTrigger className="text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10 employees">1-10 employees</SelectItem>
                      <SelectItem value="11-50 employees">11-50 employees</SelectItem>
                      <SelectItem value="51-200 employees">51-200 employees</SelectItem>
                      <SelectItem value="201-500 employees">201-500 employees</SelectItem>
                      <SelectItem value="500-1000 employees">500-1000 employees</SelectItem>
                      <SelectItem value="1000+ employees">1000+ employees</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    {companyData.size}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Founded</label>
                {isEditingCompany ? (
                  <Input
                    value={editCompanyData.foundedYear}
                    onChange={(e) => setEditCompanyData({ ...editCompanyData, foundedYear: e.target.value })}
                    className="text-sm"
                  />
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    {companyData.foundedYear}
                  </div>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Website</label>
                {isEditingCompany ? (
                  <Input
                    value={editCompanyData.website}
                    onChange={(e) => setEditCompanyData({ ...editCompanyData, website: e.target.value })}
                    className="text-sm"
                  />
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    {companyData.website}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Company Email</label>
                {isEditingCompany ? (
                  <Input
                    value={editCompanyData.email}
                    onChange={(e) => setEditCompanyData({ ...editCompanyData, email: e.target.value })}
                    className="text-sm"
                  />
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    {companyData.email}
                  </div>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Contact Number</label>
                {isEditingCompany ? (
                  <Input
                    value={editCompanyData.phone}
                    onChange={(e) => setEditCompanyData({ ...editCompanyData, phone: e.target.value })}
                    className="text-sm"
                  />
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    {companyData.phone}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Office Address</label>
              {isEditingCompany ? (
                <Input
                  value={editCompanyData.address}
                  onChange={(e) => setEditCompanyData({ ...editCompanyData, address: e.target.value })}
                  className="text-sm"
                />
              ) : (
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  {companyData.address}
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Company Description</label>
              {isEditingCompany ? (
                <textarea
                  className="w-full min-h-[100px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  value={editCompanyData.description}
                  onChange={(e) => setEditCompanyData({ ...editCompanyData, description: e.target.value })}
                  placeholder="Company description..."
                />
              ) : (
                <p className="text-sm text-muted-foreground leading-relaxed">{companyData.description}</p>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Departments Hiring</label>
              {isEditingCompany ? (
                <Input
                  value={editCompanyData.departments}
                  onChange={(e) => setEditCompanyData({ ...editCompanyData, departments: e.target.value })}
                  placeholder="Engineering, Product, Design, Marketing, Sales"
                  className="text-sm"
                />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {companyData.departments.map((dept, idx) => (
                    <Badge key={idx} variant="secondary">{dept}</Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Work Mode</label>
              {isEditingCompany ? (
                <Input
                  value={editCompanyData.workMode}
                  onChange={(e) => setEditCompanyData({ ...editCompanyData, workMode: e.target.value })}
                  placeholder="Remote, Hybrid, On-site"
                  className="text-sm"
                />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {companyData.workMode.map((mode, idx) => (
                    <Badge key={idx} variant="secondary">{mode}</Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Hiring Locations</label>
              {isEditingCompany ? (
                <Input
                  value={editCompanyData.hiringLocations}
                  onChange={(e) => setEditCompanyData({ ...editCompanyData, hiringLocations: e.target.value })}
                  placeholder="San Francisco, CA, New York, NY, Austin, TX, Remote"
                  className="text-sm"
                />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {companyData.hiringLocations.map((location, idx) => (
                    <Badge key={idx} variant="secondary">{location}</Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Experience Range</label>
                {isEditingCompany ? (
                  <Input
                    value={editCompanyData.experienceRange}
                    onChange={(e) => setEditCompanyData({ ...editCompanyData, experienceRange: e.target.value })}
                    className="text-sm"
                  />
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    {companyData.experienceRange}
                  </div>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Employment Types</label>
                {isEditingCompany ? (
                  <Input
                    value={editCompanyData.employmentTypes}
                    onChange={(e) => setEditCompanyData({ ...editCompanyData, employmentTypes: e.target.value })}
                    placeholder="Full-time, Contract, Internship"
                    className="text-sm"
                  />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {companyData.employmentTypes.map((type, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">{type}</Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {isEditingCompany && (
            <div className="flex gap-2 pt-4 border-t border-border">
              <Button onClick={() => setIsEditingCompany(false)} className="flex-1">
                Save Changes
              </Button>
              <Button variant="outline" onClick={() => setIsEditingCompany(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          )}
        </div>
      </Modal>
    );
  }

  return null;
}

// Candidate Detail Popup
function CandidateDetailPopup({ isOpen, onClose, candidate }: { isOpen: boolean; onClose: () => void; candidate: any }) {
  if (!candidate) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="text-xl bg-primary text-primary-foreground">
              {candidate.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-semibold">{candidate.name}</h3>
              <Badge className="bg-primary/20 text-primary border-primary/30">{candidate.match}% match</Badge>
            </div>
            <p className="text-sm text-muted-foreground">{candidate.role}</p>
            <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {candidate.location}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="h-3 w-3" />
                {candidate.experience}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                Available immediately
              </span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-2">Skills</h4>
          <div className="flex flex-wrap gap-2">
            {candidate.skills.map((skill: string, idx: number) => (
              <Badge key={idx} variant="secondary">{skill}</Badge>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button className="w-full">
            <Users className="h-4 w-4 mr-2" />
            Contact Candidate
          </Button>
          <Button variant="outline" className="w-full">
            <Star className="h-4 w-4 mr-2" />
            Shortlist
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export const Route = createFileRoute("/recruiter")({
  head: () => ({ meta: [{ title: "Recruiter Console — TalentGrid" }] }),
  component: RecruiterShell,
});

function RecruiterShell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isLeaf = pathname !== "/recruiter";
  
  // Popup states
  const [talentSearchOpen, setTalentSearchOpen] = useState(false);
  const [postJobOpen, setPostJobOpen] = useState(false);
  const [myJobsOpen, setMyJobsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const [candidateDetailOpen, setCandidateDetailOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [applicantReportOpen, setApplicantReportOpen] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState<any>(null);
  const [applicantProfileOpen, setApplicantProfileOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<any>(null);

  const handleTalentSearchClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setTalentSearchOpen(true);
    setMobileMenuOpen(false);
  };

  const handlePostJobClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setPostJobOpen(true);
    setMobileMenuOpen(false);
  };

  const handleMyJobsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMyJobsOpen(true);
    setMobileMenuOpen(false);
  };

  const handleProfileClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setProfileOpen(true);
    setMobileMenuOpen(false);
  };

  const handleViewCandidate = (candidate: any) => {
    setSelectedCandidate(candidate);
    setCandidateDetailOpen(true);
  };

  const handleViewApplications = (job: any) => {
    setSelectedJob(job);
    setApplicantReportOpen(true);
  };

  const handleViewApplicantProfile = (applicant: any) => {
    setSelectedApplicant(applicant);
    setApplicantProfileOpen(true);
  };

  const handleEditJob = (job: any) => {
    setEditingJob(job);
    setPostJobOpen(true);
    setMyJobsOpen(false); // Close My Jobs popup when opening edit
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground font-bold text-sm">T</div>
            <span className="font-semibold">TalentGrid <span className="text-muted-foreground font-normal">· Recruiter</span></span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <button 
              onClick={handleTalentSearchClick}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Talent Search
            </button>
            <button 
              onClick={handlePostJobClick}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Create a Job
            </button>
            <button 
              onClick={handleMyJobsClick}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              My Jobs
            </button>
            <button 
              onClick={handleProfileClick}
              className="size-8 rounded-full bg-secondary grid place-items-center text-xs font-semibold hover:bg-secondary/80 transition-colors"
            >
              AC
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-md hover:bg-secondary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-foreground transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-full h-0.5 bg-foreground transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-full h-0.5 bg-foreground transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-card p-4 space-y-2">
            <button 
              onClick={handleTalentSearchClick}
              className="w-full text-left px-4 py-3 rounded-md hover:bg-secondary transition-colors text-sm"
            >
              Talent Search
            </button>
            <button 
              onClick={handlePostJobClick}
              className="w-full text-left px-4 py-3 rounded-md hover:bg-secondary transition-colors text-sm"
            >
              Create a Job
            </button>
            <button 
              onClick={handleMyJobsClick}
              className="w-full text-left px-4 py-3 rounded-md hover:bg-secondary transition-colors text-sm"
            >
              My Jobs
            </button>
            <button 
              onClick={handleProfileClick}
              className="w-full text-left px-4 py-3 rounded-md hover:bg-secondary transition-colors text-sm"
            >
              Profile
            </button>
          </div>
        )}
      </header>
      
      {isLeaf ? <Outlet /> : <TalentSearch />}
      
      {/* Popups */}
      <TalentSearchPopup 
        isOpen={talentSearchOpen} 
        onClose={() => setTalentSearchOpen(false)} 
        onViewCandidate={handleViewCandidate}
      />
      <PostJobPopup isOpen={postJobOpen} onClose={() => { setPostJobOpen(false); setEditingJob(null); }} editingJob={editingJob} onBack={() => { setPostJobOpen(false); setEditingJob(null); if (editingJob) setMyJobsOpen(true); }} />
      <MyJobsPopup isOpen={myJobsOpen} onClose={() => setMyJobsOpen(false)} onViewApplications={handleViewApplications} onEditJob={handleEditJob} onBack={() => setMyJobsOpen(false)} />
      <ApplicantReportPopup 
        isOpen={applicantReportOpen} 
        onClose={() => setApplicantReportOpen(false)} 
        job={selectedJob}
        onViewCandidateProfile={handleViewApplicantProfile}
        onBack={() => setApplicantReportOpen(false)}
      />
      <RecruiterProfilePopup isOpen={profileOpen} onClose={() => setProfileOpen(false)} />
      <CandidateDetailPopup 
        isOpen={candidateDetailOpen} 
        onClose={() => setCandidateDetailOpen(false)} 
        candidate={selectedCandidate}
      />
      <ApplicantProfilePopup 
        isOpen={applicantProfileOpen} 
        onClose={() => setApplicantProfileOpen(false)} 
        applicant={selectedApplicant}
        onBack={() => setApplicantProfileOpen(false)}
      />
    </div>
  );
}

function TalentSearch() {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState<string>("");

  useEffect(() => {
    const loadCandidates = async () => {
      setLoading(true);
      // TODO: Replace with local database query
      // const { data, error } = await supabase.from("candidates").select("*").order("created_at", { ascending: false });
      const error = new Error("Local database not implemented");
      const data: any[] = [];

      if (error) {
        console.error("Candidate fetch error:", error.message);
        setCandidates([]);
      } else {
        setCandidates(data || []);
      }

      setLoading(false);
    };

    loadCandidates();
  }, []);

  const maskEmail = (email?: string) => {
    if (!email) return "n/a";
    const [name, domain] = email.split("@");
    return `${name?.slice(0, 1) || ""}***@${domain || "gmail.com"}`;
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">Recruiter Console</p>
          <h1 className="text-3xl font-semibold tracking-tight">Talent Discovery</h1>
        </div>
        <div className="text-xs text-muted-foreground font-mono">{candidates.length} candidates indexed</div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <ActionCard title="Post New Mandate" description="Create a new job listing for your next role." action="Create a Job" href="/recruiter/post-job" />
        <ActionCard title="Search Talent" description="Filter verified candidates by skills, city, and experience." action="Search now" href="/recruiter" />
      </div>

      <div className="mt-8 grid md:grid-cols-4 gap-3 p-3 bg-card ring-1 ring-border rounded-xl">
        <input 
          className="px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none md:col-span-2" 
          placeholder="Keywords / Skills (e.g. Python, Sales)" 
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <select className="px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm text-muted-foreground">
          <option>Any Experience</option><option>1 year</option><option>2 years</option><option>3 years</option><option>4 years</option><option>5 years</option>
        </select>
        <select className="px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none">
          <option>District</option>
          <option>Ariyalur</option>
          <option>Chengalpattu</option>
          <option>Chennai</option>
          <option>Coimbatore</option>
          <option>Cuddalore</option>
          <option>Dharmapuri</option>
          <option>Dindigul</option>
          <option>Erode</option>
          <option>Kallakurichi</option>
          <option>Kanchipuram</option>
          <option>Kanniyakumari</option>
          <option>Karur</option>
          <option>Krishnagiri</option>
          <option>Madurai</option>
          <option>Mayiladuthurai</option>
          <option>Nagapattinam</option>
          <option>Namakkal</option>
          <option>Nilgiris</option>
          <option>Perambalur</option>
          <option>Pudukkottai</option>
          <option>Ramanathapuram</option>
          <option>Ranipet</option>
          <option>Salem</option>
          <option>Sivaganga</option>
          <option>Tenkasi</option>
          <option>Thanjavur</option>
          <option>Theni</option>
          <option>Thoothukudi</option>
          <option>Tiruchirappalli</option>
          <option>Tirunelveli</option>
          <option>Tirupathur</option>
          <option>Tiruppur</option>
          <option>Tiruvallur</option>
          <option>Tiruvannamalai</option>
          <option>Tiruvarur</option>
          <option>Vellore</option>
          <option>Viluppuram</option>
          <option>Virudhunagar</option>
        </select>
        <div className="md:col-span-4 flex gap-3">
          <button className="flex-1 px-6 py-2.5 bg-primary text-primary-foreground rounded-md text-sm font-semibold">Apply Filters</button>
          <button className="flex-1 px-6 py-2.5 bg-secondary text-secondary-foreground rounded-md text-sm font-semibold hover:bg-secondary/80 transition-colors">Clear Filters</button>
        </div>
      </div>

      {/* Skill Tags */}
      <div className="mt-4">
        <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">Popular Skills</p>
        <div className="flex flex-wrap gap-2">
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, Python` : "Python")}
          >Python</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, Java` : "Java")}
          >Java</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, AWS` : "AWS")}
          >AWS</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, Cloud Engineer` : "Cloud Engineer")}
          >Cloud Engineer</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, React` : "React")}
          >React</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, Node.js` : "Node.js")}
          >Node.js</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, TypeScript` : "TypeScript")}
          >TypeScript</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, JavaScript` : "JavaScript")}
          >JavaScript</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, Docker` : "Docker")}
          >Docker</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, Kubernetes` : "Kubernetes")}
          >Kubernetes</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, DevOps` : "DevOps")}
          >DevOps</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, Machine Learning` : "Machine Learning")}
          >Machine Learning</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, Data Science` : "Data Science")}
          >Data Science</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, SQL` : "SQL")}
          >SQL</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, PostgreSQL` : "PostgreSQL")}
          >PostgreSQL</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, MongoDB` : "MongoDB")}
          >MongoDB</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, GraphQL` : "GraphQL")}
          >GraphQL</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, Linux` : "Linux")}
          >Linux</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, Git` : "Git")}
          >Git</button>
          <button 
            className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-medium hover:bg-primary/20 transition-colors"
            onClick={() => setSearchInput(prev => prev ? `${prev}, CI/CD` : "CI/CD")}
          >CI/CD</button>
        </div>
      </div>

      <div className="mt-6 bg-card ring-1 ring-border rounded-xl overflow-hidden">
        {loading ? (
          <p className="p-6 text-center text-sm text-muted-foreground">Loading candidate records from database...</p>
        ) : candidates.length === 0 ? (
          <p className="p-6 text-center text-sm text-muted-foreground">No candidate profiles found in the database.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground bg-secondary/50">
              <tr>
                <th className="px-6 py-3">Candidate</th>
                <th className="px-6 py-3">Skills</th>
                <th className="px-6 py-3">Phone</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Views</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {candidates.map((c, idx) => (
                <tr key={c.id || idx} className="hover:bg-secondary/30">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-9 rounded-full bg-secondary grid place-items-center text-[10px] font-mono text-muted-foreground">#{String(c.id ?? idx + 1).slice(-2)}</div>
                      <div>
                        <p className="font-medium">{c.full_name || `Candidate #${c.id ?? idx + 1}`}</p>
                        <p className="text-xs text-muted-foreground">{c.title || "Candidate"} {c.experience ? `· ${c.experience} yrs` : ""}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {Array.isArray(c.skills) && c.skills.length > 0 ? (
                        c.skills.slice(0, 3).map((skill: string, sIdx: number) => (
                          <Badge key={`${skill}-${sIdx}`} variant="secondary" className="text-[10px] font-mono px-2 py-0.5">{skill}</Badge>
                          )
                        )
                      ) : (
                        <Badge variant="secondary" className="text-[10px] font-mono px-2 py-0.5">No skills</Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{c.phone || "No phone"}</td>
                  <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{maskEmail(c.email)}</td>
                  <td className="px-6 py-4 font-mono">{c.views || 0}</td>
                  <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                    <button className="px-3 py-1.5 bg-primary text-primary-foreground rounded text-[11px] font-semibold">Unlock</button>
                    <button className="px-3 py-1.5 ring-1 ring-border rounded text-[11px] font-semibold">Download CV</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

function ActionCard({ title, description, action, href }: { title: string; description: string; action: string; href: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary">Action</p>
      <h3 className="mt-3 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      <Link to={href as any} className="mt-4 inline-block rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">
        {action}
      </Link>
    </div>
  );
}