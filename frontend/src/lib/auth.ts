// Mock Auth functions for development
// This will be replaced with actual backend integration

// API client for NestJS backend (using absolute URL for development)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

class ApiClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  setToken(token: string) {
    this.token = token;
  }

  clearToken() {
    this.token = null;
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      console.log('Response status:', response.status, response.statusText);
      const data = await response.json();
      console.log('Response data:', data);

      if (!response.ok && response.status !== 201) {
        throw new Error(data.error || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API request error:', error);
      throw error;
    }
  }

  async get(endpoint: string) {
    return this.request(endpoint, { method: 'GET' });
  }

  async post(endpoint: string, body: any) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  async put(endpoint: string, body: any) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }

  async delete(endpoint: string) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

const apiClient = new ApiClient(API_BASE_URL);

// Login Function
export async function loginUser(email: string, pass: string) {
  try {
    const res = await apiClient.post('/auth/login', { email, password: pass });
    console.log('Login response:', res);
    
    // Extract user and token from response
    const user = res.user;
    const token = res.access_token;

    if (!user) {
      console.error('No user in response:', res);
      return { data: null, error: new Error('No user data in response') };
    }

    if (token) {
      apiClient.setToken(token);
      localStorage.setItem('auth_token', token);
    }

    return { data: { user, token }, error: null };
  } catch (error) {
    console.error('Login error:', error);
    return { data: null, error: error instanceof Error ? error : new Error('Login failed') };
  }
}

// Candidate Register
export async function registerCandidate(email: string, pass: string, fullName: string, phone?: string) {
  try {
    const res = await apiClient.post('/auth/register/candidate', {
      email,
      password: pass,
      fullName,
      phone: phone || '',
    });

    return { data: res, error: null };
  } catch (error) {
    console.error('Candidate registration error:', error);
    return { data: null, error: error instanceof Error ? error : new Error('Registration failed') };
  }
}

// Employer/Recruiter Register
export async function registerEmployer(email: string, pass: string, companyName: string, contactName: string, accountType: string) {
  try {
    const res = await apiClient.post('/auth/register/recruiter', {
      email,
      password: pass,
      companyName,
      contactName,
      accountType,
    });

    return { data: res, error: null };
  } catch (error) {
    console.error('Employer registration error:', error);
    return { data: null, error: error instanceof Error ? error : new Error('Registration failed') };
  }
}

// Logout
export async function logoutUser() {
  try {
    // Clear token from API client
    apiClient.clearToken();
    localStorage.removeItem('auth_token');
    
    return { error: null };
  } catch (error) {
    console.error('Logout error:', error);
    // Even if backend call fails, clear local token
    apiClient.clearToken();
    localStorage.removeItem('auth_token');
    return { error: error instanceof Error ? error : new Error('Logout failed') };
  }
}

// Get current user (for session management)
export async function getCurrentUser() {
  try {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      return { data: null, error: new Error('No authentication token') };
    }

    // Set token in API client
    apiClient.setToken(token);

    // Call backend to verify token and get user info
    const res = await apiClient.get('/auth/me');
    
    return { data: res, error: null };
  } catch (error) {
    console.error('Get user error:', error);
    // Clear invalid token
    apiClient.clearToken();
    localStorage.removeItem('auth_token');
    return { data: null, error: error instanceof Error ? error : new Error('Failed to get user') };
  }
}

// Initialize auth from localStorage
export function initializeAuth() {
  const token = localStorage.getItem('auth_token');
  if (token) {
    apiClient.setToken(token);
  }
  return !!token;
}