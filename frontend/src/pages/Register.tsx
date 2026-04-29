


// src/pages/Register.tsx
import React, { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, Eye, EyeOff, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
  const [employeeDetails, setEmployeeDetails] = useState<any>(null);
  const [emailAlreadyRegistered, setEmailAlreadyRegistered] = useState(false);
  const { register, isEmployeeRegistered, getEmployeeByEmail } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Check if email exists in employee records and if it's already registered
  const checkEmailExists = async (emailToCheck: string) => {
    if (!emailToCheck || !emailToCheck.includes('@')) {
      setEmailValid(null);
      setEmployeeDetails(null);
      setEmailAlreadyRegistered(false);
      return;
    }
    
    setCheckingEmail(true);
    setEmailAlreadyRegistered(false);
    
    try {
      // First check if employee exists
      const exists = await isEmployeeRegistered(emailToCheck);
      setEmailValid(exists);
      
      if (exists && getEmployeeByEmail) {
        const employee = await getEmployeeByEmail(emailToCheck);
        setEmployeeDetails(employee);
        
        // Auto-fill name if employee record has name and name field is empty
        if (employee && !name) {
          const fullName = `${employee.firstName || ''} ${employee.lastName || ''}`.trim();
          if (fullName) {
            setName(fullName);
          }
        }
        
        // Auto-fill department if available
        if (employee?.department && !department) {
          setDepartment(employee.department);
        }
        
        // Set role based on employee record
        if (employee?.role === 'admin' || employee?.role === 'HR') {
          setRole('admin');
        }
      } else {
        setEmployeeDetails(null);
      }
    } catch (error) {
      console.error('Error checking email:', error);
      setEmailValid(false);
      setEmployeeDetails(null);
    } finally {
      setCheckingEmail(false);
    }
  };

  // Debounce email checking
  useEffect(() => {
    const debounce = setTimeout(() => {
      if (role === 'employee' && email) {
        checkEmailExists(email);
      } else {
        setEmailValid(null);
        setEmployeeDetails(null);
        setEmailAlreadyRegistered(false);
      }
    }, 500);
    
    return () => clearTimeout(debounce);
  }, [email, role]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!name.trim()) {
      toast({ 
        title: "Name required", 
        description: "Please enter your full name.", 
        variant: "destructive" 
      });
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({ 
        title: "Invalid email", 
        description: "Please enter a valid email address.", 
        variant: "destructive" 
      });
      return;
    }
    
    // For employee role, verify they exist in employee records
    if (role === 'employee' && !emailValid) {
      toast({ 
        title: "Employee not found", 
        description: "Your email is not registered in our employee database. Please contact HR to add you first.", 
        variant: "destructive" 
      });
      return;
    }
    
    if (password !== confirmPassword) {
      toast({ 
        title: "Passwords don't match", 
        description: "Please make sure your passwords match.", 
        variant: "destructive" 
      });
      return;
    }
    
    if (password.length < 6) {
      toast({ 
        title: "Password too short", 
        description: "Password must be at least 6 characters long.", 
        variant: "destructive" 
      });
      return;
    }
    
    setLoading(true);
    
    try {
      const result = await register({ 
        name, 
        email, 
        password, 
        role,
        department: department || undefined,
        employeeDetails: employeeDetails || undefined
      });
      
      if (result.success) {
        setRegistered(true);
        toast({ 
          title: "Account created successfully!", 
          description: result.message || "Please sign in to continue.",
          variant: "default"
        });
        
        // Redirect after 3 seconds
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } else {
        // Check if the error is about email already registered
        if (result.message.toLowerCase().includes('already registered') || 
            result.message.toLowerCase().includes('already exists')) {
          setEmailAlreadyRegistered(true);
          toast({ 
            title: "Account Already Exists", 
            description: "This email is already registered. Please login instead.",
            variant: "destructive",
            action: (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => navigate("/login")}
              >
                Go to Login
              </Button>
            )
          });
        } else {
          toast({ 
            title: "Registration failed", 
            description: result.message || "Please try again with different credentials.", 
            variant: "destructive" 
          });
        }
      }
    } catch (error: any) {
      console.error("Registration error:", error);
      toast({ 
        title: "Registration failed", 
        description: error.message || "An unexpected error occurred. Please try again.", 
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  if (registered) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="w-full max-w-md animate-fade-in">
          <Card className="border-border/50 shadow-lg">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900 mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-2">
                  Registration Successful!
                </h2>
                <p className="text-muted-foreground mb-4">
                  Your account has been created successfully.
                </p>
                <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg mb-6">
                  <p className="text-sm text-blue-800 dark:text-blue-400">
                    📧 Your account has been created with email: <strong>{email}</strong>
                  </p>
                  <p className="text-xs text-blue-700 dark:text-blue-500 mt-2">
                    You can now log in with your credentials. An OTP will be sent to verify your email.
                  </p>
                </div>
                <Button onClick={() => navigate("/login")} className="w-full">
                  Go to Login
                </Button>
                <p className="text-xs text-muted-foreground mt-4">
                  Redirecting in a few seconds...
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary mb-4">
            <Shield className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-display font-bold text-foreground">HR Portal</h1>
          <p className="text-muted-foreground mt-2">Create your account</p>
        </div>
        
        <Card className="border-border/50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl font-display">Register</CardTitle>
            <CardDescription>Fill in your details to get started</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <div className="relative">
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="you@company.com" 
                    value={email} 
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailValid(null);
                      setEmployeeDetails(null);
                      setEmailAlreadyRegistered(false);
                    }} 
                    required 
                    disabled={loading}
                    className={
                      emailAlreadyRegistered || (emailValid === false && role === 'employee') 
                        ? "border-red-500 pr-10" 
                        : emailValid === true && role === 'employee' 
                        ? "border-green-500 pr-10" 
                        : ""
                    }
                    autoFocus
                  />
                  {checkingEmail && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                    </div>
                  )}
                  {!checkingEmail && emailValid === true && role === 'employee' && !emailAlreadyRegistered && (
                    <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green-500" />
                  )}
                  {!checkingEmail && (emailValid === false || emailAlreadyRegistered) && role === 'employee' && (
                    <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />
                  )}
                </div>
                {role === 'employee' && emailValid === false && !checkingEmail && email && !emailAlreadyRegistered && (
                  <p className="text-xs text-red-500 mt-1 flex items-start gap-1">
                    <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                    <span>This email is not registered as an employee. Please contact HR to add you to the employee list first.</span>
                  </p>
                )}
                {emailAlreadyRegistered && (
                  <div className="text-xs text-red-500 mt-1 p-2 bg-red-50 dark:bg-red-950/20 rounded border border-red-200 dark:border-red-800">
                    <p className="font-medium mb-1">⚠️ This email is already registered!</p>
                    <p>Please <Link to="/login" className="text-primary hover:underline font-medium">login</Link> with your existing account or use a different email.</p>
                  </div>
                )}
                {role === 'employee' && emailValid === true && !checkingEmail && employeeDetails && !emailAlreadyRegistered && (
                  <div className="text-xs text-green-600 dark:text-green-400 mt-1 p-2 bg-green-50 dark:bg-green-950/20 rounded border border-green-200 dark:border-green-800">
                    <p className="font-medium mb-1">✓ Employee Record Found!</p>
                    <p>Name: {employeeDetails.firstName} {employeeDetails.lastName}</p>
                    {employeeDetails.department && <p>Department: {employeeDetails.department}</p>}
                    {employeeDetails.position && <p>Position: {employeeDetails.position}</p>}
                  </div>
                )}
                {role === 'admin' && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Admin accounts can register without prior employee verification
                  </p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input 
                  id="name" 
                  placeholder="John Doe" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                  disabled={loading}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password *</Label>
                <div className="relative">
                  <Input 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                    minLength={6}
                    disabled={loading}
                  />
                  <button 
                    type="button" 
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" 
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">Password must be at least 6 characters</p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password *</Label>
                <div className="relative">
                  <Input 
                    id="confirmPassword" 
                    type={showConfirmPassword ? "text" : "password"} 
                    placeholder="••••••••" 
                    value={confirmPassword} 
                    onChange={(e) => setConfirmPassword(e.target.value)} 
                    required 
                    disabled={loading}
                  />
                  <button 
                    type="button" 
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" 
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Role *</Label>
                <Select 
                  value={role} 
                  onValueChange={(v: "admin" | "employee") => {
                    setRole(v);
                    if (v === 'admin') {
                      setEmailValid(null);
                      setEmployeeDetails(null);
                      setEmailAlreadyRegistered(false);
                    } else if (email) {
                      checkEmailExists(email);
                    }
                  }} 
                  disabled={loading}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employee">Employee</SelectItem>
                    <SelectItem value="admin">Admin (HR)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  {role === "admin" 
                    ? "Admins/HR have full access to manage employees, leaves, and certificates" 
                    : "Employees can view their dashboard, submit leaves, and track performance"}
                </p>
              </div>
              
              {role === "employee" && (
                <div className="space-y-2">
                  <Label htmlFor="department">Department (Optional)</Label>
                  <Input 
                    id="department" 
                    placeholder="e.g., IT, HR, Sales, Finance" 
                    value={department} 
                    onChange={(e) => setDepartment(e.target.value)} 
                    disabled={loading}
                  />
                </div>
              )}
              
              <Button 
                type="submit" 
                className="w-full" 
                disabled={loading || (role === 'employee' && !emailValid && email !== '') || emailAlreadyRegistered}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Creating account...
                  </>
                ) : (
                  "Create Account"
                )}
              </Button>
            </form>
            
            <div className="mt-4 text-center text-sm text-muted-foreground">
              Already have an account? <Link to="/login" className="text-primary hover:underline font-medium">Sign In</Link>
            </div>
            
            <div className="mt-6 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-amber-800 dark:text-amber-400 mb-1">Registration Requirements:</p>
                  <p className="text-xs text-amber-700 dark:text-amber-500">
                    • Employees must first be registered in the employee database by HR<br />
                    • Use the same email that was used in your employee record<br />
                    • Admins can register directly without prior employee verification<br />
                    • After registration, you'll receive OTP via email for login verification
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Register;