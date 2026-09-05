import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { PublicHeader, PublicFooter } from "@/components/site/PublicHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Briefcase, Clock, Shield, Building2, ArrowRight, Filter } from "lucide-react";

export const Route = createFileRoute("/public-jobs")({
  head: () => ({
    meta: [
      { title: "Browse Jobs — TalentGrid" },
      { name: "description", content: "Browse open job opportunities without registration" },
    ],
  }),
  component: PublicJobsPage,
});

const mockJobs = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "Tech Innovations Inc.",
    location: "Chennai",
    type: "Full-time",
    experience: "5 years",
    salary: "₹12,00,000 - ₹18,00,000",
    skills: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    posted: "2 days ago",
    description: "We are looking for a Senior Software Engineer to join our growing team..."
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Digital Solutions Corp",
    location: "Coimbatore",
    type: "Full-time",
    experience: "3 years",
    salary: "₹8,00,000 - ₹12,00,000",
    skills: ["Python", "Django", "React", "AWS"],
    posted: "3 days ago",
    description: "Join our dynamic team to build innovative web applications..."
  },
  {
    id: 3,
    title: "Product Manager",
    company: "Global Ventures Ltd",
    location: "Madurai",
    type: "Full-time",
    experience: "4 years",
    salary: "₹10,00,000 - ₹15,00,000",
    skills: ["Agile", "Strategy", "UX Design", "Business Analysis"],
    posted: "1 week ago",
    description: "Lead product development initiatives and work closely with cross-functional teams..."
  },
  {
    id: 4,
    title: "DevOps Engineer",
    company: "Cloud Systems LLC",
    location: "Salem",
    type: "Full-time",
    experience: "6 years",
    salary: "₹15,00,000 - ₹22,00,000",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"],
    posted: "5 days ago",
    description: "Design and implement cloud infrastructure solutions for enterprise clients..."
  },
  {
    id: 5,
    title: "Junior Developer",
    company: "Startup Hub Ventures",
    location: "Chennai",
    type: "Full-time",
    experience: "1 year",
    salary: "₹4,00,000 - ₹6,00,000",
    skills: ["JavaScript", "HTML", "CSS", "React"],
    posted: "1 day ago",
    description: "Great opportunity for fresh graduates to kickstart their career in tech..."
  },
];

function PublicJobsPage() {
  const [jobs, setJobs] = useState(mockJobs);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [jobType, setJobType] = useState("All Types");
  const [location, setLocation] = useState("All Locations");
  const [experience, setExperience] = useState("All Experience");

  // Fetch real jobs from backend
  useEffect(() => {
    async function fetchJobs() {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:3000/jobs/public');
        const data = await response.json();
        
        if (Array.isArray(data)) {
          const formattedJobs = data.map((job: any) => ({
            id: job.id,
            title: job.title,
            company: job.recruiter?.companyName || 'Company',
            location: job.location,
            type: job.type,
            experience: job.experience,
            salary: job.salary,
            skills: job.skills || [],
            posted: 'Recently',
            description: job.description
          }));
          setJobs(formattedJobs);
        }
      } catch (error) {
        console.error('Failed to fetch jobs:', error);
        // Keep using mock data on error
      } finally {
        setLoading(false);
      }
    }
    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const matchesQuery =
      searchQuery === "" ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType =
      jobType === "All Types" || job.type === jobType;

    const matchesLocation =
      location === "All Locations" || job.location === location;

    const matchesExperience =
      experience === "All Experience" || job.experience === experience;

    return matchesQuery && matchesType && matchesLocation && matchesExperience;
  });

  const allLocations = [...new Set(jobs.map(job => job.location))];
  const allExperiences = [...new Set(jobs.map(job => job.experience))];
  const allTypes = [...new Set(jobs.map(job => job.type))];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PublicHeader />
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-semibold tracking-tight mb-2">Browse Open Positions</h1>
          <p className="text-muted-foreground">
            Explore job opportunities from verified employers. No registration required to view listings.
          </p>
          <div className="mt-4 flex items-center justify-center gap-4">
            <Button variant="outline" asChild>
              <Link to="/register.candidate">
                <Shield className="w-4 h-4 mr-2" />
                Create Free Account
              </Link>
            </Button>
            <Button asChild>
              <Link to="/login">
                <ArrowRight className="w-4 h-4 mr-2" />
                Sign In to Apply
              </Link>
            </Button>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="mt-8 bg-card ring-1 ring-border rounded-xl p-6">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Search by job title, company, or skills..."
                />
              </div>
            </div>
            <div>
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none"
              >
                <option value="All Types">All Types</option>
                {allTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none"
              >
                <option value="All Locations">All Locations</option>
                {allLocations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
            <div>
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none"
              >
                <option value="All Experience">All Experience</option>
                {allExperiences.map((exp) => (
                  <option key={exp} value={exp}>{exp}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Jobs List */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">
              {filteredJobs.length} {filteredJobs.length === 1 ? 'Position' : 'Positions'} Available
            </h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Filter className="w-4 h-4" />
              <span>Filters Applied: {searchQuery || jobType !== "All Types" || location !== "All Locations" || experience !== "All Experience" ? "Active" : "None"}</span>
            </div>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="text-center py-12 bg-card ring-1 ring-border rounded-xl">
              <Briefcase className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No positions found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search filters or browse all available positions.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setJobType("All Types");
                  setLocation("All Locations");
                  setExperience("All Experience");
                }}
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <article
                  key={job.id}
                  className="bg-card rounded-xl ring-1 ring-border p-6 hover:ring-primary/40 transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <span className="font-mono uppercase">{job.type}</span>
                        <span>·</span>
                        <span className="font-medium text-foreground/80">{job.location}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {job.posted}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">{job.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{job.company}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {job.skills.map((skill, idx) => (
                          <Badge
                            key={`${skill}-${idx}`}
                            variant="secondary"
                            className="text-[10px] font-mono px-2 py-1"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {job.description}
                      </p>

                      <div className="flex items-center gap-4 mt-3 text-sm">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Briefcase className="w-4 h-4" />
                          <span>{job.experience}</span>
                        </div>
                        <div className="font-semibold text-foreground">
                          {job.salary}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 md:min-w-[180px]">
                      <Button
                        variant="outline"
                        className="w-full"
                        asChild
                      >
                        <Link to="/login">
                          <ArrowRight className="w-4 h-4 mr-2" />
                          View Details
                        </Link>
                      </Button>
                      <Button
                        className="w-full bg-primary text-primary-foreground"
                        asChild
                      >
                        <Link to="/login">
                          Apply Now
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        className="w-full text-xs text-muted-foreground"
                        asChild
                      >
                        <Link to="/register.candidate">
                          Sign Up to Apply
                        </Link>
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Info Banner */}
        <div className="mt-12 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 ring-1 ring-purple-200">
          <div className="flex items-start gap-4">
            <Building2 className="w-8 h-8 text-purple-600 mt-1" />
            <div>
              <h3 className="font-semibold text-purple-900 mb-2">Why Create an Account?</h3>
              <ul className="text-sm text-purple-800 space-y-1">
                <li>• Apply to unlimited positions with one click</li>
                <li>• Get matched with opportunities based on your profile</li>
                <li>• Track application status in real-time</li>
                <li>• Receive job alerts based on your preferences</li>
                <li>• Build your professional network</li>
              </ul>
              <Button
                className="mt-4 bg-purple-600 hover:bg-purple-700"
                asChild
              >
                <Link to="/register.candidate">
                  Get Started — It's Free
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <PublicFooter />
    </div>
  );
}