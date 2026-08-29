import { supabase } from './supabase';

// Login Function
export async function loginUser(email: string, pass: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: pass,
    });

    if (error) {
      return { data: null, error: new Error(error.message) };
    }

    // Get user role from profiles table
    const { data: profileData, error: profileError } = await supabase
      .from('users')
      .select('user_role, full_name')
      .eq('id', data.user.id)
      .single();

    if (profileError || !profileData) {
      // Fallback to candidates or recruiters table
      const { data: candidateData } = await supabase
        .from('candidates')
        .select('full_name')
        .eq('id', data.user.id)
        .single();

      if (candidateData) {
        return { 
          data: { 
            user: { 
              ...data.user, 
              user_role: 'candidate', 
              full_name: candidateData.full_name 
            } 
          }, 
          error: null 
        };
      }

      const { data: recruiterData } = await supabase
        .from('recruiters')
        .select('company_name')
        .eq('id', data.user.id)
        .single();

      if (recruiterData) {
        return { 
          data: { 
            user: { 
              ...data.user, 
              user_role: 'recruiter', 
              full_name: recruiterData.company_name 
            } 
          }, 
          error: null 
        };
      }

      return { data: null, error: new Error('User profile not found') };
    }

    return { 
      data: { 
        user: { 
          ...data.user, 
          user_role: profileData.user_role, 
          full_name: profileData.full_name 
        } 
      }, 
      error: null 
    };
  } catch (error) {
    console.error('Login error:', error);
    return { data: null, error: error instanceof Error ? error : new Error('Login failed') };
  }
}

// Candidate Register
export async function registerCandidate(email: string, pass: string, fullName: string, phone?: string) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password: pass,
    });

    if (error) {
      return { data: null, error: new Error(error.message) };
    }

    if (data.user) {
      // Create candidate profile
      const { error: profileError } = await supabase
        .from('candidates')
        .insert({
          id: data.user.id,
          full_name: fullName,
          email,
          phone: phone || '',
          status: 'active',
          profile_completion: 20,
        });

      if (profileError) {
        return { data: null, error: new Error(profileError.message) };
      }

      const user = { id: data.user.id, email, user_role: 'candidate', full_name: fullName };
      return { data: { user }, error: null };
    }

    return { data: null, error: new Error('Registration failed') };
  } catch (error) {
    console.error('Candidate registration error:', error);
    return { data: null, error: error instanceof Error ? error : new Error('Registration failed') };
  }
}

// Employer/Recruiter Register
export async function registerEmployer(email: string, pass: string, companyName: string) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password: pass,
    });

    if (error) {
      return { data: null, error: new Error(error.message) };
    }

    if (data.user) {
      // Create recruiter profile
      const { error: profileError } = await supabase
        .from('recruiters')
        .insert({
          id: data.user.id,
          company_name: companyName,
          status: 'pending',
          verification_status: 'pending',
          profile_completion: 25,
        });

      if (profileError) {
        return { data: null, error: new Error(profileError.message) };
      }

      const user = { id: data.user.id, email, user_role: 'recruiter', full_name: companyName };
      return { data: { user }, error: null };
    }

    return { data: null, error: new Error('Registration failed') };
  } catch (error) {
    console.error('Employer registration error:', error);
    return { data: null, error: error instanceof Error ? error : new Error('Registration failed') };
  }
}

// Logout
export async function logoutUser() {
  try {
    const { error } = await supabase.auth.signOut();
    return { error };
  } catch (error) {
    console.error('Logout error:', error);
    return { error: error instanceof Error ? error : new Error('Logout failed') };
  }
}

// Get current user (for session management)
export async function getCurrentUser(userId: string) {
  try {
    const { data, error } = await supabase.auth.getUser();
    
    if (error || !data.user) {
      return { data: null, error: new Error('User not found') };
    }
    
    return { data: { user: data.user }, error: null };
  } catch (error) {
    console.error('Get user error:', error);
    return { data: null, error: error instanceof Error ? error : new Error('Failed to get user') };
  }
}