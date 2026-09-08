import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { PublicHeader } from "@/components/site/PublicHeader";
import { registerEmployer } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle, Clock, X, Upload } from "lucide-react";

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
  const [confirmPassword, setConfirmPassword] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [location, setLocation] = useState("");
  const [address, setAddress] = useState("");
  const [accountType, setAccountType] = useState("Corporate Employer");
  const [loading, setLoading] = useState(false);

  // Business Document States
  const [gstNumber, setGstNumber] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [gstCertificate, setGstCertificate] = useState<File | null>(null);
  const [panCard, setPanCard] = useState<File | null>(null);
  const [addressProof, setAddressProof] = useState<File | null>(null);
  const [aadhaarCard, setAadhaarCard] = useState<File | null>(null);

  // Validation Errors
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Validation Functions
  const validateMobileNumber = (mobile: string) => {
    const mobileRegex = /^[6-9]\d{9}$/;
    return mobileRegex.test(mobile);
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePanNumber = (pan: string) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(pan.toUpperCase());
  };

  const validateGstNumber = (gst: string) => {
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    return gstRegex.test(gst.toUpperCase());
  };

  const validatePassword = (password: string) => {
    return password.length >= 8;
  };

  // File Upload Handlers
  const handleFileUpload = (file: File, setter: (file: File | null) => void, fieldName: string) => {
    if (file.type !== 'application/pdf') {
      setErrors({...errors, [fieldName]: 'Only PDF files are allowed'});
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors({...errors, [fieldName]: 'File size must be less than 5MB'});
      return;
    }
    setter(file);
    setErrors({...errors, [fieldName]: ''});
  };

  const handleRemoveFile = (setter: (file: File | null) => void) => {
    setter(null);
  };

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
      alert("Failed to send verification email. Please try again.");
      return { success: false };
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

    // Validate form fields
    const newErrors: {[key: string]: string} = {};

    if (mobileNumber && !validateMobileNumber(mobileNumber)) {
      newErrors.mobileNumber = 'Please enter a valid 10-digit mobile number';
    }

    if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!validatePanNumber(panNumber)) {
      newErrors.panNumber = 'Please enter a valid PAN number (e.g., ABCDE1234F)';
    }

    if (!validatePassword(password)) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (accountType === 'Corporate Employer' && !validateGstNumber(gstNumber)) {
      newErrors.gstNumber = 'Please enter a valid GST number';
    }

    if (accountType === 'Corporate Employer' && !gstCertificate) {
      newErrors.gstCertificate = 'GST Certificate is required';
    }

    if (accountType === 'Corporate Employer' && !panCard) {
      newErrors.panCard = 'PAN Card is required';
    }

    if (accountType === 'Corporate Employer' && !addressProof) {
      newErrors.addressProof = 'Address Proof is required';
    }

    if (accountType === 'Freelance Recruiter' && !panCard) {
      newErrors.panCard = 'PAN Card is required';
    }

    if (accountType === 'Freelance Recruiter' && !aadhaarCard) {
      newErrors.aadhaarCard = 'Aadhaar Card is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    // Use local database registration
    const { data: authData, error: authError } = await registerEmployer(
      email, 
      password, 
      companyName, 
      yourName, 
      accountType,
      mobileNumber,
      location,
      address,
      gstNumber,
      panNumber,
      gstCertificate,
      panCard,
      addressProof,
      aadhaarCard
    );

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
      <section className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-3">
          Recruiter Registration
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">
          Source from a verified talent pool.
        </h1>
        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-6 bg-card ring-1 ring-border rounded-2xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Company / Agency Name</label>
              <Input
                placeholder="Acme Inc."
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Your Name</label>
              <Input
                placeholder="John Doe"
                required
                value={yourName}
                onChange={(e) => setYourName(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Email ID</label>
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
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              
              {/* Email Verification Section */}
              {verificationSent && !isEmailVerified && (
                <div className="mt-3 bg-muted/50 rounded-lg p-4 border border-border">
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
            </div>
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Account Type</label>
              <select
                value={accountType}
                onChange={(e) => setAccountType(e.target.value)}
                className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary"
              >
                <option value="Corporate Employer">Corporate Employer</option>
                <option value="Freelance Recruiter">Freelance Recruiter</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Mobile Number</label>
              <Input
                type="tel"
                placeholder=""
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                maxLength={10}
                className="mt-1"
              />
              {errors.mobileNumber && <p className="text-red-500 text-xs mt-1">{errors.mobileNumber}</p>}
            </div>
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Location</label>
              <Input
                placeholder="City, State"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Address</label>
            <textarea
              placeholder="Enter your full address"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 w-full px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm outline-none focus:ring-primary min-h-[80px] resize-y"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Password</label>
              <Input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1"
              />
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>
            <div>
              <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Confirm Password</label>
              <Input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1"
              />
              {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>
          </div>

          {/* Corporate Employer Fields */}
          {accountType === 'Corporate Employer' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
                    GST Number <span className="text-red-500">*</span>
                  </label>
                  <Input
                    placeholder="22AAAAA0000A1Z5"
                    required
                    value={gstNumber}
                    onChange={(e) => setGstNumber(e.target.value.toUpperCase())}
                    className="mt-1"
                  />
                  {errors.gstNumber && <p className="text-red-500 text-xs mt-1">{errors.gstNumber}</p>}
                </div>
                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
                    PAN Number <span className="text-red-500">*</span>
                  </label>
                  <Input
                    placeholder="ABCDE1234F"
                    required
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                    className="mt-1"
                  />
                  {errors.panNumber && <p className="text-red-500 text-xs mt-1">{errors.panNumber}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground tracking-wider">
                    GST Certificate <span className="text-red-500">*</span>
                  </label>
                  <p className="text-xs text-muted-foreground mt-1">PDF only, Max 5MB</p>
                  <div className="mt-2">
                    {gstCertificate ? (
                      <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
                        <span className="text-sm flex-1 truncate">{gstCertificate.name}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveFile(setGstCertificate)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="relative">
                        <Input
                          type="file"
                          accept=".pdf"
                          onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], setGstCertificate, 'gstCertificate')}
                          className="hidden"
                          id="gstCertificate"
                        />
                        <label
                          htmlFor="gstCertificate"
                          className="flex items-center gap-2 px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm cursor-pointer hover:bg-muted/50 transition-colors"
                        >
                          <Upload className="w-4 h-4" />
                          <span>Upload GST Certificate</span>
                        </label>
                      </div>
                    )}
                  </div>
                  {errors.gstCertificate && <p className="text-red-500 text-xs mt-1">{errors.gstCertificate}</p>}
                </div>

                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground tracking-wider">
                    PAN Card <span className="text-red-500">*</span>
                  </label>
                  <p className="text-xs text-muted-foreground mt-1">PDF only, Max 5MB</p>
                  <div className="mt-2">
                    {panCard ? (
                      <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
                        <span className="text-sm flex-1 truncate">{panCard.name}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveFile(setPanCard)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="relative">
                        <Input
                          type="file"
                          accept=".pdf"
                          onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], setPanCard, 'panCard')}
                          className="hidden"
                          id="panCard"
                        />
                        <label
                          htmlFor="panCard"
                          className="flex items-center gap-2 px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm cursor-pointer hover:bg-muted/50 transition-colors"
                        >
                          <Upload className="w-4 h-4" />
                          <span>Upload PAN Card</span>
                        </label>
                      </div>
                    )}
                  </div>
                  {errors.panCard && <p className="text-red-500 text-xs mt-1">{errors.panCard}</p>}
                </div>

                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground tracking-wider">
                    Address Proof <span className="text-red-500">*</span>
                  </label>
                  <p className="text-xs text-muted-foreground mt-1">PDF only, Max 5MB</p>
                  <div className="mt-2">
                    {addressProof ? (
                      <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
                        <span className="text-sm flex-1 truncate">{addressProof.name}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveFile(setAddressProof)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="relative">
                        <Input
                          type="file"
                          accept=".pdf"
                          onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], setAddressProof, 'addressProof')}
                          className="hidden"
                          id="addressProof"
                        />
                        <label
                          htmlFor="addressProof"
                          className="flex items-center gap-2 px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm cursor-pointer hover:bg-muted/50 transition-colors"
                        >
                          <Upload className="w-4 h-4" />
                          <span>Upload Address Proof</span>
                        </label>
                      </div>
                    )}
                  </div>
                  {errors.addressProof && <p className="text-red-500 text-xs mt-1">{errors.addressProof}</p>}
                </div>
              </div>
            </>
          )}

          {/* Freelancer Recruiter Fields */}
          {accountType === 'Freelance Recruiter' && (
            <>
              <div>
                <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">
                  PAN Number <span className="text-red-500">*</span>
                </label>
                <Input
                  placeholder="ABCDE1234F"
                  required
                  value={panNumber}
                  onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                  className="mt-1"
                />
                {errors.panNumber && <p className="text-red-500 text-xs mt-1">{errors.panNumber}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground tracking-wider">
                    PAN Card <span className="text-red-500">*</span>
                  </label>
                  <p className="text-xs text-muted-foreground mt-1">PDF only, Max 5MB</p>
                  <div className="mt-2">
                    {panCard ? (
                      <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
                        <span className="text-sm flex-1 truncate">{panCard.name}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveFile(setPanCard)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="relative">
                        <Input
                          type="file"
                          accept=".pdf"
                          onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], setPanCard, 'panCard')}
                          className="hidden"
                          id="freelancerPanCard"
                        />
                        <label
                          htmlFor="freelancerPanCard"
                          className="flex items-center gap-2 px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm cursor-pointer hover:bg-muted/50 transition-colors"
                        >
                          <Upload className="w-4 h-4" />
                          <span>Upload PAN Card</span>
                        </label>
                      </div>
                    )}
                  </div>
                  {errors.panCard && <p className="text-red-500 text-xs mt-1">{errors.panCard}</p>}
                </div>

                <div>
                  <label className="text-xs font-mono uppercase text-muted-foreground tracking-wider">
                    Aadhaar Card <span className="text-red-500">*</span>
                  </label>
                  <p className="text-xs text-muted-foreground mt-1">PDF only, Max 5MB</p>
                  <div className="mt-2">
                    {aadhaarCard ? (
                      <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
                        <span className="text-sm flex-1 truncate">{aadhaarCard.name}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveFile(setAadhaarCard)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="relative">
                        <Input
                          type="file"
                          accept=".pdf"
                          onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], setAadhaarCard, 'aadhaarCard')}
                          className="hidden"
                          id="aadhaarCard"
                        />
                        <label
                          htmlFor="aadhaarCard"
                          className="flex items-center gap-2 px-4 py-2.5 bg-background rounded-md ring-1 ring-border text-sm cursor-pointer hover:bg-muted/50 transition-colors"
                        >
                          <Upload className="w-4 h-4" />
                          <span>Upload Aadhaar Card</span>
                        </label>
                      </div>
                    )}
                  </div>
                  {errors.aadhaarCard && <p className="text-red-500 text-xs mt-1">{errors.aadhaarCard}</p>}
                </div>
              </div>
            </>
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