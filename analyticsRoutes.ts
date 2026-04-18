import express from 'express';
import { getAnalytics } from '../controllers/analyticsController';
import { protect, authorize } from '../middleware/authMiddleware';
import { Role } from '../constants/roles';

const router = express.Router();

router.get('/', protect, authorize(Role.SUPER_ADMIN, Role.DEPT_ADMIN, Role.EVENT_ORGANIZER), getAnalytics);

export default router;
