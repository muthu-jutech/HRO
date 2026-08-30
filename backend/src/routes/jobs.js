import express from 'express';
import { getAllJobs, getJobById, searchJobs } from '../controllers/jobController.js';

const router = express.Router();

router.get('/', getAllJobs);
router.get('/:id', getJobById);
router.get('/search', searchJobs);

export default router;