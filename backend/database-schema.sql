-- ========================================
-- EXTENDED CANDIDATE PROFILE SCHEMA
-- ========================================

-- First, let's check if the candidates table exists and modify it
-- If it doesn't exist, we'll create it with all fields

DO $$
BEGIN
    -- Check if candidates table exists
    IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'candidates') THEN
        -- Add new columns to existing candidates table
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS profile_photo TEXT;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS date_of_birth DATE;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS gender TEXT;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS professional_title TEXT;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS current_job_title TEXT;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS current_company TEXT;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS total_experience TEXT;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS current_salary TEXT;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS expected_salary TEXT;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS notice_period TEXT;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS preferred_job_location TEXT;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS job_type TEXT;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS work_mode TEXT;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS about_me TEXT;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS education JSONB DEFAULT '[]'::jsonb;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS work_experience JSONB DEFAULT '[]'::jsonb;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS certifications JSONB DEFAULT '[]'::jsonb;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS projects JSONB DEFAULT '[]'::jsonb;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS career_preferences JSONB DEFAULT '{}'::jsonb;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS social_links JSONB DEFAULT '{}'::jsonb;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS profile_completion INTEGER DEFAULT 0;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS views INTEGER DEFAULT 0;
        ALTER TABLE candidates ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    ELSE
        -- Create candidates table with all fields
        CREATE TABLE candidates (
            id UUID PRIMARY KEY REFERENCES auth.users(id),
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
        );
    END IF;
END $$;

-- ========================================
-- EXTENDED RECRUITER PROFILE SCHEMA
-- ========================================

DO $$
BEGIN
    -- Check if recruiters table exists
    IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'recruiters') THEN
        -- Add new columns to existing recruiters table
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS profile_photo TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS full_name TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS email TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS phone TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS location TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS job_title TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS recruiter_type TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS recruitment_experience TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS specialization TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS industries TEXT[] DEFAULT '{}';
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS hiring_locations TEXT[] DEFAULT '{}';
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS company_logo TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS company_website TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS company_industry TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS company_size TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS company_location TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS company_description TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS about_recruiter TEXT;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS hiring_preferences JSONB DEFAULT '{}'::jsonb;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS professional_links JSONB DEFAULT '{}'::jsonb;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS verification_status TEXT DEFAULT 'pending';
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS profile_completion INTEGER DEFAULT 0;
        ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    ELSE
        -- Create recruiters table with all fields
        CREATE TABLE recruiters (
            id UUID PRIMARY KEY REFERENCES auth.users(id),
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
        );
    END IF;
END $$;

-- ========================================
-- CREATE UPDATED_AT TRIGGER FUNCTIONS
-- ========================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply triggers to both tables
DROP TRIGGER IF EXISTS update_candidates_updated_at ON candidates;
CREATE TRIGGER update_candidates_updated_at
    BEFORE UPDATE ON candidates
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_recruiters_updated_at ON recruiters;
CREATE TRIGGER update_recruiters_updated_at
    BEFORE UPDATE ON recruiters
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ========================================
-- CREATE HELPER FUNCTION FOR PROFILE COMPLETION
-- ========================================

CREATE OR REPLACE FUNCTION calculate_candidate_profile_completion(candidate_id UUID)
RETURNS INTEGER AS $$
DECLARE
    completion INTEGER := 0;
    candidate_record RECORD;
BEGIN
    SELECT * INTO candidate_record FROM candidates WHERE id = candidate_id;
    
    IF NOT FOUND THEN
        RETURN 0;
    END IF;
    
    -- Basic info (20 points)
    IF candidate_record.full_name IS NOT NULL AND candidate_record.full_name != '' THEN
        completion := completion + 5;
    END IF;
    IF candidate_record.email IS NOT NULL AND candidate_record.email != '' THEN
        completion := completion + 5;
    END IF;
    IF candidate_record.phone IS NOT NULL AND candidate_record.phone != '' THEN
        completion := completion + 5;
    END IF;
    IF candidate_record.city IS NOT NULL AND candidate_record.city != '' THEN
        completion := completion + 5;
    END IF;
    
    -- Profile photo (10 points)
    IF candidate_record.profile_photo IS NOT NULL AND candidate_record.profile_photo != '' THEN
        completion := completion + 10;
    END IF;
    
    -- Professional info (20 points)
    IF candidate_record.professional_title IS NOT NULL AND candidate_record.professional_title != '' THEN
        completion := completion + 5;
    END IF;
    IF candidate_record.total_experience IS NOT NULL AND candidate_record.total_experience != '' THEN
        completion := completion + 5;
    END IF;
    IF candidate_record.current_salary IS NOT NULL AND candidate_record.current_salary != '' THEN
        completion := completion + 5;
    END IF;
    IF candidate_record.expected_salary IS NOT NULL AND candidate_record.expected_salary != '' THEN
        completion := completion + 5;
    END IF;
    
    -- About me (10 points)
    IF candidate_record.about_me IS NOT NULL AND candidate_record.about_me != '' THEN
        completion := completion + 10;
    END IF;
    
    -- Skills (15 points)
    IF candidate_record.skills IS NOT NULL AND array_length(candidate_record.skills, 1) > 0 THEN
        completion := completion + 15;
    END IF;
    
    -- Education (10 points)
    IF candidate_record.education IS NOT NULL AND jsonb_array_length(candidate_record.education) > 0 THEN
        completion := completion + 10;
    END IF;
    
    -- Experience (10 points)
    IF candidate_record.work_experience IS NOT NULL AND jsonb_array_length(candidate_record.work_experience) > 0 THEN
        completion := completion + 10;
    END IF;
    
    -- Resume (5 points)
    IF candidate_record.resume_url IS NOT NULL AND candidate_record.resume_url != '' THEN
        completion := completion + 5;
    END IF;
    
    RETURN completion;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION calculate_recruiter_profile_completion(recruiter_id UUID)
RETURNS INTEGER AS $$
DECLARE
    completion INTEGER := 0;
    recruiter_record RECORD;
BEGIN
    SELECT * INTO recruiter_record FROM recruiters WHERE id = recruiter_id;
    
    IF NOT FOUND THEN
        RETURN 0;
    END IF;
    
    -- Basic info (20 points)
    IF recruiter_record.full_name IS NOT NULL AND recruiter_record.full_name != '' THEN
        completion := completion + 5;
    END IF;
    IF recruiter_record.email IS NOT NULL AND recruiter_record.email != '' THEN
        completion := completion + 5;
    END IF;
    IF recruiter_record.phone IS NOT NULL AND recruiter_record.phone != '' THEN
        completion := completion + 5;
    END IF;
    IF recruiter_record.location IS NOT NULL AND recruiter_record.location != '' THEN
        completion := completion + 5;
    END IF;
    
    -- Profile photo (10 points)
    IF recruiter_record.profile_photo IS NOT NULL AND recruiter_record.profile_photo != '' THEN
        completion := completion + 10;
    END IF;
    
    -- Company info (25 points)
    IF recruiter_record.company_name IS NOT NULL AND recruiter_record.company_name != '' THEN
        completion := completion + 10;
    END IF;
    IF recruiter_record.company_website IS NOT NULL AND recruiter_record.company_website != '' THEN
        completion := completion + 5;
    END IF;
    IF recruiter_record.company_industry IS NOT NULL AND recruiter_record.company_industry != '' THEN
        completion := completion + 5;
    END IF;
    IF recruiter_record.company_description IS NOT NULL AND recruiter_record.company_description != '' THEN
        completion := completion + 5;
    END IF;
    
    -- About recruiter (15 points)
    IF recruiter_record.about_recruiter IS NOT NULL AND recruiter_record.about_recruiter != '' THEN
        completion := completion + 15;
    END IF;
    
    -- Professional details (20 points)
    IF recruiter_record.recruiter_type IS NOT NULL AND recruiter_record.recruiter_type != '' THEN
        completion := completion + 5;
    END IF;
    IF recruiter_record.specialization IS NOT NULL AND recruiter_record.specialization != '' THEN
        completion := completion + 5;
    END IF;
    IF recruiter_record.recruitment_experience IS NOT NULL AND recruiter_record.recruitment_experience != '' THEN
        completion := completion + 5;
    END IF;
    IF recruiter_record.professional_links IS NOT NULL AND jsonb_array_length(recruiter_record.professional_links) > 0 THEN
        completion := completion + 5;
    END IF;
    
    -- Hiring preferences (10 points)
    IF recruiter_record.hiring_preferences IS NOT NULL AND jsonb_array_length(recruiter_record.hiring_preferences) > 0 THEN
        completion := completion + 10;
    END IF;
    
    RETURN completion;
END;
$$ LANGUAGE plpgsql;

-- ========================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ========================================

-- Enable RLS on both tables
ALTER TABLE candidates ENABLE ROW LEVEL SECURITY;
ALTER TABLE recruiters ENABLE ROW LEVEL SECURITY;

-- Candidates RLS policies
DROP POLICY IF EXISTS "Candidates can view own profile" ON candidates;
CREATE POLICY "Candidates can view own profile" ON candidates
    FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Candidates can update own profile" ON candidates;
CREATE POLICY "Candidates can update own profile" ON candidates
    FOR UPDATE USING (auth.uid() = id);

DROP POLICY IF EXISTS "Recruiters can view candidate profiles" ON candidates;
CREATE POLICY "Recruiters can view candidate profiles" ON candidates
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM recruiters 
            WHERE recruiters.id = auth.uid() 
            AND recruiters.status = 'approved'
        )
    );

DROP POLICY IF EXISTS "Admins can view all candidate profiles" ON candidates;
CREATE POLICY "Admins can view all candidate profiles" ON candidates
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = auth.uid() 
            AND auth.users.raw_user_meta_data->>'user_role' = 'admin'
        )
    );

DROP POLICY IF EXISTS "Admins can update candidate profiles" ON candidates;
CREATE POLICY "Admins can update candidate profiles" ON candidates
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = auth.uid() 
            AND auth.users.raw_user_meta_data->>'user_role' = 'admin'
        )
    );

-- Recruiters RLS policies
DROP POLICY IF EXISTS "Recruiters can view own profile" ON recruiters;
CREATE POLICY "Recruiters can view own profile" ON recruiters
    FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Recruiters can update own profile" ON recruiters;
CREATE POLICY "Recruiters can update own profile" ON recruiters
    FOR UPDATE USING (auth.uid() = id);

DROP POLICY IF EXISTS "Admins can view all recruiter profiles" ON recruiters;
CREATE POLICY "Admins can view all recruiter profiles" ON recruiters
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = auth.uid() 
            AND auth.users.raw_user_meta_data->>'user_role' = 'admin'
        )
    );

DROP POLICY IF EXISTS "Admins can update recruiter profiles" ON recruiters;
CREATE POLICY "Admins can update recruiter profiles" ON recruiters
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = auth.uid() 
            AND auth.users.raw_user_meta_data->>'user_role' = 'admin'
        )
    );

DROP POLICY IF EXISTS "Admins can update recruiter verification status" ON recruiters;
CREATE POLICY "Admins can update recruiter verification status" ON recruiters
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = auth.uid() 
            AND auth.users.raw_user_meta_data->>'user_role' = 'admin'
        )
    );
