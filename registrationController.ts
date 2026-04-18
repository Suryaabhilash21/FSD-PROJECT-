import { Request, Response } from 'express';
import { db } from '../config/firebaseAdmin';
import { AuthRequest } from '../middleware/authMiddleware';
import crypto from 'crypto';

const registrationsCollection = db.collection('registrations');
const eventsCollection = db.collection('events');

export const registerForEvent = async (req: AuthRequest, res: Response) => {
  try {
    const { teamMembers } = req.body;
    const eventId = req.params.eventId;
    const userId = (req as any).user._id;

    const eventDoc = await eventsCollection.doc(eventId).get();
    if (!eventDoc.exists) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const event = eventDoc.data();
    if (new Date() > new Date(event?.registrationDeadline.toDate())) {
      return res.status(400).json({ message: 'Registration deadline has passed' });
    }

    const existingReg = await registrationsCollection
      .where('eventId', '==', eventId)
      .where('userId', '==', userId)
      .limit(1)
      .get();
    
    if (!existingReg.empty) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    const currentRegistrations = await registrationsCollection
      .where('eventId', '==', eventId)
      .where('status', '==', 'Registered')
      .get();
    
    const isWaitlisted = currentRegistrations.size >= event?.capacity;
    const qrCodePayload = crypto.randomBytes(16).toString('hex');

    const regData = {
      eventId,
      userId,
      teamMembers: teamMembers || [],
      qrCode: qrCodePayload,
      status: isWaitlisted ? 'Waitlisted' : 'Registered',
      attended: false,
      createdAt: new Date()
    };

    const docRef = await registrationsCollection.add(regData);
    res.status(201).json({ _id: docRef.id, ...regData });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyRegistrations = async (req: AuthRequest, res: Response) => {
  try {
    const userId = (req as any).user._id;
    const registrationsSnapshot = await registrationsCollection.where('userId', '==', userId).get();
    
    const registrations = await Promise.all(registrationsSnapshot.docs.map(async doc => {
      const data = doc.data();
      const eventDoc = await eventsCollection.doc(data.eventId).get();
      return {
        _id: doc.id,
        ...data,
        eventId: eventDoc.exists ? { _id: eventDoc.id, ...eventDoc.data() } : null
      };
    }));
    
    res.json(registrations);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const markAttendance = async (req: AuthRequest, res: Response) => {
  try {
    const { qrCode } = req.params;
    const regSnapshot = await registrationsCollection.where('qrCode', '==', qrCode).limit(1).get();

    if (regSnapshot.empty) {
      return res.status(404).json({ message: 'Invalid QR Code' });
    }

    const regDoc = regSnapshot.docs[0];
    await regDoc.ref.update({ attended: true });

    res.json({ message: 'Attendance marked successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
