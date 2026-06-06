
// // src/services/api.ts
// import axios from 'axios';

// export const API_BASE_URL = 'http://localhost:8080/api';

// // Public API instance (NO AUTHENTICATION - for branches and public endpoints)
// export const publicApi = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//     'Accept': 'application/json',
//   },
//   timeout: 30000,
//   withCredentials: true,
// });

// // Public API - NO authentication interceptors
// publicApi.interceptors.request.use(
//   (config) => {
//     console.log(`🌐 Public API Request (NO AUTH): ${config.method?.toUpperCase()} ${config.url}`);
//     // Explicitly remove any Authorization header
//     delete config.headers.Authorization;
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// publicApi.interceptors.response.use(
//   (response) => {
//     console.log(`📥 Public API Response: ${response.status} ${response.config.url}`);
//     return response;
//   },
//   (error) => {
//     console.error('❌ Public API Error:', error.response?.status, error.response?.data);
//     return Promise.reject(error);
//   }
// );

// // Authenticated API instance
// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//     'Accept': 'application/json',
//   },
//   timeout: 30000,
//   withCredentials: true,
// });

// // Request interceptor for authenticated API
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//       console.log(`🔐 Auth API Request (with token): ${config.method?.toUpperCase()} ${config.url}`);
//     } else {
//       console.log(`🔓 Auth API Request (no token): ${config.method?.toUpperCase()} ${config.url}`);
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Response interceptor for authenticated API
// api.interceptors.response.use(
//   (response) => {
//     console.log(`📥 Auth API Response: ${response.status} ${response.config.url}`);
//     return response;
//   },
//   (error) => {
//     console.error('❌ Auth API Error:', error.message);
//     if (error.code === 'ERR_NETWORK' || error.code === 'ECONNREFUSED') {
//       console.error('Backend not reachable on port 8080. Make sure Spring Boot is running.');
//     }
//     if (error.response) {
//       console.error('Status:', error.response.status);
//       console.error('Data:', error.response.data);
      
//       // Handle 401 Unauthorized - token expired
//       if (error.response.status === 401) {
//         console.error('Token expired or invalid. Logging out...');
//         localStorage.removeItem('token');
//         localStorage.removeItem('user');
//         window.location.href = '/login';
//       }
//     }
//     return Promise.reject(error);
//   }
// );

// // Fetch API wrapper for non-axios calls
// export async function fetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
//   const url = `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
//   console.log(`🌐 Fetching: ${url}`);

//   try {
//     const token = localStorage.getItem('token');
//     const headers: HeadersInit = {
//       'Content-Type': 'application/json',
//       'Accept': 'application/json',
//       ...options?.headers,
//     };
    
//     if (token) {
//       headers['Authorization'] = `Bearer ${token}`;
//       console.log(`🔐 Fetch with token: ${url}`);
//     } else {
//       console.log(`🔓 Fetch without token: ${url}`);
//     }

//     const response = await fetch(url, {
//       ...options,
//       credentials: 'include',
//       headers,
//     });

//     const contentType = response.headers.get('content-type');
//     if (!contentType || !contentType.includes('application/json')) {
//       const text = await response.text();
//       console.error('Non-JSON response:', text.substring(0, 200));
//       throw new Error('Server returned a non-JSON response. Check that the endpoint exists and CORS is enabled.');
//     }

//     if (!response.ok) {
//       const errorData = await response.json();
//       throw new Error(errorData.message || `HTTP ${response.status}`);
//     }

//     return response.json();
//   } catch (error) {
//     if (error instanceof TypeError && error.message.toLowerCase().includes('fetch')) {
//       throw new Error('Cannot connect to backend on http://localhost:8080. Make sure your Spring Boot application is running (mvn spring-boot:run).');
//     }
//     throw error;
//   }
// }

// export default api;

// src/services/api.ts
import axios from 'axios';

export const API_BASE_URL = 'http://localhost:8080/api';

// Helper to check if token is valid
const getAuthToken = (): string | null => {
  const token = localStorage.getItem('token');
  if (!token) {
    console.log('🔐 No authentication token found in localStorage');
    return null;
  }
  
  // Optional: Check if token is expired
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      console.log('⏰ Token expired');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return null;
    }
  } catch (e) {
    console.error('Error parsing token:', e);
  }
  
  return token;
};

// Public API instance (NO AUTHENTICATION - for branches and public endpoints)
export const publicApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 30000,
  withCredentials: true,
});

// Public API - NO authentication interceptors
publicApi.interceptors.request.use(
  (config) => {
    console.log(`🌐 Public API Request (NO AUTH): ${config.method?.toUpperCase()} ${config.url}`);
    delete config.headers.Authorization;
    return config;
  },
  (error) => Promise.reject(error)
);

publicApi.interceptors.response.use(
  (response) => {
    console.log(`📥 Public API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ Public API Error:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

// Authenticated API instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 30000,
  withCredentials: true,
});

// Request interceptor for authenticated API - IMPROVED
api.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log(`🔐 Auth API Request (with token): ${config.method?.toUpperCase()} ${config.url}`);
      console.log(`   Token preview: ${token.substring(0, 30)}...`);
    } else {
      console.log(`🔓 Auth API Request (no token): ${config.method?.toUpperCase()} ${config.url}`);
      // Don't add Authorization header if no token
      delete config.headers.Authorization;
    }
    
    return config;
  },
  (error) => {
    console.error('❌ Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for authenticated API - IMPROVED
api.interceptors.response.use(
  (response) => {
    console.log(`📥 Auth API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ Auth API Error:', error.message);
    
    if (error.code === 'ERR_NETWORK' || error.code === 'ECONNREFUSED') {
      console.error('❌ Backend not reachable on port 8080. Make sure Spring Boot is running.');
      error.message = 'Cannot connect to server. Please check if backend is running.';
    }
    
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
      
      // Handle 401 Unauthorized - token expired or invalid
      if (error.response.status === 401) {
        console.error('🔐 Authentication failed. Token may be expired or invalid.');
        const currentToken = localStorage.getItem('token');
        
        if (currentToken) {
          console.log('Removing invalid token from localStorage');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          
          // Only redirect if not already on login page
          if (!window.location.pathname.includes('/login')) {
            console.log('Redirecting to login page...');
            window.location.href = '/login';
          }
        }
      }
      
      // Enhance error message based on response
      if (error.response.data?.message) {
        error.message = error.response.data.message;
      } else if (error.response.status === 403) {
        error.message = 'You do not have permission to access this resource.';
      } else if (error.response.status === 404) {
        error.message = 'The requested resource was not found.';
      }
    } else if (error.request) {
      console.error('No response received from server');
      error.message = 'No response from server. Please check your connection.';
    }
    
    return Promise.reject(error);
  }
);

// Fetch API wrapper for non-axios calls - IMPROVED
export async function fetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  console.log(`🌐 Fetching: ${url}`);

  try {
    const token = getAuthToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...options?.headers,
    };
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
      console.log(`🔐 Fetch with token: ${url}`);
    } else {
      console.log(`🔓 Fetch without token: ${url}`);
    }

    const response = await fetch(url, {
      ...options,
      credentials: 'include',
      headers,
    });

    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      const text = await response.text();
      console.error('Non-JSON response:', text.substring(0, 200));
      throw new Error('Server returned a non-JSON response. Check that the endpoint exists and CORS is enabled.');
    }

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    if (error instanceof TypeError && error.message.toLowerCase().includes('fetch')) {
      throw new Error('Cannot connect to backend on http://localhost:8080. Make sure your Spring Boot application is running (mvn spring-boot:run).');
    }
    throw error;
  }
}

export default api;