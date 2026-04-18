import express from 'express';
import { getEvents, getEventById, createEvent, changeEventStatus } from '../controllers/eventController';
import { protect, authorize } from '../middleware/authMiddleware';
import { Role } from '../constants/roles';

const router = express.Router();

router.route('/')
  .get(getEvents)
  .post(protect, authorize(Role.SUPER_ADMIN, Role.DEPT_ADMIN, Role.EVENT_ORGANIZER), createEvent);

router.route('/:id')
  .get(getEventById);

router.route('/:id/status')
  .put(protect, authorize(Role.SUPER_ADMIN, Role.DEPT_ADMIN), changeEventStatus);

export default router;
