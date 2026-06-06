

// // src/contexts/AuthContext.tsx
// import React, { createContext, useContext, useState, useEffect } from 'react';
// import axios from 'axios';
// import employeeService from '@/services/employeeService';
// import api from '@/services/api';

// const API_BASE_URL = 'http://localhost:8080/api';

// interface User {
//   id: number;
//   email: string;
//   name: string;
//   username: string;
//   role: 'admin' | 'employee';
//   roles?: string[];
//   employeeId?: number;
//   firstName?: string;
//   lastName?: string;
// }

// interface RegisterData {
//   name: string;
//   email: string;
//   password: string;
//   role: 'admin' | 'employee';
//   department?: string;
//   employeeDetails?: any;
// }

// interface AuthContextType {
//   user: User | null;
//   login: (email: string, password: string) => Promise<{ needsOtp: boolean; message: string }>;
//   verifyOtp: (email: string, otp: string) => Promise<void>;
//   register: (data: RegisterData) => Promise<{ success: boolean; message: string }>;
//   logout: () => void;
//   isLoading: boolean;
//   isEmployeeRegistered: (email: string) => Promise<boolean>;
//   getEmployeeByEmail: (email: string) => Promise<any>;
//   checkEmailAvailability: (email: string) => Promise<{ available: boolean; message?: string }>;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const storedUser = localStorage.getItem('user');
//     const token = localStorage.getItem('token');
    
//     if (storedUser && token) {
//       try {
//         const parsedUser = JSON.parse(storedUser);
//         setUser(parsedUser);
//         axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//         api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//         console.log('✅ Restored auth state from localStorage');
//       } catch (error) {
//         console.error('Error parsing stored user:', error);
//         localStorage.removeItem('user');
//         localStorage.removeItem('token');
//       }
//     }
//     setIsLoading(false);
//   }, []);

//   // Check if email is already registered as a user
//   const checkEmailAvailability = async (email: string): Promise<{ available: boolean; message?: string }> => {
//     try {
//       const response = await axios.get(`${API_BASE_URL}/auth/check-email`, {
//         params: { email }
//       }).catch(err => {
//         if (err.response?.status === 404) {
//           return { data: { available: true } };
//         }
//         throw err;
//       });
      
//       return {
//         available: response.data.available !== false,
//         message: response.data.message
//       };
//     } catch (error: any) {
//       console.error('Error checking email availability:', error);
//       return { available: true };
//     }
//   };

//   // Check if employee exists in the system
//   const isEmployeeRegistered = async (email: string): Promise<boolean> => {
//     try {
//       const employees = await employeeService.getAllEmployees();
//       return employees.some(emp => emp.email?.toLowerCase() === email.toLowerCase());
//     } catch (error) {
//       console.error('Error checking employee registration:', error);
//       return false;
//     }
//   };

//   // Get employee details by email
//   const getEmployeeByEmail = async (email: string): Promise<any> => {
//     try {
//       const employees = await employeeService.getAllEmployees();
//       return employees.find(emp => emp.email?.toLowerCase() === email.toLowerCase());
//     } catch (error) {
//       console.error('Error getting employee by email:', error);
//       return null;
//     }
//   };

//   const login = async (email: string, password: string) => {
//     try {
//       console.log('Login attempt:', { email });
      
//       const response = await axios.post(`${API_BASE_URL}/auth/login`, {
//         email,
//         password,
//       });
      
//       console.log('Login response:', response.data);
      
//       if (response.data.success) {
//         localStorage.setItem('loginEmail', email);
        
//         return {
//           needsOtp: true,
//           message: response.data.message || 'OTP sent to your email',
//         };
//       } else {
//         throw new Error(response.data.message || 'Login failed');
//       }
//     } catch (error: any) {
//       console.error('Login error:', error);
//       if (error.code === 'ERR_NETWORK') {
//         throw new Error('Cannot connect to backend. Please make sure the backend is running on port 8080');
//       }
      
//       if (error.response?.status === 401) {
//         throw new Error('Invalid email or password. Please check your credentials.');
//       } else if (error.response?.status === 404) {
//         throw new Error('Account not found. Please register first.');
//       }
      
//       throw new Error(error.response?.data?.message || error.message || 'Login failed. Please try again.');
//     }
//   };

//   const verifyOtp = async (email: string, otp: string) => {
//     try {
//       console.log('🔐 Verifying OTP for:', email);
      
//       const response = await axios.post(`${API_BASE_URL}/auth/verify-otp`, {
//         email,
//         otp,
//       });
      
//       console.log('📥 OTP verification response:', response.data);
      
//       if (response.data.success) {
//         const { token, user: userData } = response.data;
        
//         // CRITICAL: Store token in localStorage FIRST
//         localStorage.setItem('token', token);
//         console.log('✅ Token stored in localStorage');
        
//         // CRITICAL: Set token in axios defaults
//         axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//         console.log('✅ Token set in axios defaults');
        
//         // CRITICAL: Also set token in your api instance
//         if (api && api.defaults) {
//           api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//           console.log('✅ Token set in api instance');
//         }
        
//         // Verify token was set correctly
//         const storedToken = localStorage.getItem('token');
//         console.log('🔍 Verification - Token in localStorage:', storedToken ? 'Present (first 20 chars: ' + storedToken.substring(0, 20) + '...)' : 'MISSING!');
//         console.log('🔍 Verification - Axios headers have auth:', !!axios.defaults.headers.common['Authorization']);
//         console.log('🔍 Verification - API headers have auth:', !!(api.defaults.headers.common['Authorization']));
        
//         // Get employee details
//         let employeeDetails = null;
//         try {
//           employeeDetails = await getEmployeeByEmail(email);
//         } catch (err) {
//           console.warn('Could not fetch employee details:', err);
//         }
        
//         // Determine user role
//         let frontendRole: 'admin' | 'employee' = 'employee';
//         if (userData.roles) {
//           if (userData.roles.includes('HR') || userData.roles.includes('ADMIN')) {
//             frontendRole = 'admin';
//           }
//         }
        
//         if (employeeDetails?.role === 'admin' || employeeDetails?.role === 'HR') {
//           frontendRole = 'admin';
//         }
        
//         const frontendUser: User = {
//           id: userData.id,
//           email: userData.email,
//           name: employeeDetails ? `${employeeDetails.firstName} ${employeeDetails.lastName}` : (userData.name || userData.username),
//           username: userData.username,
//           role: frontendRole,
//           roles: userData.roles,
//           employeeId: employeeDetails?.employeeId,
//           firstName: employeeDetails?.firstName,
//           lastName: employeeDetails?.lastName,
//         };
        
//         localStorage.setItem('user', JSON.stringify(frontendUser));
//         localStorage.removeItem('loginEmail');
        
//         setUser(frontendUser);
        
//         // TEST: Make a test API call to verify token works
//         try {
//           console.log('🧪 Testing authenticated API call...');
//           const testResponse = await api.get('/attendance/today');
//           console.log('✅ Test API call successful!', testResponse.status);
//         } catch (testError: any) {
//           console.error('❌ Test API call failed:', testError.response?.status, testError.message);
//           if (testError.response?.status === 401) {
//             console.error('⚠️ Token is not being accepted by backend!');
//           }
//         }
        
//         console.log('✅ User fully authenticated with token');
//       } else {
//         throw new Error(response.data.message || 'Invalid OTP');
//       }
//     } catch (error: any) {
//       console.error('❌ OTP verification error:', error);
      
//       // Clear any partial auth state on failure
//       localStorage.removeItem('token');
//       localStorage.removeItem('user');
//       delete axios.defaults.headers.common['Authorization'];
//       if (api && api.defaults) {
//         delete api.defaults.headers.common['Authorization'];
//       }
      
//       throw new Error(error.response?.data?.message || 'Invalid OTP. Please try again.');
//     }
//   };

//   const register = async (data: RegisterData): Promise<{ success: boolean; message: string }> => {
//     try {
//       console.log('Registering user:', { 
//         name: data.name, 
//         email: data.email, 
//         role: data.role 
//       });
      
//       // For employee role, verify they exist in employee records
//       if (data.role === 'employee') {
//         const employeeExists = await isEmployeeRegistered(data.email);
        
//         if (!employeeExists) {
//           return {
//             success: false,
//             message: 'Your email is not registered in our employee database. Please contact HR to add you first.',
//           };
//         }
//       }
      
//       const username = data.email.split('@')[0];
      
//       let backendRole = "EMPLOYEE";
//       if (data.role === 'admin') {
//         backendRole = "HR";
//       }
      
//       const requestData = {
//         name: data.name,
//         username: username,
//         email: data.email,
//         password: data.password,
//         role: backendRole,
//         department: data.department || (data.role === 'admin' ? "Human Resources" : "General"),
//         employeeId: data.employeeDetails?.employeeId,
//         position: data.employeeDetails?.position,
//       };
      
//       console.log('Sending to backend:', requestData);
      
//       const response = await axios.post(`${API_BASE_URL}/auth/register`, requestData);
      
//       console.log('Registration response:', response.data);
      
//       if (response.data.success) {
//         return {
//           success: true,
//           message: response.data.message || 'Registration successful! Please login to continue.',
//         };
//       } else {
//         return {
//           success: false,
//           message: response.data.message || 'Registration failed. Please try again.',
//         };
//       }
//     } catch (error: any) {
//       console.error('Registration error details:', error.response?.data || error);
      
//       let errorMessage = 'Registration failed. Please try again.';
      
//       if (error.code === 'ERR_NETWORK') {
//         errorMessage = 'Cannot connect to backend. Please make sure the backend is running on port 8080';
//       } else if (error.response) {
//         const serverResponse = error.response.data;
        
//         if (serverResponse && serverResponse.message) {
//           errorMessage = serverResponse.message;
//         } else if (typeof serverResponse === 'string') {
//           errorMessage = serverResponse;
//         }
        
//         // Handle duplicate entries with more user-friendly messages
//         if (errorMessage.toLowerCase().includes('already registered') || 
//             errorMessage.toLowerCase().includes('already exists') ||
//             errorMessage.toLowerCase().includes('already taken')) {
          
//           if (errorMessage.toLowerCase().includes('email')) {
//             errorMessage = 'This email is already registered. Please login instead or use a different email.';
//           } else if (errorMessage.toLowerCase().includes('username')) {
//             errorMessage = 'Username already taken. Please try a different name.';
//           } else {
//             errorMessage = 'This account already exists. Please login instead.';
//           }
//         }
        
//         // Handle validation errors
//         if (error.response.status === 400) {
//           if (errorMessage.includes('password')) {
//             errorMessage = 'Password does not meet requirements. Please use a stronger password.';
//           } else if (errorMessage.includes('email') && errorMessage.includes('invalid')) {
//             errorMessage = 'Please enter a valid email address.';
//           }
//         }
//       }
      
//       return {
//         success: false,
//         message: errorMessage
//       };
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     localStorage.removeItem('loginEmail');
//     delete axios.defaults.headers.common['Authorization'];
//     delete api.defaults.headers.common['Authorization'];
//     setUser(null);
//     console.log('👋 User logged out, auth state cleared');
//   };

//   return (
//     <AuthContext.Provider value={{ 
//       user, 
//       login, 
//       verifyOtp, 
//       register, 
//       logout, 
//       isLoading,
//       isEmployeeRegistered,
//       getEmployeeByEmail,
//       checkEmailAvailability
//     }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };



// src/contexts/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import employeeService from '@/services/employeeService';
import api from '@/services/api';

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

  // Helper function to set auth headers in all axios instances
  const setAuthHeaders = (token: string) => {
    if (token) {
      const bearerToken = `Bearer ${token}`;
      axios.defaults.headers.common['Authorization'] = bearerToken;
      api.defaults.headers.common['Authorization'] = bearerToken;
      console.log('✅ Auth headers set in both axios instances');
    } else {
      delete axios.defaults.headers.common['Authorization'];
      delete api.defaults.headers.common['Authorization'];
      console.log('❌ Auth headers removed');
    }
  };

  // Restore auth state on app load
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (storedUser && token) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setAuthHeaders(token);
        console.log('✅ Restored auth state for user:', parsedUser.email);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setIsLoading(false);
  }, []);

  const checkEmailAvailability = async (email: string): Promise<{ available: boolean; message?: string }> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/auth/check-email`, {
        params: { email }
      }).catch(err => {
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
      return { available: true };
    }
  };

  const isEmployeeRegistered = async (email: string): Promise<boolean> => {
    try {
      const employees = await employeeService.getAllEmployees();
      return employees.some(emp => emp.email?.toLowerCase() === email.toLowerCase());
    } catch (error) {
      console.error('Error checking employee registration:', error);
      return false;
    }
  };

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
      console.log('🔐 Login attempt:', { email });
      
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        email,
        password,
      });
      
      console.log('📥 Login response:', response.data);
      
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
      console.error('❌ Login error:', error);
      if (error.code === 'ERR_NETWORK') {
        throw new Error('Cannot connect to backend. Please make sure the backend is running on port 8080');
      }
      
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
      console.log('🔐 Verifying OTP for:', email);
      
      const response = await axios.post(`${API_BASE_URL}/auth/verify-otp`, {
        email,
        otp,
      });
      
      console.log('📥 OTP verification response:', response.data);
      
      if (response.data.success) {
        const { token, user: userData } = response.data;
        
        // Store token in localStorage
        localStorage.setItem('token', token);
        console.log('✅ Token stored in localStorage (length:', token.length, ')');
        
        // Set token in axios defaults for all future requests
        setAuthHeaders(token);
        
        // Verify token was set correctly
        const storedToken = localStorage.getItem('token');
        console.log('🔍 Verification - Token in localStorage:', storedToken ? '✅ Present' : '❌ MISSING!');
        console.log('🔍 Verification - Axios headers have auth:', !!axios.defaults.headers.common['Authorization']);
        console.log('🔍 Verification - API headers have auth:', !!(api.defaults.headers.common['Authorization']));
        
        // Get employee details
        let employeeDetails = null;
        try {
          employeeDetails = await getEmployeeByEmail(email);
          console.log('📋 Employee details fetched:', employeeDetails ? 'Yes' : 'No');
        } catch (err) {
          console.warn('Could not fetch employee details:', err);
        }
        
        // Determine user role
        let frontendRole: 'admin' | 'employee' = 'employee';
        if (userData.roles) {
          if (userData.roles.includes('HR') || userData.roles.includes('ADMIN')) {
            frontendRole = 'admin';
          }
        }
        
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
        
        localStorage.setItem('user', JSON.stringify(frontendUser));
        localStorage.removeItem('loginEmail');
        
        setUser(frontendUser);
        
        // Wait a moment for headers to be set
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // Test: Make a test API call to verify token works
        try {
          console.log('🧪 Testing authenticated API call to /attendance/today...');
          const testResponse = await api.get('/attendance/today');
          console.log('✅ Test API call successful! Status:', testResponse.status);
        } catch (testError: any) {
          console.error('❌ Test API call failed:', testError.response?.status, testError.message);
          if (testError.response?.status === 401) {
            console.error('⚠️ CRITICAL: Token is not being accepted by backend!');
            console.error('Token value (first 50 chars):', token.substring(0, 50));
          }
        }
        
        console.log('✅ User fully authenticated with token. Role:', frontendRole);
      } else {
        throw new Error(response.data.message || 'Invalid OTP');
      }
    } catch (error: any) {
      console.error('❌ OTP verification error:', error);
      
      // Clear any partial auth state on failure
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setAuthHeaders('');
      setUser(null);
      
      throw new Error(error.response?.data?.message || 'Invalid OTP. Please try again.');
    }
  };

  const register = async (data: RegisterData): Promise<{ success: boolean; message: string }> => {
    try {
      console.log('📝 Registering user:', { 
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
      
      return {
        success: false,
        message: errorMessage
      };
    }
  };

  const logout = () => {
    console.log('👋 Logging out...');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('loginEmail');
    setAuthHeaders('');
    setUser(null);
    console.log('✅ Auth state cleared');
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

