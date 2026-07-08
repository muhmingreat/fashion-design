import mongoose from 'mongoose';
import { config } from './env';
import { logger } from '../utils/logger';

const LOCAL_FALLBACK_URI = 'mongodb://127.0.0.1:27017/stitchspec';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.mongoUri);
    logger.info(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    logger.error('Error connecting to MongoDB', error);

    // Atlas SRV records can fail on some networks (DNS queryTxt ESERVFAIL).
    // Fallback to local Mongo in development to keep the app usable.
    if (config.nodeEnv === 'development') {
      try {
        logger.warn(`Retrying MongoDB connection with fallback URI: ${LOCAL_FALLBACK_URI}`);
        const fallbackConn = await mongoose.connect(LOCAL_FALLBACK_URI);
        logger.info(`MongoDB Connected (fallback): ${fallbackConn.connection.host}`);
        return true;
      } catch (fallbackError) {
        logger.error('Fallback MongoDB connection failed', fallbackError);
      }
    }

    logger.warn('Starting in degraded mode without database connection');
    return false;
  }
};
