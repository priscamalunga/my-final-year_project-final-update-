import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AuthLayout from "@/components/auth/AuthLayout";
import { AuthInput, AuthPrimaryButton, AuthGhostButton, AuthNotice } from "@/components/auth/AuthFields";

const API_BASE_URL = "http://localhost:8080/api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!email) {
      toast({ title: "Email required", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await res.json();
      if (result.success) {
        setSubmitted(true);
        toast({ title: "Reset link sent", description: "Check your email." });
      } else {
        toast({ title: "Error", description: result.message || "Failed.", variant: "destructive" });
      }
    } catch {
      toast({ title: "Network error", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <AuthLayout formTitle="email sent" formSubtitle="Link expires in 15 minutes">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-500/20 ring-1 ring-blue-400/40">
            <Mail className="h-7 w-7 text-blue-300" />
          </div>
          <AuthNotice variant="success">
            Reset link sent to <strong className="text-white">{email}</strong>
          </AuthNotice>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="mt-6 w-full rounded-xl bg-white py-3 text-sm font-bold text-[#0c1a3a]"
          >
            Back to login
          </button>
          <AuthGhostButton type="button" onClick={() => handleSubmit()} className="mt-2">
            Didn&apos;t receive it? Try again
          </AuthGhostButton>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout formTitle="reset password" formSubtitle="We'll email you a reset link">
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthInput
          label="E-mail"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          disabled={loading}
          autoFocus
        />
        <AuthPrimaryButton loading={loading}>Send reset link</AuthPrimaryButton>
        <AuthGhostButton type="button" onClick={() => navigate("/login")} disabled={loading}>
          ← Back to login
        </AuthGhostButton>
        <AuthNotice>Check spam if you don&apos;t see the email within a few minutes.</AuthNotice>
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;
