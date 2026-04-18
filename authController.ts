import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../config/firebaseAdmin';
import { generateTokens, clearTokens } from '../utils/generateToken';

const usersCollection = db.collection('users');

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role, departmentId } = req.body;

    const userSnapshot = await usersCollection.where('email', '==', email).limit(1).get();

    if (!userSnapshot.empty) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const userData = {
      name,
      email,
      password: hashedPassword,
      role: role || 'Student',
      departmentId: departmentId || null,
      registeredEvents: [],
      notificationPrefs: { email: true, inApp: true, push: false },
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const userRef = await usersCollection.add(userData);

    if (userRef) {
      generateTokens(res, userRef.id);
      res.status(201).json({
        _id: userRef.id,
        name,
        email,
        role: userData.role,
        departmentId: userData.departmentId,
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const userSnapshot = await usersCollection.where('email', '==', email).limit(1).get();

    if (userSnapshot.empty) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const user = userSnapshot.docs[0].data();
    const userId = userSnapshot.docs[0].id;

    if (user.password && (await bcrypt.compare(password, user.password))) {
      generateTokens(res, userId);
      res.json({
        _id: userId,
        name: user.name,
        email: user.email,
        role: user.role,
        departmentId: user.departmentId,
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const logoutUser = (req: Request, res: Response) => {
  clearTokens(res);
  res.status(200).json({ message: 'Logged out successfully' });
};

export const refreshToken = async (req: Request, res: Response) => {
  const refreshTokenCookie = req.cookies.refreshToken;

  if (!refreshTokenCookie) {
    return res.status(401).json({ message: 'No refresh token provided' });
  }

  try {
    const refreshSecret = process.env.JWT_REFRESH_SECRET || 'supersecretrefreshkey';
    const decoded = jwt.verify(refreshTokenCookie, refreshSecret) as { id: string };

    const userDoc = await usersCollection.doc(decoded.id).get();

    if (!userDoc.exists) {
      return res.status(401).json({ message: 'User not found' });
    }

    generateTokens(res, userDoc.id);
    res.status(200).json({ message: 'Token refreshed successfully' });
  } catch (error) {
    res.status(401).json({ message: 'Invalid refresh token' });
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user._id;
    const userDoc = await usersCollection.doc(userId).get();
    
    if (userDoc.exists) {
      const user = userDoc.data();
      res.json({
        _id: userDoc.id,
        name: user?.name,
        email: user?.email,
        role: user?.role,
        departmentId: user?.departmentId,
        notificationPrefs: user?.notificationPrefs
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
