import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bharatverse';
    const conn = await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 });
    console.log(`[MongoDB] Connected successfully: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.warn(
      `[MongoDB Notice] Could not connect to MongoDB at ${process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bharatverse'}: ${error.message}`
    );
    console.warn(
      '[MongoDB Notice] Backend Express server will continue running. AI Quest Guide, health checks, and catalog services remain operational.'
    );
    return null;
  }
};

export default connectDB;
