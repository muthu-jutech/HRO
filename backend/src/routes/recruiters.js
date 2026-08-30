import express from 'express';
import { getProfile, updateProfile, postJob, manageJobs } from '../controllers/recruiterController.js';

const router = express.Router();

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.post('/jobs', postJob);
router.get('/jobs', manageJobs);
router.put('/jobs/:id', manageJobs);
router.delete('/jobs/:id', manageJobs);

export default router;