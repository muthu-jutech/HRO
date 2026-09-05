import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { 
  Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from "@/components/ui/select";
import { 
  User, Briefcase, FileText, Bookmark, Star, Bell, Settings, 
  Search, MapPin, IndianRupee, Clock, CheckCircle, XCircle, 
  Download, Upload, ChevronRight, Plus, Filter, LogOut,
  Building, Calendar, Mail, Phone, Linkedin, Github, Globe,
  GraduationCap, Award, Target, Home, Building2, X, Loader
} from "lucide-react";

export const Route = createFileRoute("/candidate")({
  beforeLoad: async () => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      window.location.href = '/login';
      return;
    }
    const user = JSON.parse(userStr);
    if (user.role !== 'candidate') {
      window.location.href = '/login';
      return;
    }
  },
  head: () => ({ meta: [{ title: "Candidate Dashboard — TalentGrid" }] }),
  component: CandidateDashboard,
  ssr: false, // Disable SSR for candidate route
});

// Dummy data
let dummyCandidate = {
  id: "1",
  full_name: "sarah johnson",
  email: "sarah.johnson@email.com",
  phone: "+91 98765 43210",
  location: "Chennai, Tamil Nadu",
  professional_headline: "Senior Software Engineer",
  about: "Passionate software engineer with 8+ years of experience in building scalable web applications. Expert in React, Node.js, and cloud technologies. Strong problem-solving skills and a track record of delivering high-quality products.",
  current_job: "Senior Software Engineer",
  company: "Tech Innovations Inc.",
  experience: "8 years",
  skills: ["React", "Node.js", "TypeScript", "Python", "AWS", "Docker", "PostgreSQL", "GraphQL"],
  education: "B.S. Computer Science, Stanford University",
  preferred_job_role: "Senior Software Engineer",
  preferred_location: "Chennai, Tamil Nadu (Remote)",
  expected_salary: "₹12,50,000 - ₹15,00,000",
  notice_period: "2 weeks",
  availability: "Immediately",
  work_mode: "Remote",
  employment_type: "Full-time",
  linkedin: "linkedin.com/in/sarahjohnson",
  github: "github.com/sarahjohnson",
  portfolio: "sarahjohnson.dev",
  resume_url: "https://example.com/resume.pdf",
  profile_completion: 85,
  profile_photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
};

const dummyJobs = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "Tech Giants Inc.",
    location: "Chennai, Tamil Nadu",
    salary: "₹13,30,000 - ₹16,60,000",
    type: "Full-time",
    mode: "Remote",
    skills: ["React", "Node.js", "TypeScript"],
    posted: "2 days ago",
    match: 92
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Startup Hub",
    location: "Chennai, Tamil Nadu",
    salary: "₹11,60,000 - ₹14,10,000",
    type: "Full-time",
    mode: "Hybrid",
    skills: ["React", "Python", "AWS"],
    posted: "3 days ago",
    match: 88
  },
  {
    id: 3,
    title: "Lead Developer",
    company: "Enterprise Solutions",
    location: "Chennai, Tamil Nadu",
    salary: "₹14,90,000 - ₹18,30,000",
    type: "Full-time",
    mode: "On-site",
    skills: ["TypeScript", "Node.js", "PostgreSQL"],
    posted: "1 week ago",
    match: 85
  },
  {
    id: 4,
    title: "Software Architect",
    company: "Cloud Systems",
    location: "Chennai, Tamil Nadu",
    salary: "₹15,80,000 - ₹19,90,000",
    type: "Full-time",
    mode: "Remote",
    skills: ["AWS", "Docker", "Kubernetes"],
    posted: "5 days ago",
    match: 82
  }
];

const dummyApplications = [
  {
    id: 1,
    job_title: "Senior Software Engineer",
    company: "Tech Giants Inc.",
    applied_date: "2024-01-15",
    status: "Interview"
  },
  {
    id: 2,
    job_title: "Full Stack Developer",
    company: "Startup Hub",
    applied_date: "2024-01-10",
    status: "Under Review"
  },
  {
    id: 3,
    job_title: "Software Engineer",
    company: "Digital Agency",
    applied_date: "2024-01-05",
    status: "Shortlisted"
  },
  {
    id: 4,
    job_title: "Frontend Developer",
    company: "Web Solutions",
    applied_date: "2024-01-02",
    status: "Applied"
  },
  {
    id: 5,
    job_title: "React Developer",
    company: "App Factory",
    applied_date: "2023-12-28",
    status: "Rejected"
  }
];

const dummySavedJobs = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "Tech Giants Inc.",
    location: "San Francisco, CA",
    salary: "₹13,30,000 - ₹16,60,000",
    saved_date: "2024-01-14"
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Startup Hub",
    location: "Austin, TX",
    salary: "₹11,60,000 - ₹14,10,000",
    saved_date: "2024-01-12"
  }
];



const statusColors: Record<string, string> = {
  "Applied": "bg-blue-500/20 text-blue-300 border-blue-500/30",
  "Under Review": "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  "Shortlisted": "bg-purple-500/20 text-purple-300 border-purple-500/30",
  "Interview": "bg-green-500/20 text-green-300 border-green-500/30",
  "Selected": "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  "Rejected": "bg-red-500/20 text-red-300 border-red-500/30"
};

function CandidateDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedExperience, setSelectedExperience] = useState("all");
  const [selectedSalary, setSelectedSalary] = useState("all");
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [editedData, setEditedData] = useState<any>(null);
  const [settings, setSettings] = useState({
    profileVisibility: true,
    showContactInfo: true,
    emailNotifications: true,
    jobRecommendations: true,
    applicationUpdates: true,
  });
  const [editingFilters, setEditingFilters] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [showResumeViewer, setShowResumeViewer] = useState(false);
  const [currentResumeFile, setCurrentResumeFile] = useState<File | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Close notifications when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };

    if (showNotifications) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNotifications]);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "profile", label: "My Profile", icon: User },
    { id: "jobs", label: "Find Jobs", icon: Briefcase },
    { id: "applications", label: "My Applications", icon: FileText },
    { id: "saved", label: "Saved Jobs", icon: Bookmark },
    { id: "recommended", label: "Recommended Jobs", icon: Star },
    { id: "resume", label: "Resume", icon: FileText },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!validTypes.includes(file.type)) {
        alert('Please upload a PDF, DOC, or DOCX file.');
        return;
      }
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB.');
        return;
      }
      setResumeFile(file);
      alert(`File selected: ${file.name}`);
      // Here you would typically upload the file to your server/storage
    }
  };

  const handleReplaceResume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!validTypes.includes(file.type)) {
        alert('Please upload a PDF, DOC, or DOCX file.');
        return;
      }
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB.');
        return;
      }
      setCurrentResumeFile(file);
      alert(`Resume replaced with: ${file.name}`);
      // Here you would typically upload the file to your server/storage
    }
  };

  const triggerFileInput = () => {
    document.getElementById('resume-upload-input')?.click();
  };

  const triggerReplaceInput = () => {
    document.getElementById('resume-replace-input')?.click();
  };

  const handleViewResume = () => {
    setShowResumeViewer(true);
  };

  const handleDownloadResume = () => {
    setIsDownloading(true);
    setDownloadProgress(0);

    // Simulate download progress
    const progressInterval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate download completion
    setTimeout(() => {
      clearInterval(progressInterval);
      setDownloadProgress(100);
      
      // Create and trigger download of dummy resume
      const resumeContent = `
SARAH JOHNSON
Senior Software Engineer
sarah.johnson@email.com | +1 (555) 123-4567 | San Francisco, CA

PROFESSIONAL SUMMARY
Passionate software engineer with 8+ years of experience in building scalable web applications. Expert in React, Node.js, and cloud technologies.

EXPERIENCE
Senior Software Engineer | Tech Innovations Inc. | 2020 - Present
- Led development of microservices architecture improving system scalability by 40%
- Mentored team of 5 junior developers
- Implemented CI/CD pipelines reducing deployment time by 60%

Software Engineer | Digital Solutions Corp | 2016 - 2020
- Developed RESTful APIs serving 1M+ daily requests
- Built responsive web applications using React and TypeScript
- Optimized database queries improving performance by 35%

EDUCATION
B.S. Computer Science | Stanford University | 2012 - 2016

SKILLS
React, Node.js, TypeScript, Python, AWS, Docker, PostgreSQL, GraphQL
      `;

      const blob = new Blob([resumeContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = currentResumeFile ? currentResumeFile.name : 'sarah_johnson_resume.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      // Reset download state after completion
      setTimeout(() => {
        setIsDownloading(false);
        setDownloadProgress(0);
        alert('Resume downloaded successfully!');
      }, 500);
    }, 2000);
  };

  const handleLogout = () => {
    router.navigate({ to: "/login" });
  };

  const handleEdit = (section: string) => {
    setEditingSection(section);
    setEditedData({ ...dummyCandidate });
  };

  const handleSave = () => {
    // In a real app, this would save to the database
    console.log("Saving data:", editedData);
    // Update the dummyCandidate with edited data
    if (editedData) {
      Object.keys(editedData).forEach(key => {
        if (editedData[key] !== undefined) {
          (dummyCandidate as any)[key] = editedData[key];
        }
      });
    }
    setEditingSection(null);
    setEditedData(null);
  };

  const handleCancel = () => {
    setEditingSection(null);
    setEditedData(null);
  };

  const handleInputChange = (field: string, value: any) => {
    setEditedData({ ...editedData, [field]: value });
  };

  const handleSettingToggle = (setting: string) => {
    setSettings({ ...settings, [setting]: !settings[setting as keyof typeof settings] });
  };

  const handleFilterEdit = () => {
    setEditingFilters(!editingFilters);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 shrink-0 border-r border-border bg-card flex flex-col hidden md:flex">
        <div className="h-16 border-b border-border flex items-center px-6 gap-2">
          <div className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground font-bold text-sm">T</div>
          <div>
            <p className="text-sm font-semibold leading-tight">TalentGrid</p>
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Candidate Portal</p>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors text-left"
              >
                <Icon className="h-4 w-4" />
                <span className={active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}>
                  {item.label}
                </span>
                {active && <div className="ml-auto w-1 h-4 bg-primary rounded-full" />}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-destructive transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Mobile Header */}
        <header className="md:hidden h-16 border-b border-border flex items-center justify-between px-4 bg-background/80 backdrop-blur sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground font-bold text-sm">T</div>
            <span className="font-semibold">TalentGrid</span>
          </div>
          <Avatar className="h-8 w-8">
            <AvatarImage src={dummyCandidate.profile_photo} alt={dummyCandidate.full_name} />
            <AvatarFallback>{dummyCandidate.full_name.charAt(0)}</AvatarFallback>
          </Avatar>
        </header>

        {/* Desktop Header */}
        <header className="hidden md:flex h-16 border-b border-border items-center justify-between px-8 bg-background/80 backdrop-blur sticky top-0 z-10">
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
            Candidate Dashboard
          </p>
          <div className="flex items-center gap-4">
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative"
              >
                <Bell className="h-5 w-5 text-muted-foreground cursor-pointer hover:text-foreground" />
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-primary rounded-full" />
              </button>
              
              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 top-8 w-80 bg-card border border-border rounded-lg shadow-lg z-50">
                  <div className="p-4 border-b border-border">
                    <h3 className="font-semibold text-sm">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    <div className="p-4 border-b border-border hover:bg-secondary cursor-pointer">
                      <div className="flex items-start gap-3">
                        <div className="h-8 w-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center">
                          <Briefcase className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">New job match found</p>
                          <p className="text-xs text-muted-foreground mt-1">Senior Software Engineer at Tech Giants Inc. matches your profile</p>
                          <p className="text-xs text-muted-foreground mt-2">2 hours ago</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 border-b border-border hover:bg-secondary cursor-pointer">
                      <div className="flex items-start gap-3">
                        <div className="h-8 w-8 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center">
                          <CheckCircle className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">Application status updated</p>
                          <p className="text-xs text-muted-foreground mt-1">Your application for Full Stack Developer is now under review</p>
                          <p className="text-xs text-muted-foreground mt-2">5 hours ago</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 border-b border-border hover:bg-secondary cursor-pointer">
                      <div className="flex items-start gap-3">
                        <div className="h-8 w-8 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center">
                          <Star className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">New recommendation</p>
                          <p className="text-xs text-muted-foreground mt-1">Based on your profile, we recommend Lead Developer at Enterprise Solutions</p>
                          <p className="text-xs text-muted-foreground mt-2">1 day ago</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 hover:bg-secondary cursor-pointer">
                      <div className="flex items-start gap-3">
                        <div className="h-8 w-8 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center">
                          <Mail className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">New message from recruiter</p>
                          <p className="text-xs text-muted-foreground mt-1">A recruiter from Startup Hub wants to connect with you</p>
                          <p className="text-xs text-muted-foreground mt-2">2 days ago</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 border-t border-border">
                    <button className="w-full text-sm text-primary hover:underline text-center">
                      Mark all as read
                    </button>
                  </div>
                </div>
              )}
            </div>
            <Avatar className="h-8 w-8 cursor-pointer">
              <AvatarImage src={dummyCandidate.profile_photo} alt={dummyCandidate.full_name} />
              <AvatarFallback>{dummyCandidate.full_name.charAt(0)}</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <div className="p-6 md:p-8">
          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">
                    Welcome back
                  </p>
                  <h1 className="text-3xl font-semibold tracking-tight">
                    {editedData?.full_name || dummyCandidate.full_name}
                  </h1>
                  <p className="text-sm text-muted-foreground mt-1">
                    {editedData?.professional_headline || dummyCandidate.professional_headline}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={dummyCandidate.profile_photo} alt={editedData?.full_name || dummyCandidate.full_name} />
                    <AvatarFallback className="text-lg">{(editedData?.full_name || dummyCandidate.full_name).charAt(0)}</AvatarFallback>
                  </Avatar>
                  <Button variant="outline" size="sm" onClick={() => handleEdit("profile")}>
                    Edit Profile
                  </Button>
                </div>
              </div>

              {/* Stats Cards */}
              <div className="grid gap-4 md:grid-cols-4">
                <Card className="glow-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Profile Completion</p>
                        <p className="mt-2 text-2xl font-semibold tracking-tight text-primary">{editedData?.profile_completion || dummyCandidate.profile_completion}%</p>
                      </div>
                      <User className="h-8 w-8 text-primary/50" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="glow-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Applications</p>
                        <p className="mt-2 text-2xl font-semibold tracking-tight">{dummyApplications.length}</p>
                      </div>
                      <FileText className="h-8 w-8 text-primary/50" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="glow-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Saved Jobs</p>
                        <p className="mt-2 text-2xl font-semibold tracking-tight">{dummySavedJobs.length}</p>
                      </div>
                      <Bookmark className="h-8 w-8 text-primary/50" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="glow-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Interviews</p>
                        <p className="mt-2 text-2xl font-semibold tracking-tight text-green-400">1</p>
                      </div>
                      <CheckCircle className="h-8 w-8 text-green-400/50" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Application Summary */}
              <Card className="glow-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Application Summary</CardTitle>
                      <CardDescription>Track your job application progress</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Filter className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dummyApplications.slice(0, 3).map((app) => (
                      <div key={app.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{app.job_title}</p>
                          <p className="text-xs text-muted-foreground">{app.company}</p>
                        </div>
                        <Badge className={statusColors[app.status]}>{app.status}</Badge>
                      </div>
                    ))}
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full mt-4"
                    onClick={() => setActiveTab("applications")}
                  >
                    View All Applications
                  </Button>
                </CardContent>
              </Card>

              {/* Recommended Jobs */}
              <Card className="glow-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Recommended Jobs</CardTitle>
                      <CardDescription>Jobs matching your profile</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setActiveTab("profile")}>
                      <Filter className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dummyJobs.slice(0, 3).map((job) => (
                      <div key={job.id} className="p-4 rounded-lg border border-border bg-secondary/20 hover:bg-secondary/40 transition-colors cursor-pointer">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold">{job.title}</h4>
                            <p className="text-sm text-muted-foreground">{job.company}</p>
                            <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              {job.location}
                              <IndianRupee className="h-3 w-3 ml-2" />
                              {job.salary}
                            </div>
                          </div>
                          <Badge className="bg-primary/20 text-primary border-primary/30">
                            {job.match}% match
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full mt-4"
                    onClick={() => setActiveTab("recommended")}
                  >
                    View All Recommendations
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">
                    My Profile
                  </p>
                  <h1 className="text-3xl font-semibold tracking-tight">Profile Information</h1>
                </div>
                {editingSection !== "profile" ? (
                  <Button onClick={() => handleEdit("profile")} className="w-full md:w-auto">
                    Edit Profile
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button onClick={handleSave} className="w-full md:w-auto">
                      Save Changes
                    </Button>
                    <Button onClick={handleCancel} variant="outline" className="w-full md:w-auto">
                      Cancel
                    </Button>
                  </div>
                )}
              </div>

              <Card className="glow-card">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex flex-col items-center gap-4">
                      <Avatar className="h-24 w-24">
                        <AvatarImage src={dummyCandidate.profile_photo} alt={editedData?.full_name || dummyCandidate.full_name} />
                        <AvatarFallback className="text-2xl">{(editedData?.full_name || dummyCandidate.full_name).charAt(0)}</AvatarFallback>
                      </Avatar>
                      <Button variant="outline" size="sm">
                        <Upload className="h-4 w-4 mr-2" />
                        Change Photo
                      </Button>
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Full Name</label>
                          {editingSection === "profile" ? (
                            <Input 
                              className="mt-1"
                              value={editedData?.full_name ?? dummyCandidate.full_name}
                              onChange={(e) => handleInputChange("full_name", e.target.value)}
                            />
                          ) : (
                            <p className="mt-1 font-medium">{editedData?.full_name ?? dummyCandidate.full_name}</p>
                          )}
                        </div>
                        <div>
                          <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Email</label>
                          {editingSection === "profile" ? (
                            <Input 
                              className="mt-1"
                              value={editedData?.email || dummyCandidate.email}
                              onChange={(e) => handleInputChange("email", e.target.value)}
                            />
                          ) : (
                            <p className="mt-1 font-medium flex items-center gap-2">
                              <Mail className="h-4 w-4 text-muted-foreground" />
                              {dummyCandidate.email}
                            </p>
                          )}
                        </div>
                        <div>
                          <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Phone</label>
                          {editingSection === "profile" ? (
                            <Input 
                              className="mt-1"
                              value={editedData?.phone || dummyCandidate.phone}
                              onChange={(e) => handleInputChange("phone", e.target.value)}
                            />
                          ) : (
                            <p className="mt-1 font-medium flex items-center gap-2">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              {dummyCandidate.phone}
                            </p>
                          )}
                        </div>
                        <div>
                          <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Location</label>
                          {editingSection === "profile" ? (
                            <Input 
                              className="mt-1"
                              value={editedData?.location || dummyCandidate.location}
                              onChange={(e) => handleInputChange("location", e.target.value)}
                            />
                          ) : (
                            <p className="mt-1 font-medium flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              {dummyCandidate.location}
                            </p>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Professional Headline</label>
                        {editingSection === "profile" ? (
                          <Input 
                            className="mt-1"
                            value={editedData?.professional_headline ?? dummyCandidate.professional_headline}
                            onChange={(e) => handleInputChange("professional_headline", e.target.value)}
                          />
                        ) : (
                          <p className="mt-1 font-medium">{editedData?.professional_headline ?? dummyCandidate.professional_headline}</p>
                        )}
                      </div>
                      <div>
                        <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">About</label>
                        {editingSection === "profile" ? (
                          <textarea 
                            className="mt-1 w-full min-h-[100px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            value={editedData?.about ?? dummyCandidate.about}
                            onChange={(e) => handleInputChange("about", e.target.value)}
                          />
                        ) : (
                          <p className="mt-1 text-sm text-muted-foreground">{editedData?.about ?? dummyCandidate.about}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="glow-card">
                  <CardHeader>
                    <CardTitle>Professional Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Current Job</label>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1"
                          value={editedData?.current_job ?? dummyCandidate.current_job}
                          onChange={(e) => handleInputChange("current_job", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 font-medium">{editedData?.current_job ?? dummyCandidate.current_job}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Company</label>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1"
                          value={editedData?.company ?? dummyCandidate.company}
                          onChange={(e) => handleInputChange("company", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 font-medium flex items-center gap-2">
                          <Building className="h-4 w-4 text-muted-foreground" />
                          {editedData?.company ?? dummyCandidate.company}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Experience</label>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1"
                          value={editedData?.experience ?? dummyCandidate.experience}
                          onChange={(e) => handleInputChange("experience", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 font-medium">{editedData?.experience ?? dummyCandidate.experience}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Skills</label>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1"
                          value={editedData?.skills ? (Array.isArray(editedData.skills) ? editedData.skills.join(", ") : editedData.skills) : dummyCandidate.skills.join(", ")}
                          onChange={(e) => handleInputChange("skills", e.target.value.split(", "))}
                        />
                      ) : (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {(editedData?.skills || dummyCandidate.skills).map((skill: string, index: number) => (
                            <Badge key={index} variant="secondary">{skill}</Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Education</label>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1"
                          value={editedData?.education ?? dummyCandidate.education}
                          onChange={(e) => handleInputChange("education", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 font-medium flex items-center gap-2">
                          <GraduationCap className="h-4 w-4 text-muted-foreground" />
                          {editedData?.education ?? dummyCandidate.education}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card className="glow-card">
                  <CardHeader>
                    <CardTitle>Job Preferences</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Preferred Role</label>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1"
                          value={editedData?.preferred_job_role ?? dummyCandidate.preferred_job_role}
                          onChange={(e) => handleInputChange("preferred_job_role", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 font-medium flex items-center gap-2">
                          <Target className="h-4 w-4 text-muted-foreground" />
                          {editedData?.preferred_job_role ?? dummyCandidate.preferred_job_role}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Preferred Location</label>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1"
                          value={editedData?.preferred_location ?? dummyCandidate.preferred_location}
                          onChange={(e) => handleInputChange("preferred_location", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 font-medium flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          {editedData?.preferred_location ?? dummyCandidate.preferred_location}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Expected Salary</label>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1"
                          value={editedData?.expected_salary ?? dummyCandidate.expected_salary}
                          onChange={(e) => handleInputChange("expected_salary", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 font-medium flex items-center gap-2">
                          <IndianRupee className="h-4 w-4 text-muted-foreground" />
                          {editedData?.expected_salary ?? dummyCandidate.expected_salary}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Notice Period</label>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1"
                          value={editedData?.notice_period ?? dummyCandidate.notice_period}
                          onChange={(e) => handleInputChange("notice_period", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 font-medium flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          {editedData?.notice_period ?? dummyCandidate.notice_period}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Availability</label>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1"
                          value={editedData?.availability ?? dummyCandidate.availability}
                          onChange={(e) => handleInputChange("availability", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 font-medium">{editedData?.availability ?? dummyCandidate.availability}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Work Mode</label>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1"
                          value={editedData?.work_mode ?? dummyCandidate.work_mode}
                          onChange={(e) => handleInputChange("work_mode", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 font-medium flex items-center gap-2">
                          <Home className="h-4 w-4 text-muted-foreground" />
                          {editedData?.work_mode ?? dummyCandidate.work_mode}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Employment Type</label>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1"
                          value={editedData?.employment_type ?? dummyCandidate.employment_type}
                          onChange={(e) => handleInputChange("employment_type", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 font-medium">{editedData?.employment_type ?? dummyCandidate.employment_type}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="glow-card">
                <CardHeader>
                  <CardTitle>Social Links</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg border border-border bg-secondary/20">
                      <Linkedin className="h-5 w-5 text-primary mb-2" />
                      <p className="text-sm font-medium">LinkedIn</p>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1 text-xs"
                          value={editedData?.linkedin ?? dummyCandidate.linkedin}
                          onChange={(e) => handleInputChange("linkedin", e.target.value)}
                        />
                      ) : (
                        <p className="text-xs text-muted-foreground">{editedData?.linkedin ?? dummyCandidate.linkedin}</p>
                      )}
                    </div>
                    <div className="p-4 rounded-lg border border-border bg-secondary/20">
                      <Github className="h-5 w-5 text-primary mb-2" />
                      <p className="text-sm font-medium">GitHub</p>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1 text-xs"
                          value={editedData?.github ?? dummyCandidate.github}
                          onChange={(e) => handleInputChange("github", e.target.value)}
                        />
                      ) : (
                        <p className="text-xs text-muted-foreground">{editedData?.github ?? dummyCandidate.github}</p>
                      )}
                    </div>
                    <div className="p-4 rounded-lg border border-border bg-secondary/20">
                      <Globe className="h-5 w-5 text-primary mb-2" />
                      <p className="text-sm font-medium">Portfolio</p>
                      {editingSection === "profile" ? (
                        <Input 
                          className="mt-1 text-xs"
                          value={editedData?.portfolio ?? dummyCandidate.portfolio}
                          onChange={(e) => handleInputChange("portfolio", e.target.value)}
                        />
                      ) : (
                        <p className="text-xs text-muted-foreground">{editedData?.portfolio ?? dummyCandidate.portfolio}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Find Jobs Tab */}
          {activeTab === "jobs" && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">
                    Find Jobs
                  </p>
                  <h1 className="text-3xl font-semibold tracking-tight">Search Opportunities</h1>
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Edit Filters
                </Button>
              </div>

              {/* Search and Filters */}
              <Card className="glow-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Search & Filters</h3>
                    <Button variant="ghost" size="sm" onClick={handleFilterEdit}>
                      {editingFilters ? "Done" : "Edit Filters"}
                    </Button>
                  </div>
                  <div className="space-y-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search jobs by title, skills, or company..."
                        className="pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                        <SelectTrigger>
                          <SelectValue placeholder="Location" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Locations</SelectItem>
                          <SelectItem value="remote">Remote</SelectItem>
                          <SelectItem value="onsite">On-site</SelectItem>
                          <SelectItem value="hybrid">Hybrid</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={selectedExperience} onValueChange={setSelectedExperience}>
                        <SelectTrigger>
                          <SelectValue placeholder="Experience" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Levels</SelectItem>
                          <SelectItem value="entry">Entry Level</SelectItem>
                          <SelectItem value="mid">Mid Level</SelectItem>
                          <SelectItem value="senior">Senior Level</SelectItem>
                          <SelectItem value="lead">Lead/Manager</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={selectedSalary} onValueChange={setSelectedSalary}>
                        <SelectTrigger>
                          <SelectValue placeholder="Salary Range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Any Salary</SelectItem>
                          <SelectItem value="0-50">₹0 - ₹5 Lakhs</SelectItem>
                          <SelectItem value="50-100">₹5 - ₹10 Lakhs</SelectItem>
                          <SelectItem value="100-150">₹10 - ₹15 Lakhs</SelectItem>
                          <SelectItem value="150+">₹15+ Lakhs</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline">
                        <Filter className="h-4 w-4 mr-2" />
                        More Filters
                      </Button>
                    </div>
                    {editingFilters && (
                      <div className="pt-4 border-t border-border space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          <div>
                            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Skills</label>
                            <Input className="mt-1" placeholder="React, Node.js, etc." />
                          </div>
                          <div>
                            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Work Mode</label>
                            <Select>
                              <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Select mode" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="remote">Remote</SelectItem>
                                <SelectItem value="hybrid">Hybrid</SelectItem>
                                <SelectItem value="onsite">On-site</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Job Type</label>
                            <Select>
                              <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="fulltime">Full-time</SelectItem>
                                <SelectItem value="parttime">Part-time</SelectItem>
                                <SelectItem value="contract">Contract</SelectItem>
                                <SelectItem value="internship">Internship</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm">Apply Filters</Button>
                          <Button variant="outline" size="sm">Reset</Button>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Job Cards */}
              <div className="space-y-4">
                {dummyJobs.map((job) => (
                  <Card key={job.id} className="glow-card hover:border-primary/50 transition-colors cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-4">
                            <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center">
                              <Building2 className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg">{job.title}</h3>
                              <p className="text-sm text-muted-foreground">{job.company}</p>
                              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-3 w-3" />
                                  {job.location}
                                </span>
                                <span className="flex items-center gap-1">
                                  <IndianRupee className="h-3 w-3" />
                                  {job.salary}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {job.posted}
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-2 mt-3">
                                <Badge variant="outline">{job.type}</Badge>
                                <Badge variant="outline">{job.mode}</Badge>
                                {job.skills.map((skill, index) => (
                                  <Badge key={index} variant="secondary">{skill}</Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Bookmark className="h-4 w-4 mr-2" />
                            Save
                          </Button>
                          <Button size="sm">
                            Apply Now
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* My Applications Tab */}
          {activeTab === "applications" && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">
                    My Applications
                  </p>
                  <h1 className="text-3xl font-semibold tracking-tight">Application Status</h1>
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter Applications
                </Button>
              </div>

              <div className="space-y-4">
                {dummyApplications.map((app) => (
                  <Card key={app.id} className="glow-card">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{app.job_title}</h3>
                          <p className="text-sm text-muted-foreground">{app.company}</p>
                          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            Applied on {new Date(app.applied_date).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            Apply
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-500 hover:text-red-600">
                            Remove
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Saved Jobs Tab */}
          {activeTab === "saved" && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">
                    Saved Jobs
                  </p>
                  <h1 className="text-3xl font-semibold tracking-tight">Bookmarked Positions</h1>
                </div>
                <Button variant="outline" size="sm">
                  Edit List
                </Button>
              </div>

              <div className="space-y-4">
                {dummySavedJobs.map((job) => (
                  <Card key={job.id} className="glow-card">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{job.title}</h3>
                          <p className="text-sm text-muted-foreground">{job.company}</p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {job.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <IndianRupee className="h-3 w-3" />
                              {job.salary}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              Saved {new Date(job.saved_date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                          <Button size="sm">
                            Apply
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-500 hover:text-red-600">
                            Remove
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Recommended Jobs Tab */}
          {activeTab === "recommended" && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">
                    Recommended Jobs
                  </p>
                  <h1 className="text-3xl font-semibold tracking-tight">Personalized For You</h1>
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Customize Preferences
                </Button>
              </div>

              <div className="space-y-4">
                {dummyJobs.map((job) => (
                  <Card key={job.id} className="glow-card hover:border-primary/50 transition-colors cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-4">
                            <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center">
                              <Building2 className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg">{job.title}</h3>
                              <p className="text-sm text-muted-foreground">{job.company}</p>
                              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-3 w-3" />
                                  {job.location}
                                </span>
                                <span className="flex items-center gap-1">
                                  <IndianRupee className="h-3 w-3" />
                                  {job.salary}
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-2 mt-3">
                                {job.skills.map((skill, index) => (
                                  <Badge key={index} variant="secondary">{skill}</Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <Badge className="bg-primary/20 text-primary border-primary/30 text-sm px-3 py-1">
                            {job.match}% match
                          </Badge>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              View
                            </Button>
                            <Button size="sm">
                              Apply
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-500 hover:text-red-600">
                              Remove
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Resume Tab */}
          {activeTab === "resume" && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">
                    Resume
                  </p>
                  <h1 className="text-3xl font-semibold tracking-tight">Manage Your Resume</h1>
                </div>
                <Button variant="outline" size="sm" onClick={triggerFileInput}>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload New
                </Button>
              </div>

              <Card className="glow-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Current Resume</CardTitle>
                      <CardDescription>Your uploaded resume document</CardDescription>
                    </div>
                    <input
                      id="resume-replace-input"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleReplaceResume}
                      className="hidden"
                    />
                    <Button variant="outline" size="sm" onClick={triggerReplaceInput}>
                      <Upload className="h-4 w-4 mr-2" />
                      Replace
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="font-medium">{currentResumeFile ? currentResumeFile.name : "sarah_johnson_resume.pdf"}</p>
                    <p className="text-sm text-muted-foreground mt-1">Uploaded on January 10, 2024</p>
                    <div className="flex justify-center gap-2 mt-4">
                      <Button variant="outline" size="sm" onClick={handleViewResume}>
                        View
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={handleDownloadResume}
                        disabled={isDownloading}
                        className="relative"
                      >
                        {isDownloading ? (
                          <>
                            <Loader className="h-4 w-4 mr-2 animate-spin" />
                            Downloading... {downloadProgress}%
                          </>
                        ) : (
                          <>
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glow-card">
                <CardHeader>
                  <CardTitle>Upload New Resume</CardTitle>
                  <CardDescription>Upload an updated version of your resume</CardDescription>
                </CardHeader>
                <CardContent>
                  <input
                    id="resume-upload-input"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <div 
                    onClick={triggerFileInput}
                    className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                  >
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="font-medium">Drag and drop your resume here</p>
                    <p className="text-sm text-muted-foreground mt-1">or click to browse files</p>
                    <p className="text-xs text-muted-foreground mt-4">Supported formats: PDF, DOC, DOCX (Max 5MB)</p>
                  </div>
                  {resumeFile && (
                    <div className="mt-4 p-3 bg-secondary rounded-md">
                      <p className="text-sm font-medium">Selected file: {resumeFile.name}</p>
                      <p className="text-xs text-muted-foreground">{(resumeFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">
                  Settings
                </p>
                <h1 className="text-3xl font-semibold tracking-tight">Account Settings</h1>
              </div>

              <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="profile">Profile</TabsTrigger>
                  <TabsTrigger value="notifications">Notifications</TabsTrigger>
                  <TabsTrigger value="account">Account</TabsTrigger>
                </TabsList>
                <TabsContent value="profile" className="space-y-4">
                  <Card className="glow-card">
                    <CardHeader>
                      <CardTitle>Profile Settings</CardTitle>
                      <CardDescription>Manage your profile visibility and information</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Profile Visibility</p>
                          <p className="text-sm text-muted-foreground">Make your profile visible to recruiters</p>
                        </div>
                        <Button 
                          variant={settings.profileVisibility ? "default" : "outline"} 
                          size="sm"
                          onClick={() => handleSettingToggle("profileVisibility")}
                        >
                          {settings.profileVisibility ? "Enabled" : "Disabled"}
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Show Contact Information</p>
                          <p className="text-sm text-muted-foreground">Allow recruiters to see your contact details</p>
                        </div>
                        <Button 
                          variant={settings.showContactInfo ? "default" : "outline"} 
                          size="sm"
                          onClick={() => handleSettingToggle("showContactInfo")}
                        >
                          {settings.showContactInfo ? "Enabled" : "Disabled"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="notifications" className="space-y-4">
                  <Card className="glow-card">
                    <CardHeader>
                      <CardTitle>Notification Settings</CardTitle>
                      <CardDescription>Configure how you receive notifications</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Email Notifications</p>
                          <p className="text-sm text-muted-foreground">Receive updates via email</p>
                        </div>
                        <Button 
                          variant={settings.emailNotifications ? "default" : "outline"} 
                          size="sm"
                          onClick={() => handleSettingToggle("emailNotifications")}
                        >
                          {settings.emailNotifications ? "Enabled" : "Disabled"}
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Job Recommendations</p>
                          <p className="text-sm text-muted-foreground">Get notified about matching jobs</p>
                        </div>
                        <Button 
                          variant={settings.jobRecommendations ? "default" : "outline"} 
                          size="sm"
                          onClick={() => handleSettingToggle("jobRecommendations")}
                        >
                          {settings.jobRecommendations ? "Enabled" : "Disabled"}
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Application Updates</p>
                          <p className="text-sm text-muted-foreground">Get notified about application status changes</p>
                        </div>
                        <Button 
                          variant={settings.applicationUpdates ? "default" : "outline"} 
                          size="sm"
                          onClick={() => handleSettingToggle("applicationUpdates")}
                        >
                          {settings.applicationUpdates ? "Enabled" : "Disabled"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="account" className="space-y-4">
                  <Card className="glow-card">
                    <CardHeader>
                      <CardTitle>Account Settings</CardTitle>
                      <CardDescription>Manage your account preferences</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Change Password</p>
                          <p className="text-sm text-muted-foreground">Update your password</p>
                        </div>
                        <Button variant="outline" size="sm">Change</Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Two-Factor Authentication</p>
                          <p className="text-sm text-muted-foreground">Add extra security to your account</p>
                        </div>
                        <Button variant="outline" size="sm">Enable</Button>
                      </div>
                      <div className="pt-4 border-t border-border">
                        <Button variant="destructive" className="w-full">
                          Delete Account
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}

          {/* Mobile Navigation */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-2 flex justify-around">
            {navItems.slice(0, 5).map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg ${active ? 'text-primary' : 'text-muted-foreground'}`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-[10px]">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Resume Viewer Modal */}
      {showResumeViewer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="text-lg font-semibold">Resume Preview</h3>
              <button
                onClick={() => setShowResumeViewer(false)}
                className="p-2 hover:bg-secondary rounded-md"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="bg-white text-black p-8 rounded-md min-h-[500px]">
                <div className="max-w-3xl mx-auto">
                  <h1 className="text-2xl font-bold mb-2">Sarah Johnson</h1>
                  <p className="text-gray-600 mb-4">Senior Software Engineer</p>
                  
                  <div className="mb-6">
                    <p className="text-sm text-gray-600">📧 sarah.johnson@email.com</p>
                    <p className="text-sm text-gray-600">📱 +1 (555) 123-4567</p>
                    <p className="text-sm text-gray-600">📍 San Francisco, CA</p>
                  </div>

                  <h2 className="text-lg font-semibold mb-3 border-b border-gray-300 pb-2">Professional Summary</h2>
                  <p className="text-sm text-gray-700 mb-6">
                    Passionate software engineer with 8+ years of experience in building scalable web applications. Expert in React, Node.js, and cloud technologies. Strong problem-solving skills and a track record of delivering high-quality products.
                  </p>

                  <h2 className="text-lg font-semibold mb-3 border-b border-gray-300 pb-2">Experience</h2>
                  <div className="mb-4">
                    <h3 className="font-semibold">Senior Software Engineer</h3>
                    <p className="text-sm text-gray-600">Tech Innovations Inc. | 2020 - Present</p>
                    <ul className="text-sm text-gray-700 mt-2 list-disc pl-5">
                      <li>Led development of microservices architecture improving system scalability by 40%</li>
                      <li>Mentored team of 5 junior developers</li>
                      <li>Implemented CI/CD pipelines reducing deployment time by 60%</li>
                    </ul>
                  </div>

                  <div className="mb-4">
                    <h3 className="font-semibold">Software Engineer</h3>
                    <p className="text-sm text-gray-600">Digital Solutions Corp | 2016 - 2020</p>
                    <ul className="text-sm text-gray-700 mt-2 list-disc pl-5">
                      <li>Developed RESTful APIs serving 1M+ daily requests</li>
                      <li>Built responsive web applications using React and TypeScript</li>
                      <li>Optimized database queries improving performance by 35%</li>
                    </ul>
                  </div>

                  <h2 className="text-lg font-semibold mb-3 border-b border-gray-300 pb-2">Education</h2>
                  <div className="mb-4">
                    <h3 className="font-semibold">B.S. Computer Science</h3>
                    <p className="text-sm text-gray-600">Stanford University | 2012 - 2016</p>
                  </div>

                  <h2 className="text-lg font-semibold mb-3 border-b border-gray-300 pb-2">Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {["React", "Node.js", "TypeScript", "Python", "AWS", "Docker", "PostgreSQL", "GraphQL"].map((skill) => (
                      <span key={skill} className="bg-gray-200 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}