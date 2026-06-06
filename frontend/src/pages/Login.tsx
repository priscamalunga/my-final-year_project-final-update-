


import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import AuthLayout from "@/components/auth/AuthLayout";
import {
  AuthInput,
  AuthPrimaryButton,
  AuthGhostButton,
} from "@/components/auth/AuthFields";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"login" | "otp">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const { login, verifyOtp } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({ title: "Missing fields", description: "Enter email and password.", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const result = await login(email, password);
      if (result.needsOtp) {
        setStep("otp");
        setOtp("");
        toast({ title: "OTP sent", description: result.message || "Check your email." });
      }
    } catch (error: unknown) {
      toast({
        title: "Login failed",
        description: error instanceof Error ? error.message : "Invalid credentials.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      toast({ title: "Invalid OTP", description: "Enter the 6-digit code.", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      await verifyOtp(email, otp);
      const stored = localStorage.getItem("user");
      const role = stored ? JSON.parse(stored)?.role : "employee";
      toast({ title: "Welcome back!", description: "Login successful." });
      // admin → "/" (Index/HR dashboard), employee → "/my-dashboard"
      navigate(role === "admin" ? "/dashboard" : "/my-dashboard", { replace: true });
    } catch (error: unknown) {
      toast({
        title: "Verification failed",
        description: error instanceof Error ? error.message : "Invalid OTP.",
        variant: "destructive",
      });
      setOtp("");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setResendLoading(true);
    try {
      const result = await login(email, password);
      if (result.needsOtp) {
        toast({ title: "OTP resent", description: "A new code was sent to your email." });
        setOtp("");
      }
    } catch {
      toast({ title: "Failed to resend", variant: "destructive" });
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <AuthLayout
      formTitle={step === "login" ? "Sign in" : "Verify OTP"}
      formSubtitle={
        step === "login"
          ? "Use your company email and password"
          : `A 6-digit code was sent to ${email}`
      }
    >
      {step === "login" ? (
        <form onSubmit={handleLoginSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <AuthInput
            label="E-mail address"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            disabled={loading}
            autoComplete="email"
          />
          <div style={{ position: "relative" }}>
            <AuthInput
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              disabled={loading}
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "12px",
                top: "34px",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#999",
                display: "flex",
                alignItems: "center",
              }}
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#666", cursor: "pointer" }}>
              <input type="checkbox" style={{ accentColor: "#1565c0" }} />
              Remember me
            </label>
            <Link
              to="/forgot-password"
              style={{ fontSize: "13px", color: "#1565c0", textDecoration: "none", fontWeight: 600 }}
            >
              Forgot Password?
            </Link>
          </div>

          <AuthPrimaryButton loading={loading}>Sign in</AuthPrimaryButton>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: "2px 0" }}>
            <div style={{ flex: 1, height: "1px", background: "#e0e0e0" }} />
            <span style={{ fontSize: "12px", color: "#aaa" }}>or</span>
            <div style={{ flex: 1, height: "1px", background: "#e0e0e0" }} />
          </div>

          <p style={{ textAlign: "center", fontSize: "13px", color: "#888", marginTop: "4px" }}>
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "#1565c0", fontWeight: 700, textDecoration: "none" }}>
              Sign Up
            </Link>
          </p>
        </form>
      ) : (
        <form onSubmit={handleOtpSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <AuthInput
            label="One-time code"
            type="text"
            inputMode="numeric"
            placeholder="6-digit code"
            value={otp}
            onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
            maxLength={6}
            required
            disabled={loading}
            autoFocus
          />
          <AuthPrimaryButton loading={loading}>Verify & continue</AuthPrimaryButton>
          <AuthGhostButton
            type="button"
            onClick={handleResendOtp}
            loading={resendLoading}
            disabled={loading}
          >
            {resendLoading ? "Sending…" : "Resend OTP"}
          </AuthGhostButton>
          <AuthGhostButton type="button" onClick={() => { setStep("login"); setOtp(""); }} disabled={loading}>
            ← Back to login
          </AuthGhostButton>
        </form>
      )}
    </AuthLayout>
  );
};

export default Login;