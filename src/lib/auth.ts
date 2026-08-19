import { supabase } from "./supabase";

// Login Function
export async function loginUser(email: string, pass: string) {
  return await supabase.auth.signInWithPassword({
    email,
    password: pass,
  });
}

// Candidate Register
export async function registerCandidate(email: string, pass: string, fullName: string, phone?: string) {
  return await supabase.auth.signUp({
    email,
    password: pass,
    options: {
      data: {
        full_name: fullName,
        user_role: "candidate",
        phone: phone,
      },
    },
  });
}

// Employer/Recruiter Register
export async function registerEmployer(email: string, pass: string, companyName: string) {
  return await supabase.auth.signUp({
    email,
    password: pass,
    options: {
      data: {
        company_name: companyName,
        user_role: "recruiter",
      },
    },
  });
}

// Logout
export async function logoutUser() {
  return await supabase.auth.signOut();
}