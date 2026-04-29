





// src/contexts/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import employeeService from '@/services/employeeService';

const API_BASE_URL = 'http://localhost:8080/api';

interface User {
  id: number;
  email: string;
  name: string;
  username: string;
  role: 'admin' | 'employee';
  roles?: string[];
  employeeId?: number;
  firstName?: string;
  lastName?: string;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'employee';
  department?: string;
  employeeDetails?: any;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ needsOtp: boolean; message: string }>;
  verifyOtp: (email: string, otp: string) => Promise<void>;
  register: (data: RegisterData) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  isLoading: boolean;
  isEmployeeRegistered: (email: string) => Promise<boolean>;
  getEmployeeByEmail: (email: string) => Promise<any>;
  checkEmailAvailability: (email: string) => Promise<{ available: boolean; message?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (storedUser && token) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setIsLoading(false);
  }, []);

  // Check if email is already registered as a user
  const checkEmailAvailability = async (email: string): Promise<{ available: boolean; message?: string }> => {
    try {
      // Try to check if email exists by attempting a password reset check or similar endpoint
      // If no dedicated endpoint, we can try to register with a dummy request or check via GET
      const response = await axios.get(`${API_BASE_URL}/auth/check-email`, {
        params: { email }
      }).catch(err => {
        // If endpoint doesn't exist, return available true (we'll handle during actual registration)
        if (err.response?.status === 404) {
          return { data: { available: true } };
        }
        throw err;
      });
      
      return {
        available: response.data.available !== false,
        message: response.data.message
      };
    } catch (error: any) {
      console.error('Error checking email availability:', error);
      // If endpoint doesn't exist, assume email might be available
      return { available: true };
    }
  };

  // Check if employee exists in the system
  const isEmployeeRegistered = async (email: string): Promise<boolean> => {
    try {
      const employees = await employeeService.getAllEmployees();
      return employees.some(emp => emp.email?.toLowerCase() === email.toLowerCase());
    } catch (error) {
      console.error('Error checking employee registration:', error);
      return false;
    }
  };

  // Get employee details by email
  const getEmployeeByEmail = async (email: string): Promise<any> => {
    try {
      const employees = await employeeService.getAllEmployees();
      return employees.find(emp => emp.email?.toLowerCase() === email.toLowerCase());
    } catch (error) {
      console.error('Error getting employee by email:', error);
      return null;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      console.log('Login attempt:', { email });
      
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        email,
        password,
      });
      
      console.log('Login response:', response.data);
      
      if (response.data.success) {
        localStorage.setItem('loginEmail', email);
        
        return {
          needsOtp: true,
          message: response.data.message || 'OTP sent to your email',
        };
      } else {
        throw new Error(response.data.message || 'Login failed');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      if (error.code === 'ERR_NETWORK') {
        throw new Error('Cannot connect to backend. Please make sure the backend is running on port 8080');
      }
      
      // Handle specific error cases
      if (error.response?.status === 401) {
        throw new Error('Invalid email or password. Please check your credentials.');
      } else if (error.response?.status === 404) {
        throw new Error('Account not found. Please register first.');
      }
      
      throw new Error(error.response?.data?.message || error.message || 'Login failed. Please try again.');
    }
  };

  const verifyOtp = async (email: string, otp: string) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/verify-otp`, {
        email,
        otp,
      });
      
      console.log('OTP verification response:', response.data);
      
      if (response.data.success) {
        const { token, user: userData } = response.data;
        
        // Get employee details from employee service
        let employeeDetails = null;
        try {
          employeeDetails = await getEmployeeByEmail(email);
        } catch (err) {
          console.warn('Could not fetch employee details:', err);
        }
        
        let frontendRole: 'admin' | 'employee' = 'employee';
        if (userData.roles) {
          if (userData.roles.includes('HR') || userData.roles.includes('ADMIN')) {
            frontendRole = 'admin';
          }
        }
        
        // If employee has admin role in employee record, override
        if (employeeDetails?.role === 'admin' || employeeDetails?.role === 'HR') {
          frontendRole = 'admin';
        }
        
        const frontendUser: User = {
          id: userData.id,
          email: userData.email,
          name: employeeDetails ? `${employeeDetails.firstName} ${employeeDetails.lastName}` : (userData.name || userData.username),
          username: userData.username,
          role: frontendRole,
          roles: userData.roles,
          employeeId: employeeDetails?.employeeId,
          firstName: employeeDetails?.firstName,
          lastName: employeeDetails?.lastName,
        };
        
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(frontendUser));
        localStorage.removeItem('loginEmail');
        
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        setUser(frontendUser);
      } else {
        throw new Error(response.data.message || 'Invalid OTP');
      }
    } catch (error: any) {
      console.error('OTP verification error:', error);
      throw new Error(error.response?.data?.message || 'Invalid OTP. Please try again.');
    }
  };

  const register = async (data: RegisterData): Promise<{ success: boolean; message: string }> => {
    try {
      console.log('Registering user:', { 
        name: data.name, 
        email: data.email, 
        role: data.role 
      });
      
      // For employee role, verify they exist in employee records
      if (data.role === 'employee') {
        const employeeExists = await isEmployeeRegistered(data.email);
        
        if (!employeeExists) {
          return {
            success: false,
            message: 'Your email is not registered in our employee database. Please contact HR to add you first.',
          };
        }
      }
      
      const username = data.email.split('@')[0];
      
      let backendRole = "EMPLOYEE";
      if (data.role === 'admin') {
        backendRole = "HR";
      }
      
      const requestData = {
        name: data.name,
        username: username,
        email: data.email,
        password: data.password,
        role: backendRole,
        department: data.department || (data.role === 'admin' ? "Human Resources" : "General"),
        // Include employee details if available
        employeeId: data.employeeDetails?.employeeId,
        position: data.employeeDetails?.position,
      };
      
      console.log('Sending to backend:', requestData);
      
      const response = await axios.post(`${API_BASE_URL}/auth/register`, requestData);
      
      console.log('Registration response:', response.data);
      
      if (response.data.success) {
        return {
          success: true,
          message: response.data.message || 'Registration successful! Please login to continue.',
        };
      } else {
        return {
          success: false,
          message: response.data.message || 'Registration failed. Please try again.',
        };
      }
    } catch (error: any) {
      console.error('Registration error details:', error.response?.data || error);
      
      let errorMessage = 'Registration failed. Please try again.';
      
      if (error.code === 'ERR_NETWORK') {
        errorMessage = 'Cannot connect to backend. Please make sure the backend is running on port 8080';
      } else if (error.response) {
        const serverResponse = error.response.data;
        
        if (serverResponse && serverResponse.message) {
          errorMessage = serverResponse.message;
        } else if (typeof serverResponse === 'string') {
          errorMessage = serverResponse;
        }
        
        // Handle duplicate entries with more user-friendly messages
        if (errorMessage.toLowerCase().includes('already registered') || 
            errorMessage.toLowerCase().includes('already exists') ||
            errorMessage.toLowerCase().includes('already taken')) {
          
          if (errorMessage.toLowerCase().includes('email')) {
            errorMessage = 'This email is already registered. Please login instead or use a different email.';
          } else if (errorMessage.toLowerCase().includes('username')) {
            errorMessage = 'Username already taken. Please try a different name.';
          } else {
            errorMessage = 'This account already exists. Please login instead.';
          }
        }
        
        // Handle validation errors
        if (error.response.status === 400) {
          if (errorMessage.includes('password')) {
            errorMessage = 'Password does not meet requirements. Please use a stronger password.';
          } else if (errorMessage.includes('email') && errorMessage.includes('invalid')) {
            errorMessage = 'Please enter a valid email address.';
          }
        }
      }
      
      // Return the error as part of the response object instead of throwing
      return {
        success: false,
        message: errorMessage
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('loginEmail');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      verifyOtp, 
      register, 
      logout, 
      isLoading,
      isEmployeeRegistered,
      getEmployeeByEmail,
      checkEmailAvailability
    }}>
      {children}
    </AuthContext.Provider>
  );
};