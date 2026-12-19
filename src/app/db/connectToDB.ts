import { connect, connection } from 'mongoose';
import { envVars } from '../config/env';

const DB_URL = envVars.DB_URL;

const connectToDB = async () => {
  try {
    // Connect to DB in background (non-blocking) to speed up restarts
    console.info('🔄 Database connection initiated...');
    await connect(DB_URL, {
      // Serverless pool sizing: each warm instance owns its own pool and
      // Mongoose defaults maxPoolSize to 100, so a few instances can exhaust
      // the Atlas M0 limit of 500 connections with idle sockets alone.
      maxPoolSize: 5,
      minPoolSize: 0,
      maxIdleTimeMS: 10000,
      serverSelectionTimeoutMS: 5000,
    });
    console.info('✅ Database connection established successfully');
  } catch (error) {
    console.error('❌ Database connection failed');
    console.log(error);
    process.exit(1);
  }
};

export const getDbStatus = () => {
  return connection.readyState === 1;
};

export default connectToDB;
