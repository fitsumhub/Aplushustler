import connectDB from './src/config/mongo';
import { seedDatabase } from './src/seed';
import dotenv from 'dotenv';

dotenv.config();

const run = async () => {
  try {
    await connectDB();
    await seedDatabase();
    console.log('Database seeded successfully with designer thumbnails.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

run();
