import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

export const getAllJobs = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .eq('status', 'active')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getJobById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const searchJobs = async (req, res) => {
  try {
    const { query, location, jobType } = req.query;
    
    let queryBuilder = supabase
      .from('jobs')
      .select('*')
      .eq('status', 'active');

    if (query) {
      queryBuilder = queryBuilder.ilike('title', `%${query}%`);
    }
    if (location) {
      queryBuilder = queryBuilder.ilike('location', `%${location}%`);
    }
    if (jobType) {
      queryBuilder = queryBuilder.eq('job_type', jobType);
    }

    const { data, error } = await queryBuilder.order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};