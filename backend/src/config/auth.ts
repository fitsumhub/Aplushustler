import dotenv from 'dotenv';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.error('FATAL ERROR: JWT_SECRET is not defined. Application will not start.');
  process.exit(1);
}

export const config = {
  jwtSecret: JWT_SECRET,
  jwtExpiresIn: '12h' as any, // Cast to any to avoid strict type mismatch in jsonwebtoken
  bcryptSaltRounds: 12, 
};
