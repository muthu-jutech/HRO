// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const API_CONFIG = {
  baseURL: API_BASE_URL,
  timeout: 10000,
};

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER_CANDIDATE: '/auth/register/candidate',
  REGISTER_RECRUITER: '/auth/register/recruiter',

  // Users
  USERS: '/users',

  // Candidates
  CANDIDATES: '/candidates',

  // Recruiters
  RECRUITERS: '/recruiters',
  RECRUITER_STATUS: (id: string) => `/recruiters/${id}/status`,
  RECRUITER_CREDITS: (id: string) => `/recruiters/${id}/credits`,

  // Jobs
  JOBS: '/jobs',
  JOBS_PUBLIC: '/jobs/public',
  JOB_BY_ID: (id: string) => `/jobs/${id}`,

  // Applications
  APPLICATIONS: '/applications',
  APPLICATIONS_BY_JOB: (jobId: string) => `/applications/job/${jobId}`,
  APPLICATIONS_BY_CANDIDATE: (candidateId: string) => `/applications/candidate/${candidateId}`,

  // Credits
  CREDITS_ADD: '/credits/add',
  CREDITS_DEDUCT: '/credits/deduct',
  CREDITS_HISTORY: (recruiterId: string) => `/credits/history/${recruiterId}`,

  // Admin
  ADMIN_RECRUITERS: '/admin/recruiters',
  ADMIN_RECRUITER_STATUS: (id: string) => `/admin/recruiters/${id}/status`,
  ADMIN_RECRUITER_CREDITS_ADD: (id: string) => `/admin/recruiters/${id}/credits/add`,
  ADMIN_RECRUITER_CREDITS_DEDUCT: (id: string) => `/admin/recruiters/${id}/credits/deduct`,
  ADMIN_RECRUITER_CREDITS_HISTORY: (id: string) => `/admin/recruiters/${id}/credits/history`,
};

// Helper function for API calls
export async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_CONFIG.baseURL}${endpoint}`;

  const token = localStorage.getItem('auth_token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok && response.status !== 201) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || 'API request failed');
  }

  return response.json();
}

// Specific API methods
export const api = {
  get: <T>(endpoint: string) => apiCall<T>(endpoint, { method: 'GET' }),
  post: <T>(endpoint: string, data: any) => apiCall<T>(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  put: <T>(endpoint: string, data: any) => apiCall<T>(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: <T>(endpoint: string) => apiCall<T>(endpoint, { method: 'DELETE' }),
};
