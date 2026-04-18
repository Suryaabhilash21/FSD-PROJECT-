import jwt from 'jsonwebtoken';
import { Response } from 'express';

export const generateTokens = (res: Response, userId: string) => {
  const jwtSecret = process.env.JWT_SECRET || 'supersecretjwtkey';
  const refreshSecret = process.env.JWT_REFRESH_SECRET || 'supersecretrefreshkey';

  const accessToken = jwt.sign({ id: userId }, jwtSecret, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ id: userId }, refreshSecret, { expiresIn: '7d' });

  // Access token cookie
  res.cookie('token', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development',
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000 // 15 minutes
  });

  // Refresh token cookie
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });
};

export const clearTokens = (res: Response) => {
  res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
  res.cookie('refreshToken', '', { httpOnly: true, expires: new Date(0) });
};
