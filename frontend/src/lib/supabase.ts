// Backend API client wrapper to replace Mock Supabase client
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

class BackendClient {
  private token: string | null = localStorage.getItem('auth_token');

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('auth_token', token);
    } else {
      localStorage.removeItem('auth_token');
    }
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    const token = this.token || localStorage.getItem('auth_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, { ...options, headers });
      const text = await response.text();
      let data;
      try {
        data = text ? JSON.parse(text) : null;
      } catch {
        data = text;
      }

      if (!response.ok) {
        throw new Error((data && (data.error || data.message)) || 'API request failed');
      }

      return { data, error: null };
    } catch (error: any) {
      console.error('BackendClient error:', error);
      return { data: null, error: error instanceof Error ? error : new Error(error.message || 'Request failed') };
    }
  }

  auth = {
    getUser: async () => {
      const userStr = localStorage.getItem('user');
      if (!userStr) return { data: { user: null }, error: new Error('No user') };
      try {
        return { data: { user: JSON.parse(userStr) }, error: null };
      } catch {
        return { data: { user: null }, error: new Error('Invalid user storage') };
      }
    },
    signInWithPassword: async (credentials: any) => {
      const res = await this.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: credentials.email, password: credentials.password }),
      });
      if (res.error) return { data: null, error: res.error };
      const user = res.data.user || res.data;
      const token = res.data.token || user.token;
      if (token) this.setToken(token);
      if (user) localStorage.setItem('user', JSON.stringify(user));
      return { data: { user, session: { access_token: token } }, error: null };
    },
    signOut: async () => {
      this.setToken(null);
      localStorage.removeItem('user');
      return { error: null };
    }
  };

  from(table: string) {
    let queryEndpoint = `/${table}`;
    return {
      select: (columns?: string, options?: any) => {
        let filters = '';
        const builder: any = {
          eq: (field: string, value: any) => {
            filters += `/${value}`;
            return builder;
          },
          single: async () => {
            const res = await this.request(`${queryEndpoint}${filters}`);
            if (res.error) return { data: null, error: res.error };
            const item = Array.isArray(res.data) ? res.data[0] : res.data;
            return { data: item || null, error: null };
          },
          order: (field: string, opts?: any) => builder,
          then: (resolve: any, reject: any) => {
            return this.request(queryEndpoint).then(resolve, reject);
          }
        };
        // make builder awaitable directly
        builder.catch = (fn: any) => builder.then(null, fn);
        return builder;
      },
      insert: (payload: any) => ({
        select: () => ({
          single: async () => {
            const res = await this.request(queryEndpoint, {
              method: 'POST',
              body: JSON.stringify(Array.isArray(payload) ? payload[0] : payload),
            });
            return res;
          }
        })
      }),
      update: (payload: any) => ({
        eq: (field: string, value: any) => ({
          returning: () => ({
            single: async () => {
              const res = await this.request(`${queryEndpoint}/${value}`, {
                method: 'PUT',
                body: JSON.stringify(payload),
              });
              return res;
            }
          }),
          then: async (resolve: any) => {
            const res = await this.request(`${queryEndpoint}/${value}`, {
              method: 'PUT',
              body: JSON.stringify(payload),
            });
            return resolve(res);
          }
        })
      }),
      delete: () => ({
        eq: async (field: string, value: any) => {
          return this.request(`${queryEndpoint}/${value}`, { method: 'DELETE' });
        }
      })
    };
  }
}

const supabase = new BackendClient();
export { supabase };