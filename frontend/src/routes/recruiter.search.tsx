import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, X, MoreVertical, ChevronLeft, ChevronRight, Plus, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { indiaStatesDistricts } from "@/data/india-states-districts";

export const Route = createFileRoute("/recruiter/search")({
  component: RecruiterSearch,
});

function RecruiterSearch() {
  // Filter states
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedState, setSelectedState] = useState("");
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [experienceFrom, setExperienceFrom] = useState("");
  const [experienceTo, setExperienceTo] = useState("");
  const [diversity, setDiversity] = useState("Both");
  const [minSalary, setMinSalary] = useState("");
  const [maxSalary, setMaxSalary] = useState("");
  const [customMinSalary, setCustomMinSalary] = useState("");
  const [customMaxSalary, setCustomMaxSalary] = useState("");
  const [showCustomMinSalary, setShowCustomMinSalary] = useState(false);
  const [showCustomMaxSalary, setShowCustomMaxSalary] = useState(false);
  const [noticePeriod, setNoticePeriod] = useState("Any");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState("relevance");
  const [selectedAll, setSelectedAll] = useState(false);
  const [selectedCandidates, setSelectedCandidates] = useState<Set<number>>(new Set());
  const [customSkill, setCustomSkill] = useState("");
  const [showCustomSkillInput, setShowCustomSkillInput] = useState(false);
  const [customCity, setCustomCity] = useState("");
  const [showCustomCityInput, setShowCustomCityInput] = useState(false);

  // Data options
  const skillCategories = {
    "Software Development": ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Angular", "Vue.js", "Next.js", "Node.js", "Express.js", "NestJS", "Python", "Django", "Flask", "FastAPI", "Java", "Spring Boot", "C", "C++", "C#", ".NET", "ASP.NET", "PHP", "Laravel", "Ruby", "Ruby on Rails", "Go", "Rust", "Kotlin", "Swift", "Dart", "Flutter", "React Native"],
    "Database & Data": ["MySQL", "PostgreSQL", "MongoDB", "Oracle", "SQL Server", "SQLite", "Redis", "Cassandra", "DynamoDB", "Firebase", "Elasticsearch", "Snowflake", "BigQuery", "Databricks", "Apache Spark", "Hadoop", "ETL", "Data Warehousing", "Data Modeling"],
    "Cloud & DevOps": ["AWS", "Microsoft Azure", "Google Cloud Platform", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "GitLab CI/CD", "Terraform", "Ansible", "Linux", "Bash", "Shell Scripting", "CI/CD", "DevOps", "Microservices", "Serverless", "Nginx", "Apache"],
    "AI & Machine Learning": ["Machine Learning", "Deep Learning", "Artificial Intelligence", "Generative AI", "Natural Language Processing", "Computer Vision", "TensorFlow", "PyTorch", "Keras", "Scikit-learn", "OpenCV", "Hugging Face", "LangChain", "LLM", "RAG", "Prompt Engineering", "Neural Networks", "Reinforcement Learning", "Predictive Analytics"],
    "Data Analytics & BI": ["Data Analysis", "Data Science", "Power BI", "Tableau", "Looker", "Excel", "Advanced Excel", "SQL", "Python", "R", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Statistics", "Data Visualization", "Business Intelligence"],
    "UI/UX & Design": ["Figma", "Adobe XD", "Sketch", "Photoshop", "Illustrator", "InDesign", "UI Design", "UX Design", "UX Research", "Interaction Design", "Product Design", "Visual Design", "Wireframing", "Prototyping", "Design Systems", "Usability Testing", "User Research", "Information Architecture", "Motion Design"],
    "Mobile Development": ["Android Development", "iOS Development", "Flutter", "React Native", "Swift", "Kotlin", "SwiftUI", "Jetpack Compose", "Android Studio", "Xcode", "Firebase", "Mobile UI/UX"],
    "Testing & QA": ["Manual Testing", "Automation Testing", "Selenium", "Cypress", "Playwright", "Appium", "JUnit", "TestNG", "Postman", "API Testing", "Performance Testing", "Load Testing", "Regression Testing", "Unit Testing", "Integration Testing", "QA Automation"],
    "Cybersecurity": ["Cybersecurity", "Information Security", "Network Security", "Application Security", "Cloud Security", "Ethical Hacking", "Penetration Testing", "Vulnerability Assessment", "SOC", "SIEM", "Incident Response", "Digital Forensics", "IAM", "Risk Management", "Security Compliance"],
    "Product & Project Management": ["Product Management", "Product Strategy", "Product Roadmapping", "Agile", "Scrum", "Kanban", "Jira", "Confluence", "Project Management", "Program Management", "Stakeholder Management", "Business Analysis", "Requirements Gathering", "Product Analytics", "User Stories"],
    "Business & Marketing": ["Digital Marketing", "SEO", "SEM", "Content Marketing", "Social Media Marketing", "Email Marketing", "Performance Marketing", "Google Ads", "Google Analytics", "Marketing Strategy", "Brand Management", "Market Research", "Lead Generation", "CRM", "Sales", "Business Development", "Account Management", "Customer Success"],
    "Finance & Accounting": ["Accounting", "Financial Analysis", "Financial Planning", "Financial Modeling", "Taxation", "Auditing", "GST", "Tally", "SAP", "QuickBooks", "Corporate Finance", "Investment Analysis", "Risk Analysis", "Budgeting", "Forecasting"],
    "HR & Recruitment": ["Recruitment", "Talent Acquisition", "Technical Recruiting", "HR Management", "Human Resources", "Employee Relations", "Payroll", "Performance Management", "Learning & Development", "HR Analytics", "Compensation & Benefits", "Workforce Planning", "Interviewing", "Employer Branding"],
    "Engineering": ["Mechanical Engineering", "Civil Engineering", "Electrical Engineering", "Electronics Engineering", "Chemical Engineering", "Industrial Engineering", "AutoCAD", "SolidWorks", "CATIA", "Revit", "MATLAB", "PLC", "CAD", "CAM", "Structural Engineering", "Manufacturing"],
    "Professional Skills": ["Communication", "Leadership", "Team Management", "Problem Solving", "Critical Thinking", "Time Management", "Decision Making", "Negotiation", "Presentation", "Public Speaking", "Collaboration", "Strategic Thinking", "Adaptability", "Creativity", "Conflict Resolution"]
  };
  const experienceOptions = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "10+"];
  const noticePeriodOptions = ["Any", "1 Month", "2 Months", "3 Months", "Above 3 Months"];
  const sortOptions = [
    { value: "relevance", label: "Relevance" },
    { value: "experience_desc", label: "Experience (High to Low)" },
    { value: "experience_asc", label: "Experience (Low to High)" },
    { value: "salary_desc", label: "Salary (High to Low)" },
    { value: "salary_asc", label: "Salary (Low to High)" },
    { value: "recent", label: "Most Recent" },
  ];

  const candidatesPerPage = 10;
  const totalPages = Math.ceil(searchResults.length / candidatesPerPage);
  const paginatedResults = searchResults.slice(
    (currentPage - 1) * candidatesPerPage,
    currentPage * candidatesPerPage
  );

  const handleClearAll = () => {
    setSelectedSkills([]);
    setSelectedState("");
    setSelectedCities([]);
    setSelectedCategory("");
    setExperienceFrom("");
    setExperienceTo("");
    setDiversity("Both");
    setMinSalary("");
    setMaxSalary("");
    setCustomMinSalary("");
    setCustomMaxSalary("");
    setShowCustomMinSalary(false);
    setShowCustomMaxSalary(false);
    setNoticePeriod("Any");
    setSearchResults([]);
    setCurrentPage(1);
    setSelectedAll(false);
    setSelectedCandidates(new Set());
    setCustomSkill("");
    setShowCustomSkillInput(false);
    setCustomCity("");
    setShowCustomCityInput(false);
  };

  const handleAddCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      setSelectedSkills([...selectedSkills, customSkill.trim()]);
      setCustomSkill("");
      setShowCustomSkillInput(false);
    }
  };

  const handleAddCustomCity = () => {
    if (customCity.trim() && !selectedCities.includes(customCity.trim())) {
      setSelectedCities([...selectedCities, customCity.trim()]);
      setCustomCity("");
      setShowCustomCityInput(false);
    }
  };

  const handleSearchCandidates = async () => {
    setIsSearching(true);
    try {
      const token = localStorage.getItem('auth_token');
      const params = new URLSearchParams();
      
      if (selectedSkills.length > 0) params.append('skills', selectedSkills.join(','));
      if (selectedCategory) params.append('category', selectedCategory);
      if (selectedState) params.append('state', selectedState);
      if (selectedCities.length > 0) params.append('cities', selectedCities.join(','));
      if (experienceFrom) params.append('experienceFrom', experienceFrom);
      if (experienceTo) params.append('experienceTo', experienceTo);
      if (diversity !== 'Both') params.append('diversity', diversity);
      if (minSalary) params.append('minSalary', minSalary);
      if (maxSalary) params.append('maxSalary', maxSalary);
      if (noticePeriod !== 'Any') params.append('noticePeriod', noticePeriod);

      const response = await fetch(`http://localhost:3000/candidates/search?${params.toString()}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      const data = await response.json();
      setSearchResults(Array.isArray(data) ? data : []);
      setCurrentPage(1);
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectAll = (checked: boolean) => {
    setSelectedAll(checked);
    if (checked) {
      const allIds = new Set(paginatedResults.map((_, idx) => idx));
      setSelectedCandidates(allIds);
    } else {
      setSelectedCandidates(new Set());
    }
  };

  const handleSelectCandidate = (idx: number, checked: boolean) => {
    const newSelected = new Set(selectedCandidates);
    if (checked) {
      newSelected.add(idx);
    } else {
      newSelected.delete(idx);
    }
    setSelectedCandidates(newSelected);
    setSelectedAll(newSelected.size === paginatedResults.length);
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/recruiter">
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </Link>
      </div>
      
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">TALENT SEARCH</p>
          <h1 className="text-3xl font-semibold tracking-tight">Find Your Next Great Hire</h1>
          <p className="text-sm text-muted-foreground mt-2">Search and filter candidates based on your requirements. Get the best matches effortlessly.</p>
        </div>
        <div className="text-xs text-muted-foreground font-mono">
          {searchResults.length > 0 ? `${searchResults.length} candidates found` : "No candidates found"}
        </div>
      </div>

      {/* Filter Card */}
      <div className="mt-8 bg-card ring-1 ring-border rounded-xl p-6 mb-8">
        <div className="grid gap-6">
          
          {/* Skill Set */}
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3 block">Skill Set</label>
            <div className="space-y-3">
              {/* Selected Skills - Vertical List */}
              {selectedSkills.length > 0 && (
                <div className="bg-slate-900 border border-purple-500/30 rounded-lg overflow-hidden">
                  <div className="max-h-48 overflow-y-auto">
                    {selectedSkills.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center justify-between px-4 py-3 border-b border-purple-500/20 last:border-b-0 hover:bg-purple-900/20 transition-colors"
                      >
                        <span className="text-sm text-purple-200">{skill}</span>
                        <button
                          type="button"
                          onClick={() => setSelectedSkills(selectedSkills.filter(s => s !== skill))}
                          className="text-purple-400 hover:text-red-400 transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Skill Categories in Two Columns */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-2 block">Categories</label>
                  <Select value={selectedCategory} onValueChange={(value) => {
                    setSelectedCategory(value);
                  }}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category..." />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(skillCategories).map((category) => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-2 block">Skills</label>
                  <Select onValueChange={(value) => {
                    if (value && !selectedSkills.includes(value)) {
                      setSelectedSkills([...selectedSkills, value]);
                    }
                  }} disabled={!selectedCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder={selectedCategory ? "Select skill..." : "Select category first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedCategory && skillCategories[selectedCategory as keyof typeof skillCategories]?.map((skill) => (
                        <SelectItem key={skill} value={skill}>{skill}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Add Custom Skill */}
              {!showCustomSkillInput ? (
                <button
                  type="button"
                  onClick={() => setShowCustomSkillInput(true)}
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                  <Plus className="h-4 w-4" />
                  Add custom skill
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

          {/* Metropolitan City */}
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3 block">Metropolitan City</label>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {selectedCities.map((city) => (
                  <Badge
                    key={city}
                    variant="secondary"
                    className="px-3 py-1.5 text-sm flex items-center gap-1"
                  >
                    {city}
                    <button
                      type="button"
                      onClick={() => setSelectedCities(selectedCities.filter(c => c !== city))}
                      className="ml-1 hover:text-red-500 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              
              {/* State and City in 2 columns */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-2 block">State</label>
                  <Select value={selectedState} onValueChange={(value) => {
                    setSelectedState(value);
                    setSelectedCities([]); // Clear cities when state changes
                  }}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(indiaStatesDistricts).map((state) => (
                        <SelectItem key={state} value={state}>{state}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-2 block">City</label>
                  <Select onValueChange={(value) => {
                    if (value && !selectedCities.includes(value)) {
                      setSelectedCities([...selectedCities, value]);
                    }
                  }} disabled={!selectedState}>
                    <SelectTrigger>
                      <SelectValue placeholder={selectedState ? "Select city" : "Select state first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedState && indiaStatesDistricts[selectedState as keyof typeof indiaStatesDistricts]?.map((city) => (
                        <SelectItem key={city} value={city}>{city}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Add Custom City */}
              {!showCustomCityInput ? (
                <button
                  type="button"
                  onClick={() => setShowCustomCityInput(true)}
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                  <Plus className="h-4 w-4" />
                  Add custom city
                </button>
              ) : (
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter custom city"
                    value={customCity}
                    onChange={(e) => setCustomCity(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddCustomCity()}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleAddCustomCity}
                  >
                    Add
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setShowCustomCityInput(false);
                      setCustomCity("");
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Experience Range */}
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3 block">Experience</label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted-foreground mb-2 block">From (Years)</label>
                <Select value={experienceFrom} onValueChange={setExperienceFrom}>
                  <SelectTrigger>
                    <SelectValue placeholder="From" />
                  </SelectTrigger>
                  <SelectContent>
                    {experienceOptions.map((exp) => (
                      <SelectItem key={exp} value={exp}>{exp}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-2 block">To (Years)</label>
                <Select value={experienceTo} onValueChange={setExperienceTo}>
                  <SelectTrigger>
                    <SelectValue placeholder="To" />
                  </SelectTrigger>
                  <SelectContent>
                    {experienceOptions.map((exp) => (
                      <SelectItem key={exp} value={exp}>{exp}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Diversity */}
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3 block">Diversity</label>
            <div className="flex gap-2">
              {["Male", "Female", "Both"].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setDiversity(option)}
                  className={`px-5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    diversity === option
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Annual Salary Range */}
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3 block">Annual Salary (INR)</label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted-foreground mb-2 block">Min Salary</label>
                {showCustomMinSalary ? (
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter custom salary"
                      value={customMinSalary}
                      onChange={(e) => setCustomMinSalary(e.target.value)}
                      onBlur={() => {
                        if (customMinSalary) {
                          setMinSalary(customMinSalary);
                        }
                        setShowCustomMinSalary(false);
                      }}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setShowCustomMinSalary(false);
                        setCustomMinSalary("");
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <Select value={minSalary} onValueChange={(value) => {
                    if (value === "custom") {
                      setShowCustomMinSalary(true);
                    } else {
                      setMinSalary(value);
                    }
                  }}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Min Salary" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">0 L</SelectItem>
                      <SelectItem value="0.5">0.5 L</SelectItem>
                      <SelectItem value="1">1 L</SelectItem>
                      <SelectItem value="1.5">1.5 L</SelectItem>
                      <SelectItem value="2">2 L</SelectItem>
                      <SelectItem value="2.5">2.5 L</SelectItem>
                      <SelectItem value="3">3 L</SelectItem>
                      <SelectItem value="3.5">3.5 L</SelectItem>
                      <SelectItem value="4">4 L</SelectItem>
                      <SelectItem value="4.5">4.5 L</SelectItem>
                      <SelectItem value="5">5 L</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-2 block">Max Salary</label>
                {showCustomMaxSalary ? (
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter custom salary"
                      value={customMaxSalary}
                      onChange={(e) => setCustomMaxSalary(e.target.value)}
                      onBlur={() => {
                        if (customMaxSalary) {
                          setMaxSalary(customMaxSalary);
                        }
                        setShowCustomMaxSalary(false);
                      }}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setShowCustomMaxSalary(false);
                        setCustomMaxSalary("");
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <Select value={maxSalary} onValueChange={(value) => {
                    if (value === "custom") {
                      setShowCustomMaxSalary(true);
                    } else {
                      setMaxSalary(value);
                    }
                  }}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Max Salary" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0.5">0.5 L</SelectItem>
                      <SelectItem value="1">1 L</SelectItem>
                      <SelectItem value="1.5">1.5 L</SelectItem>
                      <SelectItem value="2">2 L</SelectItem>
                      <SelectItem value="2.5">2.5 L</SelectItem>
                      <SelectItem value="3">3 L</SelectItem>
                      <SelectItem value="3.5">3.5 L</SelectItem>
                      <SelectItem value="4">4 L</SelectItem>
                      <SelectItem value="4.5">4.5 L</SelectItem>
                      <SelectItem value="5">5 L</SelectItem>
                      <SelectItem value="5.5">5.5 L</SelectItem>
                      <SelectItem value="6">6 L</SelectItem>
                      <SelectItem value="6.5">6.5 L</SelectItem>
                      <SelectItem value="7">7 L</SelectItem>
                      <SelectItem value="7.5">7.5 L</SelectItem>
                      <SelectItem value="8">8 L</SelectItem>
                      <SelectItem value="8.5">8.5 L</SelectItem>
                      <SelectItem value="9">9 L</SelectItem>
                      <SelectItem value="9.5">9.5 L</SelectItem>
                      <SelectItem value="10">10 L</SelectItem>
                      <SelectItem value="12">12 L</SelectItem>
                      <SelectItem value="15">15 L</SelectItem>
                      <SelectItem value="20">20 L</SelectItem>
                      <SelectItem value="25">25 L</SelectItem>
                      <SelectItem value="30">30 L</SelectItem>
                      <SelectItem value="35">35 L</SelectItem>
                      <SelectItem value="40">40 L</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </div>
            </div>
          </div>

          {/* Notice Period */}
          <div>
            <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3 block">Notice Period</label>
            <div className="flex flex-wrap gap-2">
              {noticePeriodOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setNoticePeriod(option)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    noticePeriod === option
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Button
              variant="outline"
              onClick={handleClearAll}
            >
              Clear All
            </Button>
            <Button
              onClick={handleSearchCandidates}
              disabled={isSearching}
            >
              <Search className="h-4 w-4 mr-2" />
              {isSearching ? "Searching..." : "Search Candidates"}
            </Button>
          </div>
        </div>
      </div>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="mt-6 bg-card ring-1 ring-border rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div>
                <h3 className="text-sm font-semibold">{searchResults.length.toLocaleString()} Candidates Found</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Showing {(currentPage - 1) * candidatesPerPage + 1}-{Math.min(currentPage * candidatesPerPage, searchResults.length)} of {searchResults.length}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Select value={sortOption} onValueChange={setSortOption}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <table className="w-full text-left text-sm">
              <thead className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground bg-secondary/50">
                <tr>
                  <th className="px-6 py-3 w-12">
                    <input
                      type="checkbox"
                      checked={selectedAll}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                    />
                  </th>
                  <th className="px-6 py-3">Candidate</th>
                  <th className="px-6 py-3">Skills</th>
                  <th className="px-6 py-3">Experience</th>
                  <th className="px-6 py-3">Location</th>
                  <th className="px-6 py-3">Annual Salary (INR)</th>
                  <th className="px-6 py-3">Notice Period</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {paginatedResults.map((candidate: any, idx: number) => (
                  <tr key={candidate.id || idx} className="hover:bg-secondary/30 transition-colors">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedCandidates.has(idx)}
                        onChange={(e) => handleSelectCandidate(idx, e.target.checked)}
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback>
                            {(candidate.full_name || "C").charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{candidate.full_name || "Candidate"}</p>
                          <p className="text-xs text-muted-foreground">{candidate.title || "Role"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {(candidate.skills || []).slice(0, 3).map((skill: string, sIdx: number) => (
                          <Badge key={`${skill}-${sIdx}`} variant="secondary" className="text-xs">{skill}</Badge>
                        ))}
                        {(candidate.skills || []).length > 3 && (
                          <Badge variant="secondary" className="text-xs">+{(candidate.skills || []).length - 3}</Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{candidate.experience || "N/A"}</td>
                    <td className="px-6 py-4 text-muted-foreground">{candidate.location || "N/A"}</td>
                    <td className="px-6 py-4 text-muted-foreground">{candidate.salary || "N/A"}</td>
                    <td className="px-6 py-4 text-muted-foreground">{candidate.notice_period || "N/A"}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button size="sm" variant="outline">
                          View Profile
                        </Button>
                        <button className="p-1.5 rounded hover:bg-secondary transition-colors">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-border">
              <div className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
                <div className="flex gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const pageNum = i + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-8 h-8 rounded text-sm font-medium transition-colors ${
                          currentPage === pageNum
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {searchResults.length === 0 && !isSearching && (
          <div className="mt-6 bg-card ring-1 ring-border rounded-xl p-16 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No candidates found</h3>
            <p className="text-sm text-muted-foreground">Adjust your search criteria to find matching candidates</p>
          </div>
        )}
      </section>
  );
}
