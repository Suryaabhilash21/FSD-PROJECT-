import express from 'express';
import { registerForEvent, getMyRegistrations, markAttendance } from '../controllers/registrationController';
import { protect, authorize } from '../middleware/authMiddleware';
import { Role } from '../constants/roles';

const router = express.Router();

router.post('/:eventId', protect, registerForEvent);
router.get('/my', protect, getMyRegistrations);
router.put('/attendance/:qrCode', protect, authorize(Role.SUPER_ADMIN, Role.DEPT_ADMIN, Role.EVENT_ORGANIZER), markAttendance);

export default router;
