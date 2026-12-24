import dotenv from 'dotenv';

dotenv.config();

const jwtSecret = process.env.JWT_SECRET?.trim();
if (!jwtSecret) {
  throw new Error('JWT_SECRET is not defined in the environment variables');
}

const port = Number(process.env.PORT ?? 5000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a valid integer between 1 and 65535');
}

const mongoUri = (process.env.MONGO_URI ?? 'mongodb://localhost:27017/fittrack').trim();
if (!/^mongodb(\+srv)?:\/\/.+/.test(mongoUri)) {
  throw new Error('MONGO_URI must be a valid MongoDB connection string');
}

const jwtExpiresIn = (process.env.JWT_EXPIRES_IN ?? '1d').trim();
if (!jwtExpiresIn) {
  throw new Error('JWT_EXPIRES_IN must not be empty');
}

const clientUrl = (process.env.CLIENT_URL ?? 'http://localhost:5173').trim();
try {
  new URL(clientUrl);
} catch {
  throw new Error('CLIENT_URL must be a valid URL');
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port,
  mongoUri,
  jwtSecret,
  jwtExpiresIn,
  clientUrl,
};