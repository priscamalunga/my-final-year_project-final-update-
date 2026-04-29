



// src/pages/Login.tsx
import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<'login' | 'otp'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const { login, verifyOtp, isEmployeeRegistered } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast({ 
        title: "Missing fields", 
        description: "Please enter both email and password.", 
        variant: "destructive" 
      });
      return;
    }
    
    setLoading(true);
    try {
      console.log("Attempting login with email:", email);
      const result = await login(email, password);
      console.log("Login result:", result);
      
      if (result.needsOtp) {
        setStep('otp');
        toast({ 
          title: "OTP Sent", 
          description: result.message || "Please check your email for the verification code." 
        });
        setOtp("");
      }
    } catch (error: any) {
      console.error("Login error:", error);
      toast({ 
        title: "Login failed", 
        description: error.message || "Invalid email or password.", 
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!otp || otp.length !== 6) {
      toast({ 
        title: "Invalid OTP", 
        description: "Please enter a valid 6-digit OTP code.", 
        variant: "destructive" 
      });
      return;
    }
    
    setLoading(true);
    try {
      console.log("Verifying OTP for email:", email, "OTP:", otp);
      await verifyOtp(email, otp);
      console.log("OTP verification successful");
      toast({ 
        title: "Welcome back!", 
        description: "Login successful. Redirecting..." 
      });
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error: any) {
      console.error("OTP verification error:", error);
      toast({ 
        title: "Verification failed", 
        description: error.message || "Invalid OTP. Please try again.", 
        variant: "destructive" 
      });
      setOtp("");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setResendLoading(true);
    try {
      console.log("Resending OTP for email:", email);
      const result = await login(email, password);
      if (result.needsOtp) {
        toast({ 
          title: "OTP Resent", 
          description: "A new verification code has been sent to your email." 
        });
        setOtp("");
      }
    } catch (error: any) {
      toast({ 
        title: "Failed to resend OTP", 
        description: error.message || "Please try again.", 
        variant: "destructive" 
      });
    } finally {
      setResendLoading(false);
    }
  };

  const handleBack = () => {
    setStep('login');
    setOtp('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary mb-4">
            <Shield className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-display font-bold text-foreground">HR Portal</h1>
          <p className="text-muted-foreground mt-2">Sign in to your account</p>
        </div>

        <Card className="border-border/50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl font-display">
              {step === 'login' ? 'Sign In' : 'Verify OTP'}
            </CardTitle>
            <CardDescription>
              {step === 'login' 
                ? 'Enter your credentials to continue' 
                : `Enter the 6-digit OTP sent to ${email}`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="you@company.com" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                    disabled={loading}
                    autoComplete="email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input 
                      id="password" 
                      type={showPassword ? "text" : "password"} 
                      placeholder="••••••••" 
                      value={password} 
                      onChange={(e) => setPassword(e.target.value)} 
                      required 
                      disabled={loading}
                      autoComplete="current-password"
                    />
                    <button 
                      type="button" 
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" 
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleOtpSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="otp">OTP Code</Label>
                  <Input 
                    id="otp" 
                    type="text" 
                    placeholder="Enter 6-digit code" 
                    value={otp} 
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                      setOtp(value);
                    }} 
                    required 
                    disabled={loading}
                    maxLength={6}
                    pattern="\d{6}"
                    autoFocus
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Enter the 6-digit code sent to your email
                  </p>
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Verifying..." : "Verify OTP"}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  className="w-full" 
                  onClick={handleResendOtp}
                  disabled={resendLoading}
                >
                  {resendLoading ? "Sending..." : "Resend OTP"}
                </Button>
                <Button 
                  type="button" 
                  variant="ghost" 
                  className="w-full" 
                  onClick={handleBack}
                  disabled={loading}
                >
                  Back to Login
                </Button>
              </form>
            )}
            
            <div className="mt-4 text-center text-sm text-muted-foreground">
              Need access? <Link to="/register" className="text-primary hover:underline font-medium">Request Account</Link>
            </div>
            
            <div className="mt-6 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-blue-800 dark:text-blue-400 mb-1">Important Note:</p>
                  <p className="text-xs text-blue-700 dark:text-blue-500">
                    Only employees who have been registered in the system by HR can log in. 
                    If you're a new employee, please contact HR to create your employee record first.
                  </p>
                </div>
              </div>
            </div>
            
            {step === 'otp' && process.env.NODE_ENV === 'development' && (
              <p className="text-xs text-amber-600 mt-2 text-center">
                ℹ️ For testing: Check server console for OTP code
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;