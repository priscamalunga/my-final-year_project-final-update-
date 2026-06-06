

import React from "react";
import { Loader2 } from "lucide-react";

/* ── Input ── */
interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}
export const AuthInput: React.FC<AuthInputProps> = ({ label, className = "", ...props }) => (
  <div style={{ marginBottom: "0" }}>
    {label && (
      <label style={{
        display: "block",
        fontSize: "12px",
        fontWeight: 600,
        color: "#555",
        marginBottom: "5px",
        fontFamily: "'Poppins', sans-serif",
      }}>
        {label}
      </label>
    )}
    <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
      <input
        {...props}
        className={className}
        style={{
          width: "100%",
          padding: "11px 44px 11px 16px",
          border: "1.5px solid #e0e0e0",
          borderRadius: "10px",
          fontSize: "14px",
          color: "#1a1a2e",
          background: "#f7f9fc",
          outline: "none",
          fontFamily: "'Poppins', sans-serif",
          transition: "border-color 0.2s",
        }}
        onFocus={e => (e.target.style.borderColor = "#1565c0")}
        onBlur={e => (e.target.style.borderColor = "#e0e0e0")}
      />
    </div>
  </div>
);

/* ── Select ── */
interface AuthSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  children: React.ReactNode;
}
export const AuthSelect: React.FC<AuthSelectProps> = ({ label, children, ...props }) => (
  <div>
    {label && (
      <label style={{
        display: "block",
        fontSize: "12px",
        fontWeight: 600,
        color: "#555",
        marginBottom: "5px",
        fontFamily: "'Poppins', sans-serif",
      }}>
        {label}
      </label>
    )}
    <select
      {...props}
      style={{
        width: "100%",
        padding: "11px 16px",
        border: "1.5px solid #e0e0e0",
        borderRadius: "10px",
        fontSize: "14px",
        color: "#1a1a2e",
        background: "#f7f9fc",
        outline: "none",
        fontFamily: "'Poppins', sans-serif",
        appearance: "none",
        cursor: "pointer",
      }}
    >
      {children}
    </select>
  </div>
);

/* ── Primary Button ── */
interface AuthPrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  children: React.ReactNode;
}
export const AuthPrimaryButton: React.FC<AuthPrimaryButtonProps> = ({ loading, children, disabled, ...props }) => (
  <button
    {...props}
    disabled={loading || disabled}
    style={{
      width: "100%",
      padding: "13px",
      background: loading || disabled ? "#90afd4" : "#1565c0",
      color: "#fff",
      border: "none",
      borderRadius: "10px",
      fontSize: "15px",
      fontWeight: 700,
      fontFamily: "'Nunito', sans-serif",
      cursor: loading || disabled ? "not-allowed" : "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
      transition: "background 0.2s, transform 0.1s",
      letterSpacing: "0.3px",
    }}
    onMouseEnter={e => { if (!loading && !disabled) (e.currentTarget.style.background = "#0d47a1"); }}
    onMouseLeave={e => { if (!loading && !disabled) (e.currentTarget.style.background = "#1565c0"); }}
  >
    {loading && <Loader2 style={{ width: 16, height: 16, animation: "spin 1s linear infinite" }} />}
    {children}
    <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
  </button>
);

/* ── Ghost Button ── */
export const AuthGhostButton: React.FC<AuthPrimaryButtonProps> = ({ loading, children, disabled, ...props }) => (
  <button
    {...props}
    disabled={loading || disabled}
    style={{
      width: "100%",
      padding: "12px",
      background: "transparent",
      color: "#1565c0",
      border: "1.5px solid #1565c0",
      borderRadius: "10px",
      fontSize: "14px",
      fontWeight: 600,
      fontFamily: "'Poppins', sans-serif",
      cursor: loading || disabled ? "not-allowed" : "pointer",
      transition: "background 0.2s",
    }}
    onMouseEnter={e => { (e.currentTarget.style.background = "#e8f0fe"); }}
    onMouseLeave={e => { (e.currentTarget.style.background = "transparent"); }}
  >
    {children}
  </button>
);

/* ── Notice ── */
interface AuthNoticeProps {
  variant?: "default" | "success" | "error";
  children: React.ReactNode;
}
export const AuthNotice: React.FC<AuthNoticeProps> = ({ variant = "default", children }) => {
  const styles: Record<string, React.CSSProperties> = {
    default: { background: "#f0f4ff", color: "#555", border: "1px solid #d0dcf5" },
    success: { background: "#e8f5e9", color: "#2e7d32", border: "1px solid #a5d6a7" },
    error: { background: "#fdecea", color: "#c62828", border: "1px solid #ef9a9a" },
  };
  return (
    <div style={{
      ...styles[variant],
      padding: "10px 14px",
      borderRadius: "8px",
      fontSize: "12.5px",
      fontFamily: "'Poppins', sans-serif",
      lineHeight: 1.5,
    }}>
      {children}
    </div>
  );
};
