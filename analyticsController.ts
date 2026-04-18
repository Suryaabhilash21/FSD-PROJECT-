import { Request, Response } from 'express';
import { db } from '../config/firebaseAdmin';

// @desc    Get dashboard analytics
// @route   GET /api/analytics
// @access  Private/Admin
export const getAnalytics = async (req: Request, res: Response) => {
  try {
    const eventsSnapshot = await db.collection('events').get();
    const registrationsSnapshot = await db.collection('registrations').get();
    const usersSnapshot = await db.collection('users').get();

    const totalEvents = eventsSnapshot.size;
    const totalRegistrations = registrationsSnapshot.size;
    const totalUsers = usersSnapshot.size;

    // Event distributions by department
    const departmentsSnapshot = await db.collection('departments').get();
    const deptDistribution = departmentsSnapshot.docs.map(deptDoc => {
      const dept = deptDoc.data();
      const count = eventsSnapshot.docs.filter(doc => {
        const eventData = doc.data();
        return eventData.departmentIds && eventData.departmentIds.includes(deptDoc.id);
      }).length;
      return { name: dept.code, value: count };
    });

    res.json({
      summary: {
        totalEvents,
        totalRegistrations,
        totalUsers
      },
      deptDistribution: deptDistribution.filter(d => d.value > 0)
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
