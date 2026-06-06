import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { CheckCircle, AlertCircle, Loader2, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AuthLayout from "@/components/auth/AuthLayout";
import { AuthInput, AuthPrimaryButton, AuthGhostButton, AuthNotice } from "@/components/auth/AuthFields";

const API_BASE_URL = "http://localhost:8080/api";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [validating, setValidating] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  useEffect(() => {
    const tokenParam = searchParams.get("token");
    if (!tokenParam) {
      setValidating(false);
      setTokenValid(false);
      return;
    }
    setToken(tokenParam);
    validateToken(tokenParam);
  }, [searchParams]);

  const validateToken = async (tokenParam: string) => {
    setValidating(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/validate-reset-token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: tokenParam }),
      });
      const result = await res.json();
      if (result.success && result.email) {
        setEmail(result.email);
        setTokenValid(true);
      } else {
        setTokenValid(false);
        toast({ title: "Invalid or expired link", variant: "destructive" });
      }
    } catch {
      setTokenValid(false);
    } finally {
      setValidating(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast({ title: "Passwords don't match", variant: "destructive" });
      return;
    }
    if (newPassword.length < 6) {
      toast({ title: "Password too short", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
      });
      const result = await res.json();
      if (result.success) {
        setResetSuccess(true);
        toast({ title: "Password reset!" });
        setTimeout(() => navigate("/login"), 3000);
      } else {
        toast({ title: "Reset failed", description: result.message, variant: "destructive" });
      }
    } catch (error: unknown) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Network error",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (validating) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#060d1f]">
        <img
          src="/images/auth/ritco-coach.png"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-[#060d1f]/80" />
        <div className="relative z-10 text-center text-white">
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-blue-400" />
          <p className="mt-4 text-sm text-white/60">Validating reset link…</p>
        </div>
      </div>
    );
  }

  if (!tokenValid) {
    return (
      <AuthLayout formTitle="invalid link" formSubtitle="Request a new reset link to continue">
        <div className="flex flex-col items-center text-center">
          <AlertCircle className="mb-4 h-12 w-12 text-red-400" />
          <AuthNotice variant="error">This reset link is invalid or has expired.</AuthNotice>
          <Link
            to="/login"
            className="mt-6 block w-full rounded-xl bg-white py-3 text-center text-sm font-bold text-[#0c1a3a]"
          >
            Back to login
          </Link>
          <Link
            to="/forgot-password"
            className="mt-3 block w-full rounded-xl border border-white/20 py-2.5 text-center text-sm font-semibold text-white"
          >
            Request new link
          </Link>
        </div>
      </AuthLayout>
    );
  }

  if (resetSuccess) {
    return (
      <AuthLayout formTitle="success" formSubtitle="Your password has been updated">
        <div className="flex flex-col items-center text-center">
          <CheckCircle className="mb-4 h-12 w-12 text-emerald-400" />
          <AuthNotice variant="success">Redirecting to login…</AuthNotice>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="mt-6 w-full rounded-xl bg-white py-3 text-sm font-bold text-[#0c1a3a]"
          >
            Go to login
          </button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout formTitle="new password" formSubtitle={`For ${email} · at least 6 characters`}>
      <form onSubmit={handleResetPassword} className="space-y-4">
        <div className="relative">
          <AuthInput
            label="New password"
            type={showPassword ? "text" : "password"}
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            required
            minLength={6}
            disabled={loading}
            className="pr-12"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[2.15rem] text-white/45"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        <div className="relative">
          <AuthInput
            label="Confirm password"
            type={showConfirm ? "text" : "password"}
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            required
            disabled={loading}
            className="pr-12"
          />
          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            className="absolute right-3 top-[2.15rem] text-white/45"
          >
            {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        <AuthPrimaryButton loading={loading}>Reset password</AuthPrimaryButton>
        <AuthGhostButton type="button" onClick={() => navigate("/login")} disabled={loading}>
          ← Back to login
        </AuthGhostButton>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;
