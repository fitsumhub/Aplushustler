import { Request, Response } from 'express';
import App from '../models/App';

export const getApps = async (req: Request, res: Response) => {
  try {
    const apps = await App.find().lean();
    res.json(apps);
  } catch (error) {
    console.error('Error fetching apps:', error);
    res.status(500).json({ message: 'Error fetching apps', error: String(error) });
  }
};

export const createApp = async (req: Request, res: Response) => {
  try {
    const appData = {
      ...req.body,
      id: req.body.id || 'a' + Math.random().toString(36).substr(2, 9),
      paymentMethods: req.body.paymentMethods || []
    };
    const app = new App(appData);
    await app.save();
    res.status(201).json(app);
  } catch (error) {
    console.error('Error creating app:', error);
    res.status(500).json({ message: 'Error creating app', error: String(error) });
  }
};

export const updateApp = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    // Remove _id and __v from update data to avoid Mongoose immutable field errors
    const { _id, __v, ...updateData } = req.body;
    
    const app = await App.findOneAndUpdate({ id }, updateData, { new: true });
    if (!app) return res.status(404).json({ message: 'App not found' });
    res.json(app);
  } catch (error) {
    console.error('Error updating app:', error);
    res.status(500).json({ message: 'Error updating app', error: String(error) });
  }
};

export const deleteApp = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const app = await App.findOneAndDelete({ id });
    if (!app) return res.status(404).json({ message: 'App not found' });
    res.json({ message: 'App deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting app', error });
  }
};
