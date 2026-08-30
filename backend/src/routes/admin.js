import express from 'express';
import { getStats, getUsers, manageUsers } from '../controllers/adminController.js';

const router = express.Router();

router.get('/stats', getStats);
router.get('/users', getUsers);
router.put('/users/:id', manageUsers);

export default router;