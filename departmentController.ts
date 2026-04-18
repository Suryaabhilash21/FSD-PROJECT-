import { Request, Response } from 'express';
import { db } from '../config/firebaseAdmin';

// @desc    Get all departments
// @route   GET /api/departments
// @access  Public
export const getDepartments = async (req: Request, res: Response) => {
  try {
    const departmentsSnapshot = await db.collection('departments').get();
    const departments = await Promise.all(departmentsSnapshot.docs.map(async doc => {
      const data = doc.data();
      let headFaculty = null;
      if (data.headFacultyId) {
        const headDoc = await db.collection('users').doc(data.headFacultyId).get();
        if (headDoc.exists) {
          const headData = headDoc.data();
          headFaculty = { name: headData?.name, email: headData?.email };
        }
      }
      return { _id: doc.id, ...data, headFacultyId: headFaculty };
    }));
    res.json(departments);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
