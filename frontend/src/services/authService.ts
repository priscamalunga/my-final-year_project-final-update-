
import { API_BASE_URL } from './api';

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'employee';
}

export interface LoginResponse {
  success: boolean;
  message: string;
  email?: string;
  needsOtp?: boolean;
}

export interface VerifyOtpResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: any;
}

export interface User {
  id: string;
  username: string;
  email: string;
  roles: string[];
}

const API_ROOT = API_BASE_URL.replace(/\/+$/, '');

export async function register(data: RegisterData): Promise<{ success: boolean; message: string; user?: any }> {
  try {
    // Map frontend role to backend role
    const role = data.role === 'admin' ? 'HR' : 'EMPLOYEE';
    
    console.log("📤 Sending registration request:", {
      username: data.name,
      email: data.email,
      role: role,
    });
    
    const response = await fetch(`${API_ROOT}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: data.name,
        email: data.email,
        password: data.password,
        role: role,
      }),
    });

    const result = await response.json();
    console.log("📥 Registration response:", result);
    
    if (response.ok && result.success) {
      return { 
        success: true, 
        message: result.message || "Registration successful",
        user: result.user 
      };
    } else {
      return { 
        success: false, 
        message: result.message || "Registration failed" 
      };
    }
  } catch (error) {
    console.error("❌ Registration network error:", error);
    return { success: false, message: 'Network error - please check if server is running' };
  }
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  try {
    console.log("🔐 Login attempt:", { email });
    
    const response = await fetch(`${API_ROOT}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const result = await response.json();
    console.log("📥 Login response:", result);
    
    if (result.success) {
      return { 
        success: true, 
        message: result.message, 
        email: result.email, 
        needsOtp: true 
      };
    } else {
      return { 
        success: false, 
        message: result.message || "Login failed" 
      };
    }
  } catch (error) {
    console.error("❌ Login network error:", error);
    return { success: false, message: 'Network error - please check if server is running' };
  }
}

export async function verifyOtp(email: string, otp: string): Promise<VerifyOtpResponse> {
  try {
    console.log("🔐 Verifying OTP for:", { email, otp });
    
    const response = await fetch(`${API_ROOT}/auth/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        otp,
      }),
    });

    const result = await response.json();
    console.log("📥 OTP verification response:", result);
    
    // Ensure we have the user object with roles
    if (result.success && result.user) {
      console.log("✅ User roles from backend:", result.user.roles);
    }
    
    return result;
  } catch (error) {
    console.error("❌ OTP verification network error:", error);
    return { success: false, message: 'Network error - please check if server is running' };
  }
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const token = localStorage.getItem('token');
    if (!token) return null;

    console.log("🔍 Fetching current user");
    
    const response = await fetch(`${API_ROOT}/auth/me`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const result = await response.json();
      console.log("📥 Current user response:", result);
      console.log("📥 User roles from /me endpoint:", result.roles);
      return result;
    } else {
      console.warn("⚠️ Failed to fetch current user, status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("❌ Get current user error:", error);
    return null;
  }
}