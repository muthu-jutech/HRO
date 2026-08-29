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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/candidate/profile")({
  head: () => ({ meta: [{ title: "Candidate Profile — TalentGrid" }] }),
  component: CandidateProfile,
});

// Types for our data structures
interface Education {
  id?: string;
  degree: string;
  institution: string;
  specialization: string;
  start_year: string;
  end_year: string;
  grade: string;
}

interface Experience {
  id?: string;
  company: string;
  job_title: string;
  start_date: string;
  end_date: string;
  currently_working: boolean;
  responsibilities: string;
  description: string;
}

interface Certification {
  id?: string;
  name: string;
  issuing_organization: string;
  issue_date: string;
  certificate_url: string;
}

interface Project {
  id?: string;
  name: string;
  description: string;
  technologies_used: string;
  project_url: string;
  github_url: string;
}

interface CareerPreferences {
  preferred_job_title: string;
  preferred_location: string;
  expected_salary: string;
  job_type: string;
  work_mode: string;
  notice_period: string;
  willing_to_relocate: boolean;
}

interface SocialLinks {
  linkedin: string;
  github: string;
  portfolio: string;
  website: string;
}

function CandidateProfile() {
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
    professional_title: "",
    total_experience: "",
    current_salary: "",
    expected_salary: "",
    notice_period: "",
    preferred_job_location: "",
    job_type: "",
    work_mode: "",
  });

  const [aboutMe, setAboutMe] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState("");
  const [education, setEducation] = useState<Education[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [careerPreferences, setCareerPreferences] = useState<CareerPreferences>({
    preferred_job_title: "",
    preferred_location: "",
    expected_salary: "",
    job_type: "",
    work_mode: "",
    notice_period: "",
    willing_to_relocate: false,
  });
  const [socialLinks, setSocialLinks] = useState<SocialLinks>({
    linkedin: "",
    github: "",
    portfolio: "",
    website: "",
  });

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

    // Get candidate from Supabase
    const { data, error } = await supabase
      .from('candidates')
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
        location: data.city || "",
        professional_title: data.professional_title || "",
        total_experience: data.total_experience || "",
        current_salary: data.current_salary || "",
        expected_salary: data.expected_salary || "",
        notice_period: data.notice_period || "",
        preferred_job_location: data.preferred_job_location || "",
        job_type: data.job_type || "",
        work_mode: data.work_mode || "",
      });
      setAboutMe(data.about_me || "");
      setSkills(Array.isArray(data.skills) ? data.skills : []);
      setEducation(Array.isArray(data.education) ? data.education : []);
      setExperience(Array.isArray(data.work_experience) ? data.work_experience : []);
      setCertifications(Array.isArray(data.certifications) ? data.certifications : []);
      setProjects(Array.isArray(data.projects) ? data.projects : []);
      setCareerPreferences(data.career_preferences || careerPreferences);
      setSocialLinks(data.social_links || socialLinks);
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
          updateData.city = basicInfo.location;
          break;
        case "about":
          updateData.about_me = aboutMe;
          break;
        case "skills":
          updateData.skills = skills;
          break;
        case "education":
          updateData.education = education;
          break;
        case "experience":
          updateData.work_experience = experience;
          break;
        case "certifications":
          updateData.certifications = certifications;
          break;
        case "projects":
          updateData.projects = projects;
          break;
        case "career":
          updateData.career_preferences = careerPreferences;
          break;
        case "social":
          updateData.social_links = socialLinks;
          break;
      }

      // Update candidate in Supabase
      const { error: updateError } = await supabase
        .from('candidates')
        .update(updateData)
        .eq('id', profile.id);

      if (updateError) {
        throw updateError;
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

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove));
  };

  const addEducation = () => {
    setEducation([
      ...education,
      {
        degree: "",
        institution: "",
        specialization: "",
        start_year: "",
        end_year: "",
        grade: "",
      },
    ]);
  };

  const updateEducation = (index: number, field: keyof Education, value: string) => {
    const updated = [...education];
    updated[index] = { ...updated[index], [field]: value };
    setEducation(updated);
  };

  const removeEducation = (index: number) => {
    setEducation(education.filter((_, i) => i !== index));
  };

  const addExperience = () => {
    setExperience([
      ...experience,
      {
        company: "",
        job_title: "",
        start_date: "",
        end_date: "",
        currently_working: false,
        responsibilities: "",
        description: "",
      },
    ]);
  };

  const updateExperience = (index: number, field: keyof Experience, value: string | boolean) => {
    const updated = [...experience];
    updated[index] = { ...updated[index], [field]: value };
    setExperience(updated);
  };

  const removeExperience = (index: number) => {
    setExperience(experience.filter((_, i) => i !== index));
  };

  const addCertification = () => {
    setCertifications([
      ...certifications,
      {
        name: "",
        issuing_organization: "",
        issue_date: "",
        certificate_url: "",
      },
    ]);
  };

  const updateCertification = (index: number, field: keyof Certification, value: string) => {
    const updated = [...certifications];
    updated[index] = { ...updated[index], [field]: value };
    setCertifications(updated);
  };

  const removeCertification = (index: number) => {
    setCertifications(certifications.filter((_, i) => i !== index));
  };

  const addProject = () => {
    setProjects([
      ...projects,
      {
        name: "",
        description: "",
        technologies_used: "",
        project_url: "",
        github_url: "",
      },
    ]);
  };

  const updateProject = (index: number, field: keyof Project, value: string) => {
    const updated = [...projects];
    updated[index] = { ...updated[index], [field]: value };
    setProjects(updated);
  };

  const removeProject = (index: number) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <p className="text-muted-foreground">Loading profile...</p>
      </div>
    );
  }

  const completion = calculateProfileCompletion();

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
            <Link to="/candidate" className="text-muted-foreground hover:text-foreground">Dashboard</Link>
            <Link to="/candidate/profile" className="font-semibold">Profile</Link>
            <Link to="/jobs" className="text-muted-foreground hover:text-foreground">Jobs</Link>
            <Avatar className="size-8">
              <AvatarImage src={profile?.profile_photo} />
              <AvatarFallback>{profile?.full_name?.charAt(0)?.toUpperCase() ?? "U"}</AvatarFallback>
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
              <AvatarFallback className="text-2xl">{profile?.full_name?.charAt(0)?.toUpperCase() ?? "U"}</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex-grow">
            <h1 className="text-3xl font-bold">{profile?.full_name || "Complete your profile"}</h1>
            <p className="text-muted-foreground mt-1">{profile?.professional_title || "Add your professional title"}</p>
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
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-9">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="personal">Personal</TabsTrigger>
            <TabsTrigger value="professional">Professional</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="resume">Resume</TabsTrigger>
            <TabsTrigger value="certifications">Certifications</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="career">Career</TabsTrigger>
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
                      <Label>Professional Title</Label>
                      <Input
                        value={basicInfo.professional_title}
                        onChange={(e) => setBasicInfo({ ...basicInfo, professional_title: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Total Experience</Label>
                      <Select
                        value={basicInfo.total_experience}
                        onValueChange={(value) => setBasicInfo({ ...basicInfo, total_experience: value })}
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
                      <p className="font-medium">{profile?.city || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Professional Title</p>
                      <p className="font-medium">{profile?.professional_title || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Experience</p>
                      <p className="font-medium">{profile?.total_experience || "Not set"}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>About Me</CardTitle>
                  {!editMode || editSection !== "about" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("about");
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
                    value={aboutMe}
                    onChange={(e) => setAboutMe(e.target.value)}
                    placeholder="Write a professional summary about yourself..."
                    rows={6}
                  />
                ) : (
                  <p className="text-muted-foreground">{profile?.about_me || "No professional summary added yet."}</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Skills</CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setActiveTab("skills");
                    }}
                  >
                    Manage Skills
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.length > 0 ? (
                    skills.map((skill, index) => (
                      <Badge key={index} variant="secondary">
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-muted-foreground">No skills added yet.</p>
                  )}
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
                      <Label>Date of Birth</Label>
                      <Input
                        type="date"
                        value={basicInfo.date_of_birth}
                        onChange={(e) => setBasicInfo({ ...basicInfo, date_of_birth: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Gender</Label>
                      <Select
                        value={basicInfo.gender}
                        onValueChange={(value) => setBasicInfo({ ...basicInfo, gender: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                          <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Current Job Title</Label>
                      <Input
                        value={basicInfo.current_job_title}
                        onChange={(e) => setBasicInfo({ ...basicInfo, current_job_title: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Current Company</Label>
                      <Input
                        value={basicInfo.current_company}
                        onChange={(e) => setBasicInfo({ ...basicInfo, current_company: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Current Salary</Label>
                      <Input
                        value={basicInfo.current_salary}
                        onChange={(e) => setBasicInfo({ ...basicInfo, current_salary: e.target.value })}
                        placeholder="e.g., $80,000"
                      />
                    </div>
                    <div>
                      <Label>Expected Salary</Label>
                      <Input
                        value={basicInfo.expected_salary}
                        onChange={(e) => setBasicInfo({ ...basicInfo, expected_salary: e.target.value })}
                        placeholder="e.g., $100,000"
                      />
                    </div>
                    <div>
                      <Label>Notice Period</Label>
                      <Select
                        value={basicInfo.notice_period}
                        onValueChange={(value) => setBasicInfo({ ...basicInfo, notice_period: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select notice period" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediate</SelectItem>
                          <SelectItem value="15-days">15 days</SelectItem>
                          <SelectItem value="1-month">1 month</SelectItem>
                          <SelectItem value="2-months">2 months</SelectItem>
                          <SelectItem value="3-months">3 months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Date of Birth</p>
                      <p className="font-medium">{profile?.date_of_birth || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Gender</p>
                      <p className="font-medium">{profile?.gender || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Current Job Title</p>
                      <p className="font-medium">{profile?.current_job_title || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Current Company</p>
                      <p className="font-medium">{profile?.current_company || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Current Salary</p>
                      <p className="font-medium">{profile?.current_salary || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Expected Salary</p>
                      <p className="font-medium">{profile?.expected_salary || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Notice Period</p>
                      <p className="font-medium">{profile?.notice_period || "Not set"}</p>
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
              <CardContent>
                {editMode && editSection === "basic" ? (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Preferred Job Location</Label>
                      <Select
                        value={basicInfo.preferred_job_location}
                        onValueChange={(value) => setBasicInfo({ ...basicInfo, preferred_job_location: value })}
                      >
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
                      <Label>Job Type</Label>
                      <Select
                        value={basicInfo.job_type}
                        onValueChange={(value) => setBasicInfo({ ...basicInfo, job_type: value })}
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
                        value={basicInfo.work_mode}
                        onValueChange={(value) => setBasicInfo({ ...basicInfo, work_mode: value })}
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
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Preferred Job Location</p>
                      <p className="font-medium">{profile?.preferred_job_location || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Job Type</p>
                      <p className="font-medium">{profile?.job_type || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Work Mode</p>
                      <p className="font-medium">{profile?.work_mode || "Not set"}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Skills</CardTitle>
                  {!editMode || editSection !== "skills" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("skills");
                      }}
                    >
                      Edit Skills
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditMode(false);
                          setEditSection(null);
                          setSkills(profile?.skills || []);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("skills")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editMode && editSection === "skills" ? (
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add a skill (e.g., Python, React)"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && addSkill()}
                      />
                      <Button onClick={addSkill}>Add</Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="flex items-center gap-2">
                          {skill}
                          <button
                            onClick={() => removeSkill(skill)}
                            className="ml-1 text-xs hover:text-destructive"
                          >
                            ×
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {skills.length > 0 ? (
                      skills.map((skill, index) => (
                        <Badge key={index} variant="secondary">
                          {skill}
                        </Badge>
                      ))
                    ) : (
                      <p className="text-muted-foreground">No skills added yet.</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Experience Tab */}
          <TabsContent value="experience" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Work Experience</CardTitle>
                  {!editMode || editSection !== "experience" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("experience");
                      }}
                    >
                      Edit Experience
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditMode(false);
                          setEditSection(null);
                          setExperience(profile?.work_experience || []);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("experience")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {editMode && editSection === "experience" && (
                  <Button onClick={addExperience} variant="outline" size="sm">
                    + Add Experience
                  </Button>
                )}
                {experience.map((exp, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      {editMode && editSection === "experience" ? (
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <h4 className="font-medium">Experience #{index + 1}</h4>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => removeExperience(index)}
                            >
                              Remove
                            </Button>
                          </div>
                          <div className="grid md:grid-cols-2 gap-3">
                            <div>
                              <Label>Company</Label>
                              <Input
                                value={exp.company}
                                onChange={(e) => updateExperience(index, "company", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Job Title</Label>
                              <Input
                                value={exp.job_title}
                                onChange={(e) => updateExperience(index, "job_title", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Start Date</Label>
                              <Input
                                type="date"
                                value={exp.start_date}
                                onChange={(e) => updateExperience(index, "start_date", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>End Date</Label>
                              <Input
                                type="date"
                                value={exp.end_date}
                                onChange={(e) => updateExperience(index, "end_date", e.target.value)}
                                disabled={exp.currently_working}
                              />
                            </div>
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                id={`currently-working-${index}`}
                                checked={exp.currently_working}
                                onChange={(e) => updateExperience(index, "currently_working", e.target.checked)}
                                className="h-4 w-4"
                              />
                              <Label htmlFor={`currently-working-${index}`} className="cursor-pointer">Currently Working</Label>
                            </div>
                          </div>
                          <div>
                            <Label>Responsibilities</Label>
                            <Textarea
                              value={exp.responsibilities}
                              onChange={(e) => updateExperience(index, "responsibilities", e.target.value)}
                              rows={3}
                            />
                          </div>
                          <div>
                            <Label>Description</Label>
                            <Textarea
                              value={exp.description}
                              onChange={(e) => updateExperience(index, "description", e.target.value)}
                              rows={3}
                            />
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-medium">{exp.job_title}</h4>
                              <p className="text-sm text-muted-foreground">{exp.company}</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {exp.start_date} - {exp.currently_working ? "Present" : exp.end_date}
                              </p>
                            </div>
                          </div>
                          {exp.responsibilities && (
                            <div className="mt-3">
                              <p className="text-sm font-medium">Responsibilities:</p>
                              <p className="text-sm text-muted-foreground">{exp.responsibilities}</p>
                            </div>
                          )}
                          {exp.description && (
                            <div className="mt-3">
                              <p className="text-sm text-muted-foreground">{exp.description}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
                {experience.length === 0 && !editMode && (
                  <p className="text-muted-foreground">No work experience added yet.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Education Tab */}
          <TabsContent value="education" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Education</CardTitle>
                  {!editMode || editSection !== "education" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("education");
                      }}
                    >
                      Edit Education
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditMode(false);
                          setEditSection(null);
                          setEducation(profile?.education || []);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("education")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {editMode && editSection === "education" && (
                  <Button onClick={addEducation} variant="outline" size="sm">
                    + Add Education
                  </Button>
                )}
                {education.map((edu, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      {editMode && editSection === "education" ? (
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <h4 className="font-medium">Education #{index + 1}</h4>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => removeEducation(index)}
                            >
                              Remove
                            </Button>
                          </div>
                          <div className="grid md:grid-cols-2 gap-3">
                            <div>
                              <Label>Degree</Label>
                              <Input
                                value={edu.degree}
                                onChange={(e) => updateEducation(index, "degree", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Institution</Label>
                              <Input
                                value={edu.institution}
                                onChange={(e) => updateEducation(index, "institution", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Specialization</Label>
                              <Input
                                value={edu.specialization}
                                onChange={(e) => updateEducation(index, "specialization", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Grade/CGPA</Label>
                              <Input
                                value={edu.grade}
                                onChange={(e) => updateEducation(index, "grade", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Start Year</Label>
                              <Input
                                type="number"
                                value={edu.start_year}
                                onChange={(e) => updateEducation(index, "start_year", e.target.value)}
                                placeholder="e.g., 2018"
                              />
                            </div>
                            <div>
                              <Label>End Year</Label>
                              <Input
                                type="number"
                                value={edu.end_year}
                                onChange={(e) => updateEducation(index, "end_year", e.target.value)}
                                placeholder="e.g., 2022"
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <h4 className="font-medium">{edu.degree}</h4>
                          <p className="text-sm text-muted-foreground">{edu.institution}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {edu.specialization} • {edu.start_year} - {edu.end_year}
                          </p>
                          {edu.grade && (
                            <p className="text-xs text-muted-foreground mt-1">Grade: {edu.grade}</p>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
                {education.length === 0 && !editMode && (
                  <p className="text-muted-foreground">No education added yet.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Resume Tab */}
          <TabsContent value="resume" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Resume</CardTitle>
                <CardDescription>Upload and manage your resume</CardDescription>
              </CardHeader>
              <CardContent>
                {profile?.resume_url ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Resume Uploaded</p>
                        <p className="text-sm text-muted-foreground">Your resume is live for recruiters</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <a href={profile.resume_url} target="_blank" rel="noopener noreferrer">
                            View
                          </a>
                        </Button>
                        <Button variant="outline" size="sm" asChild>
                          <a href={profile.resume_url} download>
                            Download
                          </a>
                        </Button>
                      </div>
                    </div>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="sm">
                          Replace Resume
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Replace Resume?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will remove your current resume. You'll need to upload a new one.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={async () => {
                            updateCandidate(profile.id, { resume_url: null });
                            await loadProfile();
                          }}>
                            Remove Current
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                ) : (
                  <div className="border-2 border-dashed rounded-lg p-8 text-center">
                    <p className="text-muted-foreground mb-4">Upload your resume (PDF, DOC, DOCX)</p>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          // For now, we'll just store a placeholder URL
                          // TODO: Replace with local file storage
                          const resumeUrl = `/uploads/${file.name}`;
                          updateCandidate(profile.id, { resume_url: resumeUrl });
                          await loadProfile();
                        }
                      }}
                      className="hidden"
                      id="resume-upload"
                    />
                    <label htmlFor="resume-upload">
                      <Button asChild>
                        <span>Upload Resume</span>
                      </Button>
                    </label>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Certifications Tab */}
          <TabsContent value="certifications" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Certifications</CardTitle>
                  {!editMode || editSection !== "certifications" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("certifications");
                      }}
                    >
                      Edit Certifications
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditMode(false);
                          setEditSection(null);
                          setCertifications(profile?.certifications || []);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("certifications")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {editMode && editSection === "certifications" && (
                  <Button onClick={addCertification} variant="outline" size="sm">
                    + Add Certification
                  </Button>
                )}
                {certifications.map((cert, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      {editMode && editSection === "certifications" ? (
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <h4 className="font-medium">Certification #{index + 1}</h4>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => removeCertification(index)}
                            >
                              Remove
                            </Button>
                          </div>
                          <div className="grid md:grid-cols-2 gap-3">
                            <div>
                              <Label>Certification Name</Label>
                              <Input
                                value={cert.name}
                                onChange={(e) => updateCertification(index, "name", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Issuing Organization</Label>
                              <Input
                                value={cert.issuing_organization}
                                onChange={(e) => updateCertification(index, "issuing_organization", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Issue Date</Label>
                              <Input
                                type="date"
                                value={cert.issue_date}
                                onChange={(e) => updateCertification(index, "issue_date", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Certificate URL</Label>
                              <Input
                                value={cert.certificate_url}
                                onChange={(e) => updateCertification(index, "certificate_url", e.target.value)}
                                placeholder="https://..."
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <h4 className="font-medium">{cert.name}</h4>
                          <p className="text-sm text-muted-foreground">{cert.issuing_organization}</p>
                          <p className="text-xs text-muted-foreground mt-1">Issued: {cert.issue_date}</p>
                          {cert.certificate_url && (
                            <Button variant="link" size="sm" asChild className="mt-2 p-0">
                              <a href={cert.certificate_url} target="_blank" rel="noopener noreferrer">
                                View Certificate
                              </a>
                            </Button>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
                {certifications.length === 0 && !editMode && (
                  <p className="text-muted-foreground">No certifications added yet.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Projects</CardTitle>
                  {!editMode || editSection !== "projects" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("projects");
                      }}
                    >
                      Edit Projects
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditMode(false);
                          setEditSection(null);
                          setProjects(profile?.projects || []);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("projects")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {editMode && editSection === "projects" && (
                  <Button onClick={addProject} variant="outline" size="sm">
                    + Add Project
                  </Button>
                )}
                {projects.map((project, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      {editMode && editSection === "projects" ? (
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <h4 className="font-medium">Project #{index + 1}</h4>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => removeProject(index)}
                            >
                              Remove
                            </Button>
                          </div>
                          <div className="grid md:grid-cols-2 gap-3">
                            <div className="md:col-span-2">
                              <Label>Project Name</Label>
                              <Input
                                value={project.name}
                                onChange={(e) => updateProject(index, "name", e.target.value)}
                              />
                            </div>
                            <div className="md:col-span-2">
                              <Label>Description</Label>
                              <Textarea
                                value={project.description}
                                onChange={(e) => updateProject(index, "description", e.target.value)}
                                rows={3}
                              />
                            </div>
                            <div>
                              <Label>Technologies Used</Label>
                              <Input
                                value={project.technologies_used}
                                onChange={(e) => updateProject(index, "technologies_used", e.target.value)}
                                placeholder="e.g., React, Node.js, MongoDB"
                              />
                            </div>
                            <div>
                              <Label>Project URL</Label>
                              <Input
                                value={project.project_url}
                                onChange={(e) => updateProject(index, "project_url", e.target.value)}
                                placeholder="https://..."
                              />
                            </div>
                            <div className="md:col-span-2">
                              <Label>GitHub URL</Label>
                              <Input
                                value={project.github_url}
                                onChange={(e) => updateProject(index, "github_url", e.target.value)}
                                placeholder="https://github.com/..."
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <h4 className="font-medium">{project.name}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                          {project.technologies_used && (
                            <p className="text-xs text-muted-foreground mt-2">
                              <span className="font-medium">Technologies:</span> {project.technologies_used}
                            </p>
                          )}
                          <div className="flex gap-2 mt-3">
                            {project.project_url && (
                              <Button variant="link" size="sm" asChild className="p-0">
                                <a href={project.project_url} target="_blank" rel="noopener noreferrer">
                                  Live Demo
                                </a>
                              </Button>
                            )}
                            {project.github_url && (
                              <Button variant="link" size="sm" asChild className="p-0">
                                <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                                  GitHub
                                </a>
                              </Button>
                            )}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
                {projects.length === 0 && !editMode && (
                  <p className="text-muted-foreground">No projects added yet.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Career Preferences Tab */}
          <TabsContent value="career" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Career Preferences</CardTitle>
                  {!editMode || editSection !== "career" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("career");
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
                          setCareerPreferences(profile?.career_preferences || careerPreferences);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("career")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editMode && editSection === "career" ? (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Preferred Job Title</Label>
                      <Input
                        value={careerPreferences.preferred_job_title}
                        onChange={(e) => setCareerPreferences({ ...careerPreferences, preferred_job_title: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Preferred Location</Label>
                      <Input
                        value={careerPreferences.preferred_location}
                        onChange={(e) => setCareerPreferences({ ...careerPreferences, preferred_location: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Expected Salary</Label>
                      <Input
                        value={careerPreferences.expected_salary}
                        onChange={(e) => setCareerPreferences({ ...careerPreferences, expected_salary: e.target.value })}
                        placeholder="e.g., $100,000"
                      />
                    </div>
                    <div>
                      <Label>Job Type</Label>
                      <Select
                        value={careerPreferences.job_type}
                        onValueChange={(value) => setCareerPreferences({ ...careerPreferences, job_type: value })}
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
                        value={careerPreferences.work_mode}
                        onValueChange={(value) => setCareerPreferences({ ...careerPreferences, work_mode: value })}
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
                      <Label>Notice Period</Label>
                      <Select
                        value={careerPreferences.notice_period}
                        onValueChange={(value) => setCareerPreferences({ ...careerPreferences, notice_period: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select notice period" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediate</SelectItem>
                          <SelectItem value="15-days">15 days</SelectItem>
                          <SelectItem value="1-month">1 month</SelectItem>
                          <SelectItem value="2-months">2 months</SelectItem>
                          <SelectItem value="3-months">3 months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="willing-to-relocate"
                        checked={careerPreferences.willing_to_relocate}
                        onChange={(e) => setCareerPreferences({ ...careerPreferences, willing_to_relocate: e.target.checked })}
                        className="h-4 w-4"
                      />
                      <Label htmlFor="willing-to-relocate" className="cursor-pointer">Willing to Relocate</Label>
                    </div>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Preferred Job Title</p>
                      <p className="font-medium">{careerPreferences.preferred_job_title || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Preferred Location</p>
                      <p className="font-medium">{careerPreferences.preferred_location || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Expected Salary</p>
                      <p className="font-medium">{careerPreferences.expected_salary || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Job Type</p>
                      <p className="font-medium">{careerPreferences.job_type || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Work Mode</p>
                      <p className="font-medium">{careerPreferences.work_mode || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Notice Period</p>
                      <p className="font-medium">{careerPreferences.notice_period || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Willing to Relocate</p>
                      <p className="font-medium">{careerPreferences.willing_to_relocate ? "Yes" : "No"}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Social Links</CardTitle>
                  {!editMode || editSection !== "social" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditMode(true);
                        setEditSection("social");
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
                          setSocialLinks(profile?.social_links || socialLinks);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSave("social")}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editMode && editSection === "social" ? (
                  <div className="space-y-4">
                    <div>
                      <Label>LinkedIn</Label>
                      <Input
                        value={socialLinks.linkedin}
                        onChange={(e) => setSocialLinks({ ...socialLinks, linkedin: e.target.value })}
                        placeholder="https://linkedin.com/in/..."
                      />
                    </div>
                    <div>
                      <Label>GitHub</Label>
                      <Input
                        value={socialLinks.github}
                        onChange={(e) => setSocialLinks({ ...socialLinks, github: e.target.value })}
                        placeholder="https://github.com/..."
                      />
                    </div>
                    <div>
                      <Label>Portfolio</Label>
                      <Input
                        value={socialLinks.portfolio}
                        onChange={(e) => setSocialLinks({ ...socialLinks, portfolio: e.target.value })}
                        placeholder="https://..."
                      />
                    </div>
                    <div>
                      <Label>Website</Label>
                      <Input
                        value={socialLinks.website}
                        onChange={(e) => setSocialLinks({ ...socialLinks, website: e.target.value })}
                        placeholder="https://..."
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {socialLinks.linkedin && (
                      <Button variant="link" asChild className="p-0">
                        <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                          LinkedIn
                        </a>
                      </Button>
                    )}
                    {socialLinks.github && (
                      <Button variant="link" asChild className="p-0">
                        <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">
                          GitHub
                        </a>
                      </Button>
                    )}
                    {socialLinks.portfolio && (
                      <Button variant="link" asChild className="p-0">
                        <a href={socialLinks.portfolio} target="_blank" rel="noopener noreferrer">
                          Portfolio
                        </a>
                      </Button>
                    )}
                    {socialLinks.website && (
                      <Button variant="link" asChild className="p-0">
                        <a href={socialLinks.website} target="_blank" rel="noopener noreferrer">
                          Website
                        </a>
                      </Button>
                    )}
                    {!socialLinks.linkedin && !socialLinks.github && !socialLinks.portfolio && !socialLinks.website && (
                      <p className="text-muted-foreground">No social links added yet.</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}