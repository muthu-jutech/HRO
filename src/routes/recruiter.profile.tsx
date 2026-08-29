import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/recruiter/profile")({
  head: () => ({ meta: [{ title: "Recruiter Profile — TalentGrid" }] }),
  component: RecruiterProfile,
});

// Types for our data structures
interface HiringPreferences {
  job_categories: string[];
  required_skills: string[];
  candidate_experience_level: string;
  hiring_location: string[];
  job_type: string;
  work_mode: string;
  salary_range: string;
}

interface ProfessionalLinks {
  linkedin: string;
  company_website: string;
  other_links: string[];
}

function RecruiterProfile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [editMode, setEditMode] = useState(false);
  const [editSection, setEditSection] = useState<string | null>(null);

  // Form state for different sections
  const [basicInfo, setBasicInfo] = useState({
    full_name: "",
    email: "",
    phone: "",
    location: "",
    job_title: "",
    recruiter_type: "",
    recruitment_experience: "",
    specialization: "",
  });

  const [industries, setIndustries] = useState<string[]>([]);
  const [newIndustry, setNewIndustry] = useState("");
  const [hiringLocations, setHiringLocations] = useState<string[]>([]);

  const [companyInfo, setCompanyInfo] = useState({
    company_name: "",
    company_website: "",
    company_industry: "",
    company_size: "",
    company_location: "",
    company_description: "",
  });

  const [aboutRecruiter, setAboutRecruiter] = useState("");

  const [hiringPreferences, setHiringPreferences] = useState<HiringPreferences>({
    job_categories: [],
    required_skills: [],
    candidate_experience_level: "",
    hiring_location: [],
    job_type: "",
    work_mode: "",
    salary_range: "",
  });

  const [newJobCategory, setNewJobCategory] = useState("");
  const [newRequiredSkill, setNewRequiredSkill] = useState("");

  const [professionalLinks, setProfessionalLinks] = useState<ProfessionalLinks>({
    linkedin: "",
    company_website: "",
    other_links: [],
  });

  const [newOtherLink, setNewOtherLink] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    setLoading(true);
    
    // Get user from localStorage
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;

    if (!user) {
      navigate({ to: "/login" });
      return;
    }

    // Get recruiter from Supabase
    const { data, error } = await supabase
      .from('recruiters')
      .select('*')
      .eq('id', user.id)
      .single();

    if (data && !error) {
      setProfile(data);
      // Populate form state
      setBasicInfo({
        full_name: data.full_name || "",
        email: data.email || "",
        phone: data.phone || "",
        location: data.location || "",
        job_title: data.job_title || "",
        recruiter_type: data.recruiter_type || "",
        recruitment_experience: data.recruitment_experience || "",
        specialization: data.specialization || "",
      });
      setIndustries(Array.isArray(data.industries) ? data.industries : []);
      setHiringLocations(Array.isArray(data.hiring_locations) ? data.hiring_locations : []);
      setCompanyInfo({
        company_name: data.company_name || "",
        company_website: data.company_website || "",
        company_industry: data.company_industry || "",
        company_size: data.company_size || "",
        company_location: data.company_location || "",
        company_description: data.company_description || "",
      });
      setAboutRecruiter(data.about_recruiter || "");
      setHiringPreferences(data.hiring_preferences || hiringPreferences);
      setProfessionalLinks(data.professional_links || professionalLinks);
    }

    setLoading(false);
  };

  const calculateProfileCompletion = () => {
    if (!profile) return 0;
    return profile.profile_completion || 0;
  };

  const handleSave = async (section: string) => {
    setSaving(true);
    try {
      const updateData: any = {};

      switch (section) {
        case "basic":
          Object.assign(updateData, basicInfo);
          updateData.industries = industries;
          updateData.hiring_locations = hiringLocations;
          break;
        case "company":
          Object.assign(updateData, companyInfo);
          break;
        case "about":
          updateData.about_recruiter = aboutRecruiter;
          break;
        case "hiring":
          updateData.hiring_preferences = hiringPreferences;
          break;
        case "links":
          updateData.professional_links = professionalLinks;
          break;
      }

      // TODO: Replace with local database update
      // const { error } = await supabase
      //   .from("recruiters")
      //   .update(updateData)
      //   .eq("id", profile.id);
      const error = new Error("Local database not implemented");

      if (error) throw error;

      // Recalculate profile completion
      // TODO: Replace with local database logic
      // const { data: completionData } = await supabase.rpc('calculate_recruiter_profile_completion', { 
      //   recruiter_id: profile.id 
      // });
      const completionData = null;
      
      if (completionData) {
        // await supabase.from("recruiters").update({ profile_completion: completionData }).eq("id", profile.id);
      }

      await loadProfile();
      setEditMode(false);
      setEditSection(null);
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Save error:", error);
      alert("Failed to save profile: " + (error as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const addIndustry = () => {
    if (newIndustry.trim() && !industries.includes(newIndustry.trim())) {
      setIndustries([...industries, newIndustry.trim()]);
      setNewIndustry("");
    }
  };

  const removeIndustry = (industry: string) => {
    setIndustries(industries.filter((ind) => ind !== industry));
  };

  const removeHiringLocation = (location: string) => {
    setHiringLocations(hiringLocations.filter((loc) => loc !== location));
  };

  const addJobCategory = () => {
    if (newJobCategory.trim() && !hiringPreferences.job_categories.includes(newJobCategory.trim())) {
      setHiringPreferences({
        ...hiringPreferences,
        job_categories: [...hiringPreferences.job_categories, newJobCategory.trim()]
      });
      setNewJobCategory("");
    }
  };

  const removeJobCategory = (category: string) => {
    setHiringPreferences({
      ...hiringPreferences,
      job_categories: hiringPreferences.job_categories.filter((cat) => cat !== category)
    });
  };

  const addRequiredSkill = () => {
    if (newRequiredSkill.trim() && !hiringPreferences.required_skills.includes(newRequiredSkill.trim())) {
      setHiringPreferences({
        ...hiringPreferences,
        required_skills: [...hiringPreferences.required_skills, newRequiredSkill.trim()]
      });
      setNewRequiredSkill("");
    }
  };

  const removeRequiredSkill = (skill: string) => {
    setHiringPreferences({
      ...hiringPreferences,
      required_skills: hiringPreferences.required_skills.filter((s) => s !== skill)
    });
  };

  const removeHiringPrefLocation = (location: string) => {
    setHiringPreferences({
      ...hiringPreferences,
      hiring_location: hiringPreferences.hiring_location.filter((loc) => loc !== location)
    });
  };

  const addOtherLink = () => {
    if (newOtherLink.trim() && !professionalLinks.other_links.includes(newOtherLink.trim())) {
      setProfessionalLinks({
        ...professionalLinks,
        other_links: [...professionalLinks.other_links, newOtherLink.trim()]
      });
      setNewOtherLink("");
    }
  };

  const removeOtherLink = (link: string) => {
    setProfessionalLinks({
      ...professionalLinks,
      other_links: professionalLinks.other_links.filter((l) => l !== link)
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <p className="text-muted-foreground">Loading profile...</p>
      </div>
    );
  }

  const completion = calculateProfileCompletion();
  const verificationStatus = profile?.verification_status || "pending";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground font-bold text-sm">T</div>
            <span className="font-semibold">TalentGrid</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link to="/recruiter" className="text-muted-foreground hover:text-foreground">Talent Search</Link>
            <Link to="/recruiter/post-job" className="text-muted-foreground hover:text-foreground">Create a Job</Link>
            <Link to="/recruiter/profile" className="font-semibold">Profile</Link>
            <Link to="/recruiter" className="text-muted-foreground hover:text-foreground">My Jobs</Link>
            <Avatar className="size-8">
              <AvatarImage src={profile?.profile_photo} />
              <AvatarFallback>{profile?.company_name?.charAt(0)?.toUpperCase() ?? "R"}</AvatarFallback>
            </Avatar>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          <div className="flex-shrink-0">
            <Avatar className="size-24">
              <AvatarImage src={profile?.profile_photo} />
              <AvatarFallback className="text-2xl">{profile?.company_name?.charAt(0)?.toUpperCase() ?? "R"}</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex-grow">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold">{profile?.company_name || "Complete your profile"}</h1>
              <Badge variant={
                verificationStatus === "verified" ? "default" :
                verificationStatus === "rejected" ? "destructive" : "secondary"
              }>
                {verificationStatus}
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">{profile?.full_name || "Add your name"}</p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <Progress value={completion} className="w-32" />
                <span className="text-sm font-medium">{completion}%</span>
              </div>
              {completion < 100 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setActiveTab("overview");
                    setEditMode(true);
                    setEditSection("basic");
                  }}
                >
                  Complete your profile
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Profile Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-7">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="personal">Personal</TabsTrigger>
            <TabsTrigger value="professional">Professional</TabsTrigger>
            <TabsTrigger value="company">Company</TabsTrigger>
            <TabsTrigger value="hiring">Hiring</TabsTrigger>
            <TabsTrigger value="verification">Verification</TabsTrigger>
            <TabsTrigger value="links">Links</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Profile Overview</CardTitle>
                  {!editMode || editSection !== "basic" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("basic");
                      }}
                    >
                      Edit Profile
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditMode(false);
                          setEditSection(null);
                          loadProfile();
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("basic")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {editMode && editSection === "basic" ? (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Full Name</Label>
                      <Input
                        value={basicInfo.full_name}
                        onChange={(e) => setBasicInfo({ ...basicInfo, full_name: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input
                        type="email"
                        value={basicInfo.email}
                        onChange={(e) => setBasicInfo({ ...basicInfo, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Phone</Label>
                      <Input
                        value={basicInfo.phone}
                        onChange={(e) => setBasicInfo({ ...basicInfo, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Location</Label>
                      <Input
                        value={basicInfo.location}
                        onChange={(e) => setBasicInfo({ ...basicInfo, location: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Job Title</Label>
                      <Input
                        value={basicInfo.job_title}
                        onChange={(e) => setBasicInfo({ ...basicInfo, job_title: e.target.value })}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Full Name</p>
                      <p className="font-medium">{profile?.full_name || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">{profile?.email || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium">{profile?.phone || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium">{profile?.location || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Job Title</p>
                      <p className="font-medium">{profile?.job_title || "Not set"}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Verification Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Badge variant={
                    verificationStatus === "verified" ? "default" :
                    verificationStatus === "rejected" ? "destructive" : "secondary"
                  } className="text-sm">
                    {verificationStatus.charAt(0).toUpperCase() + verificationStatus.slice(1)}
                  </Badge>
                  <p className="text-sm text-muted-foreground">
                    {verificationStatus === "verified" 
                      ? "Your recruiter account has been verified and approved." 
                      : verificationStatus === "rejected"
                      ? "Your recruiter account verification was rejected. Please contact support."
                      : "Your recruiter account is pending verification by admin."}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Personal Details Tab */}
          <TabsContent value="personal" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Personal Details</CardTitle>
                  {!editMode || editSection !== "basic" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("basic");
                        setActiveTab("personal");
                      }}
                    >
                      Edit
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditMode(false);
                          setEditSection(null);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("basic")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editMode && editSection === "basic" ? (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Recruiter Type</Label>
                      <Select
                        value={basicInfo.recruiter_type}
                        onValueChange={(value) => setBasicInfo({ ...basicInfo, recruiter_type: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select recruiter type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="corporate">Corporate Recruiter</SelectItem>
                          <SelectItem value="freelance">Freelance Recruiter</SelectItem>
                          <SelectItem value="agency">Agency Recruiter</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Recruitment Experience</Label>
                      <Select
                        value={basicInfo.recruitment_experience}
                        onValueChange={(value) => setBasicInfo({ ...basicInfo, recruitment_experience: value })}
                      >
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
                    <div className="md:col-span-2">
                      <Label>Specialization</Label>
                      <Input
                        value={basicInfo.specialization}
                        onChange={(e) => setBasicInfo({ ...basicInfo, specialization: e.target.value })}
                        placeholder="e.g., Tech recruitment, Executive search, Healthcare"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Recruiter Type</p>
                      <p className="font-medium">{profile?.recruiter_type || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Recruitment Experience</p>
                      <p className="font-medium">{profile?.recruitment_experience || "Not set"}</p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-sm text-muted-foreground">Specialization</p>
                      <p className="font-medium">{profile?.specialization || "Not set"}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Professional Details Tab */}
          <TabsContent value="professional" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Professional Details</CardTitle>
                  {!editMode || editSection !== "basic" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("basic");
                        setActiveTab("professional");
                      }}
                    >
                      Edit
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditMode(false);
                          setEditSection(null);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("basic")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {editMode && editSection === "basic" ? (
                  <div className="space-y-4">
                    <div>
                      <Label>Industries</Label>
                      <div className="flex gap-2 mt-2">
                        <Input
                          placeholder="Add industry (e.g., Technology, Healthcare)"
                          value={newIndustry}
                          onChange={(e) => setNewIndustry(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && addIndustry()}
                        />
                        <Button onClick={addIndustry}>Add</Button>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {industries.map((industry, index) => (
                          <Badge key={index} variant="secondary" className="flex items-center gap-2">
                            {industry}
                            <button
                              onClick={() => removeIndustry(industry)}
                              className="ml-1 text-xs hover:text-destructive"
                            >
                              ×
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label>Hiring Locations</Label>
                      <div className="flex gap-2 mt-2">
                        <Select
                          value=""
                          onValueChange={(value) => {
                            if (value && !hiringLocations.includes(value)) {
                              setHiringLocations([...hiringLocations, value]);
                            }
                          }}
                        >
                          <SelectTrigger className="flex-1">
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
                      <div className="flex flex-wrap gap-2 mt-2">
                        {hiringLocations.map((location, index) => (
                          <Badge key={index} variant="secondary" className="flex items-center gap-2">
                            {location}
                            <button
                              onClick={() => removeHiringLocation(location)}
                              className="ml-1 text-xs hover:text-destructive"
                            >
                              ×
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Industries</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {industries.length > 0 ? (
                          industries.map((industry, index) => (
                            <Badge key={index} variant="secondary">
                              {industry}
                            </Badge>
                          ))
                        ) : (
                          <p className="text-muted-foreground">No industries added yet.</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Hiring Locations</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {hiringLocations.length > 0 ? (
                          hiringLocations.map((location, index) => (
                            <Badge key={index} variant="secondary">
                              {location}
                            </Badge>
                          ))
                        ) : (
                          <p className="text-muted-foreground">No hiring locations added yet.</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Company Details Tab */}
          <TabsContent value="company" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Company Details</CardTitle>
                  {!editMode || editSection !== "company" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("company");
                      }}
                    >
                      Edit Company
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditMode(false);
                          setEditSection(null);
                          setCompanyInfo({
                            company_name: profile?.company_name || "",
                            company_website: profile?.company_website || "",
                            company_industry: profile?.company_industry || "",
                            company_size: profile?.company_size || "",
                            company_location: profile?.company_location || "",
                            company_description: profile?.company_description || "",
                          });
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("company")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editMode && editSection === "company" ? (
                  <div className="space-y-4">
                    <div>
                      <Label>Company Name</Label>
                      <Input
                        value={companyInfo.company_name}
                        onChange={(e) => setCompanyInfo({ ...companyInfo, company_name: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Company Website</Label>
                      <Input
                        value={companyInfo.company_website}
                        onChange={(e) => setCompanyInfo({ ...companyInfo, company_website: e.target.value })}
                        placeholder="https://..."
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Company Industry</Label>
                        <Input
                          value={companyInfo.company_industry}
                          onChange={(e) => setCompanyInfo({ ...companyInfo, company_industry: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Company Size</Label>
                        <Select
                          value={companyInfo.company_size}
                          onValueChange={(value) => setCompanyInfo({ ...companyInfo, company_size: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select company size" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1-10">1-10 employees</SelectItem>
                            <SelectItem value="11-50">11-50 employees</SelectItem>
                            <SelectItem value="51-200">51-200 employees</SelectItem>
                            <SelectItem value="201-500">201-500 employees</SelectItem>
                            <SelectItem value="501-1000">501-1000 employees</SelectItem>
                            <SelectItem value="1000+">1000+ employees</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label>Company Location</Label>
                      <Input
                        value={companyInfo.company_location}
                        onChange={(e) => setCompanyInfo({ ...companyInfo, company_location: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Company Description</Label>
                      <Textarea
                        value={companyInfo.company_description}
                        onChange={(e) => setCompanyInfo({ ...companyInfo, company_description: e.target.value })}
                        rows={4}
                        placeholder="Describe your company..."
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Company Name</p>
                      <p className="font-medium">{profile?.company_name || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Company Website</p>
                      {profile?.company_website ? (
                        <Button variant="link" asChild className="p-0">
                          <a href={profile.company_website} target="_blank" rel="noopener noreferrer">
                            {profile.company_website}
                          </a>
                        </Button>
                      ) : (
                        <p className="font-medium">Not set</p>
                      )}
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Company Industry</p>
                        <p className="font-medium">{profile?.company_industry || "Not set"}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Company Size</p>
                        <p className="font-medium">{profile?.company_size || "Not set"}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Company Location</p>
                      <p className="font-medium">{profile?.company_location || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Company Description</p>
                      <p className="font-medium">{profile?.company_description || "Not set"}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Hiring Preferences Tab */}
          <TabsContent value="hiring" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Hiring Preferences</CardTitle>
                  {!editMode || editSection !== "hiring" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("hiring");
                      }}
                    >
                      Edit Preferences
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditMode(false);
                          setEditSection(null);
                          setHiringPreferences(profile?.hiring_preferences || hiringPreferences);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("hiring")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editMode && editSection === "hiring" ? (
                  <div className="space-y-4">
                    <div>
                      <Label>Job Categories</Label>
                      <div className="flex gap-2 mt-2">
                        <Input
                          placeholder="Add job category (e.g., Engineering, Design)"
                          value={newJobCategory}
                          onChange={(e) => setNewJobCategory(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && addJobCategory()}
                        />
                        <Button onClick={addJobCategory}>Add</Button>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {hiringPreferences.job_categories.map((category, index) => (
                          <Badge key={index} variant="secondary" className="flex items-center gap-2">
                            {category}
                            <button
                              onClick={() => removeJobCategory(category)}
                              className="ml-1 text-xs hover:text-destructive"
                            >
                              ×
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label>Required Skills</Label>
                      <div className="flex gap-2 mt-2">
                        <Input
                          placeholder="Add required skill (e.g., Python, React)"
                          value={newRequiredSkill}
                          onChange={(e) => setNewRequiredSkill(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && addRequiredSkill()}
                        />
                        <Button onClick={addRequiredSkill}>Add</Button>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {hiringPreferences.required_skills.map((skill, index) => (
                          <Badge key={index} variant="secondary" className="flex items-center gap-2">
                            {skill}
                            <button
                              onClick={() => removeRequiredSkill(skill)}
                              className="ml-1 text-xs hover:text-destructive"
                            >
                              ×
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Candidate Experience Level</Label>
                        <Select
                          value={hiringPreferences.candidate_experience_level}
                          onValueChange={(value) => setHiringPreferences({ ...hiringPreferences, candidate_experience_level: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select experience level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 year</SelectItem>
                            <SelectItem value="2">2 years</SelectItem>
                            <SelectItem value="3">3 years</SelectItem>
                            <SelectItem value="4">4 years</SelectItem>
                            <SelectItem value="5">5 years</SelectItem>
                            <SelectItem value="any">Any Level</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Job Type</Label>
                        <Select
                          value={hiringPreferences.job_type}
                          onValueChange={(value) => setHiringPreferences({ ...hiringPreferences, job_type: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select job type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="full-time">Full-time</SelectItem>
                            <SelectItem value="part-time">Part-time</SelectItem>
                            <SelectItem value="contract">Contract</SelectItem>
                            <SelectItem value="internship">Internship</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Work Mode</Label>
                        <Select
                          value={hiringPreferences.work_mode}
                          onValueChange={(value) => setHiringPreferences({ ...hiringPreferences, work_mode: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select work mode" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="remote">Remote</SelectItem>
                            <SelectItem value="hybrid">Hybrid</SelectItem>
                            <SelectItem value="on-site">On-site</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Salary Range</Label>
                        <Input
                          value={hiringPreferences.salary_range}
                          onChange={(e) => setHiringPreferences({ ...hiringPreferences, salary_range: e.target.value })}
                          placeholder="e.g., $80,000 - $120,000"
                        />
                      </div>
                    </div>
                    <div>
                      <Label>Hiring Locations</Label>
                      <div className="flex gap-2 mt-2">
                        <Select
                          value=""
                          onValueChange={(value) => {
                            if (value && !hiringPreferences.hiring_location.includes(value)) {
                              setHiringPreferences({
                                ...hiringPreferences,
                                hiring_location: [...hiringPreferences.hiring_location, value]
                              });
                            }
                          }}
                        >
                          <SelectTrigger className="flex-1">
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
                      <div className="flex flex-wrap gap-2 mt-2">
                        {hiringPreferences.hiring_location.map((location, index) => (
                          <Badge key={index} variant="secondary" className="flex items-center gap-2">
                            {location}
                            <button
                              onClick={() => removeHiringPrefLocation(location)}
                              className="ml-1 text-xs hover:text-destructive"
                            >
                              ×
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Job Categories</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {hiringPreferences.job_categories.length > 0 ? (
                          hiringPreferences.job_categories.map((category, index) => (
                            <Badge key={index} variant="secondary">
                              {category}
                            </Badge>
                          ))
                        ) : (
                          <p className="text-muted-foreground">No job categories specified.</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Required Skills</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {hiringPreferences.required_skills.length > 0 ? (
                          hiringPreferences.required_skills.map((skill, index) => (
                            <Badge key={index} variant="secondary">
                              {skill}
                            </Badge>
                          ))
                        ) : (
                          <p className="text-muted-foreground">No required skills specified.</p>
                        )}
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Candidate Experience Level</p>
                        <p className="font-medium">{hiringPreferences.candidate_experience_level || "Not set"}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Job Type</p>
                        <p className="font-medium">{hiringPreferences.job_type || "Not set"}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Work Mode</p>
                        <p className="font-medium">{hiringPreferences.work_mode || "Not set"}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Salary Range</p>
                        <p className="font-medium">{hiringPreferences.salary_range || "Not set"}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Hiring Locations</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {hiringPreferences.hiring_location.length > 0 ? (
                          hiringPreferences.hiring_location.map((location, index) => (
                            <Badge key={index} variant="secondary">
                              {location}
                            </Badge>
                          ))
                        ) : (
                          <p className="text-muted-foreground">No hiring locations specified.</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Verification Tab */}
          <TabsContent value="verification" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Verification Status</CardTitle>
                <CardDescription>Your account verification status and information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Badge variant={
                      verificationStatus === "verified" ? "default" :
                      verificationStatus === "rejected" ? "destructive" : "secondary"
                    } className="text-sm">
                      {verificationStatus.charAt(0).toUpperCase() + verificationStatus.slice(1)}
                    </Badge>
                    <p className="text-sm text-muted-foreground">
                      {verificationStatus === "verified" 
                        ? "Your recruiter account has been verified and approved. You have full access to all platform features." 
                        : verificationStatus === "rejected"
                        ? "Your recruiter account verification was rejected. Please contact support for more information."
                        : "Your recruiter account is currently pending verification by our admin team. This process typically takes 1-2 business days."}
                    </p>
                  </div>
                  
                  {verificationStatus === "pending" && (
                    <div className="bg-secondary/50 p-4 rounded-lg">
                      <p className="text-sm font-medium">What happens next?</p>
                      <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                        <li>• Our admin team will review your company information</li>
                        <li>• You'll receive an email once verification is complete</li>
                        <li>• Approved recruiters can post jobs and access candidate profiles</li>
                      </ul>
                    </div>
                  )}

                  <div className="border-t pt-4">
                    <p className="text-sm font-medium">Account Details</p>
                    <div className="grid md:grid-cols-2 gap-4 mt-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Account ID</p>
                        <p className="text-sm font-mono">{profile?.id?.slice(0, 8)}...</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Status</p>
                        <p className="text-sm">{profile?.status || "pending"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Created</p>
                        <p className="text-sm">{new Date(profile?.created_at).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Last Updated</p>
                        <p className="text-sm">{new Date(profile?.updated_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Professional Links Tab */}
          <TabsContent value="links" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Professional Links</CardTitle>
                  {!editMode || editSection !== "links" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("links");
                      }}
                    >
                      Edit Links
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditMode(false);
                          setEditSection(null);
                          setProfessionalLinks(profile?.professional_links || professionalLinks);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("links")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editMode && editSection === "links" ? (
                  <div className="space-y-4">
                    <div>
                      <Label>LinkedIn</Label>
                      <Input
                        value={professionalLinks.linkedin}
                        onChange={(e) => setProfessionalLinks({ ...professionalLinks, linkedin: e.target.value })}
                        placeholder="https://linkedin.com/in/..."
                      />
                    </div>
                    <div>
                      <Label>Company Website</Label>
                      <Input
                        value={professionalLinks.company_website}
                        onChange={(e) => setProfessionalLinks({ ...professionalLinks, company_website: e.target.value })}
                        placeholder="https://..."
                      />
                    </div>
                    <div>
                      <Label>Other Professional Links</Label>
                      <div className="flex gap-2 mt-2">
                        <Input
                          placeholder="Add professional link"
                          value={newOtherLink}
                          onChange={(e) => setNewOtherLink(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && addOtherLink()}
                        />
                        <Button onClick={addOtherLink}>Add</Button>
                      </div>
                      <div className="space-y-2 mt-2">
                        {professionalLinks.other_links.map((link, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Input value={link} disabled className="flex-1" />
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => removeOtherLink(link)}
                            >
                              Remove
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {professionalLinks.linkedin && (
                      <Button variant="link" asChild className="p-0">
                        <a href={professionalLinks.linkedin} target="_blank" rel="noopener noreferrer">
                          LinkedIn
                        </a>
                      </Button>
                    )}
                    {professionalLinks.company_website && (
                      <Button variant="link" asChild className="p-0">
                        <a href={professionalLinks.company_website} target="_blank" rel="noopener noreferrer">
                          Company Website
                        </a>
                      </Button>
                    )}
                    {professionalLinks.other_links.map((link, index) => (
                      <Button key={index} variant="link" asChild className="p-0">
                        <a href={link} target="_blank" rel="noopener noreferrer">
                          {link}
                        </a>
                      </Button>
                    ))}
                    {!professionalLinks.linkedin && !professionalLinks.company_website && professionalLinks.other_links.length === 0 && (
                      <p className="text-muted-foreground">No professional links added yet.</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>About Recruiter</CardTitle>
                  {!editMode || editSection !== "about" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("about");
                      }}
                    >
                      Edit About
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditMode(false);
                          setEditSection(null);
                          setAboutRecruiter(profile?.about_recruiter || "");
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("about")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editMode && editSection === "about" ? (
                  <Textarea
                    value={aboutRecruiter}
                    onChange={(e) => setAboutRecruiter(e.target.value)}
                    placeholder="Describe your recruitment experience and specialization..."
                    rows={6}
                  />
                ) : (
                  <p className="text-muted-foreground">{aboutRecruiter || "No information added yet."}</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}