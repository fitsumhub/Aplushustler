import bcrypt from 'bcryptjs';
import connectDB from './src/config/mongo';
import Admin from './src/models/Admin';
import { config } from './src/config/auth';
import dotenv from 'dotenv';

dotenv.config();

const setupAdmin = async () => {
  try {
    await connectDB();
    
    const existingAdmin = await Admin.findOne({ username: 'admin' });
    if (existingAdmin) {
      console.log('Admin already exists. Use the dashboard to change credentials.');
      process.exit(0);
    }

    const password = process.env.INITIAL_ADMIN_PASSWORD || 'Fitsum';
    const pin = process.env.INITIAL_ADMIN_PIN || '20209609';

    const hashedPassword = await bcrypt.hash(password, config.bcryptSaltRounds);
    const hashedPin = await bcrypt.hash(pin, config.bcryptSaltRounds);

    const admin = new Admin({
      username: 'admin',
      password: hashedPassword,
      pin: hashedPin
    });

    await admin.save();
    console.log('--- ADMIN ACCOUNT CREATED ---');
    console.log('Username: admin');
    console.log(`Password: ${password}`);
    console.log(`PIN: ${pin}`);
    console.log('-----------------------------');
    process.exit(0);
  } catch (error) {
    console.error('Failed to create admin:', error);
    process.exit(1);
  }
};

setupAdmin();
