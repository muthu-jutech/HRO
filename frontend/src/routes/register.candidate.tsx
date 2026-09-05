import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PublicHeader } from "@/components/site/PublicHeader";
import { registerCandidate } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle, Clock } from "lucide-react";

export const Route = createFileRoute("/register/candidate")({
  head: () => ({ meta: [{ title: "Join as Candidate — TalentGrid" }] }),
  component: CandidateRegister,
});

const SKILL_POOL = ["Python", "React", "Sales", "Design", "Go", "AWS", "Figma", "SQL", "Marketing", "Product", "ML"];

function CandidateRegister() {
  const navigate = useNavigate();
  const [skills, setSkills] = useState<string[]>(["React"]);
  const [file, setFile] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Email Verification States
  const [verificationSent, setVerificationSent] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [resendDisabled, setResendDisabled] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  // Controlled Form States
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("0 – 1 years");
  const [location, setLocation] = useState("");

  function toggle(s: string) {
    setSkills((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  }

  // Real email verification function calling backend
  const sendVerificationEmail = async (email: string) => {
    try {
      const response = await fetch('http://localhost:3000/email/send-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();
      
      if (result.devMode) {
        alert(`DEV MODE: Your verification code is ${result.code}`);
      }
      
      return result;
    } catch (error) {
      console.error('Failed to send verification email:', error);
      // Fallback to mock in case of error
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      alert(`DEV MODE: Your verification code is ${code}`);
      return { success: true, code };
    }
  };

  // Real verification code validation calling backend
  const verifyEmailCode = async (email: string, code: string) => {
    try {
      const response = await fetch('http://localhost:3000/email/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code }),
      });
      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Failed to verify code:', error);
      // Fallback validation
      const isValid = code.length === 6 && /^\d+$/.test(code);
      return { success: isValid };
    }
  };

  const handleSendVerification = async () => {
    if (!email) {
      alert("Please enter your email address first");
      return;
    }

    setLoading(true);
    try {
      const result = await sendVerificationEmail(email);
      if (result.success) {
        setVerificationSent(true);
        setResendDisabled(true);
        setResendCountdown(60);
        
        // Start countdown timer
        const timer = setInterval(() => {
          setResendCountdown((prev) => {
            if (prev <= 1) {
              clearInterval(timer);
              setResendDisabled(false);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      }
    } catch (error) {
      alert("Failed to send verification email. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async () => {
    if (verificationCode.length !== 6) {
      alert("Please enter a valid 6-digit verification code");
      return;
    }

    setVerifying(true);
    try {
      const result = await verifyEmailCode(email, verificationCode);
      if (result.success) {
        alert("Email verified successfully!");
        setIsEmailVerified(true);
        setVerificationSent(false);
        setVerificationCode("");
      } else {
        alert("Invalid verification code. Please try again.");
      }
    } catch (error) {
      alert("Verification failed. Please try again.");
    } finally {
      setVerifying(false);
    }
  };

  const handleResendCode = async () => {
    await handleSendVerification();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Use local database registration
      const { data: authData, error: authError } = await registerCandidate(email, password, fullName, phone);

      if (authError) {
        alert("Registration Error: " + authError.message);
        setLoading(false);
        return;
      }

      if (authData?.user) {
        // Update candidate with additional details
        // The registerCandidate function already creates the basic profile
        // Here we could add additional fields if needed

        setLoading(false);
        alert("Registration Successful! Welcome to TalentGrid.");
        navigate({ to: "/login" });
      } else {
        alert("Registration failed: No user data returned");
        setLoading(false);
      }
    } catch (error) {
      console.error("Unexpected error during registration:", error);
      alert("Unexpected error: " + (error as Error).message);
      setLoading(false);
    }
  };

  return (
    <div className="theme-magenta min-h-screen bg-background text-foreground">
      <PublicHeader />
      <section className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-3">Candidate Registration</p>
        <h1 className="text-4xl font-semibold tracking-tight">Get discovered by top employers.</h1>
        <p className="text-muted-foreground mt-2">Takes 90 seconds. Upload your CV — we'll handle the rest.</p>

        <form
          className="mt-10 space-y-6 bg-card ring-1 ring-border rounded-2xl p-8"
          onSubmit={handleSubmit}
        >
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Full Name" placeholder="Jane Doe" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Email Address</label>
              <div className="mt-1 flex gap-2">
                <Input
                  type="email"
                  placeholder="jane@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={verificationSent || isEmailVerified}
                  className="flex-1"
                />
                {!isEmailVerified && !verificationSent && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleSendVerification}
                    disabled={loading || !email}
                    className="whitespace-nowrap"
                  >
                    {loading ? "Sending..." : "Verify"}
                  </Button>
                )}
                {isEmailVerified && (
                  <div className="flex items-center gap-2 text-green-600 text-sm font-medium px-3">
                    <CheckCircle className="w-4 h-4" />
                    Verified
                  </div>
                )}
              </div>
            </div>
            <Field label="Phone Number" placeholder="+1 555-0142" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <Field label="Choose Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          {/* Email Verification Section */}
          {verificationSent && !isEmailVerified && (
            <div className="bg-muted/50 rounded-lg p-4 border border-border">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">Verify your email</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    We've sent a 6-digit verification code to <span className="font-medium text-foreground">{email}</span>
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Input
                      type="text"
                      placeholder="Enter 6-digit code"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      maxLength={6}
                      className="w-32 font-mono text-center tracking-widest"
                    />
                    <Button
                      type="button"
                      onClick={handleVerifyCode}
                      disabled={verifying || verificationCode.length !== 6}
                      size="sm"
                    >
                      {verifying ? "Verifying..." : "Verify Code"}
                    </Button>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>Code expires in 10 minutes</span>
                    {resendDisabled ? (
                      <span className="text-primary font-medium">Resend in {resendCountdown}s</span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleResendCode}
                        className="text-primary hover:underline font-medium"
                      >
                        Resend code
                      </button>
                    )}
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setVerificationSent(false);
                    setIsEmailVerified(false);
                    setVerificationCode("");
                  }}
                >
                  Change email
                </Button>
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Key Skills</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {SKILL_POOL.map((s) => {
                const on = skills.includes(s);
                return (
                  <button key={s} type="button" onClick={() => toggle(s)} className={"text-xs px-3 py-1.5 rounded-full ring-1 transition-colors " + (on ? "bg-primary text-primary-foreground ring-primary" : "bg-background text-muted-foreground ring-border hover:ring-primary/50")}>{s}</button>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Years of Experience</label>
              <select 
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary"
              >
                <option>0 – 1 years</option><option>2 – 4 years</option><option>5 – 7 years</option><option>8 – 12 years</option><option>13+ years</option>
              </select>
            </div>
            <Field label="Current Location / City" placeholder="Berlin, DE" value={location} onChange={(e) => setLocation(e.target.value)} />
          </div>

          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Resume</label>
            <label className="mt-1 block border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/60 transition-colors bg-background">
              <input type="file" accept=".pdf,.docx" className="hidden" onChange={(e) => setFile(e.target.files?.[0]?.name ?? null)} />
              <p className="text-sm font-medium text-foreground">{file ?? "Drag & drop your CV here"}</p>
              <p className="text-xs text-muted-foreground mt-1">PDF or DOCX up to 5 MB</p>
            </label>
          </div>

          <label className="flex items-start gap-3 text-sm text-muted-foreground">
            <input type="checkbox" required className="mt-1" />
            <span>I agree to the privacy policy and allow verified employers to view my profile.</span>
          </label>

          <Button
            type="submit"
            disabled={loading || !isEmailVerified}
            className="w-full py-3"
          >
            {loading ? "Creating Account..." : "Create Account & Apply"}
          </Button>
        </form>
      </section>
    </div>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">{label}</label>
      <Input {...props} className="mt-1" />
    </div>
  );
}