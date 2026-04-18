import express from 'express';
import { generateDescription } from '../controllers/aiController';
import { protect, authorize } from '../middleware/authMiddleware';
import { Role } from '../constants/roles';

const router = express.Router();

router.post('/generate-description', protect, authorize(Role.SUPER_ADMIN, Role.DEPT_ADMIN, Role.EVENT_ORGANIZER), generateDescription);

export default router;
