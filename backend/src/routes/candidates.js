import express from 'express';
import { getProfile, updateProfile, applyJob } from '../controllers/candidateController.js';

const router = express.Router();

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.post('/apply-job', applyJob);

export default router;