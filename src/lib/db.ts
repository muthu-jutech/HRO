import { Pool } from 'pg';

// PostgreSQL connection pool
const pool = new Pool({
  host: process.env.PG_HOST || 'localhost',
  port: parseInt(process.env.PG_PORT || '5432'),
  user: process.env.PG_USER || 'postgres',
  password: process.env.PG_PASSWORD || 'password',
  database: process.env.PG_DATABASE || 'hro_db',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Initialize database schema
async function initializeDatabase() {
  try {
    // Create users table (for authentication)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        user_role TEXT NOT NULL,
        full_name TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `);

    // Create candidates table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS candidates (
        id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
        full_name TEXT,
        email TEXT,
        phone TEXT,
        skills TEXT[] DEFAULT '{}',
        experience TEXT,
        city TEXT,
        resume_url TEXT,
        status TEXT DEFAULT 'active',
        profile_photo TEXT,
        date_of_birth DATE,
        gender TEXT,
        professional_title TEXT,
        current_job_title TEXT,
        current_company TEXT,
        total_experience TEXT,
        current_salary TEXT,
        expected_salary TEXT,
        notice_period TEXT,
        preferred_job_location TEXT,
        job_type TEXT,
        work_mode TEXT,
        about_me TEXT,
        education JSONB DEFAULT '[]'::jsonb,
        work_experience JSONB DEFAULT '[]'::jsonb,
        certifications JSONB DEFAULT '[]'::jsonb,
        projects JSONB DEFAULT '[]'::jsonb,
        career_preferences JSONB DEFAULT '{}'::jsonb,
        social_links JSONB DEFAULT '{}'::jsonb,
        profile_completion INTEGER DEFAULT 0,
        views INTEGER DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `);

    // Create recruiters table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS recruiters (
        id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
        company_name TEXT,
        status TEXT DEFAULT 'pending',
        profile_photo TEXT,
        full_name TEXT,
        email TEXT,
        phone TEXT,
        location TEXT,
        job_title TEXT,
        recruiter_type TEXT,
        recruitment_experience TEXT,
        specialization TEXT,
        industries TEXT[] DEFAULT '{}',
        hiring_locations TEXT[] DEFAULT '{}',
        company_logo TEXT,
        company_website TEXT,
        company_industry TEXT,
        company_size TEXT,
        company_location TEXT,
        company_description TEXT,
        about_recruiter TEXT,
        hiring_preferences JSONB DEFAULT '{}'::jsonb,
        professional_links JSONB DEFAULT '{}'::jsonb,
        verification_status TEXT DEFAULT 'pending',
        profile_completion INTEGER DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `);

    // Create jobs table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS jobs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title TEXT NOT NULL,
        type TEXT,
        location TEXT,
        description TEXT,
        skills TEXT[],
        experience_required TEXT,
        salary TEXT,
        status TEXT DEFAULT 'active',
        recruiter_id UUID REFERENCES users(id) ON DELETE SET NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `);

    // Create applications table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS applications (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
        candidate_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        status TEXT DEFAULT 'pending',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `);

    // Create index for better performance
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_candidates_email ON candidates(email);
      CREATE INDEX IF NOT EXISTS idx_recruiters_email ON recruiters(email);
      CREATE INDEX IF NOT EXISTS idx_jobs_recruiter ON jobs(recruiter_id);
      CREATE INDEX IF NOT EXISTS idx_applications_job ON applications(job_id);
      CREATE INDEX IF NOT EXISTS idx_applications_candidate ON applications(candidate_id);
    `);

    console.log('PostgreSQL database initialized successfully');
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
}

// Initialize on first run
initializeDatabase().catch(console.error);

// Helper function for simple queries
export async function query(text: string, params?: any[]) {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (error) {
    console.error('Query error:', error);
    throw error;
  }
}

// Helper function for getting single row
export async function getRow(text: string, params?: any[]) {
  const res = await query(text, params);
  return res.rows[0];
}

// Helper function for getting multiple rows
export async function getRows(text: string, params?: any[]) {
  const res = await query(text, params);
  return res.rows;
}

export default pool;