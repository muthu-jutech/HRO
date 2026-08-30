import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

export const getProfile = async (req, res) => {
  try {
    const userId = req.user?.id;
    
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user?.id;
    const updates = req.body;

    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select();

    if (error) throw error;
    res.json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const postJob = async (req, res) => {
  try {
    const userId = req.user?.id;
    const jobData = req.body;

    const { data, error } = await supabase
      .from('jobs')
      .insert({
        ...jobData,
        recruiter_id: userId,
        created_at: new Date().toISOString()
      })
      .select();

    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const manageJobs = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;
    const method = req.method;

    let result;
    if (method === 'GET') {
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .eq('recruiter_id', userId);
      
      if (error) throw error;
      result = data;
    } else if (method === 'PUT') {
      const { data, error } = await supabase
        .from('jobs')
        .update(req.body)
        .eq('id', id)
        .eq('recruiter_id', userId)
        .select();
      
      if (error) throw error;
      result = data[0];
    } else if (method === 'DELETE') {
      const { error } = await supabase
        .from('jobs')
        .delete()
        .eq('id', id)
        .eq('recruiter_id', userId);
      
      if (error) throw error;
      result = { message: 'Job deleted successfully' };
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};