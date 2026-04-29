

// // src/services/api.ts
// import axios from 'axios';

// // ✅ FIXED: Base URL now includes /api
// export const API_BASE_URL = 'http://localhost:8080/api';

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//     'Accept': 'application/json',
//   },
//   timeout: 30000,
// });

// // Add request interceptor
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     console.log(`📤 API Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Add response interceptor
// api.interceptors.response.use(
//   (response) => {
//     console.log(`📥 API Response: ${response.status} ${response.config.url}`);
//     return response;
//   },
//   (error) => {
//     console.error('❌ API Error:', error.message);
//     if (error.code === 'ERR_NETWORK' || error.code === 'ECONNREFUSED') {
//       console.error('Backend not reachable on port 8080. Make sure Spring Boot is running.');
//     }
//     if (error.response) {
//       console.error('Status:', error.response.status);
//       console.error('Data:', error.response.data);
//     }
//     return Promise.reject(error);
//   }
// );

// export default api;

// // For fetch API usage
// export async function fetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
//   // ✅ FIXED: Use API_BASE_URL which already has /api
//   const url = `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;

//   console.log(`🌐 Fetching: ${url}`);

//   try {
//     const response = await fetch(url, {
//       ...options,
//       headers: {
//         'Content-Type': 'application/json',
//         'Accept': 'application/json',
//         ...(localStorage.getItem('token')
//           ? { Authorization: `Bearer ${localStorage.getItem('token')}` }
//           : {}),
//         ...options?.headers,
//       },
//     });

//     const contentType = response.headers.get('content-type');
//     if (!contentType || !contentType.includes('application/json')) {
//       const text = await response.text();
//       console.error('Non-JSON response:', text.substring(0, 200));
//       throw new Error(
//         'Server returned a non-JSON response. Check that the endpoint exists and CORS is enabled.'
//       );
//     }

//     if (!response.ok) {
//       const errorData = await response.json();
//       throw new Error(errorData.message || `HTTP ${response.status}`);
//     }

//     return response.json();
//   } catch (error) {
//     if (error instanceof TypeError && error.message.toLowerCase().includes('fetch')) {
//       throw new Error(
//         'Cannot connect to backend on http://localhost:8080. ' +
//         'Make sure your Spring Boot application is running (mvn spring-boot:run).'
//       );
//     }
//     throw error;
//   }
// }


// src/services/api.ts
import axios from 'axios';

export const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 30000,
  withCredentials: true, // Important for CORS
});

// Add request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log(`📤 API Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`📥 API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ API Error:', error.message);
    if (error.code === 'ERR_NETWORK' || error.code === 'ECONNREFUSED') {
      console.error('Backend not reachable on port 8080. Make sure Spring Boot is running.');
    }
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    }
    return Promise.reject(error);
  }
);

export default api;

// For fetch API usage
export async function fetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;

  console.log(`🌐 Fetching: ${url}`);

  try {
    const response = await fetch(url, {
      ...options,
      credentials: 'include', // Important for CORS
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(localStorage.getItem('token')
          ? { Authorization: `Bearer ${localStorage.getItem('token')}` }
          : {}),
        ...options?.headers,
      },
    });

    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      const text = await response.text();
      console.error('Non-JSON response:', text.substring(0, 200));
      throw new Error(
        'Server returned a non-JSON response. Check that the endpoint exists and CORS is enabled.'
      );
    }

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }

    return response.json();
  } catch (error) {
    if (error instanceof TypeError && error.message.toLowerCase().includes('fetch')) {
      throw new Error(
        'Cannot connect to backend on http://localhost:8080. ' +
        'Make sure your Spring Boot application is running (mvn spring-boot:run).'
      );
    }
    throw error;
  }
}