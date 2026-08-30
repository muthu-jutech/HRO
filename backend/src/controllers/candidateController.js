import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

export const getProfile = async (req, res) => {
  try {
    const userId = req.user?.id; // Assuming user ID from auth middleware
    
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

export const applyJob = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { jobId } = req.body;

    const { data, error } = await supabase
      .from('applications')
      .insert({
        user_id: userId,
        job_id: jobId,
        status: 'pending',
        applied_at: new Date().toISOString()
      });

    if (error) throw error;
    res.status(201).json({ message: 'Job applied successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};