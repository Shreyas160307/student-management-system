import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/student_management_db';

  try {
    await mongoose.connect(uri);
    console.log(`[MongoDB] Connected successfully to: ${uri}`);
  } catch (error) {
    console.error('[MongoDB] Connection error:', error);
    console.log('[MongoDB] Tip: Ensure MongoDB service is running locally or check MongoDB Compass connection.');
  }
};
