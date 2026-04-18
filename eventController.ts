import { Request, Response } from 'express';
import { db } from '../config/firebaseAdmin';
import { AuthRequest } from '../middleware/authMiddleware';

const eventsCollection = db.collection('events');

export enum EventStatus {
  DRAFT = 'Draft',
  PENDING = 'Pending Approval',
  PUBLISHED = 'Published',
  ONGOING = 'Ongoing',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

// @desc    Get all events
// @route   GET /api/events
// @access  Public
export const getEvents = async (req: Request, res: Response) => {
  try {
    const eventsSnapshot = await eventsCollection
      .where('status', 'in', [EventStatus.PUBLISHED, EventStatus.ONGOING, EventStatus.COMPLETED])
      .get();
    
    const events = eventsSnapshot.docs.map(doc => ({
      _id: doc.id,
      ...doc.data()
    }));
    
    res.json(events);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
export const getEventById = async (req: Request, res: Response) => {
  try {
    const eventDoc = await eventsCollection.doc(req.params.id).get();

    if (eventDoc.exists) {
      res.json({ _id: eventDoc.id, ...eventDoc.data() });
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new event
// @route   POST /api/events
// @access  Private/Organizer or Admin
export const createEvent = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, category, departmentIds, venue, capacity, startDate, endDate, registrationDeadline, tags, isPaid, entryFee } = req.body;

    const userRole = req.user?.role;
    const initialStatus = userRole === 'Super Admin' || userRole === 'Department Admin' ? EventStatus.PUBLISHED : EventStatus.PENDING;

    const eventData = {
      title,
      description,
      category,
      departmentIds,
      venue,
      capacity: Number(capacity),
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      registrationDeadline: new Date(registrationDeadline),
      coordinators: [(req as any).user._id],
      tags,
      isPaid,
      entryFee: entryFee ? Number(entryFee) : 0,
      status: initialStatus,
      approvalHistory: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const docRef = await eventsCollection.add(eventData);
    res.status(201).json({ _id: docRef.id, ...eventData });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve/Reject event
// @route   PUT /api/events/:id/status
// @access  Private/Admin
export const changeEventStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { status, comment } = req.body;
    const eventRef = eventsCollection.doc(req.params.id);
    const eventDoc = await eventRef.get();

    if (eventDoc.exists) {
      const historyItem = {
        actionBy: (req as any).user._id,
        action: status === EventStatus.PUBLISHED ? 'Approved' : 'Rejected',
        comment,
        date: new Date()
      };

      await eventRef.update({
        status,
        approvalHistory: [...(eventDoc.data()?.approvalHistory || []), historyItem],
        updatedAt: new Date()
      });

      res.json({ message: 'Status updated' });
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
