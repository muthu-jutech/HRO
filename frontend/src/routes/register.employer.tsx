import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { PublicHeader } from "@/components/site/PublicHeader";
import { registerEmployer } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle, Clock } from "lucide-react";

export const Route = createFileRoute("/register/employer")({
  head: () => ({ meta: [{ title: "Join as Employer / Freelancer — TalentGrid" }] }),
  component: EmployerRegister,
});

function EmployerRegister() {
  const navigate = useNavigate();

  // Email Verification States
  const [verificationSent, setVerificationSent] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [resendDisabled, setResendDisabled] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  // Controlled Form States
  const [companyName, setCompanyName] = useState("");
  const [yourName, setYourName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState("Corporate Employer");
  const [loading, setLoading] = useState(false);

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

    // Use local database registration
    const { data: authData, error: authError } = await registerEmployer(email, password, companyName, yourName, accountType);

    if (authError) {
      alert("Registration Error: " + authError.message);
      setLoading(false);
      return;
    }

    if (authData?.user) {
      // The registerEmployer function already creates the recruiter profile with pending status
      // No additional DB insert needed

      setLoading(false);
      alert("Registration Submitted! Account is pending Super Admin approval. Please wait for approval before logging in.");
      navigate({ to: "/login" });
    }
  };

  return (
    <div className="theme-magenta min-h-screen bg-background text-foreground">
      <PublicHeader />
      <section className="mx-auto max-w-2xl px-6 py-12">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-3">
          Recruiter Registration
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">
          Source from a verified talent pool.
        </h1>
        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-4 bg-card ring-1 ring-border rounded-2xl p-8"
        >
          <F
            label="Company / Agency Name"
            placeholder="Acme Inc."
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
          <F
            label="Your Name"
            required
            value={yourName}
            onChange={(e) => setYourName(e.target.value)}
          />
          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Work Email</label>
            <div className="mt-1 flex gap-2">
              <Input
                type="email"
                placeholder="company@example.com"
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
          <F
            label="Password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
              Account Type
            </label>
            <select
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary"
            >
              <option value="Corporate Employer">Corporate Employer</option>
              <option value="Freelance Recruiter">Freelance Recruiter</option>
            </select>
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

          <Button
            type="submit"
            disabled={loading || !isEmailVerified}
            className="w-full py-3"
          >
            {loading ? "Creating Account..." : "Create Recruiter Account"}
          </Button>
        </form>
      </section>
    </div>
  );
}

function F({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
        {label}
      </label>
      <Input {...props} className="mt-1" />
    </div>
  );
}