import pool, { getRow, getRows } from './db';

// Helper functions for database operations

// Candidate operations
export const getCandidateById = async (id: string) => {
  return await getRow('SELECT * FROM candidates WHERE id = $1', [id]) as any;
};

export const updateCandidate = async (id: string, data: Record<string, any>) => {
  const fields = Object.keys(data);
  const values = Object.values(data);
  const setClause = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
  
  const result = await pool.query(
    `UPDATE candidates 
     SET ${setClause}, updated_at = NOW() 
     WHERE id = $${fields.length + 1}`,
    [...values, id]
  );
  return result;
};

export const getCandidates = async (filters: Record<string, any> = {}) => {
  let query = 'SELECT * FROM candidates WHERE 1=1';
  const params: any[] = [];
  let paramIndex = 1;
  
  if (filters.search) {
    query += ` AND (full_name LIKE $${paramIndex} OR skills::text LIKE $${paramIndex + 1})`;
    const searchTerm = `%${filters.search}%`;
    params.push(searchTerm, searchTerm);
    paramIndex += 2;
  }
  
  if (filters.city) {
    query += ` AND city LIKE $${paramIndex}`;
    params.push(`%${filters.city}%`);
    paramIndex += 1;
  }
  
  query += ' ORDER BY created_at DESC';
  
  return await getRows(query, params) as any[];
};

export const getCandidatesCount = async () => {
  const result = await getRow('SELECT COUNT(*) as count FROM candidates');
  return result.count;
};

// Recruiter operations
export const getRecruiterById = async (id: string) => {
  return await getRow('SELECT * FROM recruiters WHERE id = $1', [id]) as any;
};

export const updateRecruiter = async (id: string, data: Record<string, any>) => {
  const fields = Object.keys(data);
  const values = Object.values(data);
  const setClause = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
  
  const result = await pool.query(
    `UPDATE recruiters 
     SET ${setClause}, updated_at = NOW() 
     WHERE id = $${fields.length + 1}`,
    [...values, id]
  );
  return result;
};

export const getRecruiters = async () => {
  return await getRows('SELECT * FROM recruiters ORDER BY created_at DESC') as any[];
};

export const getRecruitersCount = async () => {
  const result = await getRow('SELECT COUNT(*) as count FROM recruiters');
  return result.count;
};

// Job operations
export const getJobs = async () => {
  return await getRows('SELECT * FROM jobs ORDER BY created_at DESC') as any[];
};

export const getJobById = async (id: string) => {
  return await getRow('SELECT * FROM jobs WHERE id = $1', [id]) as any;
};

export const createJob = async (jobData: Record<string, any>) => {
  const fields = Object.keys(jobData);
  const placeholders = fields.map((_, index) => `$${index + 1}`).join(', ');
  const values = Object.values(jobData);
  
  const result = await pool.query(
    `INSERT INTO jobs (${fields.join(', ')})
     VALUES (${placeholders})
     RETURNING *`,
    values
  );
  return result.rows[0];
};

export const updateJob = async (id: string, data: Record<string, any>) => {
  const fields = Object.keys(data);
  const values = Object.values(data);
  const setClause = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
  
  const result = await pool.query(
    `UPDATE jobs 
     SET ${setClause}, updated_at = NOW() 
     WHERE id = $${fields.length + 1}`,
    [...values, id]
  );
  return result;
};

export const deleteJob = async (id: string) => {
  const result = await pool.query('DELETE FROM jobs WHERE id = $1', [id]);
  return result;
};

export const getJobsByRecruiter = async (recruiterId: string) => {
  return await getRows(
    'SELECT * FROM jobs WHERE recruiter_id = $1 ORDER BY created_at DESC',
    [recruiterId]
  ) as any[];
};

// Profile completion calculation helpers
export const calculateCandidateProfileCompletion = (candidate: any): number => {
  let completion = 0;
  
  // Basic info (20 points)
  if (candidate.full_name) completion += 5;
  if (candidate.email) completion += 5;
  if (candidate.phone) completion += 5;
  if (candidate.city) completion += 5;
  
  // Profile photo (10 points)
  if (candidate.profile_photo) completion += 10;
  
  // Professional info (20 points)
  if (candidate.professional_title) completion += 5;
  if (candidate.total_experience) completion += 5;
  if (candidate.current_salary) completion += 5;
  if (candidate.expected_salary) completion += 5;
  
  // About me (10 points)
  if (candidate.about_me) completion += 10;
  
  // Skills (15 points)
  if (candidate.skills && Array.isArray(candidate.skills) && candidate.skills.length > 0) completion += 15;
  
  // Education (10 points)
  if (candidate.education && Array.isArray(candidate.education) && candidate.education.length > 0) completion += 10;
  
  // Experience (10 points)
  if (candidate.work_experience && Array.isArray(candidate.work_experience) && candidate.work_experience.length > 0) completion += 10;
  
  // Resume (5 points)
  if (candidate.resume_url) completion += 5;
  
  return completion;
};

export const calculateRecruiterProfileCompletion = (recruiter: any): number => {
  let completion = 0;
  
  // Basic info (20 points)
  if (recruiter.full_name) completion += 5;
  if (recruiter.email) completion += 5;
  if (recruiter.phone) completion += 5;
  if (recruiter.location) completion += 5;
  
  // Profile photo (10 points)
  if (recruiter.profile_photo) completion += 10;
  
  // Company info (25 points)
  if (recruiter.company_name) completion += 10;
  if (recruiter.company_website) completion += 5;
  if (recruiter.company_industry) completion += 5;
  if (recruiter.company_description) completion += 5;
  
  // About recruiter (15 points)
  if (recruiter.about_recruiter) completion += 15;
  
  // Professional details (20 points)
  if (recruiter.recruiter_type) completion += 5;
  if (recruiter.specialization) completion += 5;
  if (recruiter.recruitment_experience) completion += 5;
  if (recruiter.professional_links && Object.keys(recruiter.professional_links).length > 0) completion += 5;
  
  // Hiring preferences (10 points)
  if (recruiter.hiring_preferences && Object.keys(recruiter.hiring_preferences).length > 0) completion += 10;
  
  return completion;
};