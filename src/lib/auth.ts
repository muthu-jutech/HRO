import pool, { getRow } from './db';
import crypto from 'crypto';

// Helper function to hash passwords
function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// Helper function to generate UUID
function generateUUID(): string {
  return crypto.randomUUID();
}

// Login Function
export async function loginUser(email: string, pass: string) {
  try {
    const hashedPassword = hashPassword(pass);
    
    const user = await getRow(
      'SELECT * FROM users WHERE email = $1 AND password = $2',
      [email, hashedPassword]
    ) as any;
    
    if (!user) {
      return { data: null, error: new Error('Invalid email or password') };
    }
    
    // Return user data without password
    const { password, ...userWithoutPassword } = user;
    return { data: { user: userWithoutPassword }, error: null };
  } catch (error) {
    console.error('Login error:', error);
    return { data: null, error: error instanceof Error ? error : new Error('Login failed') };
  }
}

// Candidate Register
export async function registerCandidate(email: string, pass: string, fullName: string, phone?: string) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    const hashedPassword = hashPassword(pass);
    const userId = generateUUID();
    
    // Insert user
    await client.query(
      `INSERT INTO users (id, email, password, user_role, full_name)
       VALUES ($1, $2, $3, 'candidate', $4)`,
      [userId, email, hashedPassword, fullName]
    );
    
    // Insert candidate profile
    await client.query(
      `INSERT INTO candidates (id, full_name, email, phone, status, profile_completion)
       VALUES ($1, $2, $3, $4, 'active', 20)`,
      [userId, fullName, email, phone || '']
    );
    
    await client.query('COMMIT');
    
    const user = { id: userId, email, user_role: 'candidate', full_name: fullName };
    return { data: { user }, error: null };
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Candidate registration error:', error);
    return { data: null, error: error instanceof Error ? error : new Error('Registration failed') };
  } finally {
    client.release();
  }
}

// Employer/Recruiter Register
export async function registerEmployer(email: string, pass: string, companyName: string) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    const hashedPassword = hashPassword(pass);
    const userId = generateUUID();
    
    // Insert user
    await client.query(
      `INSERT INTO users (id, email, password, user_role, full_name)
       VALUES ($1, $2, $3, 'recruiter', $4)`,
      [userId, email, hashedPassword, companyName]
    );
    
    // Insert recruiter profile
    await client.query(
      `INSERT INTO recruiters (id, company_name, status, verification_status, profile_completion)
       VALUES ($1, $2, 'pending', 'pending', 25)`,
      [userId, companyName]
    );
    
    await client.query('COMMIT');
    
    const user = { id: userId, email, user_role: 'recruiter', full_name: companyName };
    return { data: { user }, error: null };
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Employer registration error:', error);
    return { data: null, error: error instanceof Error ? error : new Error('Registration failed') };
  } finally {
    client.release();
  }
}

// Logout
export async function logoutUser() {
  // For local database, logout is mainly client-side
  // We could add session management here if needed
  console.log('Logout');
  return { error: null };
}

// Get current user (for session management)
export async function getCurrentUser(userId: string) {
  try {
    const user = await getRow(
      'SELECT id, email, user_role, full_name FROM users WHERE id = $1',
      [userId]
    ) as any;
    
    if (!user) {
      return { data: null, error: new Error('User not found') };
    }
    
    return { data: { user }, error: null };
  } catch (error) {
    console.error('Get user error:', error);
    return { data: null, error: error instanceof Error ? error : new Error('Failed to get user') };
  }
}