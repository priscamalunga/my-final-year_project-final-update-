// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Eye, EyeOff, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import AuthLayout from "@/components/auth/AuthLayout";
// import {
//   AuthInput,
//   AuthSelect,
//   AuthPrimaryButton,
//   AuthNotice,
// } from "@/components/auth/AuthFields";

// const API_BASE_URL = "http://localhost:8080/api";

// const Register = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [role, setRole] = useState<"admin" | "employee">("employee");
//   const [department, setDepartment] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [registered, setRegistered] = useState(false);
//   const [checkingEmail, setCheckingEmail] = useState(false);
//   const [emailValid, setEmailValid] = useState<boolean | null>(null);
//   const [employeeDetails, setEmployeeDetails] = useState<{
//     firstName?: string;
//     lastName?: string;
//     department?: string;
//     position?: string;
//     phoneNumber1?: string;
//   } | null>(null);
//   const [emailAlreadyRegistered, setEmailAlreadyRegistered] = useState(false);
//   const [userHasPassword, setUserHasPassword] = useState(false);

//   const navigate = useNavigate();
//   const { toast } = useToast();

//   const checkEmailExists = async (emailToCheck: string) => {
//     if (!emailToCheck?.includes("@")) {
//       setEmailValid(null);
//       setEmployeeDetails(null);
//       setEmailAlreadyRegistered(false);
//       setUserHasPassword(false);
//       return;
//     }
//     setCheckingEmail(true);
//     setEmailAlreadyRegistered(false);
//     setUserHasPassword(false);
//     try {
//       const empRes = await fetch(
//         `${API_BASE_URL}/employees/check-exists?email=${encodeURIComponent(emailToCheck)}`,
//       );
//       const empResult = await empRes.json();
//       if (!empResult.success || !empResult.exists) {
//         setEmailValid(false);
//         setEmployeeDetails(null);
//         return;
//       }
//       const userRes = await fetch(
//         `${API_BASE_URL}/auth/check-user-has-password?email=${encodeURIComponent(emailToCheck)}`,
//       );
//       const userResult = await userRes.json();
//       if (userResult.exists && userResult.hasPassword) {
//         setEmailValid(false);
//         setEmailAlreadyRegistered(true);
//         setUserHasPassword(true);
//         setEmployeeDetails(null);
//       } else {
//         setEmailValid(true);
//         setEmployeeDetails(empResult.employee);
//         if (empResult.employee && !name) {
//           const fullName = `${empResult.employee.firstName || ""} ${empResult.employee.lastName || ""}`.trim();
//           if (fullName) setName(fullName);
//         }
//         if (empResult.employee?.department && !department) {
//           setDepartment(empResult.employee.department);
//         }
//       }
//     } catch {
//       setEmailValid(false);
//       toast({ title: "Connection error", description: "Could not verify email.", variant: "destructive" });
//     } finally {
//       setCheckingEmail(false);
//     }
//   };

//   useEffect(() => {
//     const t = setTimeout(() => {
//       if (role === "employee" && email) checkEmailExists(email);
//       else {
//         setEmailValid(null);
//         setEmployeeDetails(null);
//         setEmailAlreadyRegistered(false);
//         setUserHasPassword(false);
//       }
//     }, 500);
//     return () => clearTimeout(t);
//   }, [email, role]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!name.trim()) {
//       toast({ title: "Name required", variant: "destructive" });
//       return;
//     }
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//       toast({ title: "Invalid email", variant: "destructive" });
//       return;
//     }
//     if (role === "employee" && !emailValid) {
//       toast({ title: "Employee not found", description: "Contact HR first.", variant: "destructive" });
//       return;
//     }
//     if (emailAlreadyRegistered && userHasPassword) {
//       toast({ title: "Account exists", description: "Please login instead.", variant: "destructive" });
//       return;
//     }
//     if (password !== confirmPassword || password.length < 6) {
//       toast({ title: "Check password", description: "Min 6 characters and must match.", variant: "destructive" });
//       return;
//     }
//     setLoading(true);
//     try {
//       const res = await fetch(`${API_BASE_URL}/auth/register`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           username: name.toLowerCase().replace(/\s/g, "."),
//           email,
//           password,
//           role: role === "admin" ? "HR" : "EMPLOYEE",
//           name,
//           department: department || employeeDetails?.department || "",
//           position: employeeDetails?.position || "",
//           phoneNumber: employeeDetails?.phoneNumber1 || "",
//         }),
//       });
//       const result = await res.json();
//       if (result.success) {
//         setRegistered(true);
//         toast({ title: "Account created!" });
//         setTimeout(() => navigate("/login"), 3000);
//       } else {
//         toast({ title: "Registration failed", description: result.message, variant: "destructive" });
//       }
//     } catch (error: unknown) {
//       toast({
//         title: "Registration failed",
//         description: error instanceof Error ? error.message : "Try again.",
//         variant: "destructive",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const isSubmitDisabled =
//     loading || (role === "employee" && emailValid !== true && email !== "") || (emailAlreadyRegistered && userHasPassword);

//   if (registered) {
//     return (
//       <AuthLayout formTitle="success" formSubtitle="Your account is ready">
//         <div className="flex flex-col items-center text-center">
//           <CheckCircle className="mb-4 h-12 w-12 text-emerald-400" />
//           <AuthNotice variant="success">
//             Account created for <strong className="text-white">{email}</strong>
//           </AuthNotice>
//           <button
//             type="button"
//             onClick={() => navigate("/login")}
//             className="mt-6 w-full rounded-xl bg-white py-3 text-sm font-bold text-[#0c1a3a]"
//           >
//             Go to login
//           </button>
//         </div>
//       </AuthLayout>
//     );
//   }

//   return (
//     <AuthLayout
//       wide
//       formTitle="sign up"
//       formSubtitle="Employees must be added by HR first"
//     >
//       <form onSubmit={handleSubmit} className="space-y-3">
//         <div className="relative">
//           <AuthInput
//             label="E-mail"
//             type="email"
//             placeholder="E-mail address"
//             value={email}
//             onChange={e => {
//               setEmail(e.target.value);
//               setEmailValid(null);
//               setEmployeeDetails(null);
//               setEmailAlreadyRegistered(false);
//               setUserHasPassword(false);
//             }}
//             required
//             disabled={loading}
//           />
//           <span className="absolute right-3 top-[2.15rem] text-white/40">
//             {checkingEmail ? (
//               <Loader2 className="h-4 w-4 animate-spin" />
//             ) : emailValid && role === "employee" ? (
//               <CheckCircle className="h-4 w-4 text-emerald-400" />
//             ) : emailValid === false && role === "employee" && email ? (
//               <AlertCircle className="h-4 w-4 text-red-400" />
//             ) : null}
//           </span>
//         </div>

//         {role === "employee" && emailValid === false && email && !checkingEmail && (
//           <AuthNotice variant="error">Email not in HR employee list. Contact HR first.</AuthNotice>
//         )}
//         {emailAlreadyRegistered && userHasPassword && (
//           <AuthNotice variant="error">
//             Already registered. <Link to="/login" className="underline text-white">Login</Link> instead.
//           </AuthNotice>
//         )}
//         {emailValid && employeeDetails && (
//           <AuthNotice variant="success">
//             Employee: {employeeDetails.firstName} {employeeDetails.lastName}
//             {employeeDetails.department ? ` · ${employeeDetails.department}` : ""}
//           </AuthNotice>
//         )}

//         <AuthInput
//           label="Full name"
//           placeholder="Your name"
//           value={name}
//           onChange={e => setName(e.target.value)}
//           required
//           disabled={loading}
//         />

//         <div className="relative">
//           <AuthInput
//             label="Password"
//             type={showPassword ? "text" : "password"}
//             placeholder="Min 6 characters"
//             value={password}
//             onChange={e => setPassword(e.target.value)}
//             required
//             minLength={6}
//             disabled={loading}
//             className="pr-12"
//           />
//           <button
//             type="button"
//             onClick={() => setShowPassword(!showPassword)}
//             className="absolute right-3 top-[2.15rem] text-white/45"
//           >
//             {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//           </button>
//         </div>

//         <div className="relative">
//           <AuthInput
//             label="Confirm password"
//             type={showConfirmPassword ? "text" : "password"}
//             value={confirmPassword}
//             onChange={e => setConfirmPassword(e.target.value)}
//             required
//             disabled={loading}
//             className="pr-12"
//           />
//           <button
//             type="button"
//             onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//             className="absolute right-3 top-[2.15rem] text-white/45"
//           >
//             {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//           </button>
//         </div>

//         <AuthSelect
//           label="Role"
//           value={role}
//           onChange={e => {
//             const v = e.target.value as "admin" | "employee";
//             setRole(v);
//             if (v === "admin") {
//               setEmailValid(null);
//               setEmployeeDetails(null);
//             } else if (email) checkEmailExists(email);
//           }}
//           disabled={loading}
//         >
//           <option value="employee" className="bg-[#0c1a3a]">
//             Employee
//           </option>
//           <option value="admin" className="bg-[#0c1a3a]">
//             Admin (HR)
//           </option>
//         </AuthSelect>

//         {role === "employee" && (
//           <AuthInput
//             label="Department (optional)"
//             value={department}
//             onChange={e => setDepartment(e.target.value)}
//             disabled={loading}
//           />
//         )}

//         <AuthPrimaryButton loading={loading} disabled={isSubmitDisabled}>
//           {emailAlreadyRegistered && !userHasPassword ? "Set password" : "Create account"}
//         </AuthPrimaryButton>

//         <AuthNotice>
//           Employees must exist in HR records. Admins can register without prior verification.
//         </AuthNotice>
//         <p className="pt-2 text-center text-sm text-white/50">
//           Already registered?{" "}
//           <Link to="/login" className="font-semibold text-blue-300 hover:text-blue-200">
//             Sign in
//           </Link>
//         </p>
//       </form>
//     </AuthLayout>
//   );
// };

// export default Register;



import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AuthLayout from "@/components/auth/AuthLayout";
import {
  AuthInput,
  AuthSelect,
  AuthPrimaryButton,
  AuthNotice,
} from "@/components/auth/AuthFields";

const API_BASE_URL = "http://localhost:8080/api";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<"admin" | "employee">("employee");
  const [department, setDepartment] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [checkingEmail, setCheckingEmail] = useState(false);
  const [emailValid, setEmailValid] = useState<boolean | null>(null);
  const [employeeDetails, setEmployeeDetails] = useState<{
    firstName?: string;
    lastName?: string;
    department?: string;
    position?: string;
    phoneNumber1?: string;
  } | null>(null);
  const [emailAlreadyRegistered, setEmailAlreadyRegistered] = useState(false);
  const [userHasPassword, setUserHasPassword] = useState(false);

  const navigate = useNavigate();
  const { toast } = useToast();

  const checkEmailExists = async (emailToCheck: string) => {
    if (!emailToCheck?.includes("@")) {
      setEmailValid(null);
      setEmployeeDetails(null);
      setEmailAlreadyRegistered(false);
      setUserHasPassword(false);
      return;
    }
    setCheckingEmail(true);
    setEmailAlreadyRegistered(false);
    setUserHasPassword(false);
    try {
      const empRes = await fetch(
        `${API_BASE_URL}/employees/check-exists?email=${encodeURIComponent(emailToCheck)}`,
      );
      const empResult = await empRes.json();
      if (!empResult.success || !empResult.exists) {
        setEmailValid(false);
        setEmployeeDetails(null);
        return;
      }
      const userRes = await fetch(
        `${API_BASE_URL}/auth/check-user-has-password?email=${encodeURIComponent(emailToCheck)}`,
      );
      const userResult = await userRes.json();
      if (userResult.exists && userResult.hasPassword) {
        setEmailValid(false);
        setEmailAlreadyRegistered(true);
        setUserHasPassword(true);
        setEmployeeDetails(null);
      } else {
        setEmailValid(true);
        setEmployeeDetails(empResult.employee);
        if (empResult.employee && !name) {
          const fullName = `${empResult.employee.firstName || ""} ${empResult.employee.lastName || ""}`.trim();
          if (fullName) setName(fullName);
        }
        if (empResult.employee?.department && !department) {
          setDepartment(empResult.employee.department);
        }
      }
    } catch {
      setEmailValid(false);
      toast({ title: "Connection error", description: "Could not verify email.", variant: "destructive" });
    } finally {
      setCheckingEmail(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => {
      if (role === "employee" && email) checkEmailExists(email);
      else {
        setEmailValid(null);
        setEmployeeDetails(null);
        setEmailAlreadyRegistered(false);
        setUserHasPassword(false);
      }
    }, 500);
    return () => clearTimeout(t);
  }, [email, role]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { toast({ title: "Name required", variant: "destructive" }); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast({ title: "Invalid email", variant: "destructive" }); return; }
    if (role === "employee" && !emailValid) {
      toast({ title: "Employee not found", description: "Contact HR first.", variant: "destructive" });
      return;
    }
    if (emailAlreadyRegistered && userHasPassword) {
      toast({ title: "Account exists", description: "Please login instead.", variant: "destructive" });
      return;
    }
    if (password !== confirmPassword || password.length < 6) {
      toast({ title: "Check password", description: "Min 6 characters and must match.", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: name.toLowerCase().replace(/\s/g, "."),
          email,
          password,
          role: role === "admin" ? "HR" : "EMPLOYEE",
          name,
          department: department || employeeDetails?.department || "",
          position: employeeDetails?.position || "",
          phoneNumber: employeeDetails?.phoneNumber1 || "",
        }),
      });
      const result = await res.json();
      if (result.success) {
        setRegistered(true);
        toast({ title: "Account created!" });
        setTimeout(() => navigate("/login"), 3000);
      } else {
        toast({ title: "Registration failed", description: result.message, variant: "destructive" });
      }
    } catch (error: unknown) {
      toast({
        title: "Registration failed",
        description: error instanceof Error ? error.message : "Try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const isSubmitDisabled =
    loading ||
    (role === "employee" && emailValid !== true && email !== "") ||
    (emailAlreadyRegistered && userHasPassword);

  if (registered) {
    return (
      <AuthLayout formTitle="All done!" formSubtitle="Your account has been created">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "16px" }}>
          <CheckCircle size={56} color="#2e7d32" />
          <AuthNotice variant="success">
            Account created for <strong>{email}</strong>. Redirecting to login…
          </AuthNotice>
          <button
            type="button"
            onClick={() => navigate("/login")}
            style={{
              width: "100%",
              padding: "13px",
              background: "#1565c0",
              color: "#fff",
              border: "none",
              borderRadius: "10px",
              fontSize: "15px",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Nunito', sans-serif",
            }}
          >
            Go to Login
          </button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout wide formTitle="Sign up" formSubtitle="Employees must be added by HR first">
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>

        {/* Email with status icon */}
        <div style={{ position: "relative" }}>
          <AuthInput
            label="E-mail address"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={e => {
              setEmail(e.target.value);
              setEmailValid(null);
              setEmployeeDetails(null);
              setEmailAlreadyRegistered(false);
              setUserHasPassword(false);
            }}
            required
            disabled={loading}
          />
          <span style={{ position: "absolute", right: "12px", top: "34px", display: "flex", alignItems: "center" }}>
            {checkingEmail ? (
              <Loader2 size={16} style={{ animation: "spin 1s linear infinite", color: "#999" }} />
            ) : emailValid && role === "employee" ? (
              <CheckCircle size={16} color="#2e7d32" />
            ) : emailValid === false && role === "employee" && email ? (
              <AlertCircle size={16} color="#c62828" />
            ) : null}
          </span>
          <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        </div>

        {role === "employee" && emailValid === false && email && !checkingEmail && !emailAlreadyRegistered && (
          <AuthNotice variant="error">Email not in HR employee list. Contact HR first.</AuthNotice>
        )}
        {emailAlreadyRegistered && userHasPassword && (
          <AuthNotice variant="error">
            Already registered.{" "}
            <Link to="/login" style={{ color: "#c62828", fontWeight: 700 }}>Login</Link> instead.
          </AuthNotice>
        )}
        {emailValid && employeeDetails && (
          <AuthNotice variant="success">
            ✓ Employee: {employeeDetails.firstName} {employeeDetails.lastName}
            {employeeDetails.department ? ` · ${employeeDetails.department}` : ""}
          </AuthNotice>
        )}

        <AuthInput
          label="Full name"
          placeholder="Your full name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          disabled={loading}
        />

        {/* Two-column layout for passwords */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div style={{ position: "relative" }}>
            <AuthInput
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Min 6 characters"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              minLength={6}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{ position: "absolute", right: "12px", top: "34px", background: "none", border: "none", cursor: "pointer", color: "#999" }}
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          <div style={{ position: "relative" }}>
            <AuthInput
              label="Confirm password"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Repeat password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              required
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              style={{ position: "absolute", right: "12px", top: "34px", background: "none", border: "none", cursor: "pointer", color: "#999" }}
            >
              {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        {/* Role + Department in two columns */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <AuthSelect
            label="Role"
            value={role}
            onChange={e => {
              const v = e.target.value as "admin" | "employee";
              setRole(v);
              if (v === "admin") {
                setEmailValid(null);
                setEmployeeDetails(null);
              } else if (email) checkEmailExists(email);
            }}
            disabled={loading}
          >
            <option value="employee">Employee</option>
            <option value="admin">Admin (HR)</option>
          </AuthSelect>

          {role === "employee" && (
            <AuthInput
              label="Department (optional)"
              value={department}
              onChange={e => setDepartment(e.target.value)}
              disabled={loading}
              placeholder="e.g. Engineering"
            />
          )}
        </div>

        <AuthPrimaryButton loading={loading} disabled={isSubmitDisabled}>
          {emailAlreadyRegistered && !userHasPassword ? "Set Password" : "Create Account"}
        </AuthPrimaryButton>

        {/* <AuthNotice>
          Employees must exist in HR records. Admins can register without prior verification.
        </AuthNotice> */}

        <p style={{ textAlign: "center", fontSize: "13px", color: "#888" }}>
          Already registered?{" "}
          <Link to="/login" style={{ color: "#1565c0", fontWeight: 700, textDecoration: "none" }}>
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;
