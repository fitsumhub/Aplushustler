import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin';
import { config } from '../config/auth';

export const login = async (req: Request, res: Response) => {
  const { password, pin } = req.body;

  if (!password || !pin) {
    return res.status(400).json({ message: 'Both password and PIN are required.' });
  }

  try {
    const admin = await Admin.findOne({ username: 'admin' });

    if (!admin) {
      return res.status(401).json({ message: 'Administrative access not configured. Please contact the system administrator.' });
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password!);
    const isPinValid = await bcrypt.compare(pin, admin.pin!);

    if (!isPasswordValid || !isPinValid) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign({ id: String(admin._id) }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });

    res.json({ token, success: true });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const changeCredentials = async (req: Request, res: Response) => {
  const { currentPassword, newPassword, newPin } = req.body;

  try {
    const admin = await Admin.findOne({ username: 'admin' });

    if (!admin) {
      return res.status(404).json({ message: 'Admin not found.' });
    }

    const isPasswordValid = await bcrypt.compare(currentPassword, admin.password!);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Current password incorrect.' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, config.bcryptSaltRounds);
    const hashedPin = await bcrypt.hash(newPin, config.bcryptSaltRounds);

    admin.password = hashedPassword;
    admin.pin = hashedPin;
    await admin.save();

    res.json({ message: 'Credentials updated successfully. Please log in again with your new credentials.', success: true });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
